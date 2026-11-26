from datetime import date, datetime
from zoneinfo import ZoneInfo

import strawberry
from django.db.models import BigIntegerField, Case, Exists, F, OuterRef, Subquery, When
from django.db.models.functions import TruncDate
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from alimentacion.models import ConsumoAlimento
from autenticacion.permissions import verificar_administrador
from comercial.cobros_lote_graphql_v2 import detalles_confirmados_del_lote
from finanzas.models import CompraCabezasLote, DetalleCompraGanado
from ganado.models import (
    BajaGanado, ConversionAlimenticiaLote, Lote, MovimientoCabezasLote,
    MovimientoLote, Pesaje, PesajeGrupalLote, TratamientoGanado, TratamientoLote,
)


ZONA_BOLIVIA = ZoneInfo("America/La_Paz")


@strawberry.type
class RegistroInformeControlV2:
    id: strawberry.ID
    fecha: date
    tipo: str
    detalle: str
    valor: str
    cantidad: int
    observacion: str


@strawberry.type
class InformeControlLoteV2:
    lote_nombre: str
    lote_codigo: str
    archivado_en: datetime | None
    cantidad_inicial: int
    machos_iniciales: int
    hembras_iniciales: int
    hasta: date
    registros: list[RegistroInformeControlV2]


def _registros_del_lote_en_fecha(registros, lote_id, campo_fecha):
    movimientos = MovimientoLote.objects.filter(
        ganado_id=OuterRef("ganado_id"),
    ).annotate(dia=TruncDate("fecha_movimiento", tzinfo=ZONA_BOLIVIA))
    anteriores = movimientos.filter(dia__lte=OuterRef(campo_fecha)).order_by(
        "-fecha_movimiento", "-pk",
    )
    posteriores = movimientos.filter(dia__gt=OuterRef(campo_fecha)).order_by(
        "fecha_movimiento", "pk",
    )
    # Cuando el traslado y el registro comparten fecha, se usa el lote al cierre del día.
    return registros.annotate(lote_en_fecha=Case(
        When(Exists(anteriores), then=Subquery(anteriores.values("lote_destino_id")[:1])),
        When(Exists(posteriores), then=Subquery(posteriores.values("lote_origen_id")[:1])),
        default=F("ganado__lote_actual_id"),
        output_field=BigIntegerField(),
    )).filter(lote_en_fecha=lote_id).select_related("ganado")


