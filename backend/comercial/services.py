
from django.core.exceptions import ValidationError
from django.db import transaction

from compradores.services import registrar_comprador_publico
from compradores.models import Comprador
from ganado.models import Ganado

from .models import SolicitudCompra, DetalleSolicitud


# ==========================================
# BOVIMEC - SEGURIDAD ADMINISTRATIVA
# ==========================================

def validar_administrador(usuario):
    if not (
        usuario
        and usuario.is_authenticated
        and usuario.is_active
        and usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para realizar esta operación."
        )


# ==========================================
# REGISTRAR SOLICITUD DE COMPRA
# ==========================================

@transaction.atomic
def registrar_solicitud_compra(
    comprador_id,
    ganado_ids,
    observacion="",
):
    """
    Registra una solicitud pendiente.

    No reserva animales ni modifica su
    estado comercial.
    """

    try:
        comprador = Comprador.objects.get(
            pk=comprador_id,
            estado="ACTIVO",
        )
    except Comprador.DoesNotExist:
        raise ValidationError(
            "El comprador no existe o está inactivo."
        )

    if not isinstance(ganado_ids, (list, tuple)):
        raise ValidationError(
            "Debe proporcionar una lista de animales."
        )

    if not ganado_ids:
        raise ValidationError(
            "Debe seleccionar al menos un animal."
        )

    if len(ganado_ids) != len(set(ganado_ids)):
        raise ValidationError(
            "No puede seleccionar el mismo animal dos veces."
        )

    animales = list(
        Ganado.objects.filter(
            pk__in=ganado_ids,
            estado="DISPONIBLE",
            publicado=True,
        )
    )

    if len(animales) != len(ganado_ids):
        raise ValidationError(
            "Uno o más animales no están disponibles "
            "o no están publicados."
        )

    solicitud = SolicitudCompra.objects.create(
        comprador=comprador,
        estado="PENDIENTE",
        observacion=observacion,
    )

    DetalleSolicitud.objects.bulk_create(
        [
            DetalleSolicitud(
                solicitud=solicitud,
                ganado=animal,
            )
            for animal in animales
        ]
    )

    return solicitud


# ==========================================
# REGISTRO PÚBLICO DE SOLICITUD
# ==========================================

@transaction.atomic
def registrar_solicitud_publica(
    nombres,
    apellidos,
    telefono,
    ganado_ids,
    email="",
    direccion="",
    observacion="",
):
    """
    Permite enviar solicitudes sin crear
    cuentas de usuario.

    No reserva ni vende animales.
    """

    comprador = registrar_comprador_publico(
        nombres=nombres,
        apellidos=apellidos,
        telefono=telefono,
        email=email,
        direccion=direccion,
    )

    solicitud = registrar_solicitud_compra(
        comprador_id=comprador.pk,
        ganado_ids=ganado_ids,
        observacion=observacion,
    )

    return solicitud


# ==========================================
# REGISTRO ADMINISTRATIVO DE SOLICITUDES
# ==========================================

@transaction.atomic
def registrar_solicitud_administrativa(
    comprador_id,
    ganado_ids,
    usuario,
    observacion="",
):
    """
    Permite al administrador registrar
    una solicitud manualmente.

    La solicitud queda PENDIENTE.

    Se conservan las validaciones de
    disponibilidad y publicación existentes.
    """

    validar_administrador(usuario)

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    return registrar_solicitud_compra(
        comprador_id=comprador_id,
        ganado_ids=ganado_ids,
        observacion=observacion.strip(),
    )


# ==========================================
# ACTUALIZAR ESTADO DE SOLICITUD
# ==========================================

@transaction.atomic
def actualizar_estado_solicitud(
    solicitud_id,
    estado,
    usuario,
    observacion=None,
):
    """
    Gestiona el seguimiento administrativo.

    No crea reservas, no vende ganado y
    no modifica la disponibilidad.

    La aceptación se implementará junto
    con el servicio de reservas.
    """

    validar_administrador(usuario)

    if not isinstance(estado, str):
        raise ValidationError(
            "El estado de la solicitud no es válido."
        )

    estado = estado.strip().upper()

    estados_permitidos = (
        "PENDIENTE",
        "REVISADA",
        "RECHAZADA",
        "CANCELADA",
    )

    if estado not in estados_permitidos:
        raise ValidationError(
            "El estado solicitado no está habilitado. "
            "La aceptación requiere crear una reserva "
            "mediante el servicio correspondiente."
        )

    solicitud = (
        SolicitudCompra.objects
        .select_for_update()
        .filter(pk=solicitud_id)
        .first()
    )

    if solicitud is None:
        raise ValidationError(
            "La solicitud de compra no existe."
        )

    if solicitud.estado == "ACEPTADA":
        raise ValidationError(
            "Una solicitud aceptada debe gestionarse "
            "mediante el proceso de reservas."
        )

    if solicitud.estado in ("RECHAZADA", "CANCELADA"):
        if estado != solicitud.estado:
            raise ValidationError(
                "No se puede cambiar el estado de una "
                "solicitud rechazada o cancelada."
            )

    solicitud.estado = estado

    campos_actualizados = ["estado"]

    if observacion is not None:
        if not isinstance(observacion, str):
            raise ValidationError(
                "La observación debe ser un texto."
            )

        solicitud.observacion = observacion.strip()
        campos_actualizados.append("observacion")

    solicitud.full_clean()

    solicitud.save(
        update_fields=campos_actualizados
    )

    return solicitud
