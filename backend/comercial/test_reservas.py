
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado, Raza
from comercial.models import Reserva, DetalleReserva

from comercial.reservas_services import (
    registrar_reserva,
    cancelar_reserva,
    vencer_reservas,
)


class ReservasServicesTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_reservas_test",
            email="reservas_test@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_reservas_test",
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
            codigo="RES-001",
            nombre_identificador="Toro de prueba",
            raza=self.raza,
            sexo="MACHO",
            precio="5000.00",
            estado="DISPONIBLE",
            publicado=True,
        )

        self.vencimiento = (
            timezone.now() + timedelta(days=3)
        )

    def crear_reserva(self):
        return registrar_reserva(
            comprador_id=self.comprador.pk,
            ganado_ids=[self.animal.pk],
            fecha_vencimiento=self.vencimiento,
            usuario=self.administrador,
            observacion="Reserva de prueba",
        )

    def test_registrar_reserva(self):
        reserva = self.crear_reserva()

        self.assertEqual(reserva.estado, "ACTIVA")

        self.assertEqual(
            DetalleReserva.objects.filter(
                reserva=reserva
            ).count(),
            1,
        )

        self.animal.refresh_from_db()
        self.assertEqual(
            self.animal.estado,
            "RESERVADO",
        )

    def test_no_reservar_animal_dos_veces(self):
        self.crear_reserva()

        with self.assertRaises(ValidationError):
            self.crear_reserva()

        self.assertEqual(Reserva.objects.count(), 1)

    def test_cancelar_reserva_libera_animal(self):
        reserva = self.crear_reserva()

        cancelar_reserva(
            reserva_id=reserva.pk,
            usuario=self.administrador,
            motivo="El comprador desistió",
        )

        reserva.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(reserva.estado, "CANCELADA")
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

    def test_usuario_normal_no_crea_reserva(self):
        with self.assertRaises(ValidationError):
            registrar_reserva(
                comprador_id=self.comprador.pk,
                ganado_ids=[self.animal.pk],
                fecha_vencimiento=self.vencimiento,
                usuario=self.usuario_normal,
            )

        self.assertEqual(Reserva.objects.count(), 0)

    def test_rechaza_fecha_vencida(self):
        fecha_pasada = (
            timezone.now() - timedelta(days=1)
        )

        with self.assertRaises(ValidationError):
            registrar_reserva(
                comprador_id=self.comprador.pk,
                ganado_ids=[self.animal.pk],
                fecha_vencimiento=fecha_pasada,
                usuario=self.administrador,
            )

        self.assertEqual(Reserva.objects.count(), 0)

    def test_no_cancelar_reserva_dos_veces(self):
        reserva = self.crear_reserva()

        cancelar_reserva(
            reserva_id=reserva.pk,
            usuario=self.administrador,
        )

        with self.assertRaises(ValidationError):
            cancelar_reserva(
                reserva_id=reserva.pk,
                usuario=self.administrador,
            )

    def test_vencer_reserva_libera_animal(self):
        reserva = self.crear_reserva()

        # Simulamos una reserva cuyo plazo terminó.
        Reserva.objects.filter(pk=reserva.pk).update(
            fecha_vencimiento=(
                timezone.now() - timedelta(minutes=1)
            )
        )

        total = vencer_reservas()

        reserva.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(total, 1)
        self.assertEqual(reserva.estado, "VENCIDA")
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

    def test_no_vencer_reserva_vigente(self):
        reserva = self.crear_reserva()

        total = vencer_reservas()

        reserva.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(total, 0)
        self.assertEqual(reserva.estado, "ACTIVA")
        self.assertEqual(
            self.animal.estado,
            "RESERVADO",
        )
