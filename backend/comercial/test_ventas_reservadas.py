
from datetime import timedelta
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado, Raza, Lote, MovimientoLote
from comercial.models import Reserva, DetalleReserva, Venta

from comercial.ventas_services import (
    registrar_venta_pendiente,
    registrar_venta_reservada,
    confirmar_venta,
    cancelar_venta_pendiente,
)
from comercial.reservas_services import (
    registrar_reserva,
    cancelar_reserva,
    vencer_reserva_individual,
)


class VentasReservadasTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_reservas_ventas",
            email="adminrv@example.com",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Mendoza",
            telefono="70000001",
            estado="ACTIVO",
        )

        self.otro_comprador = Comprador.objects.create(
            nombres="Pedro",
            apellidos="Lopez",
            telefono="70000002",
            estado="ACTIVO",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-RV-001",
            nombre="Lote de pruebas reservadas",
            estado="ACTIVO",
        )

        self.animal1 = Ganado.objects.create(
            codigo="RV-001",
            nombre_identificador="Toro reservado uno",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8500.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.animal2 = Ganado.objects.create(
            codigo="RV-002",
            nombre_identificador="Toro reservado dos",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("7500.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.reserva = registrar_reserva(
            comprador_id=self.comprador.pk,
            ganado_ids=[
                self.animal1.pk,
                self.animal2.pk,
            ],
            fecha_vencimiento=(
                timezone.now() + timedelta(days=3)
            ),
            usuario=self.admin,
        )

    def registrar_venta(self, ids=None):
        if ids is None:
            ids = [self.animal1.pk]

        return registrar_venta_reservada(
            reserva_id=self.reserva.pk,
            detalles=[
                {
                    "ganado_id": pk,
                    "precio_venta": "8500.00",
                }
                for pk in ids
            ],
            usuario=self.admin,
        )

    def test_reserva_creada_correctamente(self):
        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()

        self.assertEqual(self.reserva.estado, "ACTIVA")
        self.assertEqual(self.animal1.estado, "RESERVADO")
        self.assertEqual(self.animal2.estado, "RESERVADO")

    def test_registrar_venta_reservada_pendiente(self):
        venta = self.registrar_venta()

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(
            venta.reserva_id,
            self.reserva.pk,
        )
        self.assertIsNone(venta.comprador_id)

        self.assertEqual(
            venta.reserva_id,
            self.reserva.pk,
        )

        self.assertEqual(
            venta.comprador_efectivo.pk,
            self.comprador.pk,
        )

        self.animal1.refresh_from_db()
        self.assertEqual(self.animal1.estado, "RESERVADO")

    def test_confirmar_venta_parcial(self):
        venta = self.registrar_venta()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        venta.refresh_from_db()
        self.reserva.refresh_from_db()
        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()

        self.assertEqual(venta.estado, "CONFIRMADA")
        self.assertEqual(self.reserva.estado, "ACTIVA")
        self.assertEqual(self.animal1.estado, "VENDIDO")
        self.assertEqual(self.animal2.estado, "RESERVADO")

        self.assertIsNone(self.animal1.lote_actual_id)
        self.assertEqual(
            self.animal2.lote_actual_id,
            self.lote.pk,
        )

        self.assertTrue(
            MovimientoLote.objects.filter(
                ganado=self.animal1,
                lote_origen=self.lote,
                tipo_movimiento="SALIDA",
            ).exists()
        )

    def test_confirmar_reserva_completa(self):
        venta = self.registrar_venta([
            self.animal1.pk,
            self.animal2.pk,
        ])

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        self.reserva.refresh_from_db()
        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()

        self.assertEqual(
            self.reserva.estado,
            "CONCRETADA",
        )
        self.assertEqual(self.animal1.estado, "VENDIDO")
        self.assertEqual(self.animal2.estado, "VENDIDO")
        self.assertFalse(self.animal1.publicado)
        self.assertFalse(self.animal2.publicado)

    def test_no_vender_reserva_vencida(self):
        self.reserva.fecha_vencimiento = (
            timezone.now() - timedelta(hours=1)
        )
        self.reserva.save(
            update_fields=["fecha_vencimiento"]
        )

        with self.assertRaises(ValidationError):
            self.registrar_venta()

        self.assertEqual(Venta.objects.count(), 0)

    def test_no_confirmar_si_reserva_vencio(self):
        venta = self.registrar_venta()

        self.reserva.fecha_vencimiento = (
            timezone.now() - timedelta(hours=1)
        )
        self.reserva.save(
            update_fields=["fecha_vencimiento"]
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.admin,
            )

        venta.refresh_from_db()
        self.animal1.refresh_from_db()

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(self.animal1.estado, "RESERVADO")

    def test_no_vender_animal_ajeno_reserva(self):
        otro_animal = Ganado.objects.create(
            codigo="RV-003",
            nombre_identificador="Animal externo",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("6000.00"),
            estado="DISPONIBLE",
        )

        with self.assertRaises(ValidationError):
            registrar_venta_reservada(
                reserva_id=self.reserva.pk,
                detalles=[
                    {
                        "ganado_id": otro_animal.pk,
                        "precio_venta": "6000.00",
                    }
                ],
                usuario=self.admin,
            )

        self.assertEqual(Venta.objects.count(), 0)

    def test_no_duplicar_venta_pendiente(self):
        self.registrar_venta()

        with self.assertRaises(ValidationError):
            self.registrar_venta()

        self.assertEqual(Venta.objects.count(), 1)

    def test_cancelar_venta_mantiene_reserva(self):
        venta = self.registrar_venta()

        cancelar_venta_pendiente(
            venta_id=venta.pk,
            usuario=self.admin,
            motivo="Comprador solicita cambio",
        )

        self.reserva.refresh_from_db()
        self.animal1.refresh_from_db()

        self.assertEqual(self.reserva.estado, "ACTIVA")
        self.assertEqual(self.animal1.estado, "RESERVADO")

    def test_venta_normal_rechaza_animal_reservado(self):
        with self.assertRaises(ValidationError):
            registrar_venta_pendiente(
                comprador_id=self.comprador.pk,
                detalles=[
                    {
                        "ganado_id": self.animal1.pk,
                        "precio_venta": "8500.00",
                    }
                ],
                usuario=self.admin,
            )

    def test_cancelar_reserva_parcial_no_libera_vendido(self):
        venta = self.registrar_venta()
        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        cancelar_reserva(
            reserva_id=self.reserva.pk,
            usuario=self.admin,
            motivo="Se cancela el ganado restante",
        )

        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()

        self.assertEqual(self.animal1.estado, "VENDIDO")
        self.assertEqual(
            self.animal2.estado,
            "DISPONIBLE",
        )

    def test_vencer_reserva_parcial_no_libera_vendido(self):
        venta = self.registrar_venta()
        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        ahora = timezone.now()

        self.reserva.fecha_vencimiento = (
            ahora - timedelta(minutes=1)
        )
        self.reserva.save(
            update_fields=["fecha_vencimiento"]
        )

        resultado = vencer_reserva_individual(
            reserva_id=self.reserva.pk,
            ahora=ahora,
        )

        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()
        self.reserva.refresh_from_db()

        self.assertTrue(resultado)
        self.assertEqual(self.reserva.estado, "VENCIDA")
        self.assertEqual(self.animal1.estado, "VENDIDO")
        self.assertEqual(
            self.animal2.estado,
            "DISPONIBLE",
        )

    def test_no_confirmar_dos_veces(self):
        venta = self.registrar_venta()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.admin,
            )

        self.assertEqual(
            Venta.objects.filter(
                estado="CONFIRMADA"
            ).count(),
            1,
        )

    def test_no_confirmar_reserva_cancelada(self):
        venta = self.registrar_venta()

        cancelar_reserva(
            reserva_id=self.reserva.pk,
            usuario=self.admin,
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.admin,
            )

        venta.refresh_from_db()
        self.assertEqual(venta.estado, "PENDIENTE")

    def test_rechazar_precio_negativo(self):
        with self.assertRaises(ValidationError):
            registrar_venta_reservada(
                reserva_id=self.reserva.pk,
                detalles=[
                    {
                        "ganado_id": self.animal1.pk,
                        "precio_venta": "-100.00",
                    }
                ],
                usuario=self.admin,
            )

        self.assertEqual(Venta.objects.count(), 0)
