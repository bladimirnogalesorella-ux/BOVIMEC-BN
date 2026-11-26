
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from logistica.models import (
    Ruta,
    Transporte,
    CostoTransporte,
)

from logistica.costos_services import (
    registrar_costo_transporte,
    listar_costos_transporte,
    calcular_total_costos,
)


class CostosTransporteTests(TestCase):

    def setUp(self):
        # Crear una ruta de prueba
        self.ruta = Ruta.objects.create(
            origen="Vallegrande",
            destino="Cochabamba",
            distancia_km=Decimal("250.00"),
            estado="ACTIVA",
        )

        # Crear un transporte de prueba
        self.transporte = Transporte.objects.create(
            ruta=self.ruta,
            fecha=timezone.now(),
            conductor="Juan Perez",
            transportista="Transportes VM",
            estado="PROGRAMADO",
        )

    def test_registrar_combustible(self):
        costo = registrar_costo_transporte(
            transporte_id=self.transporte.id,
            tipo_costo="COMBUSTIBLE",
            monto="250.50",
            descripcion="Compra de diesel",
        )

        self.assertEqual(costo.tipo_costo, "COMBUSTIBLE")
        self.assertEqual(costo.monto, Decimal("250.50"))
        self.assertEqual(
            CostoTransporte.objects.count(),
            1,
        )

    def test_registrar_peaje(self):
        costo = registrar_costo_transporte(
            transporte_id=self.transporte.id,
            tipo_costo="PEAJE",
            monto="25.00",
            descripcion="Peaje de carretera",
        )

        self.assertEqual(costo.tipo_costo, "PEAJE")

    def test_registrar_viatico(self):
        costo = registrar_costo_transporte(
            transporte_id=self.transporte.id,
            tipo_costo="VIATICO",
            monto="80.00",
            descripcion="Alimentacion del conductor",
        )

        self.assertEqual(costo.tipo_costo, "VIATICO")

    def test_registrar_otro_costo(self):
        costo = registrar_costo_transporte(
            transporte_id=self.transporte.id,
            tipo_costo="OTRO",
            monto="40.00",
            descripcion="Gasto adicional",
        )

        self.assertEqual(costo.tipo_costo, "OTRO")

    def test_calcular_total_de_costos(self):
        registrar_costo_transporte(
            self.transporte.id,
            "COMBUSTIBLE",
            "250.00",
        )

        registrar_costo_transporte(
            self.transporte.id,
            "PEAJE",
            "25.50",
        )

        registrar_costo_transporte(
            self.transporte.id,
            "VIATICO",
            "80.00",
        )

        total = calcular_total_costos(
            self.transporte.id
        )

        self.assertEqual(
            total,
            Decimal("355.50"),
        )

    def test_total_sin_costos(self):
        total = calcular_total_costos(
            self.transporte.id
        )

        self.assertEqual(
            total,
            Decimal("0.00"),
        )

    def test_rechazar_monto_negativo(self):
        with self.assertRaises(ValidationError):
            registrar_costo_transporte(
                self.transporte.id,
                "COMBUSTIBLE",
                "-50.00",
            )

        self.assertEqual(
            CostoTransporte.objects.count(),
            0,
        )

    def test_rechazar_monto_invalido(self):
        with self.assertRaises(ValidationError):
            registrar_costo_transporte(
                self.transporte.id,
                "PEAJE",
                "abc",
            )

    def test_rechazar_mas_de_dos_decimales(self):
        with self.assertRaises(ValidationError):
            registrar_costo_transporte(
                self.transporte.id,
                "PEAJE",
                "10.123",
            )

    def test_rechazar_tipo_invalido(self):
        with self.assertRaises(ValidationError):
            registrar_costo_transporte(
                self.transporte.id,
                "ALIMENTOS",
                "50.00",
            )

    def test_rechazar_transporte_inexistente(self):
        with self.assertRaises(ValidationError):
            registrar_costo_transporte(
                999999,
                "COMBUSTIBLE",
                "100.00",
            )

    def test_listar_costos(self):
        registrar_costo_transporte(
            self.transporte.id,
            "COMBUSTIBLE",
            "200.00",
        )

        registrar_costo_transporte(
            self.transporte.id,
            "PEAJE",
            "20.00",
        )

        costos = listar_costos_transporte(
            self.transporte.id
        )

        self.assertEqual(costos.count(), 2)

    def test_separar_costos_por_transporte(self):
        otro_transporte = Transporte.objects.create(
            ruta=self.ruta,
            fecha=timezone.now(),
            conductor="Pedro",
            transportista="Transportes del Sur",
            estado="PROGRAMADO",
        )

        registrar_costo_transporte(
            self.transporte.id,
            "COMBUSTIBLE",
            "100.00",
        )

        registrar_costo_transporte(
            otro_transporte.id,
            "PEAJE",
            "30.00",
        )

        self.assertEqual(
            calcular_total_costos(self.transporte.id),
            Decimal("100.00"),
        )

        self.assertEqual(
            calcular_total_costos(otro_transporte.id),
            Decimal("30.00"),
        )
