
from decimal import Decimal, InvalidOperation
from uuid import uuid4

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado
from ganado.services import retirar_ganado_lote
from comercial.models import (
    Venta,
    DetalleVenta,
    Reserva,
    DetalleReserva,
)


# ==========================================
# BOVIMEC - SERVICIOS DE VENTAS
# ==========================================


def validar_administrador_ventas(usuario):
    if not (
        usuario
        and usuario.is_authenticated
        and usuario.is_active
        and usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para gestionar ventas."
        )


def validar_precio_venta(valor):
    try:
        precio = Decimal(str(valor))
    except (InvalidOperation, TypeError, ValueError):
        raise ValidationError(
            "El precio de venta no es válido."
        )

    if not precio.is_finite():
        raise ValidationError(
            "El precio debe ser un número finito."
        )

    if precio < 0:
        raise ValidationError(
            "El precio no puede ser negativo."
        )

    if precio.as_tuple().exponent < -2:
        raise ValidationError(
            "El precio admite como máximo dos decimales."
        )

    if precio > Decimal("9999999999.99"):
        raise ValidationError(
            "El precio supera el máximo permitido."
        )

    return precio.quantize(Decimal("0.01"))


def generar_numero_venta():
    return f"V-{uuid4().hex[:16].upper()}"


def preparar_detalles(detalles):
    """
    Valida los animales y sus precios.
    Devuelve un diccionario:
    {ganado_id: precio_decimal}
    """

    if not isinstance(detalles, (list, tuple)) or not detalles:
        raise ValidationError(
            "Debe seleccionar al menos un animal."
        )

    precios = {}

    for item in detalles:
        if not isinstance(item, dict):
            raise ValidationError(
                "El detalle de venta no es válido."
            )

        ganado_id = item.get("ganado_id")

        if (
            not isinstance(ganado_id, int)
            or isinstance(ganado_id, bool)
            or ganado_id <= 0
        ):
            raise ValidationError(
                "El identificador del animal no es válido."
            )

        if ganado_id in precios:
            raise ValidationError(
                "No puede agregar el mismo animal dos veces."
            )

        precios[ganado_id] = validar_precio_venta(
            item.get("precio_venta")
        )

    return precios


def calcular_total(precios):
    total = sum(
        precios,
        Decimal("0.00"),
    )

    if total > Decimal("999999999999.99"):
        raise ValidationError(
            "El total supera el máximo permitido."
        )

    return total


def obtener_animales_bloqueados(ganado_ids):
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

    return animales


def crear_venta(
    comprador,
    precios,
    animales,
    observacion,
    reserva=None,
):
    total = calcular_total(precios.values())

    venta = Venta(
        numero_venta=generar_numero_venta(),
        comprador=comprador if reserva is None else None,
        reserva=reserva,
        total=total,
        estado="PENDIENTE",
        observacion=observacion.strip(),
    )

    venta.full_clean()
    venta.save()

    for animal in animales:
        detalle = DetalleVenta(
            venta=venta,
            ganado=animal,
            precio_venta=precios[animal.pk],
        )
        detalle.full_clean()
        detalle.save()

    return venta


# ==========================================
# REGISTRAR VENTA NORMAL
# ==========================================

@transaction.atomic
def registrar_venta_pendiente(
    comprador_id,
    detalles,
    usuario,
    observacion="",
):
    validar_administrador_ventas(usuario)

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    comprador = Comprador.objects.filter(
        pk=comprador_id,
        estado="ACTIVO",
    ).first()

    if comprador is None:
        raise ValidationError(
            "El comprador no existe o está inactivo."
        )

    precios = preparar_detalles(detalles)

    animales = obtener_animales_bloqueados(
        list(precios.keys())
    )

    for animal in animales:
        if animal.estado != "DISPONIBLE":
            raise ValidationError(
                f"El animal {animal.codigo} "
                "no está disponible para esta venta."
            )

    return crear_venta(
        comprador=comprador,
        precios=precios,
        animales=animales,
        observacion=observacion,
    )


# ==========================================
# REGISTRAR VENTA DESDE UNA RESERVA
# ==========================================

@transaction.atomic
def registrar_venta_reservada(
    reserva_id,
    detalles,
    usuario,
    observacion="",
):
    """
    Crea una venta pendiente utilizando una
    reserva activa.

    Permite vender todos o algunos de los
    animales incluidos en la reserva.

    No cambia todavía los estados del ganado.
    """

    validar_administrador_ventas(usuario)

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    precios = preparar_detalles(detalles)

    reserva = (
        Reserva.objects
        .select_for_update()
        .filter(pk=reserva_id)
        .first()
    )

    if reserva is None:
        raise ValidationError(
            "La reserva no existe."
        )

    if reserva.estado != "ACTIVA":
        raise ValidationError(
            "La reserva no está activa."
        )

    if reserva.fecha_vencimiento <= timezone.now():
        raise ValidationError(
            "La reserva ya venció."
        )

    if reserva.comprador_efectivo.estado != "ACTIVO":
        raise ValidationError(
            "El comprador de la reserva está inactivo."
        )

    ids_reservados = set(
        DetalleReserva.objects.filter(
            reserva_id=reserva.pk
        ).values_list("ganado_id", flat=True)
    )

    if not set(precios).issubset(ids_reservados):
        raise ValidationError(
            "Uno o más animales no pertenecen "
            "a la reserva seleccionada."
        )

    animales = obtener_animales_bloqueados(
        list(precios.keys())
    )

    for animal in animales:
        if animal.estado != "RESERVADO":
            raise ValidationError(
                f"El animal {animal.codigo} "
                "ya no está reservado."
            )

    # Evitar otro proceso de venta pendiente
    # para el mismo animal dentro de esta reserva.
    pendientes = DetalleVenta.objects.filter(
        venta__reserva=reserva,
        venta__estado="PENDIENTE",
        ganado_id__in=precios.keys(),
    )

    if pendientes.exists():
        raise ValidationError(
            "Uno o más animales ya tienen "
            "una venta pendiente en esta reserva."
        )

    return crear_venta(
        comprador=reserva.comprador_efectivo,
        precios=precios,
        animales=animales,
        observacion=observacion,
        reserva=reserva,
    )


