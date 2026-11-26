import uuid
from datetime import date
from decimal import Decimal, InvalidOperation

import strawberry
from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Q, Sum
from django.utils import timezone
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from compradores.models import Comprador
from comercial.models import Venta
from ganado.models import (
    BajaGanado,
    Ganado,
    Lote,
    MovimientoCabezasLote,
    MovimientoLote,
)


# ==========================================
# VALIDACIONES E INVENTARIO
# ==========================================

def _entero_positivo(valor, nombre):
    cadena = str(valor)

    if not cadena.isdecimal() or int(cadena) < 1:
        raise ValidationError(
            f"{nombre} debe ser un entero positivo."
        )

    return int(cadena)


def _validar_modo_cabezas(lote):
    """
    Evita mezclar operaciones individuales y
    colectivas sin conciliar el inventario.
    """
    if (
        Ganado.objects.filter(
            lote_actual_id=lote.pk
        ).exists()
        or BajaGanado.objects.filter(
            lote_id=lote.pk
        ).exists()
        or MovimientoLote.objects.filter(
            Q(lote_origen_id=lote.pk)
            | Q(lote_destino_id=lote.pk)
        ).exists()
    ):
        raise ValidationError(
            "Este lote tiene registros individuales. "
            "Es necesario conciliarlos antes de operar "
            "por cantidad para evitar descuentos dobles."
        )


def _saldo(lote):
    """
    El saldo nunca se almacena duplicado.
    Se calcula desde los movimientos registrados.
    """

    agregados = (
        MovimientoCabezasLote.objects
        .filter(lote_id=lote.pk)
        .aggregate(
            bajas=Sum(
                "cantidad",
                filter=Q(tipo="BAJA"),
            ),
            vendidos=Sum(
                "cantidad",
                filter=Q(
                    tipo="VENTA",
                    venta__estado="CONFIRMADA",
                ),
            ),
            pendientes=Sum(
                "cantidad",
                filter=Q(
                    tipo="VENTA",
                    venta__estado="PENDIENTE",
                ),
            ),
        )
    )

    bajas = agregados["bajas"] or 0
    vendidos = agregados["vendidos"] or 0
    pendientes = agregados["pendientes"] or 0

    # Las compras INICIALES ya estan incluidas
    # en lote.cantidad_inicial.
    # Solo se suman las compras ADICIONALES.
    from finanzas.models import CompraCabezasLote

    adicionales = (
        CompraCabezasLote.objects
        .filter(
            lote_id=lote.pk,
            tipo="ADICIONAL",
        )
        .aggregate(total=Sum("cantidad"))["total"]
        or 0
    )

    actuales = (
        lote.cantidad_inicial
        + adicionales
        - bajas
        - vendidos
    )

    if actuales < 0:
        raise ValidationError(
            "El inventario del lote es negativo. "
            "Es necesaria una conciliación."
        )

    return bajas, vendidos, pendientes, actuales


def _lote_bloqueado(lote_id):
    pk = _entero_positivo(
        lote_id,
        "ID de lote",
    )

    lote = (
        Lote.objects
        .select_for_update()
        .filter(pk=pk)
        .first()
    )

    if lote is None:
        raise ValidationError("El lote no existe.")

    if lote.estado != "ACTIVO":
        raise ValidationError(
            "El lote no está activo."
        )

    _validar_modo_cabezas(lote)

    return lote


def _precio(valor):
    try:
        precio = Decimal(str(valor))
    except (
        InvalidOperation,
        TypeError,
        ValueError,
    ):
        raise ValidationError(
            "El importe de venta no es válido."
        )

    if (
        not precio.is_finite()
        or precio <= 0
        or precio.as_tuple().exponent < -2
        or precio > Decimal("999999999999.99")
    ):
        raise ValidationError(
            "El precio debe ser positivo "
            "y tener hasta dos decimales."
        )

    return precio.quantize(Decimal("0.01"))


# ==========================================
# CONFIRMAR Y CANCELAR VENTAS COLECTIVAS
# ==========================================

def _venta_cabezas_bloqueada(venta_id):
    pk = _entero_positivo(
        venta_id,
        "ID de venta",
    )

    movimiento = (
        MovimientoCabezasLote.objects
        .filter(
            venta_id=pk,
            tipo="VENTA",
        )
        .first()
    )

    if movimiento is None:
        raise ValidationError(
            "La venta no corresponde a "
            "la modalidad por cabezas."
        )

    lote = _lote_bloqueado(
        movimiento.lote_id
    )

    venta = (
        Venta.objects
        .select_for_update()
        .filter(pk=pk)
        .first()
    )

    if venta is None:
        raise ValidationError(
            "La venta no existe."
        )

    if venta.estado != "PENDIENTE":
        raise ValidationError(
            "Solo se puede modificar una "
            "venta pendiente."
        )

    return lote, movimiento, venta


