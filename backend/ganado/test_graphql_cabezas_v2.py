
from datetime import UTC, datetime
from types import SimpleNamespace
from typing import Any
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.contrib.auth.models import AnonymousUser
from django.test import RequestFactory, TestCase

from config.schema import schema
from ganado.models import Lote

from compradores.models import Comprador
class GraphQLCabezasV2Tests(TestCase):
    """
    Pruebas de integración de GraphQL para el inventario
    de ganado por cabezas de BoviMec-V2.

    Verifica:
    1. Consulta autorizada del inventario.
    2. Protección frente a usuarios sin permisos.
    3. Protección frente a usuarios anónimos.
    4. Consulta del historial de movimientos.

    Django utiliza una base de datos temporal para
    ejecutar estas pruebas.
    """

    @classmethod
    def setUpTestData(cls):
        User = get_user_model()

        cls.administrador = User.objects.create_user(
            username="admin_graphql_cabezas_v2",
            password="ClaveTemporal123!",
            is_staff=True,
            is_active=True,
        )

        cls.usuario_normal = User.objects.create_user(
            username="usuario_graphql_cabezas_v2",
            password="ClaveTemporal123!",
            is_staff=False,
            is_active=True,
        )

        cls.lote = Lote.objects.create(
            codigo="TEST-GQL-CAB-001",
            nombre="Lote GraphQL de prueba",
            descripcion="Pruebas de integración GraphQL",
            cantidad_inicial=100,
        )
        cls.comprador = Comprador.objects.create(
            nombres="Comprador",
            apellidos="Prueba GraphQL",
            ci_nit="TEST-GQL-CAB-001",
            telefono="70000000",
            email="graphql-cabezas@example.com",
            direccion="Direccion temporal de pruebas",
        )

    def ejecutar(
        self,
        consulta: str,
        usuario: Any = None,
        variables: dict[str, Any] | None = None,
    ):
        """
        Ejecuta consultas GraphQL con un contexto
        de autenticación equivalente al esperado
        por los resolvers de BoviMec-V2.
        """

        request = RequestFactory().post("/graphql/")

        if usuario is not None:
            request.user = usuario
        else:
            request.user = AnonymousUser()

        contexto = SimpleNamespace(request=request)

        return schema.execute_sync(
            consulta,
            variable_values=variables or {},
            context_value=contexto,
        )

    def test_01_resumen_autorizado(self):
        """
        Un administrador debe poder consultar
        correctamente las existencias de un lote.
        """

        consulta = """
        query Resumen($loteId: ID!) {
            resumenCabezasLoteV2(loteId: $loteId) {
                cantidadInicial
                bajas
                ventasConfirmadas
                ventasPendientes
                cabezasActuales
                modoCompatible
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "loteId": str(self.lote.pk),
            },
        )

        self.assertFalse(
            resultado.errors,
            resultado.errors,
        )

        # Validación explícita para evitar errores
        # de tipo OptionalSubscript en Pylance.
        assert resultado.data is not None

        resumen = resultado.data["resumenCabezasLoteV2"]

        self.assertIsNotNone(resumen)

        self.assertEqual(
            resumen["cantidadInicial"],
            100,
        )

        self.assertEqual(
            resumen["bajas"],
            0,
        )

        self.assertEqual(
            resumen["ventasConfirmadas"],
            0,
        )

        self.assertEqual(
            resumen["ventasPendientes"],
            0,
        )

        self.assertEqual(
            resumen["cabezasActuales"],
            100,
        )

    def test_02_usuario_sin_permisos(self):
        """
        Un usuario autenticado sin permisos
        administrativos no debe acceder al inventario.
        """

        consulta = """
        query Resumen($loteId: ID!) {
            resumenCabezasLoteV2(loteId: $loteId) {
                cabezasActuales
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.usuario_normal,
            variables={
                "loteId": str(self.lote.pk),
            },
        )

        self.assertTrue(
            resultado.errors,
            "Se esperaba un error de autorización.",
        )

        # Pylance necesita saber que errors no es None.
        assert resultado.errors is not None

        self.assertIn(
            "No tienes autorización",
            str(resultado.errors[0]),
        )

    def test_03_usuario_anonimo(self):
        """
        Un visitante sin iniciar sesión no debe
        poder consultar el inventario administrativo.
        """

        consulta = """
        query Resumen($loteId: ID!) {
            resumenCabezasLoteV2(loteId: $loteId) {
                cabezasActuales
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            variables={
                "loteId": str(self.lote.pk),
            },
        )

        self.assertTrue(
            resultado.errors,
            "Se esperaba un error de autorización.",
        )

        # Validación de tipo para Pylance.
        assert resultado.errors is not None

        self.assertIn(
            "No tienes autorización",
            str(resultado.errors[0]),
        )

    def test_04_movimientos_inicialmente_vacios(self):
        """
        Un lote sin ventas ni bajas registradas
        debe devolver una lista vacía de movimientos.
        """

        consulta = """
        query Movimientos($loteId: ID!) {
            movimientosCabezasLoteV2(loteId: $loteId) {
                id
                tipo
                cantidad
                fecha
                causa
                observacion
                ventaId
                estadoVenta
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "loteId": str(self.lote.pk),
            },
        )

        self.assertFalse(
            resultado.errors,
            resultado.errors,
        )

        # Evita reportOptionalSubscript.
        assert resultado.data is not None

        movimientos = resultado.data[
            "movimientosCabezasLoteV2"
        ]

        self.assertIsNotNone(movimientos)

        self.assertEqual(
            movimientos,
            [],
        )

    def consultar_resumen(self):
        consulta = """
        query Resumen($loteId: ID!) {
            resumenCabezasLoteV2(loteId: $loteId) {
                cantidadInicial
                bajas
                ventasConfirmadas
                ventasPendientes
                cabezasActuales
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"loteId": str(self.lote.pk)},
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        resumen = resultado.data["resumenCabezasLoteV2"]
        self.assertIsNotNone(resumen)

        return resumen

    def registrar_venta_prueba(self, cantidad):
        consulta = """
        mutation RegistrarVenta(
            $loteId: ID!
            $compradorId: Int!
            $cantidad: Int!
            $precioTotal: String!
            $observacion: String!
        ) {
            registrarVentaCabezasLoteV2(
                loteId: $loteId
                compradorId: $compradorId
                cantidad: $cantidad
                precioTotal: $precioTotal
                observacion: $observacion
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "loteId": str(self.lote.pk),
                "compradorId": self.comprador.pk,
                "cantidad": cantidad,
                "precioTotal": "15000.00",
                "observacion": "Prueba automatizada",
            },
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "registrarVentaCabezasLoteV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        self.assertIsNotNone(respuesta["ventaId"])

        return respuesta["ventaId"]

    def test_05_baja_descuenta_existencias(self):
        consulta = """
        mutation RegistrarBaja(
            $loteId: ID!
            $cantidad: Int!
            $fecha: Date!
            $causa: String!
            $observacion: String!
        ) {
            registrarBajaCabezasLoteV2(
                loteId: $loteId
                cantidad: $cantidad
                fecha: $fecha
                causa: $causa
                observacion: $observacion
            ) {
                exito
                mensaje
                movimientoId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "loteId": str(self.lote.pk),
                "cantidad": 5,
                "fecha": "2026-11-24",
                "causa": "MORTALIDAD",
                "observacion": "Baja temporal de prueba",
            },
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "registrarBajaCabezasLoteV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["cantidadInicial"], 100)
        self.assertEqual(resumen["bajas"], 5)
        self.assertEqual(resumen["cabezasActuales"], 95)

    def test_06_venta_pendiente_no_descuenta(self):
        self.registrar_venta_prueba(10)

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["ventasPendientes"], 10)
        self.assertEqual(resumen["ventasConfirmadas"], 0)
        self.assertEqual(resumen["cabezasActuales"], 100)

    def test_07_confirmar_venta_descuenta(self):
        venta_id = self.registrar_venta_prueba(10)

        consulta = """
        mutation ConfirmarVenta($ventaId: ID!) {
            confirmarVentaCabezasLoteV2(
                ventaId: $ventaId
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"ventaId": str(venta_id)},
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "confirmarVentaCabezasLoteV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["ventasPendientes"], 0)
        self.assertEqual(resumen["ventasConfirmadas"], 10)
        self.assertEqual(resumen["cabezasActuales"], 90)

    def test_08_cancelar_venta_pendiente(self):
        venta_id = self.registrar_venta_prueba(10)

        consulta = """
        mutation CancelarVenta(
            $ventaId: ID!
            $motivo: String!
        ) {
            cancelarVentaCabezasLoteV2(
                ventaId: $ventaId
                motivo: $motivo
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "ventaId": str(venta_id),
                "motivo": "Cancelacion de prueba",
            },
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "cancelarVentaCabezasLoteV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["ventasPendientes"], 0)
        self.assertEqual(resumen["ventasConfirmadas"], 0)
        self.assertEqual(resumen["cabezasActuales"], 100)


    def test_09_no_permitir_venta_superior_al_stock(self):
        """
        Verifica que el sistema rechace una venta
        cuando se solicita una cantidad superior
        a las existencias disponibles.

        Lote inicial: 100 cabezas.
        Venta solicitada: 101 cabezas.
        Resultado esperado: venta rechazada.
        """

        consulta = """
        mutation RegistrarVenta(
            $loteId: ID!
            $compradorId: Int!
            $cantidad: Int!
            $precioTotal: String!
            $observacion: String!
        ) {
            registrarVentaCabezasLoteV2(
                loteId: $loteId
                compradorId: $compradorId
                cantidad: $cantidad
                precioTotal: $precioTotal
                observacion: $observacion
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "loteId": str(self.lote.pk),
                "compradorId": self.comprador.pk,
                "cantidad": 101,
                "precioTotal": "15000.00",
                "observacion": "Prueba de venta sin stock",
            },
        )

        self.assertFalse(
            resultado.errors,
            resultado.errors,
        )

        assert resultado.data is not None

        respuesta = resultado.data[
            "registrarVentaCabezasLoteV2"
        ]

        # La operación debe ser rechazada.
        self.assertFalse(
            respuesta["exito"],
            "El sistema permitió una venta superior al stock.",
        )

        # Debe informar la cantidad disponible.
        self.assertIn(
            "Solo quedan 100 cabezas",
            str(respuesta["mensaje"]),
        )

        # No debe crearse una venta.
        self.assertIsNone(respuesta["ventaId"])

        # El inventario debe permanecer intacto.
        resumen = self.consultar_resumen()

        self.assertEqual(
            resumen["cantidadInicial"],
            100,
        )

        self.assertEqual(
            resumen["ventasPendientes"],
            0,
        )

        self.assertEqual(
            resumen["ventasConfirmadas"],
            0,
        )

        self.assertEqual(
            resumen["cabezasActuales"],
            100,
        )

    def test_10_no_confirmar_venta_dos_veces(self):
        """
        Una venta confirmada no puede descontar
        dos veces las mismas cabezas.
        """

        venta_id = self.registrar_venta_prueba(10)

        consulta = """
        mutation ConfirmarVenta($ventaId: ID!) {
            confirmarVentaCabezasLoteV2(
                ventaId: $ventaId
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        primera = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"ventaId": str(venta_id)},
        )

        self.assertFalse(primera.errors, primera.errors)
        assert primera.data is not None

        self.assertTrue(
            primera.data[
                "confirmarVentaCabezasLoteV2"
            ]["exito"]
        )

        resumen = self.consultar_resumen()
        self.assertEqual(resumen["cabezasActuales"], 90)

        segunda = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"ventaId": str(venta_id)},
        )

        if segunda.errors:
            self.assertTrue(segunda.errors)
        else:
            assert segunda.data is not None
            self.assertFalse(
                segunda.data[
                    "confirmarVentaCabezasLoteV2"
                ]["exito"]
            )

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["ventasConfirmadas"], 10)
        self.assertEqual(resumen["cabezasActuales"], 90)

    def test_11_usuario_no_autorizado_no_registra_baja(self):
        """
        Un usuario sin permisos administrativos
        no puede registrar bajas de ganado.
        """

        consulta = """
        mutation RegistrarBaja(
            $loteId: ID!
            $cantidad: Int!
            $fecha: Date!
            $causa: String!
            $observacion: String!
        ) {
            registrarBajaCabezasLoteV2(
                loteId: $loteId
                cantidad: $cantidad
                fecha: $fecha
                causa: $causa
                observacion: $observacion
            ) {
                exito
                mensaje
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.usuario_normal,
            variables={
                "loteId": str(self.lote.pk),
                "cantidad": 5,
                "fecha": "2026-11-24",
                "causa": "MORTALIDAD",
                "observacion": "Prueba sin autorizacion",
            },
        )

        self.assertTrue(resultado.errors)
        assert resultado.errors is not None

        self.assertIn(
            "No tienes autorización",
            str(resultado.errors[0]),
        )

        resumen = self.consultar_resumen()

        self.assertEqual(resumen["bajas"], 0)
        self.assertEqual(resumen["cabezasActuales"], 100)

    def confirmar_venta_para_movimientos(self):
        """
        Registra y confirma una venta de prueba.

        Cantidad: 10 cabezas.
        Importe: Bs 15000.00.
        """

        self.enterContext(patch(
            "django.utils.timezone.now",
            return_value=datetime(2026, 11, 24, 14, tzinfo=UTC),
        ))
        venta_id = self.registrar_venta_prueba(10)

        consulta = """
        mutation ConfirmarVenta($ventaId: ID!) {
            confirmarVentaCabezasLoteV2(
                ventaId: $ventaId
            ) {
                exito
                mensaje
                ventaId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"ventaId": str(venta_id)},
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "confirmarVentaCabezasLoteV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        return str(venta_id)

    def consultar_historial_venta(self, venta_id):
        """
        Consulta el historial administrativo de venta.
        """

        consulta = """
        query HistorialVenta($ventaId: ID!) {
            historialVentaCabezasV2(
                ventaId: $ventaId
            ) {
                ventaId
                estado
                cantidadVendida
                totalVenta
                cobrado
                pendienteCobro
                cantidadEntregada
                cantidadPendienteEntrega
                cobros {
                    __typename
                }
                entregas {
                    __typename
                }
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={"ventaId": str(venta_id)},
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        historial = resultado.data[
            "historialVentaCabezasV2"
        ]

        self.assertIsNotNone(historial)

        return historial

    def test_12_registrar_cobro_parcial(self):
        """
        Registra un cobro parcial de Bs 5000.00
        sobre una venta de Bs 15000.00.
        """

        from decimal import Decimal

        venta_id = self.confirmar_venta_para_movimientos()

        consulta = """
        mutation RegistrarCobro(
            $ventaId: ID!
            $monto: String!
            $medio: String!
            $fecha: Date!
            $observacion: String!
        ) {
            registrarCobroVentaCabezasV2(
                ventaId: $ventaId
                monto: $monto
                medio: $medio
                fecha: $fecha
                observacion: $observacion
            ) {
                exito
                mensaje
                registroId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "ventaId": venta_id,
                "monto": "5000.00",
                "medio": "EFECTIVO",
                "fecha": "2026-11-24",
                "observacion": "Cobro parcial de prueba",
            },
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "registrarCobroVentaCabezasV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        self.assertIsNotNone(respuesta["registroId"])

        historial = self.consultar_historial_venta(venta_id)

        self.assertEqual(
            Decimal(historial["cobrado"]),
            Decimal("5000.00"),
        )

        self.assertEqual(
            Decimal(historial["pendienteCobro"]),
            Decimal("10000.00"),
        )

        self.assertEqual(len(historial["cobros"]), 1)

    def test_13_registrar_entrega_parcial(self):
        """
        Registra la entrega de 4 cabezas
        correspondientes a una venta de 10.
        """

        venta_id = self.confirmar_venta_para_movimientos()

        consulta = """
        mutation RegistrarEntrega(
            $ventaId: ID!
            $cantidad: Int!
            $fecha: Date!
            $lugar: String!
            $observacion: String!
        ) {
            registrarEntregaVentaCabezasV2(
                ventaId: $ventaId
                cantidad: $cantidad
                fecha: $fecha
                lugar: $lugar
                observacion: $observacion
            ) {
                exito
                mensaje
                registroId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "ventaId": venta_id,
                "cantidad": 4,
                "fecha": "2026-11-24",
                "lugar": "Establecimiento de prueba",
                "observacion": "Entrega parcial de prueba",
            },
        )

        self.assertFalse(resultado.errors, resultado.errors)
        assert resultado.data is not None

        respuesta = resultado.data[
            "registrarEntregaVentaCabezasV2"
        ]

        self.assertTrue(
            respuesta["exito"],
            respuesta["mensaje"],
        )

        self.assertIsNotNone(respuesta["registroId"])

        historial = self.consultar_historial_venta(venta_id)

        self.assertEqual(historial["cantidadVendida"], 10)
        self.assertEqual(historial["cantidadEntregada"], 4)
        self.assertEqual(
            historial["cantidadPendienteEntrega"],
            6,
        )

        self.assertEqual(len(historial["entregas"]), 1)

    def test_14_no_cobrar_mas_del_total_venta(self):
        """
        Rechaza cobrar Bs 15001 sobre una venta
        confirmada de Bs 15000.
        """
        from decimal import Decimal

        venta_id = self.confirmar_venta_para_movimientos()

        consulta = """
        mutation RegistrarCobro(
            $ventaId: ID!
            $monto: String!
            $medio: String!
            $fecha: Date!
            $observacion: String!
        ) {
            registrarCobroVentaCabezasV2(
                ventaId: $ventaId
                monto: $monto
                medio: $medio
                fecha: $fecha
                observacion: $observacion
            ) {
                exito
                mensaje
                registroId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "ventaId": venta_id,
                "monto": "15001.00",
                "medio": "EFECTIVO",
                "fecha": "2026-11-24",
                "observacion": "Prueba de cobro excesivo",
            },
        )

        if resultado.errors:
            self.assertTrue(resultado.errors)
        else:
            assert resultado.data is not None
            respuesta = resultado.data[
                "registrarCobroVentaCabezasV2"
            ]
            self.assertFalse(
                respuesta["exito"],
                "El sistema permitió cobrar más de lo vendido.",
            )

        historial = self.consultar_historial_venta(venta_id)

        self.assertEqual(
            Decimal(historial["cobrado"]),
            Decimal("0.00"),
        )
        self.assertEqual(
            Decimal(historial["pendienteCobro"]),
            Decimal("15000.00"),
        )
        self.assertEqual(len(historial["cobros"]), 0)

    def test_15_no_entregar_mas_de_lo_vendido(self):
        """
        Rechaza entregar 11 cabezas cuando
        la venta confirmada es de 10.
        """

        venta_id = self.confirmar_venta_para_movimientos()

        consulta = """
        mutation RegistrarEntrega(
            $ventaId: ID!
            $cantidad: Int!
            $fecha: Date!
            $lugar: String!
            $observacion: String!
        ) {
            registrarEntregaVentaCabezasV2(
                ventaId: $ventaId
                cantidad: $cantidad
                fecha: $fecha
                lugar: $lugar
                observacion: $observacion
            ) {
                exito
                mensaje
                registroId
            }
        }
        """

        resultado = self.ejecutar(
            consulta,
            usuario=self.administrador,
            variables={
                "ventaId": venta_id,
                "cantidad": 11,
                "fecha": "2026-11-24",
                "lugar": "Establecimiento de prueba",
                "observacion": "Prueba de entrega excesiva",
            },
        )

        if resultado.errors:
            self.assertTrue(resultado.errors)
        else:
            assert resultado.data is not None
            respuesta = resultado.data[
                "registrarEntregaVentaCabezasV2"
            ]
            self.assertFalse(
                respuesta["exito"],
                "El sistema permitió entregar más cabezas.",
            )

        historial = self.consultar_historial_venta(venta_id)

        self.assertEqual(historial["cantidadVendida"], 10)
        self.assertEqual(historial["cantidadEntregada"], 0)
        self.assertEqual(
            historial["cantidadPendienteEntrega"],
            10,
        )
        self.assertEqual(len(historial["entregas"]), 0)
