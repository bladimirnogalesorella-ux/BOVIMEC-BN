
import calendar
from datetime import date
from decimal import Decimal

import strawberry

from django.db.models import Sum
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
)
from finanzas.costos_lote_v2 import calcular_costos_lote
from ganado.models import Lote


CERO = Decimal("0.00")


@strawberry.type
class ComprasCabezasMesV2Tipo:
    mes: str
    operaciones: int
    cantidad: int
    total: str


@strawberry.type
class ResumenCostosMensualV2Tipo:
    mes: str
    compras_colectivas: str
    gastos_operativos: str
    gastos_directos: str
    gastos_animales: str
    gastos_reclasificados: str


def validar_consulta(
    lote_id: strawberry.ID,
    fecha_inicio: date,
    fecha_fin: date,
) -> int:
    try:
        pk = int(str(lote_id))
        if pk <= 0:
            raise ValueError
    except (TypeError, ValueError):
        raise GraphQLError(
            "ID de lote inválido."
        )

    if fecha_inicio > fecha_fin:
        raise GraphQLError(
            "El rango de fechas es inválido."
        )

    if (fecha_fin - fecha_inicio).days > 400:
        raise GraphQLError(
            "El período no puede superar 400 días."
        )

    if not Lote.objects.filter(pk=pk).exists():
        raise GraphQLError(
            "El lote no existe."
        )

    return pk


def formato(valor: Decimal) -> str:
    return f"{valor:.2f}"


def recorrer_meses(inicio: date, fin: date):
    anio = inicio.year
    mes = inicio.month

    while (anio, mes) <= (fin.year, fin.month):
        ultimo_dia = calendar.monthrange(anio, mes)[1]

        primer_dia = max(
            inicio,
            date(anio, mes, 1),
        )

        fecha_final = min(
            fin,
            date(anio, mes, ultimo_dia),
        )

        yield (
            f"{anio}-{mes:02d}",
            primer_dia,
            fecha_final,
        )

        if mes == 12:
            anio += 1
            mes = 1
        else:
            mes += 1


@strawberry.type
class ConsultasComprasCabezasMensualesV2:

    # Consulta original conservada.
    @strawberry.field
    def compras_cabezas_resumen_mensual_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> list[ComprasCabezasMesV2Tipo]:

        verificar_administrador(info)

        pk = validar_consulta(
            lote_id,
            fecha_inicio,
            fecha_fin,
        )

        compras = (
            CompraCabezasLote.objects
            .filter(
                lote_id=pk,
                fecha_compra__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            )
            .values_list(
                "fecha_compra",
                "cantidad",
                "precio_unitario",
            )
        )

        acumulados = {}

        for fecha, cantidad, precio in compras:
            mes = fecha.strftime("%Y-%m")

            fila = acumulados.setdefault(
                mes,
                {
                    "operaciones": 0,
                    "cantidad": 0,
                    "total": CERO,
                },
            )

            fila["operaciones"] += 1
            fila["cantidad"] += cantidad
            fila["total"] += cantidad * precio

        return [
            ComprasCabezasMesV2Tipo(
                mes=mes,
                operaciones=registro["operaciones"],
                cantidad=registro["cantidad"],
                total=str(registro["total"]),
            )
            for mes, registro in sorted(
                acumulados.items()
            )
        ]

    # Nueva consulta mensual.
    @strawberry.field
    def resumen_costos_mensual_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> list[ResumenCostosMensualV2Tipo]:

        verificar_administrador(info)

        pk = validar_consulta(
            lote_id,
            fecha_inicio,
            fecha_fin,
        )

        # Una compra reclasificada conserva
        # su gasto original como referencia.
        # Nunca debe sumarse nuevamente
        # como gasto operativo.
        ids_reclasificados = list(
            CompraCabezasLote.objects
            .filter(
                gasto_origen_id__isnull=False,
            )
            .values_list(
                "gasto_origen_id",
                flat=True,
            )
        )

        resultado = []

        for mes, inicio, fin in recorrer_meses(
            fecha_inicio,
            fecha_fin,
        ):
            compras = CompraCabezasLote.objects.filter(
                lote_id=pk,
                fecha_compra__range=(inicio, fin),
            )

            total_compras = sum(
                (compra.total for compra in compras),
                CERO,
            )

            costos = calcular_costos_lote(
                lote_id=pk,
                fecha_inicio=inicio,
                fecha_fin=fin,
            )

            distribuciones = (
                DistribucionGasto.objects
                .filter(
                    lote_id=pk,
                    gasto_id__in=ids_reclasificados,
                    gasto__fecha_gasto__range=(
                        inicio,
                        fin,
                    ),
                )
            )

            reclasificado = (
                distribuciones.aggregate(
                    total=Sum("monto_asignado")
                )["total"]
                or CERO
            )

            # La distribución reclasificada
            # tiene como destino el lote.
            directos = (
                costos.directos - reclasificado
            )

            animales = costos.por_animal

            if directos < CERO or animales < CERO:
                raise GraphQLError(
                    "Inconsistencia en los gastos "
                    f"del lote para el mes {mes}."
                )

            operativos = directos + animales

            resultado.append(
                ResumenCostosMensualV2Tipo(
                    mes=mes,
                    compras_colectivas=formato(
                        total_compras
                    ),
                    gastos_operativos=formato(
                        operativos
                    ),
                    gastos_directos=formato(
                        directos
                    ),
                    gastos_animales=formato(
                        animales
                    ),
                    gastos_reclasificados=formato(
                        reclasificado
                    ),
                )
            )

        return resultado
