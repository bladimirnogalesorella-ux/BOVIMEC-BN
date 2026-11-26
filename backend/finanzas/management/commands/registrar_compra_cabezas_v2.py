
from datetime import date
from decimal import Decimal, InvalidOperation

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.db.models import Q, Sum

from finanzas.models import (
    CompraCabezasLote,
    DistribucionGasto,
    GastoOperativo,
)
from ganado.models import (
    Lote,
    MovimientoCabezasLote,
    Ganado,
    BajaGanado,
    MovimientoLote,
)


class Command(BaseCommand):
    help = (
        "Registra compras iniciales o adicionales "
        "para cualquier lote, vinculando un gasto existente."
    )

    def add_arguments(self, parser):
        parser.add_argument("--lote-id", type=int, required=True)
        parser.add_argument("--gasto-id", type=int, required=True)
        parser.add_argument("--cantidad", type=int, required=True)
        parser.add_argument("--precio", required=True)
        parser.add_argument("--fecha", required=True)

        parser.add_argument(
            "--tipo",
            required=True,
            choices=["INICIAL", "ADICIONAL"],
        )

        parser.add_argument(
            "--confirmar",
            action="store_true",
        )

    def convertir_precio(self, valor):
        try:
            precio = Decimal(valor)
        except (InvalidOperation, TypeError, ValueError):
            raise CommandError("El precio no es valido.")

        if (
            not precio.is_finite()
            or precio <= 0
            or precio.as_tuple().exponent < -2
        ):
            raise CommandError(
                "El precio debe ser positivo y "
                "tener hasta dos decimales."
            )

        return precio.quantize(Decimal("0.01"))

    @transaction.atomic
    def handle(self, *args, **opciones):
        lote_id = opciones["lote_id"]
        gasto_id = opciones["gasto_id"]
        cantidad = opciones["cantidad"]
        tipo = opciones["tipo"]
        confirmar = opciones["confirmar"]

        if lote_id <= 0 or gasto_id <= 0 or cantidad <= 0:
            raise CommandError(
                "Los identificadores y la cantidad "
                "deben ser positivos."
            )

        precio = self.convertir_precio(
            opciones["precio"]
        )

        try:
            fecha = date.fromisoformat(opciones["fecha"])
        except (TypeError, ValueError):
            raise CommandError(
                "La fecha debe usar YYYY-MM-DD."
            )

        total = precio * cantidad

        lote = (
            Lote.objects.select_for_update()
            .filter(pk=lote_id)
            .first()
        )

        if lote is None:
            raise CommandError("El lote no existe.")

        if lote.estado != "ACTIVO":
            raise CommandError(
                "El lote no esta activo."
            )

        if fecha < lote.fecha_inicio:
            raise CommandError(
                "La compra es anterior al inicio del lote."
            )

        if (
            Ganado.objects.filter(lote_actual_id=lote_id).exists()
            or BajaGanado.objects.filter(lote_id=lote_id).exists()
            or MovimientoLote.objects.filter(
                Q(lote_origen_id=lote_id)
                | Q(lote_destino_id=lote_id)
            ).exists()
        ):
            raise CommandError(
                "El lote tiene operaciones individuales. "
                "Se requiere conciliacion antes de "
                "registrar una compra por cabezas."
            )

        gasto = (
            GastoOperativo.objects.select_for_update()
            .filter(pk=gasto_id)
            .first()
        )

        if gasto is None:
            raise CommandError(
                "El gasto de origen no existe."
            )

        if gasto.monto != total:
            raise CommandError(
                "El importe de la compra no coincide "
                "con el gasto historico."
            )

        if gasto.fecha_gasto != fecha:
            raise CommandError(
                "La fecha de compra no coincide "
                "con la fecha del gasto."
            )

        distribuciones = list(
            DistribucionGasto.objects
            .select_for_update()
            .filter(gasto_id=gasto_id)
        )

        if len(distribuciones) != 1:
            raise CommandError(
                "El gasto debe tener exactamente "
                "una distribucion."
            )

        distribucion = distribuciones[0]

        if (
            distribucion.lote_id != lote_id
            or distribucion.ganado_id is not None
            or distribucion.monto_asignado != total
        ):
            raise CommandError(
                "El gasto no esta distribuido "
                "correctamente a este lote."
            )

        existente = (
            CompraCabezasLote.objects
            .select_for_update()
            .filter(gasto_origen_id=gasto_id)
            .first()
        )

        if existente is not None:
            if (
                existente.lote_id == lote_id
                and existente.tipo == tipo
                and existente.fecha_compra == fecha
                and existente.cantidad == cantidad
                and existente.precio_unitario == precio
            ):
                self.stdout.write(
                    self.style.SUCCESS(
                        "La compra ya existe. "
                        "No se duplico."
                    )
                )
                return

            raise CommandError(
                "Este gasto ya esta vinculado "
                "a una compra diferente."
            )

        duplicada = CompraCabezasLote.objects.filter(
            lote_id=lote_id,
            fecha_compra=fecha,
            cantidad=cantidad,
            precio_unitario=precio,
            tipo=tipo,
        ).exists()

        if duplicada:
            raise CommandError(
                "Existe otra compra con los mismos "
                "datos. Verifica que no sea duplicada."
            )

        compras = list(
            CompraCabezasLote.objects
            .filter(lote_id=lote_id)
        )

        iniciales_compradas = sum(
            c.cantidad for c in compras
            if c.tipo == "INICIAL"
        )

        adicionales_compradas = sum(
            c.cantidad for c in compras
            if c.tipo == "ADICIONAL"
        )

        if tipo == "INICIAL":
            if (
                iniciales_compradas + cantidad
                != lote.cantidad_inicial
            ):
                raise CommandError(
                    "La compra INICIAL debe respaldar "
                    "la cantidad inicial completa del lote. "
                    "No se modifica cantidad_inicial."
                )

        movimientos = list(
            MovimientoCabezasLote.objects
            .filter(lote_id=lote_id)
            .values(
                "tipo",
                "cantidad",
                "venta__estado",
                "fecha",
            )
        )

        vendidos = sum(
            m["cantidad"]
            for m in movimientos
            if (
                m["tipo"] == "VENTA"
                and m["venta__estado"] == "CONFIRMADA"
            )
        )

        bajas = sum(
            m["cantidad"]
            for m in movimientos
            if m["tipo"] == "BAJA"
        )

        adicionales_nuevas = (
            cantidad if tipo == "ADICIONAL" else 0
        )

        existencia = (
            lote.cantidad_inicial
            + adicionales_compradas
            + adicionales_nuevas
            - vendidos
            - bajas
        )

        if existencia < 0:
            raise CommandError(
                "La operacion produce inventario negativo."
            )

        # Se prohíbe una compra inicial posterior
        # a movimientos ya registrados.
        if tipo == "INICIAL":
            if any(m["fecha"] < fecha for m in movimientos):
                raise CommandError(
                    "Existen movimientos anteriores "
                    "a la compra inicial."
                )

        self.stdout.write("")
        self.stdout.write("=== COMPRA DE CABEZAS V2 ===")
        self.stdout.write(f"Lote: {lote.nombre} (ID {lote_id})")
        self.stdout.write(f"Tipo: {tipo}")
        self.stdout.write(f"Gasto: {gasto_id}")
        self.stdout.write(f"Fecha: {fecha}")
        self.stdout.write(f"Cantidad: {cantidad}")
        self.stdout.write(f"Precio unitario: Bs {precio}")
        self.stdout.write(f"Importe total: Bs {total}")
        self.stdout.write(
            f"Cantidad inicial: {lote.cantidad_inicial}"
        )
        self.stdout.write(
            f"Compras adicionales anteriores: "
            f"{adicionales_compradas}"
        )
        self.stdout.write(f"Vendidos: {vendidos}")
        self.stdout.write(f"Bajas: {bajas}")
        self.stdout.write(
            f"Existencia resultante: {existencia}"
        )

        if not confirmar:
            self.stdout.write("")
            self.stdout.write(
                self.style.WARNING(
                    "PREVISUALIZACION: no se guardaron cambios."
                )
            )
            return

        compra = CompraCabezasLote(
            lote=lote,
            gasto_origen=gasto,
            proveedor=None,
            tipo=tipo,
            fecha_compra=fecha,
            cantidad=cantidad,
            precio_unitario=precio,
            observacion=(
                f"Compra {tipo.lower()} de "
                f"{cantidad} bovinos. "
                f"Vinculada al gasto historico "
                f"ID {gasto_id}."
            ),
        )

        compra.full_clean()
        compra.save()

        self.stdout.write(
            self.style.SUCCESS(
                f"COMPRA REGISTRADA. ID: {compra.pk}"
            )
        )
        self.stdout.write(
            "Se conserva el gasto historico."
        )
        self.stdout.write(
            "No se modifico cantidad_inicial."
        )
