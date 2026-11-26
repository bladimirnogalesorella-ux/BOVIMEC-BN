
from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Transporte


# ==========================================
# TRANSICIONES PERMITIDAS
# ==========================================

TRANSICIONES = {
    "PROGRAMADO": {"EN_RUTA", "CANCELADO"},
    "EN_RUTA": {"FINALIZADO"},
    "FINALIZADO": set(),
    "CANCELADO": set(),
}


# ==========================================
# CAMBIAR ESTADO DEL TRANSPORTE
# ==========================================

@transaction.atomic
def cambiar_estado_transporte(transporte_id, nuevo_estado):

    try:
        transporte = (
            Transporte.objects
            .select_for_update()
            .get(pk=transporte_id)
        )

    except (Transporte.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "El transporte seleccionado no existe."
        )

    nuevo_estado = str(nuevo_estado or "").strip().upper()
    estado_actual = transporte.estado

    if nuevo_estado not in TRANSICIONES:
        raise ValidationError(
            "El estado solicitado no es válido."
        )

    if nuevo_estado == estado_actual:
        raise ValidationError(
            "El transporte ya tiene ese estado."
        )

    estados_permitidos = TRANSICIONES.get(
        estado_actual,
        set()
    )

    if nuevo_estado not in estados_permitidos:
        raise ValidationError(
            f"No se puede cambiar de {estado_actual} "
            f"a {nuevo_estado}."
        )

    transporte.estado = nuevo_estado

    transporte.full_clean()
    transporte.save(update_fields=["estado"])

    return transporte
