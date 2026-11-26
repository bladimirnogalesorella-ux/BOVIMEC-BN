
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import SimpleTestCase

from finanzas.services.compras_services import (
    DetalleCompraEntrada,
    validar_detalles_compra,
)


class PruebasValidacionCompras(SimpleTestCase):

    def test_validar_compra_correcta(self):
        detalles = [
            DetalleCompraEntrada(1, "5000.50"),
            DetalleCompraEntrada(2, "4500.25"),
        ]

        resultado = validar_detalles_compra(
            detalles
        )

        self.assertEqual(len(resultado), 2)

        self.assertEqual(
            resultado[0][1],
            Decimal("5000.50"),
        )

    def test_rechazar_compra_sin_animales(self):
        with self.assertRaises(ValidationError):
            validar_detalles_compra([])

    def test_rechazar_animal_duplicado(self):
        detalles = [
            DetalleCompraEntrada(1, "5000"),
            DetalleCompraEntrada(1, "6000"),
        ]

        with self.assertRaises(ValidationError):
            validar_detalles_compra(detalles)

    def test_rechazar_precio_negativo(self):
        detalles = [
            DetalleCompraEntrada(1, "-100"),
        ]

        with self.assertRaises(ValidationError):
            validar_detalles_compra(detalles)

    def test_rechazar_id_invalido(self):
        detalles = [
            DetalleCompraEntrada(0, "1000"),
        ]

        with self.assertRaises(ValidationError):
            validar_detalles_compra(detalles)
