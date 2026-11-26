
from collections import defaultdict
from dataclasses import dataclass
from datetime import date
from decimal import Decimal

from django.db.models import Q
from django.utils import timezone

from finanzas.models import DistribucionGasto
from ganado.models import MovimientoLote


CERO = Decimal("0.00")


@dataclass(frozen=True)
class CostosLoteV2:
    directos: Decimal = CERO
    por_animal: Decimal = CERO

    @property
    def total(self) -> Decimal:
        return self.directos + self.por_animal


def calcular_costos_lote(
    lote_id: int,
    fecha_inicio: date,
    fecha_fin: date,
) -> CostosLoteV2:

    if fecha_inicio > fecha_fin:
        raise ValueError(
            "La fecha inicial supera la fecha final."
        )

    # Consultar las distribuciones originales.
    # No sumar GastoOperativo.monto porque podría
    # estar repartido entre varios destinos.

    distribuciones = list(
        DistribucionGasto.objects
        .filter(
            gasto__fecha_gasto__range=(
                fecha_inicio,
                fecha_fin,
            )
        )
        .filter(
            Q(lote_id=lote_id)
            | Q(
                lote__isnull=True,
                ganado__isnull=False,
            )
        )
        .select_related("gasto")
        .order_by("id")
    )

    directos = CERO
    por_animal = CERO

    ids_animales = {
        distribucion.ganado_id
        for distribucion in distribuciones
        if (
            distribucion.lote_id is None
            and distribucion.ganado_id is not None
        )
    }

    # Historial completo hasta el fin del período.
    # Esto evita atribuir un gasto al lote actual
    # cuando el animal estaba antes en otro.

    movimientos = (
        MovimientoLote.objects
        .filter(
            ganado_id__in=ids_animales,
            fecha_movimiento__date__lte=fecha_fin,
        )
        .order_by(
            "ganado_id",
            "fecha_movimiento",
            "id",
        )
    )

    historial = defaultdict(list)

    for movimiento in movimientos:

        fecha_movimiento = timezone.localtime(
            movimiento.fecha_movimiento
        ).date()

        # El destino representa el lote al que
        # pertenece después del movimiento.
        # En una SALIDA el destino es None.

        historial[movimiento.ganado_id].append(
            (
                fecha_movimiento,
                movimiento.lote_destino_id,
            )
        )

    def lote_del_animal_en_fecha(
        ganado_id: int,
        fecha_gasto: date,
    ):
        ultimo_lote = None

        for fecha_mov, destino_id in historial.get(
            ganado_id, []
        ):
            if fecha_mov > fecha_gasto:
                break

            ultimo_lote = destino_id

        return ultimo_lote

    # Clasificar cada distribución una sola vez.

    for distribucion in distribuciones:

        monto = distribucion.monto_asignado

        # 1. Destino explícito: lote.
        if distribucion.lote_id is not None:

            if distribucion.lote_id == lote_id:
                directos += monto

            continue

        # 2. Destino: animal específico.
        if distribucion.ganado_id is None:
            continue

        fecha_gasto = (
            distribucion.gasto.fecha_gasto
        )

        lote_historico = lote_del_animal_en_fecha(
            distribucion.ganado_id,
            fecha_gasto,
        )

        if lote_historico == lote_id:
            por_animal += monto

    return CostosLoteV2(
        directos=directos,
        por_animal=por_animal,
    )
