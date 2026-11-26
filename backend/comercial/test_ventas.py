
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from compradores.models import Comprador
from ganado.models import Ganado, Raza, Lote, MovimientoLote
from comercial.models import Venta, DetalleVenta

from comercial.ventas_services import (
    registrar_venta_pendiente,
    confirmar_venta,
    cancelar_venta_pendiente,
)


class VentasServicesTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_ventas_test",
            email="ventas_test@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_ventas_test",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Mendoza",
            telefono="71234567",
            estado="ACTIVO",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
        )

        self.animal = Ganado.objects.create(
            codigo="VEN-001",
            nombre_identificador="Toro de prueba",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8500.00"),
            estado="DISPONIBLE",
            publicado=True,
        )

        self.animal2 = Ganado.objects.create(
            codigo="VEN-002",
            nombre_identificador="Segundo toro",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("7500.00"),
            estado="DISPONIBLE",
            publicado=True,
        )

    def registrar(self):
        return registrar_venta_pendiente(
            comprador_id=self.comprador.pk,
            detalles=[
                {
                    "ganado_id": self.animal.pk,
                    "precio_venta": "8500.00",
                }
            ],
            usuario=self.administrador,
            observacion="Venta de prueba",
        )

    def test_registrar_venta_pendiente(self):
        venta = self.registrar()

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(
            venta.total,
            Decimal("8500.00"),
        )
        self.assertEqual(DetalleVenta.objects.count(), 1)

        self.animal.refresh_from_db()
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

    def test_confirmar_venta(self):
        venta = self.registrar()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.administrador,
        )

        venta.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(venta.estado, "CONFIRMADA")
        self.assertEqual(self.animal.estado, "VENDIDO")
        self.assertFalse(self.animal.publicado)

    def test_no_confirmar_venta_dos_veces(self):
        venta = self.registrar()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.administrador,
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.administrador,
            )

    def test_no_vender_animal_vendido(self):
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            self.registrar()

        self.assertEqual(Venta.objects.count(), 0)

    def test_no_confirmar_animal_reservado(self):
        venta = self.registrar()

        self.animal.estado = "RESERVADO"
        self.animal.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.administrador,
            )

        venta.refresh_from_db()
        self.assertEqual(venta.estado, "PENDIENTE")

    def test_cancelar_venta_pendiente(self):
        venta = self.registrar()

        cancelar_venta_pendiente(
            venta_id=venta.pk,
            usuario=self.administrador,
            motivo="Comprador desistió",
        )

        venta.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(venta.estado, "CANCELADA")
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

    def test_usuario_normal_no_registra_venta(self):
        with self.assertRaises(ValidationError):
            registrar_venta_pendiente(
                comprador_id=self.comprador.pk,
                detalles=[
                    {
                        "ganado_id": self.animal.pk,
                        "precio_venta": "8500.00",
                    }
                ],
                usuario=self.usuario_normal,
            )

        self.assertEqual(Venta.objects.count(), 0)

    def test_rechaza_precio_negativo(self):
        with self.assertRaises(ValidationError):
            registrar_venta_pendiente(
                comprador_id=self.comprador.pk,
                detalles=[
                    {
                        "ganado_id": self.animal.pk,
                        "precio_venta": "-100.00",
                    }
                ],
                usuario=self.administrador,
            )

        self.assertEqual(Venta.objects.count(), 0)

    def test_calcular_total_varios_animales(self):
        venta = registrar_venta_pendiente(
            comprador_id=self.comprador.pk,
            detalles=[
                {
                    "ganado_id": self.animal.pk,
                    "precio_venta": "8500.00",
                },
                {
                    "ganado_id": self.animal2.pk,
                    "precio_venta": "7500.00",
                },
            ],
            usuario=self.administrador,
        )

        self.assertEqual(
            venta.total,
            Decimal("16000.00"),
        )
        self.assertEqual(
            venta.detalles.count(),
            2,
        )

    def test_no_repetir_animal_en_venta(self):
        with self.assertRaises(ValidationError):
            registrar_venta_pendiente(
                comprador_id=self.comprador.pk,
                detalles=[
                    {
                        "ganado_id": self.animal.pk,
                        "precio_venta": "8500.00",
                    },
                    {
                        "ganado_id": self.animal.pk,
                        "precio_venta": "8500.00",
                    },
                ],
                usuario=self.administrador,
            )

    def test_confirmar_venta_retira_animal_lote(self):
        lote = Lote.objects.create(
            codigo="LOT-VENTA-001",
            nombre="Lote de ventas",
            estado="ACTIVO",
        )

        self.animal.lote_actual = lote
        self.animal.save(update_fields=["lote_actual"])

        venta = self.registrar()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.administrador,
        )

        self.animal.refresh_from_db()

        self.assertIsNone(self.animal.lote_actual_id)
        self.assertEqual(self.animal.estado, "VENDIDO")

        self.assertTrue(
            MovimientoLote.objects.filter(
                ganado=self.animal,
                tipo_movimiento="SALIDA",
                lote_origen=lote,
            ).exists()
        )

    def test_no_confirmar_mismo_animal_en_dos_ventas(self):
        venta1 = self.registrar()

        venta2 = registrar_venta_pendiente(
            comprador_id=self.comprador.pk,
            detalles=[
                {
                    "ganado_id": self.animal.pk,
                    "precio_venta": "9000.00",
                }
            ],
            usuario=self.administrador,
        )

        confirmar_venta(
            venta_id=venta1.pk,
            usuario=self.administrador,
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta2.pk,
                usuario=self.administrador,
            )

        venta2.refresh_from_db()

        self.assertEqual(venta2.estado, "PENDIENTE")
        self.assertEqual(
            Venta.objects.filter(
                estado="CONFIRMADA"
            ).count(),
            1,
        )
