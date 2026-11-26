
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from ganado.models import (
    Ganado,
    Lote,
    MovimientoLote,
    Raza,
)

from ganado.services_masivo import (
    registrar_ganado_masivo,
)


class PruebasRegistroMasivo(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_masivo",
            email="masivo@example.com",
            password="ClavePrueba123!",
        )

        self.raza = Raza.objects.create(
            nombre="Nelore",
            activo=True,
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-MASIVO-001",
            nombre="Lote de prueba masiva",
            estado="ACTIVO",
        )

    def datos(self, codigo, sexo="MACHO"):
        return {
            "codigo": codigo,
            "nombre_identificador": codigo,
            "raza_id": self.raza.pk,
            "sexo": sexo,
            "precio": "5000.00",
        }

    def test_registrar_tres_animales(self):
        registrados = registrar_ganado_masivo(
            lote_id=self.lote.pk,
            animales=[
                self.datos("BOV-M-001"),
                self.datos("BOV-M-002"),
                self.datos("BOV-M-003"),
            ],
            usuario=self.admin,
        )

        self.assertEqual(len(registrados), 3)

        self.assertEqual(
            Ganado.objects.filter(
                lote_actual=self.lote
            ).count(),
            3,
        )

        self.assertEqual(
            MovimientoLote.objects.filter(
                lote_destino=self.lote,
                tipo_movimiento="INGRESO",
            ).count(),
            3,
        )

    def test_revertir_todo_si_falla_un_animal(self):
        with self.assertRaises(ValidationError):
            registrar_ganado_masivo(
                lote_id=self.lote.pk,
                animales=[
                    self.datos("BOV-M-004"),
                    self.datos(
                        "BOV-M-005",
                        sexo="INVALIDO",
                    ),
                ],
                usuario=self.admin,
            )

        self.assertFalse(
            Ganado.objects.filter(
                codigo__in=[
                    "BOV-M-004",
                    "BOV-M-005",
                ]
            ).exists()
        )

        self.assertEqual(
            MovimientoLote.objects.count(),
            0,
        )

    def test_rechazar_codigos_duplicados(self):
        with self.assertRaises(ValidationError):
            registrar_ganado_masivo(
                lote_id=self.lote.pk,
                animales=[
                    self.datos("BOV-M-006"),
                    self.datos("BOV-M-006"),
                ],
                usuario=self.admin,
            )

    def test_rechazar_lote_inactivo(self):
        self.lote.estado = "INACTIVO"
        self.lote.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            registrar_ganado_masivo(
                lote_id=self.lote.pk,
                animales=[
                    self.datos("BOV-M-007"),
                ],
                usuario=self.admin,
            )
