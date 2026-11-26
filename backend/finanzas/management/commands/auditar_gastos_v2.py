
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db.models import Count, DecimalField, Sum
from django.db.models.functions import Coalesce

from finanzas.models import GastoOperativo, DistribucionGasto


class Command(BaseCommand):
    help = "Audita los gastos operativos y sus distribuciones en BoviMec-V2."

    def handle(self, *args, **options):

        self.stdout.write("")
        self.stdout.write("=" * 60)
        self.stdout.write("BOVIMEC-V2 | AUDITORÍA DE GASTOS")
        self.stdout.write("=" * 60)

        gastos = GastoOperativo.objects.annotate(
            total_distribuido=Coalesce(
                Sum("distribuciones__monto_asignado"),
                Decimal("0.00"),
                output_field=DecimalField(
                    max_digits=18,
                    decimal_places=2,
                ),
            ),
            cantidad_distribuciones=Count(
                "distribuciones",
            ),
        ).order_by("id")

        total_gastos = Decimal("0.00")
        total_distribuido = Decimal("0.00")

        correctos = 0
        inconsistentes = 0
        sin_distribucion = 0

        for gasto in gastos.iterator():

            monto = gasto.monto
            asignado = gasto.total_distribuido

            total_gastos += monto
            total_distribuido += asignado

            if gasto.cantidad_distribuciones == 0:

                sin_distribucion += 1

                self.stdout.write(
                    self.style.WARNING(
                        f"[SIN DISTRIBUCIÓN] "
                        f"Gasto #{gasto.id} | "
                        f"{gasto.concepto} | "
                        f"Bs {monto}"
                    )
                )

                continue

            if monto != asignado:

                inconsistentes += 1
                diferencia = monto - asignado

                self.stdout.write(
                    self.style.ERROR(
                        f"[DIFERENCIA] "
                        f"Gasto #{gasto.id} | "
                        f"{gasto.concepto} | "
                        f"Original Bs {monto} | "
                        f"Distribuido Bs {asignado} | "
                        f"Diferencia Bs {diferencia}"
                    )
                )

                continue

            correctos += 1

        destinos_invalidos = DistribucionGasto.objects.filter(
            ganado__isnull=True,
            lote__isnull=True,
        ).count()

        destinos_duplicados = DistribucionGasto.objects.filter(
            ganado__isnull=False,
            lote__isnull=False,
        ).count()

        importes_invalidos = DistribucionGasto.objects.filter(
            monto_asignado__lte=0,
        ).count()

        self.stdout.write("")
        self.stdout.write("-" * 60)
        self.stdout.write("RESUMEN GENERAL")
        self.stdout.write("-" * 60)

        self.stdout.write(
            f"Gastos registrados: {correctos + inconsistentes + sin_distribucion}"
        )

        self.stdout.write(
            f"Gastos correctos: {correctos}"
        )

        self.stdout.write(
            f"Gastos con diferencias: {inconsistentes}"
        )

        self.stdout.write(
            f"Gastos sin distribución: {sin_distribucion}"
        )

        self.stdout.write(
            f"Distribuciones sin destino: {destinos_invalidos}"
        )

        self.stdout.write(
            f"Distribuciones con doble destino: {destinos_duplicados}"
        )

        self.stdout.write(
            f"Distribuciones con importe inválido: {importes_invalidos}"
        )

        self.stdout.write("")
        self.stdout.write(
            f"Total gastos: Bs {total_gastos:.2f}"
        )

        self.stdout.write(
            f"Total distribuido: Bs {total_distribuido:.2f}"
        )

        self.stdout.write(
            f"Diferencia global: "
            f"Bs {total_gastos - total_distribuido:.2f}"
        )

        errores = (
            inconsistentes
            + sin_distribucion
            + destinos_invalidos
            + destinos_duplicados
            + importes_invalidos
        )

        self.stdout.write("")
        self.stdout.write("=" * 60)

        if errores == 0:

            self.stdout.write(
                self.style.SUCCESS(
                    "AUDITORÍA SATISFACTORIA: "
                    "Los gastos y distribuciones son consistentes."
                )
            )

        else:

            self.stdout.write(
                self.style.WARNING(
                    "AUDITORÍA CON OBSERVACIONES: "
                    "Revisar las inconsistencias detectadas."
                )
            )

        self.stdout.write("=" * 60)
