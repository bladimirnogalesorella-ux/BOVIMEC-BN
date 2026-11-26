from datetime import date
from decimal import Decimal, InvalidOperation
from zoneinfo import ZoneInfo

import strawberry

from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Sum
from django.utils import timezone

from strawberry.types import Info

from autenticacion.permissions import verificar_administrador

from comercial.models import (
    CobroVentaCabezas,
    EntregaProgramadaVentaCabezas,
    EntregaVentaCabezas,
    Venta,
)

from ganado.models import (
    Lote,
    MovimientoCabezasLote,
)


# ==========================================
# VALIDACIONES
# ==========================================

ZONA_HORARIA_BOLIVIA = ZoneInfo("America/La_Paz")

def _id(valor):
    texto = str(valor)

    if not texto.isdecimal() or int(texto) <= 0:
        raise ValidationError(
            "Identificador inválido."
        )

    return int(texto)


def _monto(valor):
    try:
        numero = Decimal(str(valor))
    except (
        InvalidOperation,
        TypeError,
        ValueError,
    ):
        raise ValidationError(
            "Monto inválido."
        )

    if (
        not numero.is_finite()
        or numero <= 0
        or numero > Decimal("999999999999.99")
        or numero.as_tuple().exponent < -2
    ):
        raise ValidationError(
            "Monto positivo con hasta 2 decimales."
        )

    return numero.quantize(Decimal("0.01"))


def _fecha_valida(fecha, venta):
    if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA):
        raise ValidationError(
            "La fecha no puede ser futura."
        )

    fecha_venta = (
        timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA)
        if timezone.is_aware(venta.fecha)
        else venta.fecha.date()
    )

    if fecha < fecha_venta:
        raise ValidationError(
            "La fecha no puede preceder a la venta."
        )


def _venta_bloqueada(venta_id):
    venta = (
        Venta.objects
        .select_for_update()
        .filter(pk=_id(venta_id))
        .first()
    )

    if venta is None:
        raise ValidationError(
            "La venta no existe."
        )

    if venta.estado != "CONFIRMADA":
        raise ValidationError(
            "Solo se admiten cobros y entregas "
            "de ventas confirmadas."
        )

    movimiento = (
        MovimientoCabezasLote.objects
        .filter(
            venta_id=venta.pk,
            tipo="VENTA",
        )
        .first()
    )

    if movimiento is None:
        raise ValidationError(
            "No es una venta colectiva por cabezas."
        )

    movimiento.lote.validar_disponible()
    return venta, movimiento


def _validar_cantidad_entrega(venta, movimiento, cantidad, lugar):
    if type(cantidad) is not int or cantidad <= 0:
        raise ValidationError("Ingresá una cantidad positiva.")
    if len(lugar) > 255:
        raise ValidationError("El lugar es demasiado largo.")

    entregadas = EntregaVentaCabezas.objects.filter(venta=venta).aggregate(
        total=Sum("cantidad", default=0),
    )["total"]
    pendientes = movimiento.cantidad - entregadas
    if cantidad > pendientes:
        raise ValidationError(f"Pendientes de entregar: {pendientes} cabezas.")


# ==========================================
# TIPOS GRAPHQL
# ==========================================

@strawberry.type
class EntregaProgramadaCabezasV2Tipo:
    fecha: date
    cantidad: int
    lugar: str
    observacion: str


@strawberry.type
class BalanceVentaCabezasV2Tipo:
    venta_id: strawberry.ID

    cantidad_vendida: int
    cantidad_entregada: int
    cantidad_pendiente_entrega: int

    total_venta: str
    cobrado: str
    pendiente_cobro: str

    pagada: bool
    entregada: bool
    entrega_programada: EntregaProgramadaCabezasV2Tipo | None


@strawberry.type
class ResultadoMovimientoVentaCabezasV2:
    exito: bool
    mensaje: str

    registro_id: strawberry.ID | None = None


