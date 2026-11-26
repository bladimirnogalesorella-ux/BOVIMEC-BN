
from collections import defaultdict
from datetime import date
from decimal import Decimal, InvalidOperation

import strawberry

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.db.models import Sum
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from comercial.cobros_entregas_cabezas_graphql_v2 import ZONA_HORARIA_BOLIVIA
from comercial.models import (
    Venta,
    DetalleVenta,
    CobroDetalleVenta,
    CobroVentaCabezas,
)
from ganado.models import Lote, MovimientoCabezasLote, MovimientoLote


@strawberry.type
class VentaCobroLoteV2:
    detalle_id: strawberry.ID
    numero_venta: str
    fecha_venta: date
    ganado_codigo: str
    ganado_nombre: str
    precio_venta: str
    cobrado: str
    pendiente: str


@strawberry.type
class CobroRegistradoLoteV2:
    id: strawberry.ID
    fecha: date
    numero_venta: str
    ganado_codigo: str
    monto: str
    medio: str
    observacion: str


@strawberry.type
class VentaColectivaCobroLoteV2:
    venta_id: strawberry.ID
    numero_venta: str
    fecha_venta: date
    cantidad: int
    pendiente: str


@strawberry.type
class ResumenIngresosLoteV2:
    total_vendido: str
    vendido_periodo: str
    cobrado_acumulado: str
    pendiente_actual: str
    cobrado_periodo: str
    ventas: list[VentaCobroLoteV2]
    cobros: list[CobroRegistradoLoteV2]
    ventas_colectivas: list[VentaColectivaCobroLoteV2]
    cobros_colectivos: list[CobroRegistradoLoteV2]


@strawberry.type
class ResultadoCobroLoteV2:
    exito: bool
    mensaje: str


def validar_id(valor):
    try:
        pk = int(str(valor))
    except (ValueError, TypeError):
        raise ValueError("Identificador no válido.")

    if pk <= 0:
        raise ValueError("Identificador no válido.")

    return pk


def fallo(mensaje):
    return ResultadoCobroLoteV2(
        exito=False,
        mensaje=str(mensaje),
    )


