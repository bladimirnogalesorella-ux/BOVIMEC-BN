
# ==========================================
# BOVIMEC - PRUEBAS ADMINISTRATIVAS
# DE SOLICITUDES DE COMPRA
# ==========================================

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from compradores.models import Comprador
from comercial.models import SolicitudCompra
from comercial.services import actualizar_estado_solicitud


class GestionSolicitudesAdministrativasTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_solicitudes_test",
            email="solicitudes_test@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_solicitudes_test",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Mendoza",
            telefono="71234567",
            estado="ACTIVO",
        )

        self.solicitud = SolicitudCompra.objects.create(
            comprador=self.comprador,
            estado="PENDIENTE",
            observacion="Solicitud de prueba",
        )

    def test_administrador_marca_solicitud_revisada(self):
        solicitud = actualizar_estado_solicitud(
            solicitud_id=self.solicitud.pk,
            estado="REVISADA",
            usuario=self.administrador,
        )

        self.assertEqual(solicitud.estado, "REVISADA")

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "REVISADA")

    def test_administrador_rechaza_solicitud(self):
        solicitud = actualizar_estado_solicitud(
            solicitud_id=self.solicitud.pk,
            estado="RECHAZADA",
            usuario=self.administrador,
        )

        self.assertEqual(solicitud.estado, "RECHAZADA")

    def test_no_permite_aceptar_sin_reserva(self):
        with self.assertRaises(ValidationError):
            actualizar_estado_solicitud(
                solicitud_id=self.solicitud.pk,
                estado="ACEPTADA",
                usuario=self.administrador,
            )

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "PENDIENTE")

    def test_usuario_normal_no_cambia_estado(self):
        with self.assertRaises(ValidationError):
            actualizar_estado_solicitud(
                solicitud_id=self.solicitud.pk,
                estado="REVISADA",
                usuario=self.usuario_normal,
            )

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "PENDIENTE")

    def test_actualizar_observacion(self):
        actualizar_estado_solicitud(
            solicitud_id=self.solicitud.pk,
            estado="REVISADA",
            usuario=self.administrador,
            observacion="Comprador contactado",
        )

        self.solicitud.refresh_from_db()

        self.assertEqual(
            self.solicitud.observacion,
            "Comprador contactado",
        )

    def test_no_reactivar_solicitud_rechazada(self):
        actualizar_estado_solicitud(
            solicitud_id=self.solicitud.pk,
            estado="RECHAZADA",
            usuario=self.administrador,
        )

        with self.assertRaises(ValidationError):
            actualizar_estado_solicitud(
                solicitud_id=self.solicitud.pk,
                estado="PENDIENTE",
                usuario=self.administrador,
            )

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "RECHAZADA")
from django.conf import settings
from django.db import models


class SugerenciaBoviMec(models.Model):
    autor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    texto = models.TextField(max_length=1000)
    fecha = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-fecha", "-pk"]
