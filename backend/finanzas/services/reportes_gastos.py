
from calendar import monthrange
from dataclasses import dataclass
from datetime import date
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db.models import Count, Sum

from finanzas.modelos_gastos import (
    GastoOperativo,
    DistribucionGasto,
)


# ==========================================
# ESTRUCTURAS DEL REPORTE
# ==========================================

@dataclass(frozen=True)
class ResumenCategoria:
    categoria_id: int
    categoria_nombre: str
    cantidad_gastos: int
    monto_total: Decimal


@dataclass(frozen=True)
class ResumenGastosMensual:
    anio: int
    mes: int
    cantidad_gastos: int
    monto_total: Decimal
    monto_asignado: Decimal
    monto_sin_asignar: Decimal
    categorias: list[ResumenCategoria]


# ==========================================
# VALIDAR PERÍODO
# ==========================================

def validar_periodo(
    anio: int,
    mes: int,
) -> tuple[date, date]:

    if (
        isinstance(anio, bool)
        or not isinstance(anio, int)
        or anio < 1
        or anio > 9999
    ):
        raise ValidationError(
            "El año indicado no es válido."
        )

    if (
        isinstance(mes, bool)
        or not isinstance(mes, int)
        or mes < 1
        or mes > 12
    ):
        raise ValidationError(
            "El mes debe estar entre 1 y 12."
        )

    ultimo_dia = monthrange(anio, mes)[1]

    inicio = date(anio, mes, 1)
    fin = date(anio, mes, ultimo_dia)

    return inicio, fin


# ==========================================
# CALCULAR REPORTE MENSUAL
# ==========================================

def obtener_resumen_gastos_mensual(
    *,
    anio: int,
    mes: int,
) -> ResumenGastosMensual:

    fecha_inicio, fecha_fin = validar_periodo(
        anio,
        mes,
    )

    # --------------------------------------
    # GASTOS DEL MES
    # --------------------------------------

    gastos = GastoOperativo.objects.filter(
        fecha_gasto__range=(
            fecha_inicio,
            fecha_fin,
        )
    )

    resumen_gastos = gastos.aggregate(
        cantidad=Count("id"),
        total=Sum("monto"),
    )

    cantidad_gastos = (
        resumen_gastos["cantidad"] or 0
    )

    monto_total = (
        resumen_gastos["total"]
        or Decimal("0.00")
    )

    # --------------------------------------
    # DINERO DISTRIBUIDO
    # --------------------------------------
    # Consultamos las distribuciones aparte
    # para no multiplicar el monto original
    # de los gastos mediante joins.
    # --------------------------------------

    distribuciones = (
        DistribucionGasto.objects.filter(
            gasto__fecha_gasto__range=(
                fecha_inicio,
                fecha_fin,
            )
        )
    )

    resultado_distribuciones = (
        distribuciones.aggregate(
            total=Sum("monto_asignado")
        )
    )

    monto_asignado = (
        resultado_distribuciones["total"]
        or Decimal("0.00")
    )

    monto_sin_asignar = (
        monto_total - monto_asignado
    )

    # --------------------------------------
    # GASTOS POR CATEGORÍA
    # --------------------------------------

    agrupados = (
        gastos
        .order_by()
        .values(
            "categoria_id",
            "categoria__nombre",
        )
        .annotate(
            cantidad=Count("id"),
            total=Sum("monto"),
        )
        .order_by(
            "categoria__nombre",
            "categoria_id",
        )
    )

    categorias = [
        ResumenCategoria(
            categoria_id=fila["categoria_id"],
            categoria_nombre=(
                fila["categoria__nombre"]
            ),
            cantidad_gastos=fila["cantidad"],
            monto_total=(
                fila["total"]
                or Decimal("0.00")
            ),
        )
        for fila in agrupados
    ]

    # --------------------------------------
    # RETORNAR REPORTE
    # --------------------------------------

    return ResumenGastosMensual(
        anio=anio,
        mes=mes,
        cantidad_gastos=cantidad_gastos,
        monto_total=monto_total,
        monto_asignado=monto_asignado,
        monto_sin_asignar=monto_sin_asignar,
        categorias=categorias,
    )
