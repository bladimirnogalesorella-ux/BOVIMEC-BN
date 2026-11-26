from datetime import UTC, date, datetime
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from comercial.models import CobroVentaCabezas, Venta
from compradores.models import Comprador
from finanzas.models import CategoriaGasto, GastoOperativo
from ganado.models import Lote, MovimientoCabezasLote


CONSULTA = """
    query {
        balanceGeneralInicioV2 {
            ventasConfirmadas
            cobros
            gastosOperativos
            resultadoParcial
        }
    }
"""


class BalanceGeneralInicioGraphQLTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = get_user_model().objects.create_user(
            username="admin-balance", is_staff=True,
        )
        cls.comprador = Comprador.objects.create(
            nombres="Comprador", apellidos="Prueba", telefono="70000001",
        )

    def crear_venta(self, numero, fecha, estado="CONFIRMADA"):
        with patch("django.utils.timezone.now", return_value=fecha):
            return Venta.objects.create(
                numero_venta=numero, comprador=self.comprador,
                estado=estado, total="4000.00",
            )

    def consultar_balance(self):
        with patch("django.utils.timezone.now", return_value=datetime(
            2026, 11, 26, 2, tzinfo=UTC,
        )):
            respuesta = self.client.post(
                "/graphql/", {"query": CONSULTA}, content_type="application/json",
            )
        self.assertEqual(respuesta.status_code, 200)
        return respuesta.json()

    def test_balance_suma_ventas_confirmadas_y_no_duplica_el_cobro(self):
        self.client.force_login(self.admin)
        colectiva = self.crear_venta("COLECTIVA", datetime(2026, 11, 26, 1, tzinfo=UTC))
        lote = Lote.objects.create(codigo="BAL-01", nombre="Lote de prueba")
        MovimientoCabezasLote.objects.create(
            venta=colectiva, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA,
            cantidad=2, fecha=date(2026, 11, 26), registrado_por=self.admin,
        )
        self.crear_venta("DIRECTA", datetime(2026, 11, 1, 4, tzinfo=UTC))
        self.crear_venta("OCTUBRE", datetime(2026, 11, 1, 3, 59, tzinfo=UTC))
        self.crear_venta("PENDIENTE", datetime(2026, 11, 20, tzinfo=UTC), "PENDIENTE")
        self.crear_venta("CANCELADA", datetime(2026, 11, 20, tzinfo=UTC), "CANCELADA")
        GastoOperativo.objects.create(
            categoria=CategoriaGasto.objects.create(nombre="Insumos"),
            fecha_gasto=date(2026, 11, 25), concepto="Gasto general", monto="250.00",
        )

        esperado = {
            "ventasConfirmadas": "8000.00",
            "cobros": "0.00",
            "gastosOperativos": "250.00",
            "resultadoParcial": "7750.00",
        }
        respuesta = self.consultar_balance()
        self.assertNotIn("errors", respuesta)
        self.assertEqual(respuesta["data"]["balanceGeneralInicioV2"], esperado)

        CobroVentaCabezas.objects.create(
            venta=colectiva, fecha=date(2026, 11, 25), monto="1500.00",
            medio=CobroVentaCabezas.Medio.EFECTIVO, registrado_por=self.admin,
        )
        respuesta = self.consultar_balance()
        self.assertNotIn("errors", respuesta)
        self.assertEqual(
            respuesta["data"]["balanceGeneralInicioV2"],
            {**esperado, "cobros": "1500.00"},
        )

    def test_balance_requiere_sesion_administrativa(self):
        respuesta = self.consultar_balance()
        self.assertIsNone(respuesta["data"])
        self.assertIn("No tienes autorización", respuesta["errors"][0]["message"])
