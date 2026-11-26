from decimal import Decimal

from django.core.exceptions import ValidationError
from django.test import TestCase

from logistica.models import Ruta
from logistica.services import (
    listar_rutas,
    registrar_ruta,
    actualizar_ruta,
)


class ServiciosRutasTests(TestCase):

    def test_registrar_ruta_correctamente(self):
        ruta = registrar_ruta(
            origen="Vallegrande",
            destino="Santa Cruz",
            distancia_km="240.50",
        )

        self.assertEqual(ruta.origen, "Vallegrande")
        self.assertEqual(ruta.destino, "Santa Cruz")
        self.assertEqual(
            ruta.distancia_km,
            Decimal("240.50"),
        )
        self.assertEqual(ruta.estado, "ACTIVA")

    def test_permitir_rutas_alternativas(self):
        registrar_ruta(
            "Vallegrande",
            "Santa Cruz",
            "240.00",
        )

        registrar_ruta(
            "Vallegrande",
            "Santa Cruz",
            "270.00",
        )

        self.assertEqual(Ruta.objects.count(), 2)

    def test_rechazar_origen_y_destino_iguales(self):
        with self.assertRaises(ValidationError):
            registrar_ruta(
                "Vallegrande",
                "vallegrande",
                "10.00",
            )

        self.assertEqual(Ruta.objects.count(), 0)

    def test_rechazar_distancia_invalida(self):
        for distancia in ["0", "-20", "abc", "NaN"]:
            with self.subTest(distancia=distancia):
                with self.assertRaises(ValidationError):
                    registrar_ruta(
                        "Vallegrande",
                        "Santa Cruz",
                        distancia,
                    )

        self.assertEqual(Ruta.objects.count(), 0)

    def test_listar_rutas(self):
        registrar_ruta(
            "Vallegrande",
            "Santa Cruz",
            "240.00",
        )

        registrar_ruta(
            "Santa Cruz",
            "Montero",
            "50.00",
        )

        rutas = listar_rutas()

        self.assertEqual(rutas.count(), 2)

    def test_actualizar_ruta(self):
        ruta = registrar_ruta(
            "Vallegrande",
            "Santa Cruz",
            "240.00",
        )

        actualizada = actualizar_ruta(
            ruta_id=ruta.pk,
            origen="Vallegrande",
            destino="Cochabamba",
            distancia_km="300.50",
            estado="INACTIVA",
        )

        self.assertEqual(
            actualizada.destino,
            "Cochabamba",
        )
        self.assertEqual(
            actualizada.distancia_km,
            Decimal("300.50"),
        )
        self.assertEqual(
            actualizada.estado,
            "INACTIVA",
        )

    def test_rechazar_estado_invalido(self):
        ruta = registrar_ruta(
            "Vallegrande",
            "Santa Cruz",
            "240.00",
        )

        with self.assertRaises(ValidationError):
            actualizar_ruta(
                ruta_id=ruta.pk,
                origen="Vallegrande",
                destino="Santa Cruz",
                distancia_km="240.00",
                estado="DESCONOCIDO",
            )

        ruta.refresh_from_db()

        self.assertEqual(ruta.estado, "ACTIVA")