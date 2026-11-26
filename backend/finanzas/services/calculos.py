
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from typing import Iterable

CENTAVOS = Decimal("0.01")


def convertir_importe(valor: Decimal | str | int) -> Decimal:
    """Convierte un importe a bolivianos con dos decimales."""

    if isinstance(valor, (bool, float)):
        raise ValueError("Utiliza Decimal, texto o entero.")

    try:
        importe = Decimal(str(valor))
    except (InvalidOperation, ValueError, TypeError):
        raise ValueError("El importe no es válido.") from None

    if not importe.is_finite():
        raise ValueError("El importe debe ser finito.")

    return importe.quantize(
        CENTAVOS,
        rounding=ROUND_HALF_UP,
    )


def importe_no_negativo(
    valor: Decimal | str | int,
) -> Decimal:
    importe = convertir_importe(valor)

    if importe < 0:
        raise ValueError("El importe no puede ser negativo.")

    return importe


def sumar_importes(
    valores: Iterable[Decimal | str | int],
) -> Decimal:
    total = Decimal("0.00")

    for valor in valores:
        total += importe_no_negativo(valor)

    return total


def calcular_resultado_venta(
    precio_venta: Decimal | str | int,
    costo_adquisicion: Decimal | str | int,
    gastos_asignados: Decimal | str | int,
) -> Decimal:
    """
    Ganancia o pérdida de los animales vendidos.

    Los costos deben corresponder únicamente
    a los animales incluidos en la venta.
    """
    ingreso = importe_no_negativo(precio_venta)
    adquisicion = importe_no_negativo(costo_adquisicion)
    gastos = importe_no_negativo(gastos_asignados)

    return ingreso - adquisicion - gastos


def calcular_flujo_mensual(
    ingresos_cobrados: Decimal | str | int,
    egresos_pagados: Decimal | str | int,
) -> Decimal:
    """
    Saldo de caja de un mes.

    No representa automáticamente la ganancia
    contable ni la rentabilidad del ganado.
    """
    ingresos = importe_no_negativo(ingresos_cobrados)
    egresos = importe_no_negativo(egresos_pagados)

    return ingresos - egresos
