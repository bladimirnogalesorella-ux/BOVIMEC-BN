
import json
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase

from compradores.models import Comprador
from ganado.models import Ganado, Raza, Lote, MovimientoLote
from comercial.models import Venta, DetalleVenta


# ==========================================
# BOVIMEC - PRUEBAS GRAPHQL VENTAS POR LOTES
# ==========================================


class VentasLotesGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_lotes_graphql",
            email="lotesgraphql@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_lotes_graphql",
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

        self.lote = Lote.objects.create(
            codigo="LGT-001",
            nombre="Lote GraphQL de prueba",
            estado="ACTIVO",
        )

        self.animal1 = Ganado.objects.create(
            codigo="LGT-A01",
            nombre_identificador="Toro uno",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.animal2 = Ganado.objects.create(
            codigo="LGT-A02",
            nombre_identificador="Toro dos",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("7000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.animal3 = Ganado.objects.create(
            codigo="LGT-A03",
            nombre_identificador="Toro tres",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("5000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

    # ======================================
    # EJECUTAR GRAPHQL
    # ======================================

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

    # ======================================
    # REGISTRAR VENTA POR LOTE
    # ======================================

    def registrar(self, **opciones):
        datos = {
            "loteId": self.lote.pk,
            "compradorId": self.comprador.pk,
            "observacion": "Venta de lote GraphQL",
        }

        datos.update(opciones)

        return self.graphql(
            """
            mutation Registrar(
                $datos: RegistrarVentaLoteInput!
            ) {
                registrarVentaLotePendiente(
                    datos: $datos
                ) {
                    exito
                    mensaje
                    ventaId
                }
            }
            """,
            {"datos": datos},
        )

    # ======================================
    # 1. VENDER LOTE COMPLETO
    # ======================================

    def test_registrar_lote_completo(self):
        self.client.force_login(self.admin)

        resultado = self.registrar()

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertTrue(datos["exito"])

        venta = Venta.objects.get(
            pk=datos["ventaId"]
        )

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(
            venta.total,
            Decimal("20000.00"),
        )
        self.assertEqual(venta.detalles.count(), 3)

        self.animal1.refresh_from_db()
        self.assertEqual(
            self.animal1.estado,
            "DISPONIBLE",
        )

    # ======================================
    # 2. VENDER ANIMALES SELECCIONADOS
    # ======================================

    def test_registrar_animales_seleccionados(self):
        self.client.force_login(self.admin)

        resultado = self.registrar(
            ganadoIds=[
                self.animal1.pk,
                self.animal3.pk,
            ],
        )

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertTrue(datos["exito"])

        venta = Venta.objects.get(
            pk=datos["ventaId"]
        )

        self.assertEqual(
            venta.total,
            Decimal("13000.00"),
        )
        self.assertEqual(venta.detalles.count(), 2)

        self.assertFalse(
            venta.detalles.filter(
                ganado=self.animal2
            ).exists()
        )

    # ======================================
    # 3. PRECIO TOTAL NEGOCIADO
    # ======================================

    def test_precio_negociado(self):
        self.client.force_login(self.admin)

        resultado = self.registrar(
            precioTotalNegociado="18000.00",
        )

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertTrue(datos["exito"])

        venta = Venta.objects.get(
            pk=datos["ventaId"]
        )

        self.assertEqual(
            venta.total,
            Decimal("18000.00"),
        )

        precios = dict(
            venta.detalles.values_list(
                "ganado_id",
                "precio_venta",
            )
        )

        self.assertEqual(
            precios[self.animal1.pk],
            Decimal("7200.00"),
        )
        self.assertEqual(
            precios[self.animal2.pk],
            Decimal("6300.00"),
        )
        self.assertEqual(
            precios[self.animal3.pk],
            Decimal("4500.00"),
        )

    # ======================================
    # 4. REDONDEO DE PRECIO NEGOCIADO
    # ======================================

    def test_redondeo_precio_negociado(self):
        self.client.force_login(self.admin)

        resultado = self.registrar(
            precioTotalNegociado="0.01",
        )

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertTrue(datos["exito"])

        venta = Venta.objects.get(
            pk=datos["ventaId"]
        )

        suma = sum(
            venta.detalles.values_list(
                "precio_venta",
                flat=True,
            ),
            Decimal("0.00"),
        )

        self.assertEqual(
            suma,
            Decimal("0.01"),
        )

    # ======================================
    # 5. RECHAZAR ANIMAL RESERVADO
    # ======================================

    def test_rechazar_animal_reservado(self):
        self.client.force_login(self.admin)

        self.animal1.estado = "RESERVADO"
        self.animal1.save(
            update_fields=["estado"]
        )

        resultado = self.registrar()

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertFalse(datos["exito"])
        self.assertEqual(Venta.objects.count(), 0)

    # ======================================
    # 6. RECHAZAR PRECIO NEGATIVO
    # ======================================

    def test_rechazar_precio_negativo(self):
        self.client.force_login(self.admin)

        resultado = self.registrar(
            precioTotalNegociado="-500.00",
        )

        self.assertNotIn("errors", resultado)

        datos = resultado["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertFalse(datos["exito"])
        self.assertEqual(Venta.objects.count(), 0)

    # ======================================
    # 7. VISITANTE SIN AUTORIZACION
    # ======================================

    def test_visitante_no_puede_vender(self):
        resultado = self.registrar()

        self.assertIn("errors", resultado)
        self.assertEqual(Venta.objects.count(), 0)

    # ======================================
    # 8. USUARIO NORMAL SIN AUTORIZACION
    # ======================================

    def test_usuario_normal_no_puede_vender(self):
        self.client.force_login(
            self.usuario_normal
        )

        resultado = self.registrar()

        self.assertIn("errors", resultado)
        self.assertEqual(Venta.objects.count(), 0)

    # ======================================
    # 9. CONFIRMAR VENTA POR GRAPHQL
    # ======================================

    def test_confirmar_venta_por_lote(self):
        self.client.force_login(self.admin)

        registro = self.registrar()

        self.assertNotIn("errors", registro)

        datos = registro["data"][
            "registrarVentaLotePendiente"
        ]

        self.assertTrue(datos["exito"])

        venta_id = datos["ventaId"]

        confirmacion = self.graphql(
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

        self.assertNotIn(
            "errors",
            confirmacion,
        )

        self.assertTrue(
            confirmacion["data"][
                "confirmarVentaAdministrativa"
            ]["exito"]
        )

        venta = Venta.objects.get(pk=venta_id)

        self.assertEqual(
            venta.estado,
            "CONFIRMADA",
        )

        for animal in [
            self.animal1,
            self.animal2,
            self.animal3,
        ]:
            animal.refresh_from_db()

            self.assertEqual(
                animal.estado,
                "VENDIDO",
            )

            self.assertIsNone(
                animal.lote_actual_id
            )

            self.assertFalse(animal.publicado)

            self.assertTrue(
                MovimientoLote.objects.filter(
                    ganado=animal,
                    tipo_movimiento="SALIDA",
                    lote_origen=self.lote,
                ).exists()
            )
