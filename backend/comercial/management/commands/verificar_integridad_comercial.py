
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db.models import Count
from django.utils import timezone

from comercial.models import (
    Venta,
    Reserva,
    DetalleVenta,
    DetalleReserva,
)


class Command(BaseCommand):
    help = "Verifica la integridad comercial de BoviMec"

    def handle(self, *args, **options):
        errores = []
        advertencias = []

        self.stdout.write(
            "\nBOVIMEC - VERIFICACION DE INTEGRIDAD"
        )
        self.stdout.write("=" * 45)

        # ======================================
        # VERIFICAR VENTAS
        # ======================================

        ventas = (
            Venta.objects
            .select_related("reserva", "comprador")
            .prefetch_related("detalles__ganado")
            .all()
        )

        for venta in ventas:
            detalles = list(venta.detalles.all())

            if not detalles:
                errores.append(
                    f"Venta {venta.numero_venta}: "
                    "no tiene animales."
                )
                continue

            total_calculado = sum(
                (
                    detalle.precio_venta
                    for detalle in detalles
                ),
                Decimal("0.00"),
            )

            if venta.total != total_calculado:
                errores.append(
                    f"Venta {venta.numero_venta}: "
                    "el total no coincide."
                )

            # Comprobar ventas confirmadas
            if venta.estado == "CONFIRMADA":
                for detalle in detalles:
                    animal = detalle.ganado

                    if animal.estado != "VENDIDO":
                        errores.append(
                            f"Animal {animal.codigo}: "
                            "tiene venta confirmada, "
                            "pero no figura como VENDIDO."
                        )

                    if animal.lote_actual_id is not None:
                        errores.append(
                            f"Animal {animal.codigo}: "
                            "fue vendido, pero sigue "
                            "asignado a un lote."
                        )

                    if animal.publicado:
                        errores.append(
                            f"Animal {animal.codigo}: "
                            "fue vendido, pero sigue "
                            "publicado."
                        )

            # Comprobar relación con reserva
            if venta.reserva_id is not None:
                reserva = venta.reserva

                if (
                    venta.comprador_id
                    != reserva.comprador_id
                ):
                    errores.append(
                        f"Venta {venta.numero_venta}: "
                        "el comprador no coincide "
                        "con el de la reserva."
                    )

                ids_reservados = set(
                    DetalleReserva.objects.filter(
                        reserva_id=reserva.pk
                    ).values_list(
                        "ganado_id",
                        flat=True,
                    )
                )

                for detalle in detalles:
                    if detalle.ganado_id not in ids_reservados:
                        errores.append(
                            f"Venta {venta.numero_venta}: "
                            "incluye un animal ajeno "
                            "a su reserva."
                        )

        # ======================================
        # DETECTAR VENTAS DUPLICADAS
        # ======================================

        duplicados = (
            DetalleVenta.objects
            .filter(venta__estado="CONFIRMADA")
            .values("ganado_id")
            .annotate(
                cantidad=Count(
                    "venta_id",
                    distinct=True,
                )
            )
            .filter(cantidad__gt=1)
        )

        for duplicado in duplicados:
            errores.append(
                f"Animal ID {duplicado['ganado_id']}: "
                "aparece en varias ventas confirmadas."
            )

        # ======================================
        # VERIFICAR RESERVAS
        # ======================================

        reservas = (
            Reserva.objects
            .prefetch_related("detalles__ganado")
            .all()
        )

        ahora = timezone.now()

        for reserva in reservas:
            detalles = list(reserva.detalles.all())

            if reserva.estado == "ACTIVA":
                if reserva.fecha_vencimiento <= ahora:
                    advertencias.append(
                        f"Reserva #{reserva.pk}: "
                        "sigue ACTIVA, pero ya venció."
                    )

                for detalle in detalles:
                    if detalle.ganado.estado not in (
                        "RESERVADO",
                        "VENDIDO",
                    ):
                        errores.append(
                            f"Reserva #{reserva.pk}: "
                            f"el animal "
                            f"{detalle.ganado.codigo} "
                            "tiene un estado incompatible."
                        )

            if reserva.estado == "CONCRETADA":
                for detalle in detalles:
                    if detalle.ganado.estado != "VENDIDO":
                        errores.append(
                            f"Reserva #{reserva.pk}: "
                            "está CONCRETADA, pero "
                            f"el animal "
                            f"{detalle.ganado.codigo} "
                            "no está vendido."
                        )

        # ======================================
        # MOSTRAR RESULTADOS
        # ======================================

        self.stdout.write(
            f"\nVentas analizadas: {ventas.count()}"
        )

        self.stdout.write(
            f"Reservas analizadas: {reservas.count()}"
        )

        self.stdout.write(
            f"Errores encontrados: {len(errores)}"
        )

        self.stdout.write(
            f"Advertencias: {len(advertencias)}"
        )

        for error in errores:
            self.stdout.write(
                self.style.ERROR(
                    f"ERROR: {error}"
                )
            )

        for advertencia in advertencias:
            self.stdout.write(
                self.style.WARNING(
                    f"AVISO: {advertencia}"
                )
            )

        if not errores and not advertencias:
            self.stdout.write(
                self.style.SUCCESS(
                    "\nVERIFICACION COMPLETADA SIN "
                    "INCONSISTENCIAS DETECTADAS."
                )
            )
        elif not errores:
            self.stdout.write(
                self.style.WARNING(
                    "\nVERIFICACION COMPLETADA "
                    "CON ADVERTENCIAS."
                )
            )
        else:
            self.stdout.write(
                self.style.ERROR(
                    "\nSE DETECTARON INCONSISTENCIAS."
                )
            )
