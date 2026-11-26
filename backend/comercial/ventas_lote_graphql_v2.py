
from datetime import date
from decimal import Decimal
from collections import defaultdict

import strawberry

from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from comercial.models import DetalleVenta
from ganado.models import Lote, MovimientoLote


# ==========================================
# BOVIMEC-V2
# VENTAS CONFIRMADAS POR LOTE
# ==========================================


@strawberry.type
class VentaAnimalLoteV2:
    id: strawberry.ID
    numero_venta: str
    fecha_registro: date
    comprador: str
    ganado_codigo: str
    ganado_nombre: str
    precio_venta: str


@strawberry.type
class ResumenVentasLoteV2:
    total_ventas: int
    animales_vendidos: int
    importe_vendido: str
    registros: list[VentaAnimalLoteV2]


def nombre_comprador(venta):
    comprador = getattr(
        venta,
        "comprador_efectivo",
        None,
    )

    if comprador is None:
        comprador = venta.comprador

    if comprador is None:
        return "Sin comprador identificado"

    nombres = getattr(comprador, "nombres", "")
    apellidos = getattr(comprador, "apellidos", "")

    nombre = f"{nombres or ''} {apellidos or ''}".strip()

    return nombre or str(comprador)


@strawberry.type
class ConsultasVentasLoteV2:

    @strawberry.field
    def ventas_confirmadas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> ResumenVentasLoteV2:

        verificar_administrador(info)

        try:
            pk_lote = int(str(lote_id))
        except (TypeError, ValueError):
            raise GraphQLError(
                "El identificador del lote no es válido."
            )

        if pk_lote <= 0:
            raise GraphQLError(
                "El identificador del lote no es válido."
            )

        if fecha_inicio > fecha_fin:
            raise GraphQLError(
                "La fecha inicial no puede superar "
                "la fecha final."
            )

        if fecha_fin > timezone.localdate():
            raise GraphQLError(
                "La fecha final no puede ser futura."
            )

        if not Lote.objects.filter(
            pk=pk_lote
        ).exists():
            raise GraphQLError(
                "El lote seleccionado no existe."
            )

        # Consultar exclusivamente ventas confirmadas.
        # No utilizar Venta.Estado porque no está
        # definido en el modelo actual.

        detalles = list(
            DetalleVenta.objects
            .filter(
                venta__estado="CONFIRMADA",
                venta__fecha__date__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            )
            .select_related(
                "venta",
                "venta__comprador",
                "ganado",
            )
            .order_by(
                "-venta__fecha",
                "-id",
            )
        )

        if not detalles:
            return ResumenVentasLoteV2(
                total_ventas=0,
                animales_vendidos=0,
                importe_vendido="0.00",
                registros=[],
            )

        # Los animales vendidos salen del lote.
        # Por eso se busca el lote de origen
        # en los movimientos históricos.

        ids_animales = {
            detalle.ganado_id
            for detalle in detalles
        }

        motivos = {
            f"Salida por venta {detalle.venta.numero_venta}"
            for detalle in detalles
        }

        movimientos = (
            MovimientoLote.objects
            .filter(
                ganado_id__in=ids_animales,
                tipo_movimiento="SALIDA",
                motivo__in=motivos,
            )
            .values(
                "ganado_id",
                "motivo",
                "lote_origen_id",
            )
        )

        historial = defaultdict(list)

        for movimiento in movimientos:
            clave = (
                movimiento["ganado_id"],
                movimiento["motivo"],
            )

            historial[clave].append(
                movimiento["lote_origen_id"]
            )

        registros = []
        ventas_identificadas = set()
        total = Decimal("0.00")

        for detalle in detalles:
            venta = detalle.venta

            motivo = (
                f"Salida por venta {venta.numero_venta}"
            )

            clave = (
                detalle.ganado_id,
                motivo,
            )

            lotes_origen = historial.get(
                clave,
                [],
            )

            # No atribuir ventas a un lote
            # cuando falta información histórica
            # o existen múltiples coincidencias.

            if len(lotes_origen) != 1:
                continue

            if lotes_origen[0] != pk_lote:
                continue

            animal = detalle.ganado

            registros.append(
                VentaAnimalLoteV2(
                    id=str(detalle.pk),
                    numero_venta=str(
                        venta.numero_venta
                    ),
                    fecha_registro=(
                        timezone.localtime(
                            venta.fecha
                        ).date()
                    ),
                    comprador=nombre_comprador(
                        venta
                    ),
                    ganado_codigo=animal.codigo,
                    ganado_nombre=(
                        animal.nombre_identificador
                        or ""
                    ),
                    precio_venta=(
                        f"{detalle.precio_venta:.2f}"
                    ),
                )
            )

            ventas_identificadas.add(
                venta.pk
            )

            total += detalle.precio_venta

        return ResumenVentasLoteV2(
            total_ventas=len(
                ventas_identificadas
            ),
            animales_vendidos=len(
                registros
            ),
            importe_vendido=f"{total:.2f}",
            registros=registros,
        )
