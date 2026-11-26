from decimal import Decimal, InvalidOperation

from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Ruta


def validar_distancia(valor):
    try:
        distancia = Decimal(str(valor))
    except (InvalidOperation, TypeError, ValueError):
        raise ValidationError(
            "La distancia debe ser un número válido."
        )

    if not distancia.is_finite():
        raise ValidationError(
            "La distancia debe ser un número finito."
        )

    if distancia <= 0:
        raise ValidationError(
            "La distancia debe ser mayor que cero."
        )

    return distancia


def listar_rutas():
    return Ruta.objects.all().order_by(
        "origen",
        "destino",
        "id",
    )


@transaction.atomic
def registrar_ruta(
    origen,
    destino,
    distancia_km,
):
    origen = str(origen or "").strip()
    destino = str(destino or "").strip()

    if not origen or not destino:
        raise ValidationError(
            "El origen y el destino son obligatorios."
        )

    if origen.casefold() == destino.casefold():
        raise ValidationError(
            "El origen y el destino deben ser diferentes."
        )

    ruta = Ruta(
        origen=origen,
        destino=destino,
        distancia_km=validar_distancia(
            distancia_km
        ),
        estado="ACTIVA",
    )

    ruta.full_clean()
    ruta.save()

    return ruta


@transaction.atomic
def actualizar_ruta(
    ruta_id,
    origen,
    destino,
    distancia_km,
    estado,
):
    try:
        ruta = Ruta.objects.select_for_update().get(
            pk=ruta_id
        )
    except (Ruta.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "La ruta solicitada no existe."
        )

    origen = str(origen or "").strip()
    destino = str(destino or "").strip()

    if not origen or not destino:
        raise ValidationError(
            "El origen y el destino son obligatorios."
        )

    if origen.casefold() == destino.casefold():
        raise ValidationError(
            "El origen y el destino deben ser diferentes."
        )

    ruta.origen = origen
    ruta.destino = destino
    ruta.distancia_km = validar_distancia(
        distancia_km
    )
    ruta.estado = estado

    ruta.full_clean()
    ruta.save()

    return ruta