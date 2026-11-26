
from decimal import Decimal, InvalidOperation

from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Transporte, CostoTransporte


# ==========================================
# LISTAR COSTOS DE UN TRANSPORTE
# ==========================================

def listar_costos_transporte(transporte_id):
    return (
        CostoTransporte.objects
        .filter(transporte_id=transporte_id)
        .select_related("transporte")
        .order_by("id")
    )


# ==========================================
# CALCULAR TOTAL DE GASTOS
# ==========================================

def calcular_total_costos(transporte_id):
    costos = listar_costos_transporte(transporte_id)

    return sum(
        (costo.monto for costo in costos),
        Decimal("0.00"),
    )


# ==========================================
# REGISTRAR UN COSTO DE TRANSPORTE
# ==========================================

@transaction.atomic
def registrar_costo_transporte(
    transporte_id,
    tipo_costo,
    monto,
    descripcion="",
):

    # VERIFICAR TRANSPORTE

    try:
        transporte = Transporte.objects.get(
            pk=transporte_id
        )

    except (Transporte.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "El transporte seleccionado no existe."
        )

    # VALIDAR TIPO DE COSTO

    tipo_costo = str(tipo_costo or "").strip().upper()

    tipos_permitidos = {
        codigo
        for codigo, nombre in CostoTransporte._meta
        .get_field("tipo_costo").choices
    }

    if tipo_costo not in tipos_permitidos:
        raise ValidationError(
            "El tipo de costo seleccionado no es válido."
        )

    # VALIDAR MONTO

    try:
        monto_decimal = Decimal(str(monto))
    except (InvalidOperation, ValueError, TypeError):
        raise ValidationError(
            "El monto ingresado no es válido."
        )

    if not monto_decimal.is_finite():
        raise ValidationError(
            "El monto debe ser un número finito."
        )

    if monto_decimal < Decimal("0.00"):
        raise ValidationError(
            "El monto no puede ser negativo."
        )

    if monto_decimal.as_tuple().exponent < -2:
        raise ValidationError(
            "El monto debe tener como máximo dos decimales."
        )

    # CREAR REGISTRO

    costo = CostoTransporte(
        transporte=transporte,
        tipo_costo=tipo_costo,
        descripcion=str(descripcion or "").strip(),
        monto=monto_decimal,
    )

    costo.full_clean()
    costo.save()

    return costo

# ==========================================
# EDITAR COSTO DE TRANSPORTE
# ==========================================

@transaction.atomic
def editar_costo_transporte(
    costo_id,
    tipo_costo,
    monto,
    descripcion=""
):
    try:
        costo = CostoTransporte.objects.select_for_update().get(
            pk=costo_id
        )
    except (CostoTransporte.DoesNotExist, ValueError, TypeError):
        raise ValidationError("El gasto seleccionado no existe.")

    tipo_costo = str(tipo_costo or "").strip().upper()

    tipos_validos = {
        codigo
        for codigo, nombre in CostoTransporte._meta
        .get_field("tipo_costo").choices
    }

    if tipo_costo not in tipos_validos:
        raise ValidationError("Tipo de gasto no válido.")

    try:
        monto_decimal = Decimal(str(monto))
    except (InvalidOperation, ValueError, TypeError):
        raise ValidationError("El monto no es válido.")

    if not monto_decimal.is_finite():
        raise ValidationError("El monto debe ser finito.")

    if monto_decimal < 0:
        raise ValidationError("El monto no puede ser negativo.")

    if monto_decimal.as_tuple().exponent < -2:
        raise ValidationError(
            "El monto debe tener máximo dos decimales."
        )

    costo.tipo_costo = tipo_costo
    costo.monto = monto_decimal
    costo.descripcion = str(descripcion or "").strip()

    costo.full_clean()
    costo.save()

    return costo


# ==========================================
# ELIMINAR COSTO DE TRANSPORTE
# ==========================================

@transaction.atomic
def eliminar_costo_transporte(costo_id):
    try:
        costo = CostoTransporte.objects.select_for_update().get(
            pk=costo_id
        )
    except (CostoTransporte.DoesNotExist, ValueError, TypeError):
        raise ValidationError("El gasto seleccionado no existe.")

    costo.delete()
    return True
