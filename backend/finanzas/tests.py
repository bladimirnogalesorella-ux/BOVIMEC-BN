
from decimal import Decimal

from django.test import SimpleTestCase

from finanzas.services.calculos import (
    convertir_importe,
    sumar_importes,
    calcular_resultado_venta,
    calcular_flujo_mensual,
)


class PruebasFinanzas(SimpleTestCase):

    def test_conversion_dos_decimales(self):
        self.assertEqual(
            convertir_importe("120.505"),
            Decimal("120.51"),
        )

    def test_suma_gastos(self):
        total = sumar_importes([
            "100.50",
            "25.75",
            "10.00",
        ])

        self.assertEqual(total, Decimal("136.25"))

    def test_ganancia_venta(self):
        resultado = calcular_resultado_venta(
            precio_venta="43000",
            costo_adquisicion="30000",
            gastos_asignados="5000",
        )

        self.assertEqual(resultado, Decimal("8000.00"))

    def test_perdida_venta(self):
        resultado = calcular_resultado_venta(
            precio_venta="8000",
            costo_adquisicion="9000",
            gastos_asignados="500",
        )

        self.assertEqual(resultado, Decimal("-1500.00"))

    def test_flujo_mensual(self):
        saldo = calcular_flujo_mensual(
            ingresos_cobrados="20000",
            egresos_pagados="15000",
        )

        self.assertEqual(saldo, Decimal("5000.00"))

    def test_rechazar_importes_negativos(self):
        with self.assertRaises(ValueError):
            sumar_importes(["100", "-20"])

    def test_rechazar_nan(self):
        with self.assertRaises(ValueError):
            convertir_importe("NaN")
