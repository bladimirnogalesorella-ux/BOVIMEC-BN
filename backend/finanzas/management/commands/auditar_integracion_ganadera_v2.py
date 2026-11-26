
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db.models import Q, Sum

from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
    GastoOperativo,
)
from ganado.models import Lote, MovimientoCabezasLote


CERO = Decimal("0.00")


class Command(BaseCommand):
    help = (
        "Audita conexiones entre gastos, compras "
        "colectivas, lotes e inventario. "
        "No modifica la base de datos."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--lote-id",
            type=int,
            default=None,
            help="Opcional: auditar un solo lote.",
        )

    def handle(self, *args, **options):
        lotes = Lote.objects.order_by("id")

        if options["lote_id"] is not None:
            lotes = lotes.filter(
                pk=options["lote_id"]
            )

        if not lotes.exists():
            self.stdout.write(
                self.style.WARNING(
                    "No se encontraron lotes."
                )
            )
            return

        errores = 0
        advertencias = 0
        compras_total = CERO
        lotes_auditados = 0

        self.stdout.write(
            "\nBOVIMEC-V2 | AUDITORIA DE INTEGRACION"
        )
        self.stdout.write("=" * 55)

        for lote in lotes:
            lotes_auditados += 1

            compras = list(
                CompraCabezasLote.objects
                .filter(lote_id=lote.pk)
                .select_related("gasto_origen")
                .order_by("id")
            )

            iniciales = sum(
                c.cantidad
                for c in compras
                if c.tipo == "INICIAL"
            )

            adicionales = sum(
                c.cantidad
                for c in compras
                if c.tipo == "ADICIONAL"
            )

            movimientos = (
                MovimientoCabezasLote.objects
                .filter(lote_id=lote.pk)
            )

            vendidos = (
                movimientos.filter(
                    tipo="VENTA",
                    venta__estado="CONFIRMADA",
                )
                .aggregate(s=Sum("cantidad"))["s"]
                or 0
            )

            bajas = (
                movimientos.filter(tipo="BAJA")
                .aggregate(s=Sum("cantidad"))["s"]
                or 0
            )

            pendientes = (
                movimientos.filter(
                    tipo="VENTA",
                    venta__estado="PENDIENTE",
                )
                .aggregate(s=Sum("cantidad"))["s"]
                or 0
            )

            existencia = (
                lote.cantidad_inicial
                + adicionales
                - vendidos
                - bajas
            )

            total_lote = sum(
                (c.total for c in compras),
                CERO,
            )
            compras_total += total_lote

            self.stdout.write(
                f"\nLOTE #{lote.pk}: {lote.nombre}"
            )
            self.stdout.write(
                f"Iniciales: {lote.cantidad_inicial}"
            )
            self.stdout.write(
                f"Compras iniciales: {iniciales}"
            )
            self.stdout.write(
                f"Compras adicionales: {adicionales}"
            )
            self.stdout.write(
                f"Ventas confirmadas: {vendidos}"
            )
            self.stdout.write(
                f"Bajas: {bajas}"
            )
            self.stdout.write(
                f"Ventas pendientes: {pendientes}"
            )
            self.stdout.write(
                f"Existencia calculada: {existencia}"
            )
            self.stdout.write(
                f"Importe adquirido: Bs {total_lote:.2f}"
            )

            if existencia < 0:
                errores += 1
                self.stderr.write(
                    self.style.ERROR(
                        "ERROR: Inventario negativo."
                    )
                )

            if iniciales > lote.cantidad_inicial:
                errores += 1
                self.stderr.write(
                    self.style.ERROR(
                        "ERROR: Compras iniciales "
                        "superan la cantidad inicial."
                    )
                )

            elif iniciales != lote.cantidad_inicial:
                advertencias += 1
                self.stdout.write(
                    self.style.WARNING(
                        "PENDIENTE: No hay respaldo "
                        "completo del costo inicial."
                    )
                )

            for compra in compras:
                if compra.tipo not in (
                    "INICIAL",
                    "ADICIONAL",
                ):
                    errores += 1
                    self.stderr.write(
                        self.style.ERROR(
                            f"ERROR: Compra #{compra.pk} "
                            "tiene un tipo desconocido."
                        )
                    )

                gasto = compra.gasto_origen

                if gasto is None:
                    advertencias += 1
                    self.stdout.write(
                        f"Compra #{compra.pk}: "
                        "sin gasto historico vinculado."
                    )
                    continue

                distribuciones = (
                    DistribucionGasto.objects
                    .filter(gasto_id=gasto.pk)
                )

                total_distribuido = (
                    distribuciones.filter(
                        lote_id=lote.pk,
                        ganado__isnull=True,
                    )
                    .aggregate(
                        s=Sum("monto_asignado")
                    )["s"]
                    or CERO
                )

                total_todas = (
                    distribuciones.aggregate(
                        s=Sum("monto_asignado")
                    )["s"]
                    or CERO
                )

                correcto = (
                    gasto.monto == compra.total
                    and total_distribuido == compra.total
                    and total_todas == compra.total
                    and gasto.fecha_gasto
                    == compra.fecha_compra
                )

                if correcto:
                    self.stdout.write(
                        self.style.SUCCESS(
                            f"[OK] Compra #{compra.pk} "
                            f"<-> Gasto #{gasto.pk}"
                        )
                    )
                else:
                    errores += 1
                    self.stderr.write(
                        self.style.ERROR(
                            f"ERROR: Compra #{compra.pk} "
                            f"y gasto #{gasto.pk} "
                            "no estan conciliados."
                        )
                    )

        # Buscar gastos que podrían representar
        # adquisiciones sin compra vinculada.
        # Solo se informa; no se reclasifican.
        gastos_posibles = (
            GastoOperativo.objects
            .filter(
                Q(descripcion__icontains="compra")
                | Q(descripcion__icontains="terneros")
                | Q(descripcion__icontains="adquisicion")
            )
            .filter(
                compra_colectiva_reclasificada__isnull=True
            )
            .order_by("id")
        )

        if options["lote_id"] is not None:
            ids_gastos = DistribucionGasto.objects.filter(
                lote_id=options["lote_id"]
            ).values("gasto_id")

            gastos_posibles = gastos_posibles.filter(
                pk__in=ids_gastos
            )

        self.stdout.write(
            "\nPOSIBLES ADQUISICIONES SIN VINCULO"
        )

        encontrados = 0

        for gasto in gastos_posibles:
            encontrados += 1
            self.stdout.write(
                f"Revisar gasto #{gasto.pk}: "
                f"{gasto.concepto}, "
                f"Bs {gasto.monto:.2f}"
            )

        if not encontrados:
            self.stdout.write(
                "No se encontraron candidatos "
                "por descripcion."
            )

        self.stdout.write("\n" + "=" * 55)
        self.stdout.write(
            f"Lotes auditados: {lotes_auditados}"
        )
        self.stdout.write(
            f"Compras registradas: "
            f"Bs {compras_total:.2f}"
        )
        self.stdout.write(f"Errores: {errores}")
        self.stdout.write(
            f"Advertencias: {advertencias}"
        )
        self.stdout.write(
            "AUDITORIA TERMINADA. SOLO LECTURA."
        )
