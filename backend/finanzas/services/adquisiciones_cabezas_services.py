
from datetime import date
from decimal import Decimal, InvalidOperation

from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Q, Sum

from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
    GastoOperativo,
)
from finanzas.services.gastos_services import registrar_gasto_operativo
from ganado.models import (
    BajaGanado,
    Ganado,
    Lote,
    MovimientoCabezasLote,
    MovimientoLote,
)


def _entero(valor, nombre):
    if (
        isinstance(valor, bool)
        or not isinstance(valor, int)
        or valor <= 0
    ):
        raise ValidationError(
            f"{nombre} debe ser un entero positivo."
        )
    return valor


def _precio(valor):
    try:
        resultado = Decimal(str(valor))
    except (InvalidOperation, TypeError, ValueError):
        raise ValidationError(
            "El precio unitario no es valido."
        )

    if (
        not resultado.is_finite()
        or resultado <= 0
        or resultado.as_tuple().exponent < -2
        or resultado > Decimal("9999999999.99")
    ):
        raise ValidationError(
            "El precio unitario debe ser positivo "
            "y tener hasta dos decimales."
        )

    return resultado.quantize(Decimal("0.01"))


@transaction.atomic
def vincular_compra_colectiva_a_gasto(
    *,
    gasto_id: int,
    lote_id: int,
    tipo: str,
    cantidad: int,
    precio_unitario,
    proveedor_id: int | None = None,
) -> CompraCabezasLote:
    """
    Vincula un gasto ya registrado con una compra colectiva.

    INICIAL: respalda cabezas ya incluidas en cantidad_inicial.
    ADICIONAL: incrementa el inventario calculado.

    No modifica cantidad_inicial.
    No crea un segundo gasto.
    """

    gasto_id = _entero(gasto_id, "Gasto")
    lote_id = _entero(lote_id, "Lote")
    cantidad = _entero(cantidad, "Cantidad")
    precio = _precio(precio_unitario)

    if tipo not in ("INICIAL", "ADICIONAL"):
        raise ValidationError(
            "Tipo de compra no valido."
        )

    total = precio * cantidad

    # Bloquear el lote para coordinar operaciones.
    lote = (
        Lote.objects.select_for_update()
        .filter(pk=lote_id)
        .first()
    )

    if lote is None:
        raise ValidationError("El lote no existe.")

    if lote.estado != "ACTIVO":
        raise ValidationError(
            "Solo se pueden registrar compras "
            "en lotes activos."
        )

    # No mezclar fichas individuales y cabezas colectivas.
    if (
        Ganado.objects.filter(lote_actual_id=lote_id).exists()
        or BajaGanado.objects.filter(lote_id=lote_id).exists()
        or MovimientoLote.objects.filter(
            Q(lote_origen_id=lote_id)
            | Q(lote_destino_id=lote_id)
        ).exists()
    ):
        raise ValidationError(
            "El lote tiene registros individuales. "
            "No se puede mezclar el inventario."
        )

    gasto = (
        GastoOperativo.objects.select_for_update()
        .filter(pk=gasto_id)
        .first()
    )

    if gasto is None:
        raise ValidationError(
            "No existe el gasto de origen."
        )

    if gasto.monto != total:
        raise ValidationError(
            "El importe del gasto no coincide "
            "con cantidad por precio unitario."
        )

    if (
        lote.fecha_inicio is not None
        and gasto.fecha_gasto < lote.fecha_inicio
    ):
        raise ValidationError(
            "La compra es anterior al inicio del lote."
        )

    # Cada adquisición debe corresponder íntegramente
    # a una distribución de gasto del mismo lote.
    distribuciones = list(
        DistribucionGasto.objects
        .select_for_update()
        .filter(gasto_id=gasto_id)
    )

    if len(distribuciones) != 1:
        raise ValidationError(
            "La compra requiere exactamente una "
            "distribución al lote."
        )

    distribucion = distribuciones[0]

    if (
        distribucion.lote_id != lote_id
        or distribucion.ganado_id is not None
        or distribucion.monto_asignado != total
    ):
        raise ValidationError(
            "La distribución del gasto no corresponde "
            "al lote o al importe de la compra."
        )

    # El mismo gasto nunca puede financiar dos
    # registros colectivos diferentes.
    existente = (
        CompraCabezasLote.objects
        .select_for_update()
        .filter(gasto_origen_id=gasto_id)
        .first()
    )

    if existente is not None:
        if (
            existente.lote_id == lote_id
            and existente.tipo == tipo
            and existente.cantidad == cantidad
            and existente.precio_unitario == precio
            and existente.fecha_compra == gasto.fecha_gasto
            and existente.proveedor_id == proveedor_id
        ):
            return existente

        raise ValidationError(
            "Este gasto ya tiene otra adquisición asociada."
        )

    if proveedor_id is not None:
        proveedor_id = _entero(
            proveedor_id, "Proveedor"
        )

        from finanzas.models import ProveedorGanado

        if not ProveedorGanado.objects.filter(
            pk=proveedor_id
        ).exists():
            raise ValidationError(
                "El proveedor indicado no existe."
            )

    # Verificar respaldo de la cantidad inicial.
    iniciales = (
        CompraCabezasLote.objects
        .filter(lote_id=lote_id, tipo="INICIAL")
        .aggregate(s=Sum("cantidad"))["s"]
        or 0
    )

    if tipo == "INICIAL":
        if iniciales + cantidad != lote.cantidad_inicial:
            raise ValidationError(
                "La compra inicial debe respaldar "
                "la cantidad inicial declarada."
            )

    adicionales = (
        CompraCabezasLote.objects
        .filter(lote_id=lote_id, tipo="ADICIONAL")
        .aggregate(s=Sum("cantidad"))["s"]
        or 0
    )

    movimientos = MovimientoCabezasLote.objects.filter(
        lote_id=lote_id
    )

    vendidos = (
        movimientos.filter(
            tipo="VENTA",
            venta__estado="CONFIRMADA",
        )
        .aggregate(s=Sum("cantidad"))["s"]
        or 0
    )

    bajas = (
        movimientos.filter(tipo="BAJA")
        .aggregate(s=Sum("cantidad"))["s"]
        or 0
    )

    existencia = (
        lote.cantidad_inicial
        + adicionales
        + (cantidad if tipo == "ADICIONAL" else 0)
        - vendidos
        - bajas
    )

    if existencia < 0:
        raise ValidationError(
            "La operación deja un inventario negativo."
        )

    # No reclasificar dos veces una compra equivalente.
    if CompraCabezasLote.objects.filter(
        lote_id=lote_id,
        tipo=tipo,
        fecha_compra=gasto.fecha_gasto,
        cantidad=cantidad,
        precio_unitario=precio,
    ).exists():
        raise ValidationError(
            "Existe una compra equivalente con "
            "otro gasto. Revisá si está duplicada."
        )

    compra = CompraCabezasLote(
        lote=lote,
        proveedor_id=proveedor_id,
        gasto_origen=gasto,
        tipo=tipo,
        fecha_compra=gasto.fecha_gasto,
        cantidad=cantidad,
        precio_unitario=precio,
        observacion=(
            f"Adquisición {tipo.lower()} vinculada "
            f"al gasto #{gasto_id}."
        ),
    )

    compra.full_clean()
    compra.save()

    return compra


@transaction.atomic
def registrar_gasto_y_compra_cabezas(
    *,
    categoria_id: int,
    fecha_gasto: date,
    concepto: str,
    monto,
    descripcion: str,
    distribuciones,
    lote_id: int,
    tipo: str,
    cantidad: int,
    precio_unitario,
    proveedor_id: int | None = None,
):
    """
    Una operación registra gasto + distribución
    + compra colectiva.

    Si algo falla, la transacción completa
    se revierte automáticamente.
    """

    # Una adquisicion debe declararse expresamente
    # y utilizar la categoria existente de ganado.
    # Nunca inferirla desde la descripcion.
    from finanzas.models import CategoriaGasto

    categoria = CategoriaGasto.objects.filter(
        pk=categoria_id,
        activo=True,
    ).first()

    if (
        categoria is None
        or categoria.nombre.strip().casefold()
        != "manejo de ganado"
    ):
        raise ValidationError(
            "La adquisicion colectiva debe utilizar "
            "la categoria Manejo de ganado."
        )

    gasto = registrar_gasto_operativo(
        categoria_id=categoria_id,
        fecha_gasto=fecha_gasto,
        concepto=concepto,
        monto=monto,
        descripcion=descripcion,
        distribuciones=distribuciones,
    )

    compra = vincular_compra_colectiva_a_gasto(
        gasto_id=gasto.pk,
        lote_id=lote_id,
        tipo=tipo,
        cantidad=cantidad,
        precio_unitario=precio_unitario,
        proveedor_id=proveedor_id,
    )

    return gasto, compra
