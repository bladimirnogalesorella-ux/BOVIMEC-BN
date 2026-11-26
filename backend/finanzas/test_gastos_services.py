
from datetime import date
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import TestCase

from finanzas.modelos_gastos import (
    CategoriaGasto,
    GastoOperativo,
    DistribucionGasto,
)

from finanzas.services.gastos_services import (
    DistribucionGastoEntrada,
    registrar_gasto_operativo,
    reemplazar_distribuciones_gasto,
    obtener_resumen_gasto,
)


class PruebasServicioGastos(TestCase):

    def setUp(self):
        self.categoria = CategoriaGasto.objects.create(
            nombre="Alimentación",
            activo=True,
        )

    def registrar(self, **cambios):
        datos = {
            "categoria_id": self.categoria.id,
            "fecha_gasto": date(2026, 11, 4),
            "concepto": "Compra de alimento",
            "monto": "800.00",
            "distribuciones": [],
        }

        datos.update(cambios)

        return registrar_gasto_operativo(**datos)

    def test_registrar_gasto(self):
        gasto = self.registrar()

        self.assertEqual(
            gasto.monto,
            Decimal("800.00"),
        )

        self.assertEqual(
            GastoOperativo.objects.count(),
            1,
        )

    def test_resumen_sin_distribuciones(self):
        gasto = self.registrar()

        resumen = obtener_resumen_gasto(gasto.id)

        self.assertEqual(
            resumen["monto_asignado"],
            Decimal("0.00"),
        )

        self.assertEqual(
            resumen["monto_sin_asignar"],
            Decimal("800.00"),
        )

    def test_rechazar_monto_cero(self):
        with self.assertRaises(ValidationError):
            self.registrar(monto="0.00")

        self.assertEqual(
            GastoOperativo.objects.count(),
            0,
        )

    def test_rechazar_categoria_inactiva(self):
        self.categoria.activo = False
        self.categoria.save()

        with self.assertRaises(ValidationError):
            self.registrar()

    def test_rechazar_distribucion_excesiva(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                distribuciones=[
                    DistribucionGastoEntrada(
                        ganado_id=999999,
                        monto_asignado="900.00",
                    )
                ]
            )

        self.assertEqual(
            GastoOperativo.objects.count(),
            0,
        )

    def test_rechazar_destino_inexistente(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                distribuciones=[
                    DistribucionGastoEntrada(
                        lote_id=999999,
                        monto_asignado="300.00",
                    )
                ]
            )

        self.assertEqual(
            GastoOperativo.objects.count(),
            0,
        )

    def test_rechazar_dos_destinos_en_una_fila(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                distribuciones=[
                    DistribucionGastoEntrada(
                        ganado_id=1,
                        lote_id=1,
                        monto_asignado="100.00",
                    )
                ]
            )

    def test_rechazar_destinos_duplicados(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                distribuciones=[
                    DistribucionGastoEntrada(
                        lote_id=1,
                        monto_asignado="100.00",
                    ),
                    DistribucionGastoEntrada(
                        lote_id=1,
                        monto_asignado="150.00",
                    ),
                ]
            )

    def test_reemplazar_por_lista_vacia(self):
        gasto = self.registrar()

        reemplazar_distribuciones_gasto(
            gasto_id=gasto.id,
            distribuciones=[],
        )

        self.assertEqual(
            DistribucionGasto.objects.filter(
                gasto=gasto
            ).count(),
            0,
        )

    def test_reemplazo_fallido_no_borra_datos(self):
        gasto = self.registrar()

        with self.assertRaises(ValidationError):
            reemplazar_distribuciones_gasto(
                gasto_id=gasto.id,
                distribuciones=[
                    DistribucionGastoEntrada(
                        lote_id=999999,
                        monto_asignado="300.00",
                    )
                ],
            )

        self.assertTrue(
            GastoOperativo.objects.filter(
                pk=gasto.id
            ).exists()
        )
