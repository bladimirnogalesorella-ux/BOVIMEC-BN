
import json
from datetime import timedelta

from django.contrib.auth import get_user_model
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


class AprobacionGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_aprobacion_graphql",
            email="aprobacion_graphql@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="normal_aprobacion_graphql",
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
            codigo="APG-001",
            nombre_identificador="Toro GraphQL",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=True,
        )

        self.solicitud = SolicitudCompra.objects.create(
            comprador=self.comprador,
            estado="PENDIENTE",
            observacion="Solicitud GraphQL de prueba",
        )

        DetalleSolicitud.objects.create(
            solicitud=self.solicitud,
            ganado=self.animal,
        )

    def ejecutar_graphql(self, consulta, variables=None):
        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": variables or {},
            }),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)
        return respuesta.json()

    def aprobar(self):
        vencimiento = (
            timezone.now() + timedelta(days=3)
        ).isoformat()

        return self.ejecutar_graphql(
            """
            mutation Aprobar(
                $datos: AprobarSolicitudCompraInput!
            ) {
                aprobarSolicitudCompra(datos: $datos) {
                    exito
                    mensaje
                    reservaId
                }
            }
            """,
            {
                "datos": {
                    "solicitudId": self.solicitud.pk,
                    "fechaVencimiento": vencimiento,
                    "observacion": "Reserva desde aprobación",
                }
            },
        )

    def test_aprobacion_crea_reserva_vinculada(self):
        self.client.force_login(self.administrador)

        resultado = self.aprobar()
        self.assertNotIn("errors", resultado)

        datos = resultado["data"]["aprobarSolicitudCompra"]
        self.assertTrue(datos["exito"])
        self.assertIsNotNone(datos["reservaId"])

        reserva = Reserva.objects.get(
            pk=datos["reservaId"]
        )

        self.assertEqual(
            reserva.solicitud_id,
            self.solicitud.pk,
        )

        self.assertEqual(reserva.estado, "ACTIVA")

        self.assertTrue(
            DetalleReserva.objects.filter(
                reserva=reserva,
                ganado=self.animal,
            ).exists()
        )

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

    def test_no_permite_aprobacion_duplicada(self):
        self.client.force_login(self.administrador)

        primera = self.aprobar()
        segunda = self.aprobar()

        self.assertNotIn("errors", primera)
        self.assertNotIn("errors", segunda)

        self.assertTrue(
            primera["data"]["aprobarSolicitudCompra"]["exito"]
        )

        self.assertFalse(
            segunda["data"]["aprobarSolicitudCompra"]["exito"]
        )

        self.assertEqual(Reserva.objects.count(), 1)

    def test_no_aprueba_animal_no_disponible(self):
        self.client.force_login(self.administrador)

        self.animal.estado = "RESERVADO"
        self.animal.save(update_fields=["estado"])

        resultado = self.aprobar()

        self.assertNotIn("errors", resultado)

        self.assertFalse(
            resultado["data"]["aprobarSolicitudCompra"]["exito"]
        )

        self.assertEqual(Reserva.objects.count(), 0)

        self.solicitud.refresh_from_db()
        self.assertEqual(
            self.solicitud.estado,
            "PENDIENTE",
        )

    def test_solicitud_revisada_puede_aprobarse(self):
        self.client.force_login(self.administrador)

        self.solicitud.estado = "REVISADA"
        self.solicitud.save(update_fields=["estado"])

        resultado = self.aprobar()

        self.assertNotIn("errors", resultado)

        self.assertTrue(
            resultado["data"]["aprobarSolicitudCompra"]["exito"]
        )

        self.solicitud.refresh_from_db()
        self.assertEqual(
            self.solicitud.estado,
            "ACEPTADA",
        )

    def test_visitante_no_puede_aprobar(self):
        resultado = self.aprobar()

        self.assertIn("errors", resultado)
        self.assertEqual(Reserva.objects.count(), 0)

        self.solicitud.refresh_from_db()
        self.assertEqual(
            self.solicitud.estado,
            "PENDIENTE",
        )

    def test_usuario_normal_no_puede_aprobar(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.aprobar()

        self.assertIn("errors", resultado)
        self.assertEqual(Reserva.objects.count(), 0)

        self.animal.refresh_from_db()
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )
