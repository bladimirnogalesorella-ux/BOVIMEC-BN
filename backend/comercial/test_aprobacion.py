
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado, Raza
from comercial.models import (
    SolicitudCompra,
    DetalleSolicitud,
    Reserva,
    DetalleReserva,
)
from comercial.aprobacion_services import (
    aprobar_solicitud_compra,
)


class AprobacionSolicitudTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_aprobacion_test",
            email="aprobacion_test@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_aprobacion_test",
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
            codigo="APR-001",
            nombre_identificador="Toro de aprobación",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=True,
        )

        self.solicitud = SolicitudCompra.objects.create(
            comprador=self.comprador,
            estado="PENDIENTE",
            observacion="Solicitud de prueba",
        )

        DetalleSolicitud.objects.create(
            solicitud=self.solicitud,
            ganado=self.animal,
        )

        self.vencimiento = (
            timezone.now() + timedelta(days=3)
        )

    def aprobar(self, usuario=None):
        return aprobar_solicitud_compra(
            solicitud_id=self.solicitud.pk,
            fecha_vencimiento=self.vencimiento,
            usuario=usuario or self.administrador,
            observacion="Reserva generada al aprobar",
        )

    def test_aprobar_crea_reserva(self):
        reserva = self.aprobar()

        self.assertEqual(Reserva.objects.count(), 1)
        self.assertEqual(reserva.estado, "ACTIVA")
        self.assertEqual(
            reserva.solicitud_id,
            self.solicitud.pk,
        )

        self.assertEqual(
            DetalleReserva.objects.filter(
                reserva=reserva,
                ganado=self.animal,
            ).count(),
            1,
        )

    def test_aprobar_actualiza_solicitud_y_ganado(self):
        self.aprobar()

        self.solicitud.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(
            self.solicitud.estado,
            "ACEPTADA",
        )

        self.assertEqual(
            self.animal.estado,
            "RESERVADO",
        )

    def test_no_permite_aprobar_dos_veces(self):
        self.aprobar()

        with self.assertRaises(ValidationError):
            self.aprobar()

        self.assertEqual(Reserva.objects.count(), 1)

    def test_no_aprueba_animal_reservado(self):
        self.animal.estado = "RESERVADO"
        self.animal.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            self.aprobar()

        self.assertEqual(Reserva.objects.count(), 0)

        self.solicitud.refresh_from_db()
        self.assertEqual(
            self.solicitud.estado,
            "PENDIENTE",
        )

    def test_no_aprueba_solicitud_rechazada(self):
        self.solicitud.estado = "RECHAZADA"
        self.solicitud.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            self.aprobar()

        self.assertEqual(Reserva.objects.count(), 0)

    def test_usuario_normal_no_puede_aprobar(self):
        with self.assertRaises(ValidationError):
            self.aprobar(usuario=self.usuario_normal)

        self.assertEqual(Reserva.objects.count(), 0)

    def test_rechaza_vencimiento_pasado(self):
        self.vencimiento = (
            timezone.now() - timedelta(days=1)
        )

        with self.assertRaises(ValidationError):
            self.aprobar()

        self.assertEqual(Reserva.objects.count(), 0)

    def test_solicitud_revisada_puede_aprobarse(self):
        self.solicitud.estado = "REVISADA"
        self.solicitud.save(update_fields=["estado"])

        reserva = self.aprobar()

        self.solicitud.refresh_from_db()

        self.assertEqual(reserva.estado, "ACTIVA")
        self.assertEqual(
            self.solicitud.estado,
            "ACEPTADA",
        )

    def test_error_no_modifica_datos(self):
        self.animal.estado = "NO_DISPONIBLE"
        self.animal.save(update_fields=["estado"])

        with self.assertRaises(ValidationError):
            self.aprobar()

        self.solicitud.refresh_from_db()
        self.animal.refresh_from_db()

        self.assertEqual(
            self.solicitud.estado,
            "PENDIENTE",
        )
        self.assertEqual(
            self.animal.estado,
            "NO_DISPONIBLE",
        )
        self.assertEqual(Reserva.objects.count(), 0)