@strawberry.type
class ConsultasInformeControlLoteV2:
    @strawberry.field
    def informe_control_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date | None = None,
        fecha_fin: date | None = None,
    ) -> InformeControlLoteV2:
        verificar_administrador(info)
        if not str(lote_id).isdecimal() or int(lote_id) <= 0:
            raise GraphQLError("Identificador de lote inválido.")
        lote = Lote.objects.filter(pk=int(lote_id)).first()
        if lote is None:
            raise GraphQLError("El lote no existe.")

        hoy = timezone.localdate(timezone=ZONA_BOLIVIA)
        hasta = min(fecha_fin or hoy, hoy)
        if fecha_inicio is not None and fecha_inicio > hasta:
            raise GraphQLError("Selecciona un intervalo de fechas válido.")

        registros = []

        def en_periodo(modelo, campo="fecha", **filtros):
            filtros[f"{campo}__lte"] = hasta
            if fecha_inicio is not None:
                filtros[f"{campo}__gte"] = fecha_inicio
            return modelo.objects.filter(**filtros)

        def fecha_incluida(fecha):
            return fecha <= hasta and (fecha_inicio is None or fecha >= fecha_inicio)

        def agregar(fila, tipo, dia, detalle, valor, cantidad=1, observacion=None):
            registros.append(RegistroInformeControlV2(
                id=f"{fila._meta.model_name}-{fila.pk}",
                fecha=dia,
                tipo=tipo,
                detalle=detalle,
                valor=str(valor),
                cantidad=cantidad,
                observacion=fila.observacion if observacion is None else observacion,
            ))

        for fila in en_periodo(PesajeGrupalLote, "fecha_pesaje", lote=lote):
            agregar(
                fila, "PESAJE_GRUPAL", fila.fecha_pesaje,
                f"{fila.cantidad_bovinos} bovinos pesados", fila.peso_promedio_kg,
                fila.cantidad_bovinos,
            )
        for fila in _registros_del_lote_en_fecha(
            en_periodo(Pesaje, "fecha_pesaje"), lote.pk, "fecha_pesaje",
        ):
            agregar(fila, "PESAJE_INDIVIDUAL", fila.fecha_pesaje, fila.ganado.codigo, fila.peso)
        for fila in en_periodo(ConsumoAlimento, lote=lote).select_related("alimento"):
            agregar(fila, "ALIMENTACION", fila.fecha, fila.alimento.nombre, fila.cantidad_kg)
        for fila in en_periodo(MovimientoCabezasLote, lote=lote, tipo=MovimientoCabezasLote.Tipo.BAJA):
            agregar(fila, "MORTALIDAD", fila.fecha, fila.causa, fila.cantidad)
        for fila in en_periodo(BajaGanado, lote=lote).select_related("ganado"):
            agregar(fila, "MORTALIDAD", fila.fecha, f"{fila.ganado.codigo} · {fila.causa}", 1)
        for fila in en_periodo(TratamientoLote, lote=lote):
            detalle = (
                f"{fila.medicamento} · {fila.get_tipo_display()} · "
                f"{fila.dosis} {fila.unidad} · {fila.via} · {fila.duracion_dias} días"
            )
            agregar(fila, "TRATAMIENTO", fila.fecha, detalle, 1)
        for fila in en_periodo(TratamientoGanado, lote=lote).select_related("ganado"):
            detalle = f"{fila.ganado.codigo} · {fila.producto} · {fila.dosis} {fila.get_unidad_display()}"
            agregar(fila, "TRATAMIENTO", fila.fecha, detalle, 1)
        for fila in en_periodo(ConversionAlimenticiaLote, "fecha_fin", lote=lote):
            detalle = (
                f"{fila.fecha_inicio:%d/%m/%Y} al {fila.fecha_fin:%d/%m/%Y} · "
                f"{fila.cantidad_bovinos} bovinos · {fila.peso_inicial_kg} → "
                f"{fila.peso_final_kg} kg por bovino · {fila.alimento_consumido_kg} kg consumidos"
            )
            agregar(fila, "CONVERSION", fila.fecha_fin, detalle, fila.indice_conversion)

        ventas_colectivas = MovimientoCabezasLote.objects.filter(
            lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA, venta__estado="CONFIRMADA",
        ).select_related("venta")
        for fila in ventas_colectivas:
            venta = fila.venta
            fecha = timezone.localdate(venta.fecha, ZONA_BOLIVIA)
            if fecha_incluida(fecha):
                detalle = f"Venta {venta.numero_venta} · {fila.cantidad} bovinos"
                agregar(
                    fila, "VENTA", fecha, detalle, venta.total, fila.cantidad,
                    observacion=venta.observacion,
                )
        for fila in detalles_confirmados_del_lote(lote.pk):
            venta = fila.venta
            fecha = timezone.localdate(venta.fecha, ZONA_BOLIVIA)
            if fecha_incluida(fecha):
                detalle = f"Venta {venta.numero_venta} · Bovino {fila.ganado.codigo}"
                agregar(
                    fila, "VENTA", fecha, detalle, fila.precio_venta, observacion=venta.observacion,
                )

        compras_colectivas = en_periodo(
            CompraCabezasLote, "fecha_compra", lote=lote,
        ).select_related("proveedor")
        for fila in compras_colectivas:
            detalle = f"{fila.get_tipo_display()} · {fila.cantidad} bovinos"
            if fila.proveedor is not None:
                detalle += f" · {fila.proveedor.nombre}"
            agregar(fila, "COMPRA", fila.fecha_compra, detalle, fila.total, fila.cantidad)

        compras_individuales = _registros_del_lote_en_fecha(
            en_periodo(DetalleCompraGanado, "compra__fecha_compra"),
            lote.pk, "compra__fecha_compra",
        ).select_related("compra__proveedor")
        for fila in compras_individuales:
            compra = fila.compra
            detalle = f"Compra #{compra.pk} · Bovino {fila.ganado.codigo} · {compra.proveedor.nombre}"
            agregar(
                fila, "COMPRA", compra.fecha_compra, detalle, fila.precio_compra,
                observacion=compra.observaciones,
            )

        registros.sort(key=lambda fila: (fila.fecha, fila.tipo, fila.id), reverse=True)
        return InformeControlLoteV2(
            lote_nombre=lote.nombre,
            lote_codigo=lote.codigo,
            archivado_en=lote.archivado_en,
            cantidad_inicial=lote.cantidad_inicial,
            machos_iniciales=lote.machos_iniciales,
            hembras_iniciales=lote.hembras_iniciales,
            hasta=hasta,
            registros=registros,
        )
