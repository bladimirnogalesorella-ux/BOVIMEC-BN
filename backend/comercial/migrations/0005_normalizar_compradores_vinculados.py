from django.db import migrations


def normalizar_compradores(apps, schema_editor):
    Reserva = apps.get_model("comercial", "Reserva")
    Venta = apps.get_model("comercial", "Venta")

    db = schema_editor.connection.alias

    reservas = Reserva.objects.using(db)
    ventas = Venta.objects.using(db)

    # Verificar reservas vinculadas a solicitudes.
    for reserva in reservas.filter(
        solicitud__isnull=False
    ).select_related("solicitud"):

        comprador_correcto = reserva.solicitud.comprador_id

        if (
            reserva.comprador_id is not None
            and reserva.comprador_id != comprador_correcto
        ):
            raise ValueError(
                f"Reserva {reserva.pk}: comprador inconsistente."
            )

    # Verificar ventas vinculadas a reservas.
    for venta in ventas.filter(
        reserva__isnull=False
    ).select_related("reserva__solicitud"):

        reserva = venta.reserva

        if reserva.solicitud_id is not None:
            comprador_correcto = reserva.solicitud.comprador_id
        else:
            comprador_correcto = reserva.comprador_id

        if comprador_correcto is None:
            raise ValueError(
                f"Venta {venta.pk}: reserva sin comprador."
            )

        if (
            venta.comprador_id is not None
            and venta.comprador_id != comprador_correcto
        ):
            raise ValueError(
                f"Venta {venta.pk}: comprador inconsistente."
            )

    # Las operaciones directas necesitan comprador.
    if reservas.filter(
        solicitud__isnull=True,
        comprador__isnull=True
    ).exists():
        raise ValueError("Existen reservas directas sin comprador.")

    if ventas.filter(
        reserva__isnull=True,
        comprador__isnull=True
    ).exists():
        raise ValueError("Existen ventas directas sin comprador.")

    # Eliminar referencias redundantes.
    reservas.filter(
        solicitud__isnull=False
    ).update(comprador_id=None)

    ventas.filter(
        reserva__isnull=False
    ).update(comprador_id=None)


def revertir_normalizacion(apps, schema_editor):
    Reserva = apps.get_model("comercial", "Reserva")
    Venta = apps.get_model("comercial", "Venta")

    db = schema_editor.connection.alias

    # Recuperar primero los compradores de las ventas.
    for venta in Venta.objects.using(db).filter(
        reserva__isnull=False,
        comprador__isnull=True
    ).select_related("reserva__solicitud"):

        reserva = venta.reserva

        if reserva.solicitud_id is not None:
            comprador_id = reserva.solicitud.comprador_id
        else:
            comprador_id = reserva.comprador_id

        if comprador_id is None:
            raise ValueError(
                f"No se puede recuperar el comprador de venta {venta.pk}."
            )

        Venta.objects.using(db).filter(
            pk=venta.pk
        ).update(comprador_id=comprador_id)

    # Recuperar los compradores de las reservas.
    for reserva in Reserva.objects.using(db).filter(
        solicitud__isnull=False,
        comprador__isnull=True
    ).select_related("solicitud"):

        Reserva.objects.using(db).filter(
            pk=reserva.pk
        ).update(
            comprador_id=reserva.solicitud.comprador_id
        )


class Migration(migrations.Migration):

    dependencies = [
        (
            "comercial",
            "0004_alter_reserva_comprador_alter_venta_comprador",
        ),
    ]

    operations = [
        migrations.RunPython(
            normalizar_compradores,
            revertir_normalizacion,
        ),
    ]