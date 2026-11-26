
from datetime import datetime

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado
from comercial.models import Reserva, DetalleReserva


# ==========================================
# BOVIMEC - SERVICIOS DE RESERVAS
# ==========================================


def validar_administrador(usuario):
    """
    Comprueba los permisos administrativos.
    """

    if not (
        usuario
        and usuario.is_authenticated
        and usuario.is_active
        and usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para gestionar reservas."
        )


def validar_fecha_vencimiento(fecha):
    """
    Comprueba que la fecha sea válida y futura.
    """

    if not isinstance(fecha, datetime):
        raise ValidationError(
            "Debe proporcionar una fecha de vencimiento válida."
        )

    if timezone.is_naive(fecha):
        fecha = timezone.make_aware(
            fecha,
            timezone.get_current_timezone(),
        )

    if fecha <= timezone.now():
        raise ValidationError(
            "La fecha de vencimiento debe ser futura."
        )

    return fecha


# ==========================================
# REGISTRAR RESERVA
# ==========================================

@transaction.atomic
def registrar_reserva(
    comprador_id,
    ganado_ids,
    fecha_vencimiento,
    usuario,
    observacion="",
):
    """
    Registra una reserva activa.

    Los animales cambian de DISPONIBLE a RESERVADO.

    No registra ventas.
    """

    validar_administrador(usuario)

    fecha_vencimiento = validar_fecha_vencimiento(
        fecha_vencimiento
    )

    if not isinstance(ganado_ids, (list, tuple)):
        raise ValidationError(
            "Debe proporcionar una lista de animales."
        )

    if not ganado_ids:
        raise ValidationError(
            "Debe seleccionar al menos un animal."
        )

    if any(
        not isinstance(pk, int)
        or isinstance(pk, bool)
        or pk <= 0
        for pk in ganado_ids
    ):
        raise ValidationError(
            "Los identificadores de animales no son válidos."
        )

    if len(ganado_ids) != len(set(ganado_ids)):
        raise ValidationError(
            "No puede reservar el mismo animal dos veces."
        )

    if not isinstance(observacion, str):
        raise ValidationError(
            "La observación debe ser un texto."
        )

    comprador = Comprador.objects.filter(
        pk=comprador_id,
        estado="ACTIVO",
    ).first()

    if comprador is None:
        raise ValidationError(
            "El comprador no existe o está inactivo."
        )

    # Bloquear las filas durante la transacción.
    # Así evitamos que dos operaciones reserven
    # simultáneamente los mismos animales.

    animales = list(
        Ganado.objects
        .select_for_update()
        .filter(pk__in=ganado_ids)
        .order_by("pk")
    )

    if len(animales) != len(ganado_ids):
        raise ValidationError(
            "Uno o más animales no existen."
        )

    for animal in animales:
        if animal.estado != "DISPONIBLE":
            raise ValidationError(
                f"El animal {animal.codigo} "
                "no está disponible para reservar."
            )

    # Crear la reserva
    reserva = Reserva(
        comprador=comprador,
        fecha_vencimiento=fecha_vencimiento,
        estado="ACTIVA",
        observacion=observacion.strip(),
    )

    reserva.full_clean()
    reserva.save()

    # Relacionar los animales con la reserva
    DetalleReserva.objects.bulk_create([
        DetalleReserva(
            reserva=reserva,
            ganado=animal,
        )
        for animal in animales
    ])

    # Cambiar la disponibilidad
    for animal in animales:
        animal.estado = "RESERVADO"

    Ganado.objects.bulk_update(
        animales,
        ["estado"],
    )

    return reserva


# ==========================================
# CANCELAR RESERVA
# ==========================================

@transaction.atomic
def cancelar_reserva(
    reserva_id,
    usuario,
    motivo="",
):
    """
    Cancela una reserva activa y libera
    sus animales, si siguen reservados.
    """

    validar_administrador(usuario)

    if not isinstance(motivo, str):
        raise ValidationError(
            "El motivo debe ser un texto."
        )

    reserva = (
        Reserva.objects
        .select_for_update()
        .filter(pk=reserva_id)
        .first()
    )

    if reserva is None:
        raise ValidationError(
            "La reserva no existe."
        )

    if reserva.estado != "ACTIVA":
        raise ValidationError(
            "Solamente se pueden cancelar reservas activas."
        )

    animales_ids = list(
        DetalleReserva.objects.filter(
            reserva_id=reserva.pk
        ).values_list("ganado_id", flat=True)
    )

    animales = list(
        Ganado.objects
        .select_for_update()
        .filter(pk__in=animales_ids)
        .order_by("pk")
    )

    for animal in animales:
        if animal.estado == "RESERVADO":
            animal.estado = "DISPONIBLE"

    Ganado.objects.bulk_update(
        [
            animal
            for animal in animales
            if animal.estado == "DISPONIBLE"
        ],
        ["estado"],
    )

    reserva.estado = "CANCELADA"

    if motivo.strip():
        texto = f"Cancelación: {motivo.strip()}"

        reserva.observacion = (
            f"{reserva.observacion}\n{texto}".strip()
        )

    reserva.save(
        update_fields=["estado", "observacion"]
    )

    return reserva


# ==========================================
# VENCER RESERVAS
# ==========================================

def vencer_reservas():
    """
    Identifica reservas activas cuyo plazo terminó.

    Se ejecutará desde una tarea programada
    en una etapa posterior.
    """

    ahora = timezone.now()

    ids_vencidos = list(
        Reserva.objects.filter(
            estado="ACTIVA",
            fecha_vencimiento__lte=ahora,
        ).values_list("pk", flat=True)
    )

    total = 0

    for reserva_id in ids_vencidos:
        if vencer_reserva_individual(
            reserva_id,
            ahora,
        ):
            total += 1

    return total


@transaction.atomic
def vencer_reserva_individual(
    reserva_id,
    ahora=None,
):
    """
    Procesa una reserva vencida de forma atómica.
    """

    if ahora is None:
        ahora = timezone.now()

    reserva = (
        Reserva.objects
        .select_for_update()
        .filter(pk=reserva_id)
        .first()
    )

    if reserva is None:
        return False

    if reserva.estado != "ACTIVA":
        return False

    if reserva.fecha_vencimiento > ahora:
        return False

    animales_ids = list(
        DetalleReserva.objects.filter(
            reserva_id=reserva.pk
        ).values_list("ganado_id", flat=True)
    )

    animales = list(
        Ganado.objects
        .select_for_update()
        .filter(
            pk__in=animales_ids,
            estado="RESERVADO",
        )
        .order_by("pk")
    )

    for animal in animales:
        animal.estado = "DISPONIBLE"

    if animales:
        Ganado.objects.bulk_update(
            animales,
            ["estado"],
        )

    reserva.estado = "VENCIDA"
    reserva.save(update_fields=["estado"])

    return True
