
from decimal import Decimal, InvalidOperation, ROUND_FLOOR

from django.core.exceptions import ValidationError
from django.db import transaction

from ganado.models import Ganado, Lote

from comercial.ventas_services import (
    validar_administrador_ventas,
    validar_precio_venta,
    registrar_venta_pendiente,
)


# ==========================================
# BOVIMEC - VENTAS POR LOTES
# ==========================================


def validar_total_negociado(valor):
    """
    Valida el precio total negociado de un lote.
    """

    try:
        total = Decimal(str(valor))
    except (InvalidOperation, TypeError, ValueError):
        raise ValidationError(
            "El precio total negociado no es válido."
        )

    if not total.is_finite():
        raise ValidationError(
            "El precio negociado debe ser finito."
        )

    if total < 0:
        raise ValidationError(
            "El precio negociado no puede ser negativo."
        )

    if total.as_tuple().exponent < -2:
        raise ValidationError(
            "El precio admite máximo dos decimales."
        )

    if total > Decimal("999999999999.99"):
        raise ValidationError(
            "El total supera el máximo permitido."
        )

    return total.quantize(Decimal("0.01"))


def distribuir_precio_proporcional(animales, total):
    """
    Distribuye el total proporcionalmente
    según el precio registrado de cada animal.

    Trabaja en centavos para evitar diferencias
    por redondeo.
    """

    precios = [
        validar_precio_venta(animal.precio)
        for animal in animales
    ]

    suma_precios = sum(
        precios,
        Decimal("0.00"),
    )

    # Si todos los animales tienen precio cero,
    # se distribuye el total en partes iguales.
    if suma_precios == 0:
        pesos = [
            Decimal("1")
            for _ in animales
        ]
        suma_pesos = Decimal(len(animales))
    else:
        pesos = precios
        suma_pesos = suma_precios

    total_centavos = int(total * 100)

    importes_exactos = [
        Decimal(total_centavos) * peso / suma_pesos
        for peso in pesos
    ]

    importes_enteros = [
        int(
            importe.to_integral_value(
                rounding=ROUND_FLOOR
            )
        )
        for importe in importes_exactos
    ]

    centavos_restantes = (
        total_centavos - sum(importes_enteros)
    )

    # Los centavos restantes se asignan a
    # las mayores fracciones decimales.
    orden = sorted(
        range(len(animales)),
        key=lambda i: (
            -(
                importes_exactos[i]
                - importes_enteros[i]
            ),
            animales[i].pk,
        ),
    )

    for i in orden[:centavos_restantes]:
        importes_enteros[i] += 1

    resultado = {}

    for i, animal in enumerate(animales):
        precio = (
            Decimal(importes_enteros[i])
            / Decimal("100")
        )

        resultado[animal.pk] = validar_precio_venta(
            precio
        )

    return resultado


# ==========================================
# REGISTRAR VENTA PENDIENTE POR LOTE
# ==========================================

@transaction.atomic
def registrar_venta_lote_pendiente(
    lote_id,
    comprador_id,
    usuario,
    ganado_ids=None,
    precio_total_negociado=None,
    observacion="",
):
    """
    Registra una venta pendiente por lote.

    ganado_ids=None:
        Selecciona el lote completo.

    ganado_ids=[1, 2]:
        Selecciona solo esos animales del lote.

    precio_total_negociado=None:
        Suma los precios individuales.

    precio_total_negociado="18000.00":
        Distribuye el importe proporcionalmente.

    No modifica el estado del ganado hasta
    que se confirme la venta.
    """

    validar_administrador_ventas(usuario)

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    if (
        not isinstance(lote_id, int)
        or isinstance(lote_id, bool)
        or lote_id <= 0
    ):
        raise ValidationError(
            "El identificador del lote no es válido."
        )

    # Bloquear el lote.
    lote = (
        Lote.objects
        .select_for_update()
        .filter(pk=lote_id)
        .first()
    )

    if lote is None:
        raise ValidationError(
            "El lote seleccionado no existe."
        )

    if lote.estado != "ACTIVO":
        raise ValidationError(
            "No se puede vender un lote inactivo."
        )

    venta_completa = ganado_ids is None

    if venta_completa:
        # Seleccionar todos los animales del lote.
        animales = list(
            Ganado.objects
            .select_for_update()
            .filter(lote_actual_id=lote.pk)
            .order_by("pk")
        )

    else:
        if (
            not isinstance(ganado_ids, (list, tuple))
            or not ganado_ids
        ):
            raise ValidationError(
                "Debe seleccionar al menos un animal."
            )

        if any(
            not isinstance(pk, int)
            or isinstance(pk, bool)
            or pk <= 0
            for pk in ganado_ids
        ):
            raise ValidationError(
                "Los identificadores no son válidos."
            )

        if len(ganado_ids) != len(set(ganado_ids)):
            raise ValidationError(
                "No puede seleccionar un animal dos veces."
            )

        animales = list(
            Ganado.objects
            .select_for_update()
            .filter(pk__in=ganado_ids)
            .order_by("pk")
        )

        if len(animales) != len(ganado_ids):
            raise ValidationError(
                "Uno o más animales no existen."
            )

    if not animales:
        raise ValidationError(
            "El lote no tiene animales seleccionados."
        )

    # Comprobar que todos pertenezcan al lote
    # y se encuentren disponibles.
    for animal in animales:
        if animal.lote_actual_id != lote.pk:
            raise ValidationError(
                f"El animal {animal.codigo} "
                "no pertenece al lote seleccionado."
            )

        if animal.estado != "DISPONIBLE":
            raise ValidationError(
                f"El animal {animal.codigo} "
                "no está disponible para vender."
            )

    # Calcular los precios.
    if precio_total_negociado is None:
        precios = {
            animal.pk: validar_precio_venta(
                animal.precio
            )
            for animal in animales
        }
        modalidad = "PRECIOS INDIVIDUALES"

    else:
        total = validar_total_negociado(
            precio_total_negociado
        )

        precios = distribuir_precio_proporcional(
            animales,
            total,
        )

        modalidad = "PRECIO TOTAL NEGOCIADO"

    # Registrar la venta reutilizando
    # el servicio que ya fue probado.
    detalles = [
        {
            "ganado_id": animal.pk,
            "precio_venta": str(precios[animal.pk]),
        }
        for animal in animales
    ]

    tipo = (
        "LOTE COMPLETO"
        if venta_completa
        else "ANIMALES SELECCIONADOS"
    )

    descripcion = (
        f"Venta por lote {lote.codigo} | "
        f"{tipo} | {modalidad}"
    )

    if observacion.strip():
        descripcion += (
            f"\n{observacion.strip()}"
        )

    venta = registrar_venta_pendiente(
        comprador_id=comprador_id,
        detalles=detalles,
        usuario=usuario,
        observacion=descripcion,
    )

    return venta
