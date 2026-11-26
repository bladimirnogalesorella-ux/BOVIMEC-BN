
from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal
from typing import Sequence

from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Sum

from ganado.models import Ganado

from finanzas.models import (
    ProveedorGanado,
    CompraGanado,
    DetalleCompraGanado,
)

from finanzas.services.calculos import (
    importe_no_negativo,
)


# ==========================================
# DATOS DE ENTRADA
# ==========================================

@dataclass(frozen=True)
class DetalleCompraEntrada:
    ganado_id: int
    precio_compra: Decimal | str | int


# ==========================================
# VALIDAR DETALLES DE LA COMPRA
# ==========================================

def validar_detalles_compra(
    detalles: Sequence[DetalleCompraEntrada],
) -> list[tuple[int, Decimal]]:

    if not detalles:
        raise ValidationError(
            "La compra debe contener al menos un animal."
        )

    ids_utilizados = set()
    detalles_validados = []

    for detalle in detalles:

        if not isinstance(detalle, DetalleCompraEntrada):
            raise ValidationError(
                "El formato del detalle no es válido."
            )

        ganado_id = detalle.ganado_id

        if (
            isinstance(ganado_id, bool)
            or not isinstance(ganado_id, int)
            or ganado_id <= 0
        ):
            raise ValidationError(
                "El identificador del animal no es válido."
            )

        if ganado_id in ids_utilizados:
            raise ValidationError(
                f"El animal #{ganado_id} está repetido."
            )

        try:
            precio = importe_no_negativo(
                detalle.precio_compra
            )
        except (ValueError, ArithmeticError) as error:
            raise ValidationError(
                f"Precio inválido del animal "
                f"#{ganado_id}: {error}"
            ) from error

        ids_utilizados.add(ganado_id)

        detalles_validados.append(
            (ganado_id, precio)
        )

    return detalles_validados


# ==========================================
# REGISTRAR COMPRA COMPLETA
# ==========================================

@transaction.atomic
def registrar_compra_ganado(
    *,
    proveedor_id: int,
    fecha_compra: date,
    detalles: Sequence[DetalleCompraEntrada],
    observaciones: str = "",
) -> CompraGanado:

    # --------------------------------------
    # VALIDACIONES GENERALES
    # --------------------------------------

    if (
        isinstance(proveedor_id, bool)
        or not isinstance(proveedor_id, int)
        or proveedor_id <= 0
    ):
        raise ValidationError(
            "El identificador del proveedor no es válido."
        )

    if (
        not isinstance(fecha_compra, date)
        or isinstance(fecha_compra, datetime)
    ):
        raise ValidationError(
            "La fecha de compra no es válida."
        )

    if not isinstance(observaciones, str):
        raise ValidationError(
            "Las observaciones deben ser texto."
        )

    detalles_validados = validar_detalles_compra(
        detalles
    )

    # --------------------------------------
    # CONSULTAR PROVEEDOR
    # --------------------------------------

    proveedor = ProveedorGanado.objects.filter(
        pk=proveedor_id
    ).first()

    if proveedor is None:
        raise ValidationError(
            f"No existe el proveedor #{proveedor_id}."
        )

    # --------------------------------------
    # CONSULTAR Y BLOQUEAR ANIMALES
    # --------------------------------------

    ids_animales = [
        ganado_id
        for ganado_id, _ in detalles_validados
    ]

    animales = {
        animal.pk: animal
        for animal in (
            Ganado.objects
            .select_for_update()
            .filter(pk__in=ids_animales)
            .order_by("pk")
        )
    }

    for ganado_id in ids_animales:
        if ganado_id not in animales:
            raise ValidationError(
                f"No existe el animal #{ganado_id}."
            )

    # --------------------------------------
    # IMPEDIR ADQUISICIONES DUPLICADAS
    # --------------------------------------

    duplicados = list(
        DetalleCompraGanado.objects.filter(
            ganado_id__in=ids_animales
        ).values_list("ganado_id", flat=True)
    )

    if duplicados:
        raise ValidationError(
            "Los siguientes animales ya tienen "
            "una compra registrada: "
            + ", ".join(str(id_) for id_ in duplicados)
        )

    # --------------------------------------
    # CREAR CABECERA DE COMPRA
    # --------------------------------------

    compra = CompraGanado(
        proveedor=proveedor,
        fecha_compra=fecha_compra,
        observaciones=observaciones.strip(),
    )

    compra.full_clean()
    compra.save()

    # --------------------------------------
    # REGISTRAR DETALLES
    # --------------------------------------

    for ganado_id, precio in detalles_validados:

        detalle = DetalleCompraGanado(
            compra=compra,
            ganado=animales[ganado_id],
            precio_compra=precio,
        )

        detalle.full_clean()
        detalle.save()

    # Si ocurre cualquier excepción,
    # Django revierte toda la transacción.

    return compra


# ==========================================
# CALCULAR TOTAL DE UNA COMPRA
# ==========================================

def obtener_total_compra(
    compra_id: int,
) -> Decimal:

    if not CompraGanado.objects.filter(
        pk=compra_id
    ).exists():
        raise ValidationError(
            "La compra indicada no existe."
        )

    resultado = (
        DetalleCompraGanado.objects
        .filter(compra_id=compra_id)
        .aggregate(total=Sum("precio_compra"))
    )

    return resultado["total"] or Decimal("0.00")