# ==========================================
# CONFIRMAR VENTA
# ==========================================

@transaction.atomic
def confirmar_venta(venta_id, usuario):
    validar_administrador_ventas(usuario)

    venta = (
        Venta.objects
        .select_for_update()
        .filter(pk=venta_id)
        .first()
    )
    if venta is None:
        raise ValidationError(
            "La venta no existe."
        )

    if venta.estado != "PENDIENTE":
        raise ValidationError(
            "Solo pueden confirmarse ventas pendientes."
        )

    if venta.comprador_efectivo.estado != "ACTIVO":
        raise ValidationError(
            "El comprador está inactivo."
        )

    # Si procede de una reserva, bloquearla primero.
    reserva = None

    if venta.reserva_id is not None:
        reserva = (
            Reserva.objects
            .select_for_update()
            .filter(pk=venta.reserva_id)
            .first()
        )

        if reserva is None or reserva.estado != "ACTIVA":
            raise ValidationError(
                "La reserva ya no está activa."
            )

        if reserva.fecha_vencimiento <= timezone.now():
            raise ValidationError(
                "La reserva ya venció."
            )

        if reserva.comprador_efectivo.pk != venta.comprador_efectivo.pk:
            raise ValidationError(
                "El comprador no coincide "
                "con el de la reserva."
            )

    detalles = list(
        DetalleVenta.objects
        .filter(venta_id=venta.pk)
        .order_by("ganado_id")
    )

    if not detalles:
        raise ValidationError(
            "La venta no tiene animales registrados."
        )

    ganado_ids = [
        detalle.ganado_id
        for detalle in detalles
    ]

    if len(ganado_ids) != len(set(ganado_ids)):
        raise ValidationError(
            "La venta contiene animales duplicados."
        )

    animales = obtener_animales_bloqueados(
        ganado_ids
    )

    estado_requerido = (
        "RESERVADO" if reserva else "DISPONIBLE"
    )

    for animal in animales:
        if animal.estado != estado_requerido:
            raise ValidationError(
                f"El animal {animal.codigo} "
                "ya no está disponible "
                "para esta operación."
            )

    if reserva is not None:
        ids_reservados = set(
            DetalleReserva.objects.filter(
                reserva_id=reserva.pk
            ).values_list("ganado_id", flat=True)
        )

        if not set(ganado_ids).issubset(ids_reservados):
            raise ValidationError(
                "La venta incluye animales "
                "ajenos a la reserva."
            )

    # Impedir ventas duplicadas.
    venta_confirmada_previa = (
        DetalleVenta.objects.filter(
            ganado_id__in=ganado_ids,
            venta__estado="CONFIRMADA",
        )
        .exclude(venta_id=venta.pk)
        .exists()
    )

    if venta_confirmada_previa:
        raise ValidationError(
            "Uno o más animales ya fueron vendidos."
        )

    total = calcular_total(
        detalle.precio_venta
        for detalle in detalles
    )

    # Registrar las salidas antes de marcar VENDIDO.
    for animal in animales:
        if animal.lote_actual_id is not None:
            retirar_ganado_lote(
                ganado_id=animal.pk,
                usuario=usuario,
                motivo=(
                    f"Salida por venta {venta.numero_venta}"
                ),
            )

    Ganado.objects.filter(
        pk__in=ganado_ids
    ).update(
        estado="VENDIDO",
        publicado=False,
    )

    venta.total = total
    venta.estado = "CONFIRMADA"
    venta.full_clean()
    venta.save(update_fields=["total", "estado"])

    # Actualizar la reserva solamente cuando
    # todos sus animales estén vendidos.
    if reserva is not None:
        ids_reserva = list(
            DetalleReserva.objects.filter(
                reserva_id=reserva.pk
            ).values_list("ganado_id", flat=True)
        )

        animales_sin_vender = Ganado.objects.filter(
            pk__in=ids_reserva
        ).exclude(
            estado="VENDIDO"
        ).exists()

        if not animales_sin_vender:
            reserva.estado = "CONCRETADA"
            reserva.save(update_fields=["estado"])

    return venta


# ==========================================
# CANCELAR VENTA PENDIENTE
# ==========================================

@transaction.atomic
def cancelar_venta_pendiente(
    venta_id,
    usuario,
    motivo="",
):
    validar_administrador_ventas(usuario)

    if not isinstance(motivo, str):
        raise ValidationError(
            "El motivo debe ser un texto."
        )

    venta = (
        Venta.objects
        .select_for_update()
        .filter(pk=venta_id)
        .first()
    )

    if venta is None:
        raise ValidationError(
            "La venta no existe."
        )

    if venta.estado != "PENDIENTE":
        raise ValidationError(
            "Solo pueden cancelarse ventas pendientes."
        )

    venta.estado = "CANCELADA"

    if motivo.strip():
        venta.observacion = (
            f"{venta.observacion}\n"
            f"Cancelación: {motivo.strip()}"
        ).strip()

    venta.save(
        update_fields=["estado", "observacion"]
    )

    return venta
