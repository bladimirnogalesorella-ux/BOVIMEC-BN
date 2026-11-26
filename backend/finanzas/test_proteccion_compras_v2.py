from datetime import date
from decimal import Decimal
from unittest.mock import patch

from django.core.exceptions import ValidationError
from django.test import TestCase

from finanzas.models import CategoriaGasto, GastoOperativo
from finanzas.services.gastos_services import (
    reemplazar_distribuciones_gasto,
)


class ProteccionComprasColectivasTests(TestCase):

    def setUp(self):
        self.categoria = CategoriaGasto.objects.create(
            nombre="Manejo de ganado",
            activo=True,
        )

        self.gasto = GastoOperativo.objects.create(
            categoria=self.categoria,
            fecha_gasto=date(2026, 11, 23),
            concepto="Compra colectiva de prueba",
            descripcion="Prueba automatizada",
            monto=Decimal("3000.00"),
        )

    @patch(
        "finanzas.models."
        "CompraCabezasLote.objects.filter"
    )
    def test_impide_reemplazar_distribucion_vinculada(
        self,
        filtrar_compras,
    ):
        # Simula que el gasto respalda una compra.
        filtrar_compras.return_value.exists.return_value = True

        with self.assertRaises(ValidationError):
            reemplazar_distribuciones_gasto(
                gasto_id=self.gasto.pk,
                distribuciones=[],
            )

        filtrar_compras.assert_called_with(
            gasto_origen_id=self.gasto.pk
        )

        # El gasto original debe conservarse.
        self.gasto.refresh_from_db()

        self.assertEqual(
            self.gasto.monto,
            Decimal("3000.00"),
        )