@transaction.atomic
def confirmar_venta_cabezas(venta_id):
    lote, movimiento, venta = (
        _venta_cabezas_bloqueada(venta_id)
    )

    _, _, _, actuales = _saldo(lote)

    if movimiento.cantidad > actuales:
        raise ValidationError(
            f"Solo quedan {actuales} cabezas. "
            "No se puede confirmar esta venta."
        )

    venta.estado = "CONFIRMADA"
    venta.save(update_fields=["estado"])

    movimiento.fecha = timezone.localdate()
    movimiento.save(update_fields=["fecha"])

    return venta


@transaction.atomic
def cancelar_venta_cabezas(
    venta_id,
    motivo="",
):
    _, _, venta = (
        _venta_cabezas_bloqueada(venta_id)
    )

    venta.estado = "CANCELADA"

    if motivo.strip():
        venta.observacion = (
            (
                venta.observacion + "\n"
                if venta.observacion
                else ""
            )
            + "Cancelación: "
            + motivo.strip()
        )

        venta.save(
            update_fields=[
                "estado",
                "observacion",
            ]
        )
    else:
        venta.save(update_fields=["estado"])

    return venta


# ==========================================
# TIPOS GRAPHQL
# ==========================================

@strawberry.type
class ResumenCabezasLoteV2Type:
    cantidad_inicial: int
    bajas: int
    ventas_confirmadas: int
    ventas_pendientes: int
    cabezas_actuales: int
    modo_compatible: bool


@strawberry.type
class MovimientoCabezasLoteV2Type:
    id: strawberry.ID
    tipo: str
    cantidad: int
    fecha: date
    causa: str
    observacion: str
    venta_id: strawberry.ID | None
    estado_venta: str | None


@strawberry.type
class ResultadoCabezasLoteV2Type:
    exito: bool
    mensaje: str
    movimiento_id: strawberry.ID | None = None
    venta_id: strawberry.ID | None = None


def _error(error):
    return ResultadoCabezasLoteV2Type(
        exito=False,
        mensaje=str(error),
    )


# ==========================================
# CONSULTAS
# ==========================================

@strawberry.type
class ConsultasCabezasLoteV2:

    @strawberry.field
    def resumen_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> ResumenCabezasLoteV2Type:

        verificar_administrador(info)

        lote = Lote.objects.get(
            pk=_entero_positivo(
                lote_id,
                "ID de lote",
            )
        )

        bajas, vendidos, pendientes, actuales = (
            _saldo(lote)
        )

        compatible = not (
            Ganado.objects.filter(
                lote_actual_id=lote.pk
            ).exists()
            or BajaGanado.objects.filter(
                lote_id=lote.pk
            ).exists()
            or MovimientoLote.objects.filter(
                Q(lote_origen_id=lote.pk)
                | Q(lote_destino_id=lote.pk)
            ).exists()
        )

        return ResumenCabezasLoteV2Type(
            cantidad_inicial=lote.cantidad_inicial,
            bajas=bajas,
            ventas_confirmadas=vendidos,
            ventas_pendientes=pendientes,
            cabezas_actuales=actuales,
            modo_compatible=compatible,
        )

    @strawberry.field
    def movimientos_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[MovimientoCabezasLoteV2Type]:

        verificar_administrador(info)

        pk = _entero_positivo(
            lote_id,
            "ID de lote",
        )

        movimientos = (
            MovimientoCabezasLote.objects
            .filter(lote_id=pk)
            .select_related("venta")
            .order_by("-fecha", "-id")
        )

        return [
            MovimientoCabezasLoteV2Type(
                id=str(m.pk),
                tipo=m.tipo,
                cantidad=m.cantidad,
                fecha=m.fecha,
                causa=m.causa,
                observacion=m.observacion,
                venta_id=(
                    str(m.venta_id)
                    if m.venta_id
                    else None
                ),
                estado_venta=(
                    m.venta.estado
                    if m.venta_id
                    else None
                ),
            )
            for m in movimientos
        ]


# ==========================================
# MUTACIONES
# ==========================================

