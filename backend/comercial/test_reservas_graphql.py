
import json
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.utils import timezone

from compradores.models import Comprador
from ganado.models import Ganado, Raza
from comercial.models import Reserva, DetalleReserva


class ReservasGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_reservas_graphql",
            email="reservas_graphql@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_reservas_graphql",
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
            codigo="RG-001",
            nombre_identificador="Toro de prueba GraphQL",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=True,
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

    def crear_reserva_graphql(self):
        vencimiento = (
            timezone.now() + timedelta(days=3)
        ).isoformat()

        return self.ejecutar_graphql(
            """
            mutation Crear(
                $datos: RegistroReservaAdministrativaInput!
            ) {
                crearReservaAdministrativa(datos: $datos) {
                    exito
                    mensaje
                    reservaId
                }
            }
            """,
            {
                "datos": {
                    "compradorId": self.comprador.pk,
                    "ganadoIds": [self.animal.pk],
                    "fechaVencimiento": vencimiento,
                    "observacion": "Reserva de prueba GraphQL",
                }
            },
        )

    def test_administrador_crea_reserva(self):
        self.client.force_login(self.administrador)

        resultado = self.crear_reserva_graphql()

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "crearReservaAdministrativa"
        ]

        self.assertTrue(datos["exito"])
        self.assertIsNotNone(datos["reservaId"])

        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "RESERVADO")

        self.assertEqual(Reserva.objects.count(), 1)
        self.assertEqual(DetalleReserva.objects.count(), 1)

    def test_administrador_lista_reservas(self):
        self.client.force_login(self.administrador)
        self.crear_reserva_graphql()

        resultado = self.ejecutar_graphql("""
            query {
                reservasAdministrativas {
                    id
                    estado
                    totalAnimales
                    comprador {
                        nombres
                        apellidos
                    }
                }
            }
        """)

        self.assertNotIn("errors", resultado)

        reservas = resultado["data"][
            "reservasAdministrativas"
        ]

        self.assertEqual(len(reservas), 1)
        self.assertEqual(reservas[0]["estado"], "ACTIVA")
        self.assertEqual(reservas[0]["totalAnimales"], 1)

    def test_administrador_consulta_detalle(self):
        self.client.force_login(self.administrador)

        creacion = self.crear_reserva_graphql()

        reserva_id = int(
            creacion["data"][
                "crearReservaAdministrativa"
            ]["reservaId"]
        )

        resultado = self.ejecutar_graphql(
            """
            query Detalle($reservaId: Int!) {
                detalleReservaAdministrativa(
                    reservaId: $reservaId
                ) {
                    reserva {
                        id
                        estado
                        comprador {
                            nombres
                        }
                    }
                    animales {
                        codigo
                        estado
                    }
                }
            }
            """,
            {"reservaId": reserva_id},
        )

        self.assertNotIn("errors", resultado)

        detalle = resultado["data"][
            "detalleReservaAdministrativa"
        ]

        self.assertEqual(
            detalle["reserva"]["estado"],
            "ACTIVA",
        )

        self.assertEqual(
            detalle["animales"][0]["codigo"],
            "RG-001",
        )

        self.assertEqual(
            detalle["animales"][0]["estado"],
            "RESERVADO",
        )

    def test_administrador_cancela_reserva(self):
        self.client.force_login(self.administrador)

        creacion = self.crear_reserva_graphql()

        reserva_id = int(
            creacion["data"][
                "crearReservaAdministrativa"
            ]["reservaId"]
        )

        resultado = self.ejecutar_graphql(
            """
            mutation Cancelar(
                $datos: CancelarReservaAdministrativaInput!
            ) {
                cancelarReservaAdministrativa(datos: $datos) {
                    exito
                    mensaje
                    reservaId
                }
            }
            """,
            {
                "datos": {
                    "reservaId": reserva_id,
                    "motivo": "El comprador desistió",
                }
            },
        )

        self.assertNotIn("errors", resultado)

        self.assertTrue(
            resultado["data"][
                "cancelarReservaAdministrativa"
            ]["exito"]
        )

        reserva = Reserva.objects.get(pk=reserva_id)
        self.animal.refresh_from_db()

        self.assertEqual(reserva.estado, "CANCELADA")
        self.assertEqual(self.animal.estado, "DISPONIBLE")

    def test_no_permite_reservar_animal_dos_veces(self):
        self.client.force_login(self.administrador)

        primera = self.crear_reserva_graphql()
        segunda = self.crear_reserva_graphql()

        self.assertTrue(
            primera["data"][
                "crearReservaAdministrativa"
            ]["exito"]
        )

        self.assertFalse(
            segunda["data"][
                "crearReservaAdministrativa"
            ]["exito"]
        )

        self.assertEqual(Reserva.objects.count(), 1)

    def test_visitante_no_puede_listar(self):
        resultado = self.ejecutar_graphql("""
            query {
                reservasAdministrativas {
                    id
                    estado
                }
            }
        """)

        self.assertIn("errors", resultado)

        self.assertIn(
            "No tienes autorización",
            resultado["errors"][0]["message"],
        )

    def test_usuario_normal_no_puede_crear_reserva(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.crear_reserva_graphql()

        self.assertIn("errors", resultado)
        self.assertEqual(Reserva.objects.count(), 0)

        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "DISPONIBLE")
