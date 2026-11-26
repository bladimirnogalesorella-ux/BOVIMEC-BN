
from datetime import date
from decimal import Decimal

import strawberry

from django.db.models import Count, OuterRef, Subquery, Sum
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from ganado.models import (
    Ganado,
    Lote,
    Pesaje,
    BajaGanado,
    TratamientoGanado,
)
from alimentacion.models import ConsumoAlimento


@strawberry.type
class ConsumoPorAlimentoReporteV2:
    nombre: str
    cantidad_kg: str
    movimientos: int


@strawberry.type
class TratamientoPorTipoReporteV2:
    tipo: str
    cantidad: int


@strawberry.type
class ReporteOperativoLoteV2:
    lote_codigo: str
    lote_nombre: str

    animales_actuales: int
    disponibles: int
    reservados: int
    no_disponibles: int

    animales_con_peso: int
    promedio_ultimo_peso_kg: str | None

    consumo_periodo_kg: str
    movimientos_alimentacion: int
    bajas_periodo: int
    tratamientos_periodo: int
    vacunas_periodo: int

    consumos_por_alimento: list[ConsumoPorAlimentoReporteV2]
    tratamientos_por_tipo: list[TratamientoPorTipoReporteV2]


@strawberry.type
class ConsultasReportesV2:

    @strawberry.field
    def reporte_operativo_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> ReporteOperativoLoteV2:

        verificar_administrador(info)

        try:
            pk_lote = int(str(lote_id))
        except (TypeError, ValueError):
            raise GraphQLError("ID de lote no válido.")

        if pk_lote <= 0:
            raise GraphQLError("ID de lote no válido.")

        if fecha_inicio > fecha_fin:
            raise GraphQLError(
                "La fecha inicial no puede superar la final."
            )

        if fecha_fin > timezone.localdate():
            raise GraphQLError(
                "No se permiten fechas futuras."
            )

        lote = Lote.objects.filter(
            pk=pk_lote
        ).first()

        if lote is None:
            raise GraphQLError("El lote no existe.")

        # Animales que actualmente pertenecen al lote.
        # Estos indicadores son actuales, no históricos.

        animales = Ganado.objects.filter(
            lote_actual_id=pk_lote
        )

        total_animales = animales.count()

        disponibles = animales.filter(
            estado='DISPONIBLE'
        ).count()

        reservados = animales.filter(
            estado='RESERVADO'
        ).count()

        no_disponibles = animales.filter(
            estado='NO_DISPONIBLE'
        ).count()

        # Último pesaje conocido de cada animal actual.
        # No se suman todos los pesajes históricos.

        ultimo_pesaje = (
            Pesaje.objects
            .filter(ganado_id=OuterRef("pk"))
            .order_by("-fecha_pesaje", "-id")
            .values("peso")[:1]
        )

        animales_pesados = list(
            animales.annotate(
                ultimo_peso=Subquery(ultimo_pesaje)
            ).values_list("ultimo_peso", flat=True)
        )

        pesos = [
            peso
            for peso in animales_pesados
            if peso is not None
        ]

        promedio_peso = None

        if pesos:
            promedio = sum(
                pesos,
                Decimal("0.00"),
            ) / Decimal(len(pesos))

            promedio_peso = f"{promedio:.2f}"

        # Consumo real en el período seleccionado.

        consumos = ConsumoAlimento.objects.filter(
            lote_id=pk_lote,
            fecha__range=(fecha_inicio, fecha_fin),
        )

        consumo_total = (
            consumos.aggregate(
                total=Sum("cantidad_kg")
            )["total"]
            or Decimal("0.00")
        )

        movimientos_alimentacion = consumos.count()

        consumo_agrupado = (
            consumos
            .values("alimento__nombre")
            .annotate(
                total=Sum("cantidad_kg"),
                cantidad=Count("id"),
            )
            .order_by("alimento__nombre")
        )

        detalle_consumos = [
            ConsumoPorAlimentoReporteV2(
                nombre=registro["alimento__nombre"],
                cantidad_kg=f"{registro['total']:.2f}",
                movimientos=registro["cantidad"],
            )
            for registro in consumo_agrupado
        ]

        # Bajas históricas del lote en el período.

        bajas_total = BajaGanado.objects.filter(
            lote_id=pk_lote,
            fecha__range=(fecha_inicio, fecha_fin),
        ).count()

        # Tratamientos registrados en el período.

        tratamientos = TratamientoGanado.objects.filter(
            lote_id=pk_lote,
            fecha__range=(fecha_inicio, fecha_fin),
        )

        tratamientos_total = tratamientos.count()

        vacunas_total = tratamientos.filter(
            tipo=TratamientoGanado.Tipo.VACUNA
        ).count()

        tipos_tratamiento = (
            tratamientos
            .values("tipo")
            .annotate(cantidad=Count("id"))
            .order_by("tipo")
        )

        detalle_tratamientos = [
            TratamientoPorTipoReporteV2(
                tipo=registro["tipo"],
                cantidad=registro["cantidad"],
            )
            for registro in tipos_tratamiento
        ]

        return ReporteOperativoLoteV2(
            lote_codigo=lote.codigo,
            lote_nombre=lote.nombre,
            animales_actuales=total_animales,
            disponibles=disponibles,
            reservados=reservados,
            no_disponibles=no_disponibles,
            animales_con_peso=len(pesos),
            promedio_ultimo_peso_kg=promedio_peso,
            consumo_periodo_kg=f"{consumo_total:.2f}",
            movimientos_alimentacion=movimientos_alimentacion,
            bajas_periodo=bajas_total,
            tratamientos_periodo=tratamientos_total,
            vacunas_periodo=vacunas_total,
            consumos_por_alimento=detalle_consumos,
            tratamientos_por_tipo=detalle_tratamientos,
        )
