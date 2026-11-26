
from datetime import date
from decimal import Decimal

import strawberry

from django.db.models import Q, Sum
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador

from ganado.models import (
    Ganado,
    Lote,
    Pesaje,
    MovimientoLote,
)
from alimentacion.models import ConsumoAlimento


@strawberry.type
class ConversionLoteV2Type:
    consumo_kg: str
    ganancia_kg: str | None
    indice_conversion: str | None
    animales_lote: int
    animales_con_pesajes: int
    movimientos_detectados: int
    mensaje: str


def crear_resultado(
    consumo,
    animales,
    completos=0,
    movimientos=0,
    ganancia=None,
    indice=None,
    mensaje="",
):
    return ConversionLoteV2Type(
        consumo_kg=f"{consumo:.2f}",
        ganancia_kg=(
            f"{ganancia:.2f}"
            if ganancia is not None
            else None
        ),
        indice_conversion=(
            f"{indice:.2f}"
            if indice is not None
            else None
        ),
        animales_lote=animales,
        animales_con_pesajes=completos,
        movimientos_detectados=movimientos,
        mensaje=mensaje,
    )


@strawberry.type
class ConsultasConversionV2:

    @strawberry.field
    def conversion_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> ConversionLoteV2Type:

        verificar_administrador(info)

        try:
            pk_lote = int(str(lote_id))
        except (TypeError, ValueError):
            raise GraphQLError("ID de lote no válido.")

        if pk_lote <= 0:
            raise GraphQLError("ID de lote no válido.")

        if fecha_inicio >= fecha_fin:
            raise GraphQLError(
                "La fecha inicial debe ser anterior a la final."
            )

        if fecha_fin > timezone.localdate():
            raise GraphQLError(
                "La fecha final no puede ser futura."
            )

        if not Lote.objects.filter(pk=pk_lote).exists():
            raise GraphQLError("El lote no existe.")

        # CONSUMO EN EL INTERVALO DE PESAJE:
        # > inicio y <= fin.
        # Solo se suman consumos efectivamente registrados.

        consumo = (
            ConsumoAlimento.objects
            .filter(
                lote_id=pk_lote,
                fecha__gt=fecha_inicio,
                fecha__lte=fecha_fin,
            )
            .aggregate(total=Sum("cantidad_kg"))["total"]
            or Decimal("0.00")
        )

        animales = list(
            Ganado.objects
            .filter(lote_actual_id=pk_lote)
            .order_by("id")
        )

        cantidad_animales = len(animales)

        # Si hubo movimientos de entrada/salida desde el
        # inicio del período, no podemos asegurar que el
        # grupo actual sea el mismo grupo histórico.
        #
        # Se incluyen movimientos posteriores a fecha_fin
        # para evitar reconstruir erróneamente el pasado.

        movimientos = (
            MovimientoLote.objects
            .filter(
                fecha_movimiento__date__gte=fecha_inicio
            )
            .filter(
                Q(lote_origen_id=pk_lote)
                | Q(lote_destino_id=pk_lote)
            )
            .count()
        )

        if movimientos:
            return crear_resultado(
                consumo=consumo,
                animales=cantidad_animales,
                movimientos=movimientos,
                mensaje=(
                    "Hay entradas o salidas de ganado "
                    "desde la fecha inicial. "
                    "No es posible asegurar que los "
                    "pesajes correspondan al mismo grupo."
                ),
            )

        if not animales:
            return crear_resultado(
                consumo=consumo,
                animales=0,
                mensaje=(
                    "El lote no tiene animales actuales "
                    "para calcular la conversión."
                ),
            )

        ids = [animal.pk for animal in animales]

        # Para comparar períodos equivalentes se requieren
        # pesajes al inicio y al final de todos los animales.

        registros = (
            Pesaje.objects
            .filter(
                ganado_id__in=ids,
                fecha_pesaje__in=[
                    fecha_inicio,
                    fecha_fin,
                ],
            )
            .order_by("fecha_pesaje", "id")
        )

        pesos = {}

        for registro in registros:
            # Si hay varios pesajes del mismo animal
            # el mismo día, se utiliza el último ID.
            pesos[
                (registro.ganado_id, registro.fecha_pesaje)
            ] = registro.peso

        ganancia_total = Decimal("0.00")
        completos = 0

        for animal in animales:
            inicial = pesos.get(
                (animal.pk, fecha_inicio)
            )
            final = pesos.get(
                (animal.pk, fecha_fin)
            )

            if inicial is None or final is None:
                continue

            completos += 1
            ganancia_total += final - inicial

        if completos != cantidad_animales:
            return crear_resultado(
                consumo=consumo,
                animales=cantidad_animales,
                completos=completos,
                mensaje=(
                    "Faltan pesajes iniciales o finales. "
                    "Todos los animales deben tener peso "
                    "registrado en ambas fechas para "
                    "calcular el indicador del lote."
                ),
            )

        if ganancia_total <= 0:
            return crear_resultado(
                consumo=consumo,
                animales=cantidad_animales,
                completos=completos,
                ganancia=ganancia_total,
                mensaje=(
                    "No se registró una ganancia positiva "
                    "de peso durante el período."
                ),
            )

        if consumo <= 0:
            return crear_resultado(
                consumo=consumo,
                animales=cantidad_animales,
                completos=completos,
                ganancia=ganancia_total,
                mensaje=(
                    "Hay ganancia de peso, pero no hay "
                    "consumos de alimento registrados "
                    "en el intervalo."
                ),
            )

        indice = consumo / ganancia_total

        return crear_resultado(
            consumo=consumo,
            animales=cantidad_animales,
            completos=completos,
            ganancia=ganancia_total,
            indice=indice,
            mensaje=(
                "Índice calculado con los consumos "
                "registrados y pesajes comparables. "
                "No incluye alimentos que no hayan "
                "sido registrados en el sistema."
            ),
        )
