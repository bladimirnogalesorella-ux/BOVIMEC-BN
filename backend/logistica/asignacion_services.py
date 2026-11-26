
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction

from ganado.models import Ganado
from .models import Transporte, TransporteGanado


# ==========================================
# LISTAR GANADO ASIGNADO A UN TRANSPORTE
# ==========================================

def listar_ganado_asignado(transporte_id):
    return (
        TransporteGanado.objects
        .filter(transporte_id=transporte_id)
        .select_related("ganado", "transporte")
        .order_by("id")
    )


# ==========================================
# ASIGNAR GANADO A UN TRANSPORTE
# ==========================================

@transaction.atomic
def asignar_ganado_transporte(transporte_id, ganado_id):

    # Verificar que exista el transporte
    try:
        transporte = Transporte.objects.get(
            pk=transporte_id
        )
    except (Transporte.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "El transporte seleccionado no existe."
        )

    # Bloquear el animal mientras se comprueba
    # su disponibilidad y se crea la asignación
    try:
        animal = (
            Ganado.objects
            .select_for_update()
            .get(pk=ganado_id)
        )
    except (Ganado.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "El animal seleccionado no existe."
        )

    # No permitir viajes cerrados
    if transporte.estado in ("CANCELADO", "FINALIZADO"):
        raise ValidationError(
            "No se puede asignar ganado a un transporte "
            "cancelado o finalizado."
        )

    # No permitir animales vendidos
    if animal.estado == "VENDIDO":
        raise ValidationError(
            "No se puede asignar ganado vendido "
            "a un transporte."
        )

    # Evitar repetir el animal en el mismo viaje
    if TransporteGanado.objects.filter(
        transporte=transporte,
        ganado=animal,
    ).exists():
        raise ValidationError(
            "Este animal ya está asignado al transporte."
        )

    # Evitar que el animal esté en otro viaje activo
    otro_transporte = TransporteGanado.objects.filter(
        ganado=animal,
        transporte__estado__in=[
            "PROGRAMADO",
            "EN_RUTA",
        ],
    ).exclude(
        transporte=transporte
    ).exists()

    if otro_transporte:
        raise ValidationError(
            "Este animal ya está asignado "
            "a otro transporte activo."
        )

    # Crear la asignación
    try:
        with transaction.atomic():
            asignacion = TransporteGanado(
                transporte=transporte,
                ganado=animal,
            )

            asignacion.full_clean()
            asignacion.save()

    except IntegrityError:
        raise ValidationError(
            "No se pudo registrar la asignación. "
            "Verifica que no esté duplicada."
        )

    # Este return pertenece a la función
    return asignacion
