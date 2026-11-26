from datetime import datetime
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from logistica.models import Ruta, Transporte
from logistica.transporte_services import (
    listar_transportes,
    registrar_transporte,
)


class TransporteServicesTests(TestCase):

    def setUp(self):
        self.ruta = Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("240.00"),
            estado="ACTIVA",
        )

    def test_registrar_transporte(self):
        fecha = timezone.now()

        transporte = registrar_transporte(
            ruta_id=self.ruta.pk,
            fecha=fecha,
            conductor="Juan Pérez",
            transportista="Transportes Bolivia",
        )

        self.assertEqual(transporte.ruta_id, self.ruta.pk)
        self.assertEqual(transporte.conductor, "Juan Pérez")
        self.assertEqual(
            transporte.transportista,
            "Transportes Bolivia",
        )
        self.assertEqual(transporte.estado, "PROGRAMADO")
        self.assertEqual(Transporte.objects.count(), 1)

    def test_rechazar_ruta_inexistente(self):
        with self.assertRaises(ValidationError):
            registrar_transporte(
                ruta_id=999999,
                fecha=timezone.now(),
                conductor="Juan Pérez",
                transportista="Transportes Bolivia",
            )

        self.assertEqual(Transporte.objects.count(), 0)

    def test_rechazar_conductor_vacio(self):
        with self.assertRaises(ValidationError):
            registrar_transporte(
                ruta_id=self.ruta.pk,
                fecha=timezone.now(),
                conductor="   ",
                transportista="Transportes Bolivia",
            )

    def test_rechazar_transportista_vacio(self):
        with self.assertRaises(ValidationError):
            registrar_transporte(
                ruta_id=self.ruta.pk,
                fecha=timezone.now(),
                conductor="Juan Pérez",
                transportista="",
            )

    def test_rechazar_fecha_sin_zona_horaria(self):
        with self.assertRaises(ValidationError):
            registrar_transporte(
                ruta_id=self.ruta.pk,
                fecha=datetime(2026, 10, 26, 14, 0),
                conductor="Juan Pérez",
                transportista="Transportes Bolivia",
            )

    def test_listar_transportes(self):
        registrar_transporte(
            ruta_id=self.ruta.pk,
            fecha=timezone.now(),
            conductor="Juan Pérez",
            transportista="Transportes Bolivia",
        )

        transportes = listar_transportes()

        self.assertEqual(transportes.count(), 1)
        self.assertEqual(transportes.first().ruta_id, self.ruta.pk)