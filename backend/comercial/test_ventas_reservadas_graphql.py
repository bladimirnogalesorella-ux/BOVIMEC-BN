
import json
from datetime import timedelta
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado, Raza
from comercial.models import Reserva, Venta

from comercial.reservas_services import registrar_reserva


class VentasReservadasGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_ventas_reservadas_gql",
            email="reservadas@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_reservadas_gql",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Mendoza",
            telefono="70000001",
            estado="ACTIVO",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
        )

        self.animal1 = Ganado.objects.create(
            codigo="RG-001",
            nombre_identificador="Toro reservado uno",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8500.00"),
            estado="DISPONIBLE",
            publicado=True,
        )

        self.animal2 = Ganado.objects.create(
            codigo="RG-002",
            nombre_identificador="Toro reservado dos",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("7500.00"),
            estado="DISPONIBLE",
            publicado=True,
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

    def graphql(self, consulta, variables=None):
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

    def registrar(self, ganado_ids=None):
        if ganado_ids is None:
            ganado_ids = [self.animal1.pk]

        return self.graphql(
            """
            mutation Registrar(
                $datos: RegistrarVentaReservadaInput!
            ) {
                registrarVentaReservada(datos: $datos) {
                    exito
                    mensaje
                    ventaId
                }
            }
            """,
            {
                "datos": {
                    "reservaId": self.reserva.pk,
                    "detalles": [
                        {
                            "ganadoId": pk,
                            "precioVenta": "8500.00",
                        }
                        for pk in ganado_ids
                    ],
                    "observacion": "Venta desde reserva",
                }
            },
        )

    def confirmar(self, venta_id):
        return self.graphql(
            """
            mutation Confirmar($ventaId: Int!) {
                confirmarVentaAdministrativa(
                    ventaId: $ventaId
                ) {
                    exito
                    mensaje
                    ventaId
                }
            }
            """,
            {"ventaId": venta_id},
        )

    def test_administrador_registra_venta_reservada(self):
        self.client.force_login(self.admin)

        resultado = self.registrar()

        self.assertNotIn("errors", resultado)

        datos = resultado["data"]["registrarVentaReservada"]

        self.assertTrue(datos["exito"])
        self.assertIsNotNone(datos["ventaId"])

        venta = Venta.objects.get(pk=datos["ventaId"])

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(venta.reserva_id, self.reserva.pk)
        self.assertIsNone(venta.comprador_id)

        self.assertIsNotNone(venta.reserva_id)

        self.assertEqual(
            venta.comprador_efectivo.pk,
            self.comprador.pk,
        )

        self.animal1.refresh_from_db()
        self.assertEqual(self.animal1.estado, "RESERVADO")

    def test_confirma_venta_reservada_parcial(self):
        self.client.force_login(self.admin)

        registro = self.registrar()
        venta_id = registro["data"][
            "registrarVentaReservada"
        ]["ventaId"]

        resultado = self.confirmar(venta_id)

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )

        self.reserva.refresh_from_db()
        self.animal1.refresh_from_db()
        self.animal2.refresh_from_db()

        self.assertEqual(self.reserva.estado, "ACTIVA")
        self.assertEqual(self.animal1.estado, "VENDIDO")
        self.assertEqual(self.animal2.estado, "RESERVADO")

    def test_confirma_reserva_completa(self):
        self.client.force_login(self.admin)

        registro = self.registrar([
            self.animal1.pk,
            self.animal2.pk,
        ])

        venta_id = registro["data"][
            "registrarVentaReservada"
        ]["ventaId"]

        resultado = self.confirmar(venta_id)

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )

        self.reserva.refresh_from_db()

        self.assertEqual(
            self.reserva.estado,
            "CONCRETADA",
        )

    def test_rechaza_reserva_vencida(self):
        self.client.force_login(self.admin)

        self.reserva.fecha_vencimiento = (
            timezone.now() - timedelta(hours=1)
        )
        self.reserva.save(
            update_fields=["fecha_vencimiento"]
        )

        resultado = self.registrar()

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"][
                "registrarVentaReservada"
            ]["exito"]
        )
        self.assertEqual(Venta.objects.count(), 0)

    def test_rechaza_animal_fuera_reserva(self):
        self.client.force_login(self.admin)

        otro_animal = Ganado.objects.create(
            codigo="RG-003",
            nombre_identificador="Animal no reservado",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("6000.00"),
            estado="DISPONIBLE",
        )

        resultado = self.registrar([otro_animal.pk])

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"][
                "registrarVentaReservada"
            ]["exito"]
        )

        self.assertEqual(Venta.objects.count(), 0)

    def test_rechaza_venta_duplicada(self):
        self.client.force_login(self.admin)

        primera = self.registrar()
        segunda = self.registrar()

        self.assertTrue(
            primera["data"][
                "registrarVentaReservada"
            ]["exito"]
        )
        self.assertFalse(
            segunda["data"][
                "registrarVentaReservada"
            ]["exito"]
        )

        self.assertEqual(Venta.objects.count(), 1)

    def test_visitante_no_registra(self):
        resultado = self.registrar()

        self.assertIn("errors", resultado)
        self.assertEqual(Venta.objects.count(), 0)

    def test_usuario_normal_no_registra(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.registrar()

        self.assertIn("errors", resultado)
        self.assertEqual(Venta.objects.count(), 0)

    def test_cancelar_venta_pendiente_reservada(self):
        self.client.force_login(self.admin)

        registro = self.registrar()
        venta_id = registro["data"][
            "registrarVentaReservada"
        ]["ventaId"]

        resultado = self.graphql(
            """
            mutation Cancelar($datos: CancelarVentaInput!) {
                cancelarVentaAdministrativa(datos: $datos) {
                    exito
                    mensaje
                    ventaId
                }
            }
            """,
            {
                "datos": {
                    "ventaId": venta_id,
                    "motivo": "El comprador desistió",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"][
                "cancelarVentaAdministrativa"
            ]["exito"]
        )

        self.reserva.refresh_from_db()
        self.animal1.refresh_from_db()

        self.assertEqual(self.reserva.estado, "ACTIVA")
        self.assertEqual(self.animal1.estado, "RESERVADO")
        self.assertEqual(
            Venta.objects.get(pk=venta_id).estado,
            "CANCELADA",
        )
