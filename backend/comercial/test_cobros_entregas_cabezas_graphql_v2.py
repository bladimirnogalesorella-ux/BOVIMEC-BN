from datetime import UTC, date, datetime
from decimal import Decimal
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from comercial.models import EntregaVentaCabezas, Venta
from compradores.models import Comprador
from ganado.models import Lote, MovimientoCabezasLote


class FechasEntregaCabezasGraphQLTests(TestCase):
    def test_programar_entrega_conserva_pendientes_hasta_registrar_la_entrega(self):
        admin = get_user_model().objects.create_user(
            username="admin-programacion", is_staff=True,
        )
        self.client.force_login(admin)
        comprador = Comprador.objects.create(
            nombres="Comprador", apellidos="Prueba", telefono="70000002",
        )
        lote = Lote.objects.create(codigo="AGENDA-01", nombre="Lote de prueba")
        with patch("django.utils.timezone.now", return_value=datetime(
            2026, 11, 25, 14, tzinfo=UTC,
        )):
            venta = Venta.objects.create(
                numero_venta="AGENDA-01", comprador=comprador,
                estado="CONFIRMADA", total=Decimal("180000.00"),
            )
            MovimientoCabezasLote.objects.create(
                venta=venta, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA,
                cantidad=6, fecha=date(2026, 11, 25), registrado_por=admin,
            )

        def ejecutar(consulta, instante, variables=None):
            with patch("django.utils.timezone.now", return_value=instante):
                respuesta = self.client.post(
                    "/graphql/", {"query": consulta, "variables": variables or {}},
                    content_type="application/json",
                ).json()
            self.assertNotIn("errors", respuesta)
            return respuesta["data"]

        programar = """
            mutation ($id: ID!, $fecha: Date!, $cantidad: Int!) {
                programarEntregaVentaCabezasV2(
                    ventaId: $id, fecha: $fecha, cantidad: $cantidad, lugar: "su casa"
                ) { exito mensaje }
            }
        """
        registrar = """
            mutation ($id: ID!, $fecha: Date!, $cantidad: Int!) {
                registrarEntregaVentaCabezasV2(
                    ventaId: $id, fecha: $fecha, cantidad: $cantidad
                ) { exito mensaje }
            }
        """
        cancelar = """
            mutation ($id: ID!) {
                cancelarProgramacionEntregaVentaCabezasV2(ventaId: $id) { exito mensaje }
            }
        """
        consultar = """
            query ($lote: ID!) {
                balancesVentasCabezasLoteV2(loteId: $lote) {
                    cantidadEntregada cantidadPendienteEntrega
                    entregaProgramada { fecha cantidad lugar }
                }
            }
        """
        antes = datetime(2026, 11, 26, 2, tzinfo=UTC)
        despues = datetime(2026, 11, 30, 16, tzinfo=UTC)
        datos = {"id": str(venta.pk), "fecha": "2026-11-30", "cantidad": 6}

        resultado = ejecutar(programar, antes, {**datos, "cantidad": 7})
        self.assertFalse(resultado["programarEntregaVentaCabezasV2"]["exito"])
        resultado = ejecutar(programar, antes, {**datos, "fecha": "2026-11-25"})
        self.assertFalse(resultado["programarEntregaVentaCabezasV2"]["exito"])

        resultado = ejecutar(programar, antes, datos)
        self.assertTrue(resultado["programarEntregaVentaCabezasV2"]["exito"])
        resultado = ejecutar(registrar, antes, datos)
        self.assertFalse(resultado["registrarEntregaVentaCabezasV2"]["exito"])
        lote_id = {"lote": str(lote.pk)}
        balance = ejecutar(consultar, antes, lote_id)["balancesVentasCabezasLoteV2"][0]
        self.assertEqual(balance, {
            "cantidadEntregada": 0,
            "cantidadPendienteEntrega": 6,
            "entregaProgramada": {"fecha": "2026-11-30", "cantidad": 6, "lugar": "su casa"},
        })
        self.assertFalse(EntregaVentaCabezas.objects.filter(venta=venta).exists())

        resultado = ejecutar(cancelar, antes, {"id": str(venta.pk)})
        self.assertTrue(resultado["cancelarProgramacionEntregaVentaCabezasV2"]["exito"])
        balance = ejecutar(consultar, antes, lote_id)["balancesVentasCabezasLoteV2"][0]
        self.assertIsNone(balance["entregaProgramada"])
        self.assertTrue(ejecutar(programar, antes, datos)["programarEntregaVentaCabezasV2"]["exito"])

        self.assertTrue(ejecutar(
            registrar, despues, {**datos, "cantidad": 2},
        )["registrarEntregaVentaCabezasV2"]["exito"])
        balance = ejecutar(consultar, despues, lote_id)["balancesVentasCabezasLoteV2"][0]
        self.assertEqual(balance["entregaProgramada"]["cantidad"], 4)
        self.assertTrue(ejecutar(
            registrar, despues, {**datos, "cantidad": 4},
        )["registrarEntregaVentaCabezasV2"]["exito"])
        balance = ejecutar(consultar, despues, lote_id)["balancesVentasCabezasLoteV2"][0]
        self.assertEqual(balance, {
            "cantidadEntregada": 6,
            "cantidadPendienteEntrega": 0,
            "entregaProgramada": None,
        })

    def test_entrega_respeta_el_dia_de_bolivia_al_cambiar_la_fecha_utc(self):
        admin = get_user_model().objects.create_user(
            username="admin-entregas",
            is_staff=True,
        )
        self.client.force_login(admin)
        comprador = Comprador.objects.create(
            nombres="Comprador", apellidos="Prueba", telefono="70000001",
        )
        lote = Lote.objects.create(codigo="FECHA-01", nombre="Lote de prueba")
        venta = Venta.objects.create(
            numero_venta="FECHA-V01",
            comprador=comprador,
            estado="CONFIRMADA",
            total=Decimal("4000.00"),
        )
        Venta.objects.filter(pk=venta.pk).update(
            fecha=datetime(2026, 11, 26, 1, 16, tzinfo=UTC),
        )
        MovimientoCabezasLote.objects.create(
            venta=venta,
            lote=lote,
            tipo=MovimientoCabezasLote.Tipo.VENTA,
            cantidad=2,
            fecha=date(2026, 11, 26),
            registrado_por=admin,
        )
        consulta = """
            mutation ($venta: ID!, $fecha: Date!) {
                registrarEntregaVentaCabezasV2(
                    ventaId: $venta, fecha: $fecha, cantidad: 1
                ) { exito mensaje }
            }
        """
        with patch("django.utils.timezone.now", return_value=datetime(
            2026, 11, 26, 1, 30, tzinfo=UTC,
        )):
            for fecha, exito in [
                ("2026-11-24", False),
                ("2026-11-26", False),
                ("2026-11-25", True),
            ]:
                with self.subTest(fecha=fecha):
                    respuesta = self.client.post(
                        "/graphql/",
                        {"query": consulta, "variables": {
                            "venta": str(venta.pk), "fecha": fecha,
                        }},
                        content_type="application/json",
                    ).json()
                    self.assertNotIn("errors", respuesta)
                    resultado = respuesta["data"]["registrarEntregaVentaCabezasV2"]
                    self.assertEqual(resultado["exito"], exito, resultado["mensaje"])

        self.assertEqual(
            EntregaVentaCabezas.objects.get(venta=venta).fecha,
            date(2026, 11, 25),
        )
