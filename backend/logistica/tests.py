from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db.models.deletion import ProtectedError
from django.test import TestCase
from django.utils import timezone

from .models import Ruta, Transporte, CostoTransporte


class RutaTests(TestCase):

    def test_crear_ruta_valida(self):
        ruta = Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("240.50"),
            estado="ACTIVA",
        )

        self.assertEqual(ruta.origen, "Vallegrande")
        self.assertEqual(ruta.destino, "Santa Cruz")
        self.assertEqual(ruta.estado, "ACTIVA")

    def test_permitir_rutas_alternativas(self):
        Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("240.00"),
        )

        Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("270.00"),
        )

        self.assertEqual(Ruta.objects.count(), 2)

    def test_rechazar_distancia_negativa(self):
        ruta = Ruta(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("-10.00"),
        )

        with self.assertRaises(ValidationError):
            ruta.full_clean()

    def test_rechazar_origen_igual_destino(self):
        ruta = Ruta(
            origen="Vallegrande",
            destino="Vallegrande",
            distancia_km=Decimal("10.00"),
        )

        with self.assertRaises(ValidationError):
            ruta.full_clean()


class TransporteTests(TestCase):

    def setUp(self):
        self.ruta = Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("240.00"),
        )

    def test_crear_transporte(self):
        transporte = Transporte.objects.create(
            ruta=self.ruta,
            fecha=timezone.now(),
            conductor="Juan Pérez",
            transportista="Transporte Ganadero",
            estado="PROGRAMADO",
        )

        self.assertEqual(
            transporte.ruta_id,
            self.ruta.id,
        )

        self.assertEqual(
            transporte.estado,
            "PROGRAMADO",
        )

    def test_rechazar_estado_invalido(self):
        transporte = Transporte(
            ruta=self.ruta,
            fecha=timezone.now(),
            conductor="Juan Pérez",
            transportista="Transporte Ganadero",
            estado="DESCONOCIDO",
        )

        with self.assertRaises(ValidationError):
            transporte.full_clean()

    def test_proteger_ruta_con_transportes(self):
        Transporte.objects.create(
            ruta=self.ruta,
            fecha=timezone.now(),
            conductor="Juan Pérez",
            transportista="Transporte Ganadero",
        )

        with self.assertRaises(ProtectedError):
            self.ruta.delete()


class CostoTransporteTests(TestCase):

    def setUp(self):
        ruta = Ruta.objects.create(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km=Decimal("240.00"),
        )

        self.transporte = Transporte.objects.create(
            ruta=ruta,
            fecha=timezone.now(),
            conductor="Juan Pérez",
            transportista="Transporte Ganadero",
        )

    def test_registrar_costo(self):
        costo = CostoTransporte.objects.create(
            transporte=self.transporte,
            tipo_costo="COMBUSTIBLE",
            descripcion="Diésel del viaje",
            monto=Decimal("350.00"),
        )

        self.assertEqual(
            costo.monto,
            Decimal("350.00"),
        )

    def test_rechazar_costo_negativo(self):
        costo = CostoTransporte(
            transporte=self.transporte,
            tipo_costo="COMBUSTIBLE",
            monto=Decimal("-50.00"),
        )

        with self.assertRaises(ValidationError):
            costo.full_clean()

    def test_aceptar_costo_cero(self):
        costo = CostoTransporte(
            transporte=self.transporte,
            tipo_costo="OTRO",
            monto=Decimal("0.00"),
        )

        costo.full_clean()
        costo.save()

        self.assertEqual(
            costo.monto,
            Decimal("0.00"),
        )