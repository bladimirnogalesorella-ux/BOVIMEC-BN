
from decimal import Decimal

from django.apps import apps
from django.core.management.base import (
    BaseCommand,
    CommandError,
)


CERO = Decimal("0.00")


def dinero(valor):
    numero = f"{valor:,.2f}"
    numero = numero.replace(",", "#")
    numero = numero.replace(".", ",")
    numero = numero.replace("#", ".")
    return f"Bs {numero}"


class Command(BaseCommand):
    help = (
        "Audita compras, ventas, cobros, bajas "
        "e inventario de un lote sin modificar datos."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--lote-id",
            type=int,
            required=True,
        )

    def handle(self, *args, **options):
        lote_id = options["lote_id"]

        if lote_id < 1:
            raise CommandError(
                "El ID del lote debe ser positivo."
            )

        Lote = apps.get_model(
            "ganado", "Lote"
        )
        Compra = apps.get_model(
            "finanzas", "CompraCabezasLote"
        )
        Movimiento = apps.get_model(
            "ganado", "MovimientoCabezasLote"
        )
        Venta = apps.get_model(
            "comercial", "Venta"
        )
        Cobro = apps.get_model(
            "comercial", "CobroVentaCabezas"
        )
        Gasto = apps.get_model(
            "finanzas", "GastoOperativo"
        )

        lote = Lote.objects.filter(
            pk=lote_id
        ).first()

        if lote is None:
            raise CommandError(
                f"No existe el lote {lote_id}."
            )

        print()
        print("=" * 55)
        print(" BOVIMEC-V2 | AUDITORIA FINANCIERA")
        print("=" * 55)
        print("Lote:", lote.nombre)
        print("ID:", lote.pk)
        print()

        # ==================================
        # COMPRAS REGISTRADAS
        # ==================================

        compras = list(
            Compra.objects.filter(
                lote_id=lote_id
            ).order_by("fecha_compra", "id")
        )

        cantidad_comprada = sum(
            c.cantidad for c in compras
        )

        total_compra = sum(
            (
                Decimal(c.cantidad)
                * c.precio_unitario
                for c in compras
            ),
            CERO,
        )

        precios = {
            c.precio_unitario
            for c in compras
        }

        # PROTECCION_GENERAL_COSTOS_INICIALES_V2
        # Solo calcular costo uniforme cuando
        # el costo inicial del lote este respaldado.
        iniciales_con_costo = sum(
            compra.cantidad
            for compra in compras
            if compra.tipo == "INICIAL"
        )

        if iniciales_con_costo != lote.cantidad_inicial:
            precios = set()

        print("=== COMPRAS ===")
        print("Operaciones:", len(compras))
        print(
            "Cabezas compradas:",
            cantidad_comprada,
        )
        print(
            "Importe de compras:",
            dinero(total_compra),
        )
        print(
            "Cantidad inicial declarada:",
            lote.cantidad_inicial,
        )

        for compra in compras:
            print(
                f"Compra #{compra.pk}: "
                f"{compra.cantidad} bovinos, "
                f"precio {dinero(compra.precio_unitario)}, "
                f"gasto origen ID "
                f"{compra.gasto_origen_id}"
            )

        # ==================================
        # MOVIMIENTOS DE CABEZAS
        # ==================================

        movimientos = list(
            Movimiento.objects.filter(
                lote_id=lote_id
            ).order_by("fecha", "id")
        )

        movimientos_venta = [
            m for m in movimientos
            if m.tipo == "VENTA"
        ]

        bajas = [
            m for m in movimientos
            if m.tipo == "BAJA"
        ]

        venta_ids = {
            m.venta_id
            for m in movimientos_venta
            if m.venta_id is not None
        }

        ventas = {
            v.pk: v
            for v in Venta.objects.filter(
                pk__in=venta_ids
            )
        }

        ids_confirmadas = {
            vid
            for vid, venta in ventas.items()
            if venta.estado == "CONFIRMADA"
        }

        movimientos_confirmados = [
            m for m in movimientos_venta
            if m.venta_id in ids_confirmadas
        ]

        cabezas_vendidas = sum(
            m.cantidad
            for m in movimientos_confirmados
        )

        cabezas_baja = sum(
            m.cantidad
            for m in bajas
        )

        adicionales = sum(
            c.cantidad
            for c in compras
            if c.tipo == "ADICIONAL"
        )

        iniciales_compradas = sum(
            c.cantidad
            for c in compras
            if c.tipo == "INICIAL"
        )

        cabezas_calculadas = (
            lote.cantidad_inicial
            + adicionales
            - cabezas_vendidas
            - cabezas_baja
        )

        print()
        print("=== MOVIMIENTOS ===")
        print(
            "Cabezas vendidas:",
            cabezas_vendidas,
        )
        print(
            "Cabezas dadas de baja:",
            cabezas_baja,
        )
        print(
            "Cabezas restantes calculadas:",
            cabezas_calculadas,
        )

        for baja in bajas:
            print(
                f"Baja #{baja.pk}: "
                f"{baja.cantidad} bovino(s), "
                f"causa: {baja.causa}, "
                f"observacion: {baja.observacion}"
            )

        # ==================================
        # VENTAS Y COBROS
        # ==================================

        total_ventas = sum(
            (
                ventas[vid].total
                for vid in ids_confirmadas
            ),
            CERO,
        )

        cobros = list(
            Cobro.objects.filter(
                venta_id__in=ids_confirmadas
            ).order_by("fecha", "id")
        )

        total_cobrado = sum(
            (c.monto for c in cobros),
            CERO,
        )

        pendiente = (
            total_ventas - total_cobrado
        )

        print()
        print("=== VENTAS Y COBROS ===")
        print(
            "Ventas confirmadas:",
            len(ids_confirmadas),
        )
        print(
            "Total vendido:",
            dinero(total_ventas),
        )
        print(
            "Cobros registrados:",
            len(cobros),
        )
        print(
            "Total cobrado:",
            dinero(total_cobrado),
        )
        print(
            "Saldo calculado:",
            dinero(pendiente),
        )

        for cobro in cobros:
            print(
                f"Cobro #{cobro.pk}: "
                f"venta {cobro.venta_id}, "
                f"{cobro.fecha}, "
                f"{dinero(cobro.monto)}, "
                f"{cobro.medio}"
            )

        # ==================================
        # REFERENCIAS DE COSTO
        # ==================================

        print()
        print("=== REFERENCIAS DE COSTO ===")

        if len(precios) == 1:
            unitario = next(iter(precios))

            costo_vendidos = (
                unitario * cabezas_vendidas
            )

            costo_bajas = (
                unitario * cabezas_baja
            )

            inventario_estimado = (
                unitario * cabezas_calculadas
            )

            margen_antes_otros_gastos = (
                total_ventas
                - costo_vendidos
                - costo_bajas
            )

            print(
                "Precio de compra uniforme:",
                dinero(unitario),
            )
            print(
                "Costo de vendidos:",
                dinero(costo_vendidos),
            )
            print(
                "Costo estimado de bajas:",
                dinero(costo_bajas),
            )
            print(
                "Valor estimado del inventario:",
                dinero(inventario_estimado),
            )
            print(
                "Margen antes de otros gastos:",
                dinero(margen_antes_otros_gastos),
            )

            # Conciliación del costo de compra.
            suma_costos = (
                costo_vendidos
                + costo_bajas
                + inventario_estimado
            )

            print(
                "Costo de compra conciliado:",
                dinero(suma_costos),
            )

            if (
                suma_costos != total_compra
            ):
                print(
                    "ADVERTENCIA: Los costos no "
                    "concuerdan con las compras."
                )

            print(
                "NOTA: Son referencias calculadas "
                "con un costo unitario uniforme."
            )
        else:
            print(
                "No se calcula un costo uniforme: "
                "hay varios precios o no hay compras."
            )

        # ==================================
        # COMPROBAR EL GASTO DE ORIGEN
        # ==================================

        print()
        print("=== VINCULOS CON GASTOS ===")

        for compra in compras:
            if compra.gasto_origen_id is None:
                print(
                    f"Compra #{compra.pk}: "
                    "sin gasto de origen."
                )
                continue

            gasto = Gasto.objects.filter(
                pk=compra.gasto_origen_id
            ).first()

            if gasto is None:
                print(
                    f"Compra #{compra.pk}: "
                    "no se encontró el gasto asociado."
                )
                continue

            print(
                f"Compra #{compra.pk} "
                f"-> gasto #{gasto.pk}: "
                f"{dinero(gasto.monto)}"
            )

        # ==================================
        # ADVERTENCIAS
        # ==================================

        print()
        print("=== VALIDACIONES ===")

        advertencias = []

        # Las compras adicionales no deben coincidir
        # con la cantidad inicial del lote.
        # Una compra inicial registrada debe respaldar
        # exactamente la cantidad inicial declarada.
        if (
            iniciales_compradas > 0
            and iniciales_compradas != lote.cantidad_inicial
        ):
            advertencias.append(
                "Las compras INICIALES no coinciden "
                "con la cantidad inicial declarada."
            )

        if (
            not iniciales_compradas
            and lote.cantidad_inicial > 0
        ):
            advertencias.append(
                "Las cabezas iniciales no tienen una "
                "compra colectiva inicial registrada; "
                "su costo debe verificarse."
            )

        if cabezas_calculadas < 0:
            advertencias.append(
                "El saldo de cabezas es negativo."
            )

        if pendiente < CERO:
            advertencias.append(
                "Los cobros superan el total vendido."
            )

        movimientos_no_confirmados = [
            m for m in movimientos_venta
            if m.venta_id not in ids_confirmadas
        ]

        if movimientos_no_confirmados:
            advertencias.append(
                "Existen movimientos de venta sin "
                "una venta confirmada vinculada."
            )

        otros_tipos = {
            m.tipo
            for m in movimientos
            if m.tipo not in ("VENTA", "BAJA")
        }

        if otros_tipos:
            advertencias.append(
                "Existen otros tipos de movimiento "
                "que deben conciliarse por separado: "
                + ", ".join(sorted(otros_tipos))
            )

        if advertencias:
            for aviso in advertencias:
                print("REVISAR:", aviso)
        else:
            print(
                "Las cantidades y cobros básicos "
                "no presentan estas inconsistencias."
            )

        print()
        print(
            "AUDITORIA DE SOLO LECTURA FINALIZADA."
        )
        print(
            "No equivale a una utilidad contable "
            "o flujo de caja definitivo."
        )
