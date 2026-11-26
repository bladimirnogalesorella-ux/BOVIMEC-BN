
from django.core.management.base import BaseCommand

from comercial.reservas_services import vencer_reservas


class Command(BaseCommand):
    help = (
        "Procesa las reservas vencidas de BoviMec "
        "y libera los animales correspondientes."
    )

    def handle(self, *args, **options):
        total = vencer_reservas()

        self.stdout.write(
            self.style.SUCCESS(
                f"Proceso completado. "
                f"Reservas vencidas procesadas: {total}"
            )
        )