def detalles_confirmados_del_lote(lote_id):
    """
    Determina el lote de origen usando la salida
    histórica asociada a cada venta confirmada.

    No utiliza ganado.lote_actual porque los animales
    vendidos ya fueron retirados del lote.
    """
    detalles = list(
        DetalleVenta.objects
        .filter(venta__estado="CONFIRMADA")
        .select_related("venta", "ganado")
        .order_by("-venta__fecha", "-id")
    )

    if not detalles:
        return []

    ids_animales = {
        detalle.ganado_id for detalle in detalles
    }

    motivos = {
        f"Salida por venta {detalle.venta.numero_venta}"
        for detalle in detalles
    }

    salidas = (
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

    for salida in salidas:
        clave = (
            salida["ganado_id"],
            salida["motivo"],
        )

        historial[clave].append(
            salida["lote_origen_id"]
        )

    resultado = []

    for detalle in detalles:
        clave = (
            detalle.ganado_id,
            f"Salida por venta {detalle.venta.numero_venta}",
        )

        origenes = historial.get(clave, [])

        # No atribuir importes cuando hay movimientos
        # faltantes o ambiguos.
        if (
            len(origenes) == 1
            and origenes[0] == lote_id
        ):
            resultado.append(detalle)

    return resultado


@strawberry.type
class ConsultasCobrosLoteV2:

    @strawberry.field
    def resumen_ingresos_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> ResumenIngresosLoteV2:

        verificar_administrador(info)

        try:
            pk_lote = validar_id(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if fecha_inicio > fecha_fin:
            raise GraphQLError(
                "El intervalo de fechas es inválido."
            )

        if fecha_fin > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA):
            raise GraphQLError(
                "No se permiten fechas futuras."
            )

        if not Lote.objects.filter(pk=pk_lote).exists():
            raise GraphQLError("El lote no existe.")

        detalles = detalles_confirmados_del_lote(pk_lote)

        ids = [detalle.pk for detalle in detalles]

        totales = dict(
            CobroDetalleVenta.objects
            .filter(detalle_venta_id__in=ids)
            .values("detalle_venta_id")
            .annotate(total=Sum("monto"))
            .values_list("detalle_venta_id", "total")
        )

        vendido = Decimal("0.00")
        vendido_periodo = Decimal("0.00")
        cobrado = Decimal("0.00")
        ventas = []

        for detalle in detalles:
            recibido = (
                totales.get(detalle.pk)
                or Decimal("0.00")
            )

            saldo = detalle.precio_venta - recibido
            fecha_venta = timezone.localdate(detalle.venta.fecha, ZONA_HORARIA_BOLIVIA)

            vendido += detalle.precio_venta
            if fecha_inicio <= fecha_venta <= fecha_fin:
                vendido_periodo += detalle.precio_venta
            cobrado += recibido

            ventas.append(
                VentaCobroLoteV2(
                    detalle_id=str(detalle.pk),
                    numero_venta=detalle.venta.numero_venta,
                    fecha_venta=fecha_venta,
                    ganado_codigo=detalle.ganado.codigo,
                    ganado_nombre=(
                        detalle.ganado.nombre_identificador
                    ),
                    precio_venta=(
                        f"{detalle.precio_venta:.2f}"
                    ),
                    cobrado=f"{recibido:.2f}",
                    pendiente=f"{saldo:.2f}",
                )
            )

        pagos = list(
            CobroDetalleVenta.objects
            .filter(
                detalle_venta_id__in=ids,
                fecha_cobro__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            )
            .select_related(
                "detalle_venta",
                "detalle_venta__venta",
                "detalle_venta__ganado",
            )
            .order_by("-fecha_cobro", "-id")
        )

        cobrado_periodo = sum(
            (pago.monto for pago in pagos),
            Decimal("0.00"),
        )

        historial_cobros = [
            CobroRegistradoLoteV2(
                id=str(pago.pk),
                fecha=pago.fecha_cobro,
                numero_venta=(
                    pago.detalle_venta.venta.numero_venta
                ),
                ganado_codigo=(
                    pago.detalle_venta.ganado.codigo
                ),
                monto=f"{pago.monto:.2f}",
                medio=pago.medio,
                observacion=pago.observacion or "",
            )
            for pago in pagos
        ]

        movimientos = list(MovimientoCabezasLote.objects.filter(
            lote_id=pk_lote,
            tipo=MovimientoCabezasLote.Tipo.VENTA,
            venta__estado="CONFIRMADA",
        ).select_related("venta").order_by("-venta__fecha", "-pk"))
        pagos_colectivos = CobroVentaCabezas.objects.filter(
            venta_id__in=[movimiento.venta_id for movimiento in movimientos],
        )
        totales_colectivos = dict(
            pagos_colectivos.values("venta_id")
            .annotate(total=Sum("monto"))
            .values_list("venta_id", "total")
        )

        ventas_colectivas = []
        for movimiento in movimientos:
            venta = movimiento.venta
            fecha_venta = timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA)
            recibido = totales_colectivos.get(venta.pk, Decimal("0.00"))
            vendido += venta.total
            if fecha_inicio <= fecha_venta <= fecha_fin:
                vendido_periodo += venta.total
            cobrado += recibido
            ventas_colectivas.append(VentaColectivaCobroLoteV2(
                venta_id=str(venta.pk),
                numero_venta=venta.numero_venta,
                fecha_venta=fecha_venta,
                cantidad=movimiento.cantidad,
                pendiente=f"{venta.total - recibido:.2f}",
            ))

        historial_colectivo = []
        for pago in pagos_colectivos.filter(
            fecha__range=(fecha_inicio, fecha_fin),
        ).select_related("venta"):
            cobrado_periodo += pago.monto
            historial_colectivo.append(CobroRegistradoLoteV2(
                id=str(pago.pk),
                fecha=pago.fecha,
                numero_venta=pago.venta.numero_venta,
                ganado_codigo="",
                monto=f"{pago.monto:.2f}",
                medio=pago.medio,
                observacion=pago.observacion,
            ))

        return ResumenIngresosLoteV2(
            total_vendido=f"{vendido:.2f}",
            vendido_periodo=f"{vendido_periodo:.2f}",
            cobrado_acumulado=f"{cobrado:.2f}",
            pendiente_actual=f"{vendido - cobrado:.2f}",
            cobrado_periodo=f"{cobrado_periodo:.2f}",
            ventas=ventas,
            cobros=historial_cobros,
            ventas_colectivas=ventas_colectivas,
            cobros_colectivos=historial_colectivo,
        )


