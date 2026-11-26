
from datetime import date, datetime
from decimal import Decimal

import strawberry
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from comercial.models import (
    CobroVentaCabezas,
    EntregaVentaCabezas,
)
from ganado.models import MovimientoCabezasLote


@strawberry.type
class CobroHistorialCabezasV2:
    id: strawberry.ID
    fecha: date
    monto: str
    medio: str
    observacion: str


@strawberry.type
class EntregaHistorialCabezasV2:
    id: strawberry.ID
    fecha: date
    cantidad: int
    lugar: str
    observacion: str


@strawberry.type
class HistorialVentaCabezasV2:
    venta_id: strawberry.ID
    numero_venta: str
    fecha: datetime
    estado: str
    comprador: str

    cantidad_vendida: int
    total_venta: str
    observacion: str

    cobrado: str
    pendiente_cobro: str

    cantidad_entregada: int
    cantidad_pendiente_entrega: int

    cobros: list[CobroHistorialCabezasV2]
    entregas: list[EntregaHistorialCabezasV2]


@strawberry.type
class ConsultasHistorialVentaCabezasV2:

    @strawberry.field
    def historial_venta_cabezas_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
    ) -> HistorialVentaCabezasV2:

        verificar_administrador(info)

        try:
            pk = int(str(venta_id))
        except (TypeError, ValueError):
            raise ValueError(
                "El identificador de venta no es válido."
            )

        if pk <= 0:
            raise ValueError(
                "El identificador de venta no es válido."
            )

        movimiento = (
            MovimientoCabezasLote.objects
            .select_related(
                "venta",
                "venta__comprador",
                "venta__reserva",
            )
            .filter(
                venta_id=pk,
                tipo="VENTA",
            )
            .first()
        )

        if movimiento is None:
            raise ValueError(
                "No existe una venta por cantidad "
                "con ese identificador."
            )

        venta = movimiento.venta

        comprador = venta.comprador_efectivo

        nombre = (
            " ".join(
                filter(
                    None,
                    [
                        comprador.nombres,
                        comprador.apellidos,
                    ],
                )
            ).strip()
            if comprador is not None
            else "Comprador no identificado"
        )

        cobros_qs = list(
            CobroVentaCabezas.objects
            .filter(venta_id=pk)
            .order_by("fecha", "id")
        )

        entregas_qs = list(
            EntregaVentaCabezas.objects
            .filter(venta_id=pk)
            .order_by("fecha", "id")
        )

        cobrado = sum(
            (registro.monto for registro in cobros_qs),
            Decimal("0.00"),
        )

        entregada = sum(
            registro.cantidad
            for registro in entregas_qs
        )

        return HistorialVentaCabezasV2(
            venta_id=str(venta.pk),
            numero_venta=venta.numero_venta,
            fecha=venta.fecha,
            estado=venta.estado,
            comprador=nombre,

            cantidad_vendida=movimiento.cantidad,
            total_venta=str(venta.total),
            observacion=venta.observacion or "",

            cobrado=str(cobrado),
            pendiente_cobro=str(
                venta.total - cobrado
            ),

            cantidad_entregada=entregada,
            cantidad_pendiente_entrega=(
                movimiento.cantidad - entregada
            ),

            cobros=[
                CobroHistorialCabezasV2(
                    id=str(registro.pk),
                    fecha=registro.fecha,
                    monto=str(registro.monto),
                    medio=registro.medio,
                    observacion=(
                        registro.observacion or ""
                    ),
                )
                for registro in cobros_qs
            ],

            entregas=[
                EntregaHistorialCabezasV2(
                    id=str(registro.pk),
                    fecha=registro.fecha,
                    cantidad=registro.cantidad,
                    lugar=registro.lugar or "",
                    observacion=(
                        registro.observacion or ""
                    ),
                )
                for registro in entregas_qs
            ],
        )
