from datetime import datetime

from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Ruta, Transporte


def listar_transportes():
    return (
        Transporte.objects
        .select_related("ruta")
        .order_by("-fecha", "-id")
    )


@transaction.atomic
def registrar_transporte(
    ruta_id,
    fecha,
    conductor,
    transportista,
):
    try:
        ruta = Ruta.objects.get(pk=ruta_id)
    except (Ruta.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "La ruta seleccionada no existe."
        )

    if not isinstance(fecha, datetime):
        raise ValidationError(
            "La fecha del transporte no es válida."
        )

    if fecha.tzinfo is None or fecha.utcoffset() is None:
        raise ValidationError(
            "La fecha debe incluir zona horaria."
        )

    conductor = str(conductor or "").strip()
    transportista = str(transportista or "").strip()

    if not conductor:
        raise ValidationError(
            "El conductor es obligatorio."
        )

    if not transportista:
        raise ValidationError(
            "El transportista es obligatorio."
        )

    transporte = Transporte(
        ruta=ruta,
        fecha=fecha,
        conductor=conductor,
        transportista=transportista,
        estado="PROGRAMADO",
    )

    transporte.full_clean()
    transporte.save()

    return transporte