@strawberry.type
class MutacionesCobrosLoteV2:

    @strawberry.mutation
    def registrar_cobro_detalle_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        detalle_id: strawberry.ID,
        fecha: date,
        monto: str,
        medio: str,
        observacion: str = "",
    ) -> ResultadoCobroLoteV2:

        usuario = verificar_administrador(info)

        try:
            pk_lote = validar_id(lote_id)
            pk_detalle = validar_id(detalle_id)
        except ValueError as error:
            return fallo(error)

        medio = medio.strip().upper()
        observacion = observacion.strip()

        if medio not in CobroDetalleVenta.Medio.values:
            return fallo("El medio de pago no es válido.")

        if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA):
            return fallo(
                "La fecha de cobro no puede ser futura."
            )

        try:
            importe = Decimal(monto)
        except (InvalidOperation, TypeError, ValueError):
            return fallo("El monto no es válido.")

        if (
            not importe.is_finite()
            or importe <= 0
            or importe.as_tuple().exponent < -2
            or importe >= Decimal("1000000000000")
        ):
            return fallo(
                "Introduce un monto positivo "
                "con máximo dos decimales."
            )

        try:
            with transaction.atomic():

                if not Lote.objects.filter(
                    pk=pk_lote
                ).exists():
                    return fallo("El lote no existe.")

                detalle = (
                    DetalleVenta.objects
                    .filter(pk=pk_detalle)
                    .first()
                )

                if detalle is None:
                    return fallo(
                        "El detalle de venta no existe."
                    )

                # Bloquear la venta para evitar que dos
                # cobros concurrentes excedan su saldo.

                venta = (
                    Venta.objects
                    .select_for_update()
                    .filter(pk=detalle.venta_id)
                    .first()
                )

                if (
                    venta is None
                    or venta.estado != "CONFIRMADA"
                ):
                    return fallo(
                        "Solo pueden cobrarse ventas confirmadas."
                    )

                if fecha < timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA):
                    return fallo(
                        "El cobro no puede ser anterior "
                        "a la venta registrada."
                    )

                # Verificar lote de origen de esta venta.

                motivo = (
                    f"Salida por venta {venta.numero_venta}"
                )

                salidas = list(
                    MovimientoLote.objects
                    .filter(
                        ganado_id=detalle.ganado_id,
                        tipo_movimiento="SALIDA",
                        motivo=motivo,
                    )
                    .values_list(
                        "lote_origen_id",
                        flat=True,
                    )
                )

                if (
                    len(salidas) != 1
                    or salidas[0] != pk_lote
                ):
                    return fallo(
                        "No se pudo verificar el lote "
                        "de origen de esta venta."
                    )

                pagado = (
                    CobroDetalleVenta.objects
                    .filter(detalle_venta_id=pk_detalle)
                    .aggregate(total=Sum("monto"))["total"]
                    or Decimal("0.00")
                )

                saldo = detalle.precio_venta - pagado

                if importe > saldo:
                    return fallo(
                        f"El cobro supera el saldo de "
                        f"Bs {saldo:.2f}."
                    )

                cobro = CobroDetalleVenta(
                    detalle_venta=detalle,
                    fecha_cobro=fecha,
                    monto=importe,
                    medio=medio,
                    observacion=observacion,
                    registrado_por=usuario,
                )

                cobro.full_clean()
                cobro.save()

        except (ValidationError, IntegrityError) as error:
            return fallo(
                f"No se pudo registrar el cobro: {error}"
            )

        return ResultadoCobroLoteV2(
            exito=True,
            mensaje="Cobro registrado correctamente.",
        )
