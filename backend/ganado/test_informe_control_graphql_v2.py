from datetime import UTC, date, datetime, time
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from alimentacion.models import Alimento, ConsumoAlimento
from comercial.models import DetalleVenta, Venta
from compradores.models import Comprador
from finanzas.models import CompraCabezasLote, CompraGanado, DetalleCompraGanado, ProveedorGanado
from ganado.models import (
    ConversionAlimenticiaLote, Ganado, Lote, MovimientoCabezasLote,
    MovimientoLote, Pesaje, PesajeGrupalLote, Raza, TratamientoLote,
)


class InformeControlLoteGraphQLTests(TestCase):
    def test_reune_registros_del_lote_en_la_semana_y_conserva_el_historial(self):
        admin = get_user_model().objects.create_user(username="admin-informe", is_staff=True)
        self.client.force_login(admin)
        lote = Lote.objects.create(codigo="INF-01", nombre="Lote informe")
        otro = Lote.objects.create(codigo="INF-02", nombre="Otro lote")
        dia = date(2026, 11, 24)
        anterior = date(2026, 11, 22)
        alimento = Alimento.objects.create(nombre="Heno")
        for origen, fecha, kg in [(lote, dia, "125.50"), (lote, anterior, "75"), (otro, dia, "900")]:
            ConsumoAlimento.objects.create(
                alimento=alimento, lote=origen, fecha=fecha, cantidad_kg=kg, registrado_por=admin,
            )
        PesajeGrupalLote.objects.create(
            lote=lote, cantidad_bovinos=12, peso_promedio_kg="350.00",
            fecha_pesaje=dia, observacion="Pesaje de control",
        )
        bovino = Ganado.objects.create(
            codigo="INF-B1", nombre_identificador="Bovino trasladado",
            raza=Raza.objects.create(nombre="Brahman"),
            sexo="MACHO", precio="2000.00", lote_actual=otro,
        )
        Pesaje.objects.create(ganado=bovino, fecha_pesaje=dia, peso="320.00")
        with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 25, 14, tzinfo=UTC)):
            MovimientoLote.objects.create(
                ganado=bovino, lote_origen=lote, lote_destino=otro,
                tipo_movimiento="TRASLADO", usuario=admin,
            )
        MovimientoCabezasLote.objects.create(
            lote=lote, tipo="BAJA", cantidad=2, fecha=dia, causa="Causa registrada",
            registrado_por=admin,
        )
        TratamientoLote.objects.create(
            lote=lote, fecha=dia, hora=time(10), tipo="VITAMINA",
            medicamento="Tratamiento de prueba", dosis="2.00", unidad="mL",
            via="Oral", duracion_dias=1,
        )
        ConversionAlimenticiaLote.objects.create(
            lote=lote, fecha_inicio=anterior, fecha_fin=dia, cantidad_bovinos=5,
            peso_inicial_kg="300.00", peso_final_kg="305.00", alimento_consumido_kg="125.50",
        )
        proveedor = ProveedorGanado.objects.create(nombre="Proveedor de prueba")
        CompraCabezasLote.objects.create(
            lote=lote, proveedor=proveedor, tipo=CompraCabezasLote.TIPO_ADICIONAL,
            fecha_compra=dia, cantidad=3, precio_unitario="500.25",
        )
        CompraCabezasLote.objects.create(
            lote=otro, fecha_compra=dia, cantidad=2, precio_unitario="950.00",
        )
        compra = CompraGanado.objects.create(proveedor=proveedor, fecha_compra=dia)
        DetalleCompraGanado.objects.create(compra=compra, ganado=bovino, precio_compra="700.50")

        comprador = Comprador.objects.create(
            nombres="Comprador", apellidos="Prueba", telefono="70000001",
        )
        with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 25, 2, tzinfo=UTC)):
            colectiva = Venta.objects.create(
                numero_venta="INF-V1", comprador=comprador, estado="CONFIRMADA", total="2500.00",
            )
            pendiente = Venta.objects.create(
                numero_venta="INF-V2", comprador=comprador, estado="PENDIENTE", total="999.00",
            )
            individual = Venta.objects.create(
                numero_venta="INF-V3", comprador=comprador, estado="CONFIRMADA", total="1900.00",
            )
            vendido = Ganado.objects.create(
                codigo="INF-B2", nombre_identificador="Bovino vendido", raza=bovino.raza,
                sexo="MACHO", estado="VENDIDO", precio="1900.00",
            )
            DetalleVenta.objects.create(venta=individual, ganado=vendido, precio_venta="1900.00")
            MovimientoLote.objects.create(
                ganado=vendido, lote_origen=lote, tipo_movimiento="SALIDA",
                motivo="Salida por venta INF-V3", usuario=admin,
            )
        for venta in (colectiva, pendiente):
            MovimientoCabezasLote.objects.create(
                lote=lote, venta=venta, tipo="VENTA", cantidad=2,
                fecha=date(2026, 11, 25), registrado_por=admin,
            )

        def informe(desde=None):
            consulta = """
                query ($lote: ID!, $desde: Date, $hasta: Date) {
                    informeControlLoteV2(loteId: $lote, fechaInicio: $desde, fechaFin: $hasta) {
                        loteNombre hasta
                        registros { fecha tipo detalle valor cantidad observacion }
                    }
                }
            """
            with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 26, 3, tzinfo=UTC)):
                respuesta = self.client.post("/graphql/", {
                    "query": consulta,
                    "variables": {"lote": str(lote.pk), "desde": desde, "hasta": "2026-11-29"},
                }, content_type="application/json").json()
            self.assertNotIn("errors", respuesta)
            return respuesta["data"]["informeControlLoteV2"]

        semanal = informe("2026-11-23")
        self.assertEqual(semanal["loteNombre"], "Lote informe")
        self.assertEqual(semanal["hasta"], "2026-11-25")
        registros = semanal["registros"]
        self.assertEqual({(fila["tipo"], fila["valor"]) for fila in registros}, {
            ("PESAJE_GRUPAL", "350.00"), ("PESAJE_INDIVIDUAL", "320.00"),
            ("ALIMENTACION", "125.50"), ("MORTALIDAD", "2"),
            ("TRATAMIENTO", "1"), ("CONVERSION", "5.02"),
            ("COMPRA", "1500.75"), ("COMPRA", "700.50"),
            ("VENTA", "2500.00"), ("VENTA", "1900.00"),
        })
        self.assertEqual(len(registros), 10)
        self.assertTrue(all(fila["fecha"] == "2026-11-24" for fila in registros))
        self.assertEqual(len(informe()["registros"]), 11)
