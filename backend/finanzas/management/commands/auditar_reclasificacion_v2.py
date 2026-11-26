
from collections import defaultdict
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db.models import Sum

from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
)


CERO = Decimal("0.00")


class Command(BaseCommand):
    help = (
        "Audita compras colectivas reclasificadas "
        "y evita confundirlas con gastos operativos."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--lote",
            type=int,
            default=None,
            help="ID del lote a revisar.",
        )

    def handle(self, *args, **options):
        lote_id = options["lote"]

        if lote_id is not None and lote_id <= 0:
            self.stderr.write(
                self.style.ERROR("ID de lote no válido.")
            )
            return

        compras = CompraCabezasLote.objects.select_related(
            "lote",
        ).order_by("lote_id", "id")

        distribuciones = DistribucionGasto.objects.filter(
            lote_id__isnull=False,
        )

        if lote_id is not None:
            compras = compras.filter(lote_id=lote_id)
            distribuciones = distribuciones.filter(
                lote_id=lote_id,
            )

        # Gastos que fueron reclasificados
        # como compras colectivas.
        ids_reclasificados = set(
            CompraCabezasLote.objects.filter(
                gasto_origen_id__isnull=False,
            ).values_list("gasto_origen_id", flat=True)
        )

        # Gastos operativos reales:
        # excluimos aquellos reclasificados.
        gastos_operativos = (
            distribuciones.exclude(
                gasto_id__in=ids_reclasificados,
            )
            .values("lote_id")
            .annotate(total=Sum("monto_asignado"))
        )

        gastos_por_lote = {
            fila["lote_id"]: fila["total"] or CERO
            for fila in gastos_operativos
        }

        compras_por_lote = defaultdict(
            lambda: CERO
        )

        errores = 0
        total_excluido = CERO

        self.stdout.write("")
        self.stdout.write("=" * 65)
        self.stdout.write(
            "BOVIMEC-V2 | RECLASIFICACIÓN CONTABLE"
        )
        self.stdout.write("=" * 65)

        for compra in compras:
            total_compra = compra.total

            compras_por_lote[
                compra.lote_id
            ] += total_compra

            self.stdout.write("")
            self.stdout.write(
                f"Lote: {compra.lote.nombre} "
                f"(ID {compra.lote_id})"
            )
            self.stdout.write(
                f"Compra colectiva #{compra.id}"
            )
            self.stdout.write(
                f"Cantidad: {compra.cantidad} bovinos"
            )
            self.stdout.write(
                f"Valor de adquisición: "
                f"Bs {total_compra:.2f}"
            )

            if compra.gasto_origen_id is None:
                self.stdout.write(
                    "Gasto histórico: no vinculado"
                )
                continue

            asignaciones = (
                DistribucionGasto.objects.filter(
                    gasto_id=compra.gasto_origen_id,
                )
            )

            total_historico = (
                asignaciones.aggregate(
                    total=Sum("monto_asignado")
                )["total"]
                or CERO
            )

            asignado_al_lote = (
                asignaciones.filter(
                    lote_id=compra.lote_id,
                ).aggregate(
                    total=Sum("monto_asignado")
                )["total"]
                or CERO
            )

            total_excluido += total_historico

            self.stdout.write(
                f"Gasto histórico: "
                f"#{compra.gasto_origen_id}"
            )

            self.stdout.write(
                f"Histórico distribuido: "
                f"Bs {total_historico:.2f}"
            )

            if (
                total_historico != total_compra
                or asignado_al_lote != total_compra
            ):
                errores += 1
                self.stdout.write(
                    self.style.ERROR(
                        "INCONSISTENCIA: revisar "
                        "compra y distribuciones."
                    )
                )
            else:
                self.stdout.write(
                    self.style.SUCCESS(
                        "Reclasificación consistente."
                    )
                )

        self.stdout.write("")
        self.stdout.write("-" * 65)
        self.stdout.write(
            "RESUMEN DE COMPRAS Y GASTOS POR LOTE"
        )
        self.stdout.write("-" * 65)

        lotes = sorted(
            set(compras_por_lote)
            | set(gastos_por_lote)
        )

        for pk in lotes:
            adquisiciones = compras_por_lote[pk]
            operativos = gastos_por_lote.get(
                pk, CERO
            )

            self.stdout.write(
                f"Lote #{pk}: "
                f"Compras Bs {adquisiciones:.2f} | "
                f"Gastos operativos Bs {operativos:.2f}"
            )

        self.stdout.write("")
        self.stdout.write(
            f"Importe histórico reclasificado: "
            f"Bs {total_excluido:.2f}"
        )

        self.stdout.write(
            f"Compras con inconsistencias: {errores}"
        )

        self.stdout.write("")
        self.stdout.write(
            "NOTA: Este resumen no es la utilidad neta. "
            "No incluye compras individuales, gastos "
            "asignados directamente a animales, ventas "
            "ni ingresos adicionales."
        )

        self.stdout.write(
            "No se modificó ningún registro."
        )
