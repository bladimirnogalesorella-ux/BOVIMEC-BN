
from datetime import datetime

from django.core.exceptions import ValidationError
from django.db import transaction

from comercial.models import (
    SolicitudCompra,
    DetalleSolicitud,
    Reserva,
)
from comercial.reservas_services import (
    registrar_reserva,
    validar_administrador,
    validar_fecha_vencimiento,
)


# ==========================================
# BOVIMEC - APROBACIÓN DE SOLICITUDES
# ==========================================

@transaction.atomic
def aprobar_solicitud_compra(
    solicitud_id,
    fecha_vencimiento,
    usuario,
    observacion="",
):
    """
    Aprueba una solicitud y crea una reserva.

    Toda la operación es atómica:
    - Valida solicitud y animales.
    - Crea reserva.
    - Reserva los animales.
    - Vincula reserva y solicitud.
    - Cambia solicitud a ACEPTADA.

    No confirma ninguna venta.
    """

    validar_administrador(usuario)

    fecha_vencimiento = validar_fecha_vencimiento(
        fecha_vencimiento
    )

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    # Bloquear solicitud para evitar aprobaciones
    # simultáneas de la misma solicitud.
    solicitud = (
        SolicitudCompra.objects
        .select_for_update()
        .select_related("comprador")
        .filter(pk=solicitud_id)
        .first()
    )

    if solicitud is None:
        raise ValidationError(
            "La solicitud de compra no existe."
        )

    if solicitud.estado not in ("PENDIENTE", "REVISADA"):
        raise ValidationError(
            "Solo pueden aprobarse solicitudes "
            "pendientes o revisadas."
        )

    if solicitud.comprador.estado != "ACTIVO":
        raise ValidationError(
            "El comprador de la solicitud está inactivo."
        )

    if Reserva.objects.filter(
        solicitud_id=solicitud.pk
    ).exists():
        raise ValidationError(
            "Esta solicitud ya tiene una reserva asociada."
        )

    ganado_ids = list(
        DetalleSolicitud.objects
        .filter(solicitud_id=solicitud.pk)
        .order_by("ganado_id")
        .values_list("ganado_id", flat=True)
    )

    if not ganado_ids:
        raise ValidationError(
            "La solicitud no tiene animales registrados."
        )

    # registrar_reserva valida la disponibilidad,
    # bloquea los animales y cambia su estado.
    reserva = registrar_reserva(
        comprador_id=solicitud.comprador_id,
        ganado_ids=ganado_ids,
        fecha_vencimiento=fecha_vencimiento,
        usuario=usuario,
        observacion=observacion.strip(),
    )

    # Asociar la reserva a la solicitud.
    # El comprador se obtiene desde la solicitud,
    # evitando guardar la misma referencia dos veces.
    reserva.solicitud = solicitud
    reserva.comprador = None

    reserva.full_clean()
    reserva.save(
        update_fields=["solicitud", "comprador"]
    )

    # Aceptar la solicitud solamente después
    # de que la reserva fue creada.
    solicitud.estado = "ACEPTADA"
    solicitud.full_clean()
    solicitud.save(update_fields=["estado"])

    return reserva
