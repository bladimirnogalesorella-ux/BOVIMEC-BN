
from datetime import date
from decimal import Decimal

from django.core.management.base import (
    BaseCommand,
    CommandError,
)
from django.db import transaction

from finanzas.models import (
    DistribucionGasto,
    GastoOperativo,
    CompraCabezasLote,
)
from ganado.models import Lote


class Command(BaseCommand):
    help = (
        "Registra de manera segura la compra "
        "colectiva inicial de WADALAJARA."
    )

    LOTE_ID = 6
    GASTO_ID = 1

    FECHA = date(2026, 11, 18)
    CANTIDAD = 100
    PRECIO = Decimal("4000.00")
    TOTAL = Decimal("400000.00")

    def add_arguments(self, parser):
        parser.add_argument(
            "--confirmar",
            action="store_true",
            help="Guardar la compra después de verificar.",
        )

    @transaction.atomic
    def handle(self, *args, **options):

        # =====================================
        # 1. VERIFICAR LOTE
        # =====================================

        lote = (
            Lote.objects
            .select_for_update()
            .filter(pk=self.LOTE_ID)
            .first()
        )

        if lote is None:
            raise CommandError(
                "No existe el lote WADALAJARA (ID 6)."
            )

        if lote.cantidad_inicial != self.CANTIDAD:
            raise CommandError(
                "La cantidad inicial del lote "
                "no coincide con 100 cabezas."
            )

        # =====================================
        # 2. VERIFICAR GASTO HISTÓRICO
        # =====================================

        gasto = (
            GastoOperativo.objects
            .select_for_update()
            .filter(pk=self.GASTO_ID)
            .first()
        )

        if gasto is None:
            raise CommandError(
                "No existe el gasto ID 1."
            )

        if gasto.monto != self.TOTAL:
            raise CommandError(
                "El gasto original no es de Bs 400000."
            )

        if gasto.fecha_gasto != self.FECHA:
            raise CommandError(
                "La fecha del gasto original cambió."
            )

        # =====================================
        # 3. REVISAR LAS DISTRIBUCIONES
        # =====================================

        distribuciones = list(
            DistribucionGasto.objects
            .select_for_update()
            .filter(gasto_id=self.GASTO_ID)
        )

        if len(distribuciones) != 1:
            raise CommandError(
                "El gasto debe tener exactamente "
                "una distribución. Revisá los datos."
            )

        asignacion = distribuciones[0]

        if asignacion.lote_id != self.LOTE_ID:
            raise CommandError(
                "El gasto no está asignado "
                "al lote WADALAJARA."
            )

        if asignacion.ganado_id is not None:
            raise CommandError(
                "El gasto tiene asignación "
                "a un animal individual."
            )

        if asignacion.monto_asignado != self.TOTAL:
            raise CommandError(
                "El gasto asignado no coincide "
                "con Bs 400000."
            )

        # =====================================
        # 4. IMPEDIR COMPRAS DUPLICADAS
        # =====================================

        existente = (
            CompraCabezasLote.objects
            .select_for_update()
            .filter(gasto_origen_id=self.GASTO_ID)
            .first()
        )

        if existente is not None:

            if (
                existente.lote_id != self.LOTE_ID
                or existente.fecha_compra != self.FECHA
                or existente.cantidad != self.CANTIDAD
                or existente.precio_unitario != self.PRECIO
            ):
                raise CommandError(
                    "Ya existe una compra vinculada "
                    "al gasto ID 1, pero sus datos "
                    "son diferentes."
                )

            self.stdout.write(
                self.style.SUCCESS(
                    "La compra ya estaba registrada. "
                    "No se duplicó ningún registro."
                )
            )

            self.stdout.write(
                f"Compra ID: {existente.pk}"
            )

            return

        duplicada = (
            CompraCabezasLote.objects
            .filter(
                lote_id=self.LOTE_ID,
                fecha_compra=self.FECHA,
                cantidad=self.CANTIDAD,
                precio_unitario=self.PRECIO,
            )
            .exists()
        )

        if duplicada:
            raise CommandError(
                "Existe una compra colectiva "
                "con los mismos datos. "
                "No se creó otra compra."
            )

        # =====================================
        # 5. MOSTRAR LA OPERACIÓN
        # =====================================

        self.stdout.write("")
        self.stdout.write(
            "===== COMPRA COLECTIVA ====="
        )

        self.stdout.write(
            f"Lote: {lote.nombre} (ID {lote.pk})"
        )

        self.stdout.write(
            f"Gasto original: ID {gasto.pk}"
        )

        self.stdout.write(
            f"Fecha: {self.FECHA}"
        )

        self.stdout.write(
            f"Cantidad: {self.CANTIDAD} bovinos"
        )

        self.stdout.write(
            f"Precio unitario: Bs {self.PRECIO}"
        )

        self.stdout.write(
            f"Total compra: Bs {self.TOTAL}"
        )

        # =====================================
        # 6. MODO PREVISUALIZACIÓN
        # =====================================

        if not options["confirmar"]:

            self.stdout.write("")
            self.stdout.write(
                self.style.WARNING(
                    "PREVISUALIZACIÓN: "
                    "No se guardó ningún cambio."
                )
            )

            self.stdout.write(
                "Para registrar ejecutá:"
            )

            self.stdout.write(
                "python manage.py "
                "registrar_compra_colectiva_v2 "
                "--confirmar"
            )

            return

        # =====================================
        # 7. REGISTRAR LA COMPRA
        # =====================================

        compra = CompraCabezasLote(
            lote=lote,
            gasto_origen=gasto,
            proveedor=None,
            fecha_compra=self.FECHA,
            cantidad=self.CANTIDAD,
            precio_unitario=self.PRECIO,
            observacion=(
                "Compra inicial de 100 torillos "
                "a Bs 4000 por cabeza. "
                "Origen: gasto histórico ID 1."
            ),
        )

        # Validar antes de guardar.
        compra.full_clean()

        compra.save()

        # =====================================
        # 8. CONFIRMAR RESULTADO
        # =====================================

        self.stdout.write("")
        self.stdout.write(
            self.style.SUCCESS(
                "COMPRA REGISTRADA CORRECTAMENTE."
            )
        )

        self.stdout.write(
            f"Compra ID: {compra.pk}"
        )

        self.stdout.write(
            f"Total: Bs {compra.total}"
        )

        self.stdout.write(
            "El gasto original se conservó."
        )

        self.stdout.write(
            "No se crearon fichas individuales."
        )