def _fallo(error):
    return ResultadoMovimientoVentaCabezasV2(
        exito=False,
        mensaje=str(error),
    )


# ==========================================
# CONSULTAS DE COBROS Y ENTREGAS
# ==========================================

@strawberry.type
class ConsultasCobrosEntregasCabezasV2:

    @strawberry.field
    def balances_ventas_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[BalanceVentaCabezasV2Tipo]:

        verificar_administrador(info)

        lote_pk = _id(lote_id)

        if not Lote.objects.filter(
            pk=lote_pk
        ).exists():
            raise ValueError(
                "El lote no existe."
            )

        movimientos = list(
            MovimientoCabezasLote.objects
            .filter(
                lote_id=lote_pk,
                tipo="VENTA",
                venta__estado="CONFIRMADA",
            )
            .select_related("venta")
        )

        ids = [
            movimiento.venta_id
            for movimiento in movimientos
        ]

        pagos = {
            fila["venta_id"]: fila["suma"]
            for fila in (
                CobroVentaCabezas.objects
                .filter(venta_id__in=ids)
                .values("venta_id")
                .annotate(suma=Sum("monto"))
            )
        }

        entregas = {
            fila["venta_id"]: fila["suma"]
            for fila in (
                EntregaVentaCabezas.objects
                .filter(venta_id__in=ids)
                .values("venta_id")
                .annotate(suma=Sum("cantidad"))
            )
        }

        programaciones = {
            programacion.venta_id: EntregaProgramadaCabezasV2Tipo(
                fecha=programacion.fecha,
                cantidad=programacion.cantidad,
                lugar=programacion.lugar,
                observacion=programacion.observacion,
            )
            for programacion in EntregaProgramadaVentaCabezas.objects.filter(
                venta_id__in=ids,
            )
        }

        salida = []

        for movimiento in movimientos:

            cobrado = (
                pagos.get(movimiento.venta_id)
                or Decimal("0.00")
            )

            entregado = (
                entregas.get(movimiento.venta_id)
                or 0
            )

            saldo = (
                movimiento.venta.total - cobrado
            )

            salida.append(
                BalanceVentaCabezasV2Tipo(
                    venta_id=str(
                        movimiento.venta_id
                    ),
                    cantidad_vendida=(
                        movimiento.cantidad
                    ),
                    cantidad_entregada=entregado,
                    cantidad_pendiente_entrega=(
                        movimiento.cantidad
                        - entregado
                    ),
                    total_venta=str(
                        movimiento.venta.total
                    ),
                    cobrado=str(cobrado),
                    pendiente_cobro=str(saldo),
                    pagada=(saldo == 0),
                    entregada=(
                        entregado
                        == movimiento.cantidad
                    ),
                    entrega_programada=programaciones.get(movimiento.venta_id),
                )
            )

        return salida


# ==========================================
# MUTACIONES DE COBROS Y ENTREGAS
# ==========================================

