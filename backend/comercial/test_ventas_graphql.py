
import json
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase

from compradores.models import Comprador
from ganado.models import Ganado, Raza
from comercial.models import Venta, DetalleVenta


class VentasGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_ventas_graphql",
            email="ventas_graphql@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_ventas_graphql",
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
            codigo="VG-001",
            nombre_identificador="Toro GraphQL",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8500.00"),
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

    def registrar(self):
        return self.ejecutar_graphql(
            """
            mutation Registrar($datos: RegistrarVentaInput!) {
                registrarVentaPendiente(datos: $datos) {
                    exito
                    mensaje
                    ventaId
                }
            }
            """,
            {
                "datos": {
                    "compradorId": self.comprador.pk,
                    "detalles": [
                        {
                            "ganadoId": self.animal.pk,
                            "precioVenta": "8500.00",
                        }
                    ],
                    "observacion": "Venta GraphQL de prueba",
                }
            },
        )

    def test_administrador_registra_venta(self):
        self.client.force_login(self.administrador)

        resultado = self.registrar()

        self.assertNotIn("errors", resultado)
        datos = resultado["data"]["registrarVentaPendiente"]

        self.assertTrue(datos["exito"])
        self.assertIsNotNone(datos["ventaId"])

        venta = Venta.objects.get(pk=datos["ventaId"])

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(venta.total, Decimal("8500.00"))
        self.assertEqual(DetalleVenta.objects.count(), 1)

        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "DISPONIBLE")

    def test_administrador_lista_ventas(self):
        self.client.force_login(self.administrador)
        self.registrar()

        resultado = self.ejecutar_graphql("""
            query {
                ventasAdministrativas {
                    id
                    numeroVenta
                    estado
                    total
                    totalAnimales
                    comprador {
                        nombres
                    }
                }
            }
        """)

        self.assertNotIn("errors", resultado)

        ventas = resultado["data"]["ventasAdministrativas"]

        self.assertEqual(len(ventas), 1)
        self.assertEqual(ventas[0]["estado"], "PENDIENTE")
        self.assertEqual(ventas[0]["totalAnimales"], 1)

    def test_administrador_consulta_detalle(self):
        self.client.force_login(self.administrador)

        creacion = self.registrar()
        venta_id = creacion["data"][
            "registrarVentaPendiente"
        ]["ventaId"]

        resultado = self.ejecutar_graphql(
            """
            query Detalle($ventaId: Int!) {
                detalleVentaAdministrativa(ventaId: $ventaId) {
                    venta {
                        id
                        numeroVenta
                        total
                        estado
                    }
                    animales {
                        codigo
                        precioVenta
                        estado
                    }
                }
            }
            """,
            {"ventaId": venta_id},
        )

        self.assertNotIn("errors", resultado)

        detalle = resultado["data"][
            "detalleVentaAdministrativa"
        ]

        self.assertEqual(
            detalle["animales"][0]["codigo"],
            "VG-001",
        )
        self.assertEqual(
            detalle["animales"][0]["precioVenta"],
            "8500.00",
        )

    def test_administrador_confirma_venta(self):
        self.client.force_login(self.administrador)

        creacion = self.registrar()
        venta_id = creacion["data"][
            "registrarVentaPendiente"
        ]["ventaId"]

        resultado = self.ejecutar_graphql(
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

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )

        venta = Venta.objects.get(pk=venta_id)
        self.animal.refresh_from_db()

        self.assertEqual(venta.estado, "CONFIRMADA")
        self.assertEqual(self.animal.estado, "VENDIDO")
        self.assertFalse(self.animal.publicado)

    def test_administrador_cancela_venta(self):
        self.client.force_login(self.administrador)

        creacion = self.registrar()
        venta_id = creacion["data"][
            "registrarVentaPendiente"
        ]["ventaId"]

        resultado = self.ejecutar_graphql(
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
                    "motivo": "Comprador desistió",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"][
                "cancelarVentaAdministrativa"
            ]["exito"]
        )

        venta = Venta.objects.get(pk=venta_id)
        self.animal.refresh_from_db()

        self.assertEqual(venta.estado, "CANCELADA")
        self.assertEqual(self.animal.estado, "DISPONIBLE")

    def test_no_confirma_venta_dos_veces(self):
        self.client.force_login(self.administrador)

        creacion = self.registrar()
        venta_id = creacion["data"][
            "registrarVentaPendiente"
        ]["ventaId"]

        mutacion = """
            mutation Confirmar($ventaId: Int!) {
                confirmarVentaAdministrativa(
                    ventaId: $ventaId
                ) {
                    exito
                    mensaje
                }
            }
        """

        primera = self.ejecutar_graphql(
            mutacion, {"ventaId": venta_id}
        )
        segunda = self.ejecutar_graphql(
            mutacion, {"ventaId": venta_id}
        )

        self.assertTrue(
            primera["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )
        self.assertFalse(
            segunda["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )

        self.assertEqual(
            Venta.objects.filter(
                estado="CONFIRMADA"
            ).count(),
            1,
        )

    def test_visitante_no_puede_listar(self):
        resultado = self.ejecutar_graphql("""
            query {
                ventasAdministrativas {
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

    def test_usuario_normal_no_puede_registrar(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.registrar()

        self.assertIn("errors", resultado)
        self.assertEqual(Venta.objects.count(), 0)

        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "DISPONIBLE")
