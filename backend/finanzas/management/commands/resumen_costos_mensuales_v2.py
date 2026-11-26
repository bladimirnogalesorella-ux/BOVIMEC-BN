
import calendar
from datetime import date
from decimal import Decimal

from django.core.management.base import BaseCommand, CommandError
from django.db.models import Sum

from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
)
from finanzas.costos_lote_v2 import calcular_costos_lote
from ganado.models import Lote


CERO = Decimal("0.00")


class Command(BaseCommand):
    help = (
        "Reporte mensual de compras colectivas y gastos "
        "operativos por lote, sin duplicar gastos reclasificados."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--lote",
            type=int,
            required=True,
            help="ID del lote.",
        )

        parser.add_argument(
            "--anio",
            type=int,
            required=True,
            help="Año del reporte.",
        )

    def handle(self, *args, **options):
        lote_id = options["lote"]
        anio = options["anio"]

        if lote_id <= 0:
            raise CommandError("El ID del lote debe ser positivo.")

        if not 2000 <= anio <= 2100:
            raise CommandError("El año está fuera del rango permitido.")

        lote = Lote.objects.filter(pk=lote_id).first()

        if lote is None:
            raise CommandError("El lote seleccionado no existe.")

        self.stdout.write("")
        self.stdout.write("=" * 70)
        self.stdout.write("BOVIMEC-V2 | RESUMEN MENSUAL DE COSTOS")
        self.stdout.write("=" * 70)
        self.stdout.write(f"Lote: {lote.nombre} (ID {lote.id})")
        self.stdout.write(f"Año: {anio}")
        self.stdout.write("")

        ids_reclasificados = list(
            CompraCabezasLote.objects.filter(
                gasto_origen_id__isnull=False,
            ).values_list(
                "gasto_origen_id",
                flat=True,
            )
        )

        compras_anuales = CERO
        gastos_anuales = CERO
        excluidos_anuales = CERO

        self.stdout.write(
            f"{'MES':<10}"
            f"{'COMPRAS':>19}"
            f"{'GASTOS OPERATIVOS':>22}"
            f"{'RECLASIFICADO':>19}"
        )

        self.stdout.write("-" * 70)

        for mes in range(1, 13):
            inicio = date(anio, mes, 1)

            ultimo_dia = calendar.monthrange(
                anio, mes
            )[1]

            fin = date(anio, mes, ultimo_dia)

            compras_mes = CompraCabezasLote.objects.filter(
                lote_id=lote_id,
                fecha_compra__range=(inicio, fin),
            )

            total_compras = sum(
                (compra.total for compra in compras_mes),
                CERO,
            )

            costos = calcular_costos_lote(
                lote_id=lote_id,
                fecha_inicio=inicio,
                fecha_fin=fin,
            )

            distribuciones_reclasificadas = (
                DistribucionGasto.objects.filter(
                    lote_id=lote_id,
                    gasto_id__in=ids_reclasificados,
                    gasto__fecha_gasto__range=(inicio, fin),
                )
            )

            excluido = (
                distribuciones_reclasificadas.aggregate(
                    total=Sum("monto_asignado")
                )["total"]
                or CERO
            )

            gastos_operativos = (
                costos.total - excluido
            )

            if gastos_operativos < CERO:
                raise CommandError(
                    f"Costos inconsistentes en {anio}-{mes:02d}: "
                    "las reclasificaciones exceden los costos "
                    "calculados."
                )

            compras_anuales += total_compras
            gastos_anuales += gastos_operativos
            excluidos_anuales += excluido

            self.stdout.write(
                f"{anio}-{mes:02d}  "
                f"{total_compras:>17,.2f}"
                f"{gastos_operativos:>22,.2f}"
                f"{excluido:>19,.2f}"
            )

        self.stdout.write("-" * 70)

        self.stdout.write(
            f"{'TOTAL':<10}"
            f"{compras_anuales:>19,.2f}"
            f"{gastos_anuales:>22,.2f}"
            f"{excluidos_anuales:>19,.2f}"
        )

        self.stdout.write("")
        self.stdout.write("RESUMEN ANUAL")
        self.stdout.write(
            f"Adquisiciones colectivas: Bs {compras_anuales:.2f}"
        )
        self.stdout.write(
            f"Gastos operativos: Bs {gastos_anuales:.2f}"
        )
        self.stdout.write(
            f"Distribuciones reclasificadas: "
            f"Bs {excluidos_anuales:.2f}"
        )

        self.stdout.write("")
        self.stdout.write(
            "Las reclasificaciones se muestran para control "
            "y no se suman a los gastos operativos."
        )
        self.stdout.write(
            "Este reporte no incluye compras individuales, "
            "ventas, cobros, ingresos adicionales ni pagos "
            "de adquisiciones."
        )
        self.stdout.write(
            "No representa utilidad neta ni flujo de caja."
        )

        self.stdout.write("")
        self.stdout.write(
            self.style.SUCCESS(
                "Reporte generado sin modificar PostgreSQL."
            )
        )