@strawberry.type
class MutacionesCabezasLoteV2:

    @strawberry.mutation
    def registrar_baja_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        cantidad: int,
        fecha: date,
        causa: str,
        observacion: str = "",
    ) -> ResultadoCabezasLoteV2Type:

        usuario = verificar_administrador(info)

        try:
            if fecha > timezone.localdate():
                raise ValidationError(
                    "La fecha de baja no puede ser futura."
                )

            if (
                not causa.strip()
                or len(causa.strip()) > 150
            ):
                raise ValidationError(
                    "Especificá una causa de "
                    "hasta 150 caracteres."
                )

            cantidad = _entero_positivo(
                cantidad,
                "Cantidad",
            )

            with transaction.atomic():
                lote = _lote_bloqueado(lote_id)

                if (
                    lote.fecha_inicio
                    and fecha < lote.fecha_inicio
                ):
                    raise ValidationError(
                        "La baja no puede preceder "
                        "al inicio del lote."
                    )

                _, _, _, actuales = _saldo(lote)

                if cantidad > actuales:
                    raise ValidationError(
                        f"Solo quedan {actuales} "
                        "cabezas en el lote."
                    )

                movimiento = (
                    MovimientoCabezasLote.objects.create(
                        lote=lote,
                        tipo="BAJA",
                        cantidad=cantidad,
                        fecha=fecha,
                        causa=causa.strip(),
                        observacion=observacion.strip(),
                        registrado_por=usuario,
                    )
                )

            return ResultadoCabezasLoteV2Type(
                exito=True,
                mensaje=(
                    "Baja por cantidad "
                    "registrada correctamente."
                ),
                movimiento_id=str(movimiento.pk),
            )

        except (ValidationError, ValueError) as error:
            return _error(error)

    @strawberry.mutation
    def registrar_venta_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        comprador_id: int,
        cantidad: int,
        precio_total: str,
        observacion: str = "",
    ) -> ResultadoCabezasLoteV2Type:

        usuario = verificar_administrador(info)

        try:
            cantidad = _entero_positivo(
                cantidad,
                "Cantidad",
            )

            comprador_id = _entero_positivo(
                comprador_id,
                "ID de comprador",
            )

            total = _precio(precio_total)

            with transaction.atomic():
                lote = _lote_bloqueado(lote_id)

                _, _, _, actuales = _saldo(lote)

                if cantidad > actuales:
                    raise ValidationError(
                        f"Solo quedan {actuales} "
                        "cabezas en el lote."
                    )

                if not Comprador.objects.filter(
                    pk=comprador_id
                ).exists():
                    raise ValidationError(
                        "El comprador no existe."
                    )

                venta = Venta.objects.create(
                    numero_venta=(
                        "VC-"
                        + uuid.uuid4().hex[:20].upper()
                    ),
                    comprador_id=comprador_id,
                    estado="PENDIENTE",
                    total=total,
                    observacion=observacion.strip(),
                )

                movimiento = (
                    MovimientoCabezasLote.objects.create(
                        lote=lote,
                        venta=venta,
                        tipo="VENTA",
                        cantidad=cantidad,
                        fecha=timezone.localdate(),
                        registrado_por=usuario,
                    )
                )

            return ResultadoCabezasLoteV2Type(
                exito=True,
                mensaje=(
                    "Venta por cantidad creada "
                    "como pendiente. Todavía no "
                    "descuenta cabezas."
                ),
                movimiento_id=str(movimiento.pk),
                venta_id=str(venta.pk),
            )

        except (ValidationError, ValueError) as error:
            return _error(error)

    @strawberry.mutation
    def confirmar_venta_cabezas_lote_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
    ) -> ResultadoCabezasLoteV2Type:

        verificar_administrador(info)

        try:
            venta = confirmar_venta_cabezas(venta_id)

            return ResultadoCabezasLoteV2Type(
                exito=True,
                mensaje=(
                    "Venta confirmada. "
                    "Cabezas descontadas."
                ),
                venta_id=str(venta.pk),
            )

        except (ValidationError, ValueError) as error:
            return _error(error)

    @strawberry.mutation
    def cancelar_venta_cabezas_lote_v2(
        self,
        info: Info,
        venta_id: strawberry.ID,
        motivo: str = "",
    ) -> ResultadoCabezasLoteV2Type:

        verificar_administrador(info)

        try:
            venta = cancelar_venta_cabezas(
                venta_id,
                motivo,
            )

            return ResultadoCabezasLoteV2Type(
                exito=True,
                mensaje="Venta pendiente cancelada.",
                venta_id=str(venta.pk),
            )

        except (ValidationError, ValueError) as error:
            return _error(error)