@strawberry.type
class MutacionesCobrosEntregasCabezasV2:

    @strawberry.mutation
    def registrar_cobro_venta_cabezas_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
        monto: str,
        medio: str,
        fecha: date,
        observacion: str = "",
        lote_id: strawberry.ID | None = None,
    ) -> ResultadoMovimientoVentaCabezasV2:

        usuario = verificar_administrador(info)

        try:
            importe = _monto(monto)

            if (
                medio
                not in CobroVentaCabezas.Medio.values
            ):
                raise ValidationError(
                    "Medio de pago no permitido."
                )

            with transaction.atomic():

                venta, movimiento = _venta_bloqueada(
                    venta_id
                )
                if lote_id is not None and movimiento.lote_id != _id(lote_id):
                    raise ValidationError("La venta no pertenece al lote indicado.")

                _fecha_valida(fecha, venta)

                cobrado = (
                    CobroVentaCabezas.objects
                    .filter(venta_id=venta.pk)
                    .aggregate(
                        suma=Sum("monto")
                    )["suma"]
                    or Decimal("0.00")
                )

                if cobrado + importe > venta.total:
                    raise ValidationError(
                        "Saldo máximo por cobrar: "
                        f"Bs {venta.total - cobrado}."
                    )

                registro = CobroVentaCabezas(
                    venta=venta,
                    monto=importe,
                    medio=medio,
                    fecha=fecha,
                    observacion=(
                        observacion.strip()
                    ),
                    registrado_por=usuario,
                )

                registro.full_clean()
                registro.save()

            return ResultadoMovimientoVentaCabezasV2(
                exito=True,
                mensaje="Cobro registrado.",
                registro_id=str(registro.pk),
            )

        except (
            ValidationError,
            ValueError,
        ) as error:
            return _fallo(error)

    @strawberry.mutation
    def registrar_entrega_venta_cabezas_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
        cantidad: int,
        fecha: date,
        lugar: str = "",
        observacion: str = "",
    ) -> ResultadoMovimientoVentaCabezasV2:

        usuario = verificar_administrador(info)

        try:
            with transaction.atomic():

                venta, movimiento = (
                    _venta_bloqueada(venta_id)
                )

                _fecha_valida(fecha, venta)
                _validar_cantidad_entrega(venta, movimiento, cantidad, lugar)

                registro = EntregaVentaCabezas(
                    venta=venta,
                    cantidad=cantidad,
                    fecha=fecha,
                    lugar=lugar.strip(),
                    observacion=(
                        observacion.strip()
                    ),
                    registrado_por=usuario,
                )

                registro.full_clean()
                registro.save()

                programacion = EntregaProgramadaVentaCabezas.objects.filter(
                    venta=venta,
                ).first()
                if programacion is not None:
                    if cantidad >= programacion.cantidad:
                        programacion.delete()
                    else:
                        programacion.cantidad -= cantidad
                        programacion.save(update_fields=["cantidad"])

            return ResultadoMovimientoVentaCabezasV2(
                exito=True,
                mensaje="Entrega registrada.",
                registro_id=str(registro.pk),
            )

        except (
            ValidationError,
            ValueError,
        ) as error:
            return _fallo(error)

    @strawberry.mutation
    def programar_entrega_venta_cabezas_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
        cantidad: int,
        fecha: date,
        lugar: str = "",
        observacion: str = "",
    ) -> ResultadoMovimientoVentaCabezasV2:
        usuario = verificar_administrador(info)
        try:
            with transaction.atomic():
                venta, movimiento = _venta_bloqueada(venta_id)
                if fecha <= timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA):
                    raise ValidationError("Elegí una fecha futura para programar la entrega.")
                _validar_cantidad_entrega(venta, movimiento, cantidad, lugar)
                programacion, creada = EntregaProgramadaVentaCabezas.objects.update_or_create(
                    venta=venta,
                    defaults={
                        "fecha": fecha,
                        "cantidad": cantidad,
                        "lugar": lugar.strip(),
                        "observacion": observacion.strip(),
                        "registrado_por": usuario,
                    },
                )
            return ResultadoMovimientoVentaCabezasV2(
                exito=True,
                mensaje="Entrega programada." if creada else "Programación actualizada.",
                registro_id=str(programacion.pk),
            )
        except (ValidationError, ValueError) as error:
            return _fallo(error)

    @strawberry.mutation
    def cancelar_programacion_entrega_venta_cabezas_v2(
        self, info: Info, venta_id: strawberry.ID,
    ) -> ResultadoMovimientoVentaCabezasV2:
        verificar_administrador(info)
        try:
            with transaction.atomic():
                venta, _ = _venta_bloqueada(venta_id)
                EntregaProgramadaVentaCabezas.objects.filter(venta=venta).delete()
            return ResultadoMovimientoVentaCabezasV2(
                exito=True,
                mensaje="Programación cancelada.",
            )
        except (ValidationError, ValueError) as error:
            return _fallo(error)
