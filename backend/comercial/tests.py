
from django.test import TestCase
from django.core.exceptions import ValidationError
import json
from django.contrib.auth import get_user_model

from compradores.models import Comprador
from ganado.models import Raza, Ganado
from comercial.models import SolicitudCompra, DetalleSolicitud

from comercial.services import (
    registrar_solicitud_compra,
    registrar_solicitud_publica,
)


class SolicitudCompraTests(TestCase):
    """
    Pruebas automatizadas de solicitudes de compra.
    """

    def setUp(self):

        # Crear un comprador ficticio
        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Perez",
            ci_nit="98765432",
            telefono="70012345",
            email="carlos@example.com",
            direccion="Santa Cruz",
            estado="ACTIVO",
        )

        # Crear una raza bovina
        self.raza = Raza.objects.create(
            nombre="Brahman",
            descripcion="Raza de prueba",
            activo=True,
        )

        # Crear un animal disponible y publicado
        self.animal = Ganado.objects.create(
            codigo="BOV-COM-001",
            nombre_identificador="Toro comercial de prueba",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=True,
        )

    def test_registrar_solicitud_sin_reservar_ganado(self):
        """
        Comprueba que una solicitud se registre
        sin modificar el estado comercial del animal.
        """

        # Registrar la solicitud
        solicitud = registrar_solicitud_compra(
            comprador_id=self.comprador.pk,
            ganado_ids=[self.animal.pk],
            observacion="Solicitud de prueba",
        )

        # Verificar los datos de la solicitud
        self.assertEqual(
            solicitud.comprador,
            self.comprador,
        )

        self.assertEqual(
            solicitud.estado,
            "PENDIENTE",
        )

        self.assertEqual(
            SolicitudCompra.objects.count(),
            1,
        )

        # Verificar el detalle de la solicitud
        self.assertEqual(
            DetalleSolicitud.objects.filter(
                solicitud=solicitud,
                ganado=self.animal,
            ).count(),
            1,
        )

        # Actualizar los datos del animal
        self.animal.refresh_from_db()

        # El animal debe continuar disponible
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        # El animal debe continuar publicado
        self.assertTrue(
            self.animal.publicado,
        )

    def test_no_solicitar_ganado_vendido(self):
        """
        Verifica que BoviMec rechace solicitudes
        de compra de animales vendidos.
        """

        # 1. Marcar el animal como vendido
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        # 2. Intentar registrar una solicitud
        with self.assertRaises(ValidationError):
            registrar_solicitud_compra(
                comprador_id=self.comprador.pk,
                ganado_ids=[self.animal.pk],
                observacion="Intento de solicitar ganado vendido",
            )

        # 3. Comprobar que no se creó la solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            0,
        )

        # 4. Comprobar que no se crearon detalles
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            0,
        )

        # 5. Verificar que el animal continúa vendido
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "VENDIDO",
        )

    def test_no_solicitar_ganado_no_publicado(self):
        """
        Verifica que no se puedan registrar solicitudes
        de compra para animales no publicados.
        """

        # 1. Quitar el animal del catalogo publico
        self.animal.publicado = False
        self.animal.save(update_fields=["publicado"])

        # 2. Intentar registrar la solicitud
        with self.assertRaises(ValidationError):
            registrar_solicitud_compra(
                comprador_id=self.comprador.pk,
                ganado_ids=[self.animal.pk],
                observacion="Solicitud de animal no publicado",
            )

        # 3. Verificar que no se creo ninguna solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            0,
        )

        # 4. Verificar que no se crearon detalles
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            0,
        )

        # 5. Verificar que el animal sigue disponible
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        # 6. Verificar que continua sin publicarse
        self.assertFalse(
            self.animal.publicado
        )

    def test_no_duplicar_ganado_en_solicitud(self):
        """
        Verifica que un mismo animal no pueda
        seleccionarse dos veces en una solicitud.
        """

        # 1. Intentar solicitar el mismo animal dos veces
        with self.assertRaises(ValidationError):
            registrar_solicitud_compra(
                comprador_id=self.comprador.pk,
                ganado_ids=[
                    self.animal.pk,
                    self.animal.pk,
                ],
                observacion="Solicitud con ganado duplicado",
            )

        # 2. Verificar que no se creó ninguna solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            0,
        )

        # 3. Verificar que no se creó ningún detalle
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            0,
        )

        # 4. Actualizar el animal desde PostgreSQL
        self.animal.refresh_from_db()

        # 5. Verificar que continúa disponible
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        # 6. Verificar que continúa publicado
        self.assertTrue(
            self.animal.publicado,
        )

    def test_no_registrar_solicitud_sin_animales(self):
        """
        Verifica que no se pueda registrar una solicitud
        de compra sin seleccionar al menos un animal.
        """

        # 1. Intentar registrar una solicitud sin animales
        with self.assertRaises(ValidationError):
            registrar_solicitud_compra(
                comprador_id=self.comprador.pk,
                ganado_ids=[],
                observacion="Solicitud sin animales",
            )

        # 2. Verificar que no se creo ninguna solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            0,
        )

        # 3. Verificar que no se crearon detalles
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            0,
        )

        # 4. Actualizar el animal desde PostgreSQL
        self.animal.refresh_from_db()

        # 5. Comprobar que el animal sigue disponible
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        # 6. Comprobar que continua publicado
        self.assertTrue(
            self.animal.publicado,
        )

    def test_no_registrar_solicitud_comprador_inactivo(self):
        """
        Verifica que un comprador inactivo no pueda
        registrar solicitudes de compra.
        """

        # 1. Marcar al comprador como inactivo
        self.comprador.estado = "INACTIVO"
        self.comprador.save(update_fields=["estado"])

        # 2. Intentar registrar una solicitud
        with self.assertRaises(ValidationError):
            registrar_solicitud_compra(
                comprador_id=self.comprador.pk,
                ganado_ids=[self.animal.pk],
                observacion="Solicitud de comprador inactivo",
            )

        # 3. Comprobar que no se creó la solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            0,
        )

        # 4. Comprobar que no se crearon detalles
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            0,
        )

        # 5. Verificar que el comprador sigue inactivo
        self.comprador.refresh_from_db()

        self.assertEqual(
            self.comprador.estado,
            "INACTIVO",
        )

        # 6. Verificar que el animal sigue disponible
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        # 7. Verificar que el animal sigue publicado
        self.assertTrue(
            self.animal.publicado
        )

    def test_solicitud_publica_fallida_no_guarda_comprador(self):
        """
        Verifica que una solicitud publica fallida
        no deje compradores ni solicitudes registradas.
        """

        # 1. Marcar el animal como vendido
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        # 2. Contar los registros antes del intento
        compradores_antes = Comprador.objects.count()
        solicitudes_antes = SolicitudCompra.objects.count()
        detalles_antes = DetalleSolicitud.objects.count()

        # 3. Intentar una solicitud publica invalida
        with self.assertRaises(ValidationError):
            registrar_solicitud_publica(
                nombres="Juan",
                apellidos="Lopez",
                telefono="70000000",
                ganado_ids=[self.animal.pk],
                email="juan@example.com",
                direccion="Santa Cruz",
                observacion="Intento de compra de ganado vendido",
            )

        # 4. Verificar que no se guardo el comprador
        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes,
        )

        # 5. Verificar que no se guardo la solicitud
        self.assertEqual(
            SolicitudCompra.objects.count(),
            solicitudes_antes,
        )

        # 6. Verificar que no se guardaron detalles
        self.assertEqual(
            DetalleSolicitud.objects.count(),
            detalles_antes,
        )

        # 7. El animal debe continuar vendido
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "VENDIDO",
        )

    def test_solicitud_publica_valida_sin_cuenta_usuario(self):
        """
        Verifica que una solicitud publica valida
        registre al comprador y al animal solicitado,
        sin crear una cuenta de usuario.
        """

        from django.contrib.auth import get_user_model

        # 1. Contar los usuarios antes de la solicitud
        User = get_user_model()
        usuarios_antes = User.objects.count()
        compradores_antes = Comprador.objects.count()

        # 2. Registrar una solicitud publica
        solicitud = registrar_solicitud_publica(
            nombres="Maria",
            apellidos="Gomez",
            telefono="70012345",
            ganado_ids=[self.animal.pk],
            email="maria@example.com",
            direccion="Santa Cruz",
            observacion="Quiero comprar este animal",
        )

        # 3. Verificar los datos del comprador
        comprador = solicitud.comprador

        self.assertEqual(comprador.nombres, "Maria")
        self.assertEqual(comprador.apellidos, "Gomez")
        self.assertEqual(comprador.estado, "ACTIVO")

        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes + 1,
        )

        # 4. Verificar la solicitud
        self.assertEqual(solicitud.estado, "PENDIENTE")

        self.assertEqual(
            SolicitudCompra.objects.count(),
            1,
        )

        # 5. Verificar el animal solicitado
        self.assertTrue(
            DetalleSolicitud.objects.filter(
                solicitud=solicitud,
                ganado=self.animal,
            ).exists()
        )

        # 6. No se debe crear una cuenta de usuario
        self.assertEqual(
            User.objects.count(),
            usuarios_antes,
        )

        # 7. El ganado debe continuar disponible
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE",
        )

        self.assertTrue(self.animal.publicado)

    def test_mutacion_graphql_solicitud_sin_autenticacion(self):
        """
        Verifica que un comprador pueda enviar
        una solicitud GraphQL sin iniciar sesión.
        """

        from django.contrib.auth import get_user_model
        from config.schema import schema

        User = get_user_model()
        usuarios_antes = User.objects.count()

        consulta = """
        mutation EnviarSolicitud($ganadoIds: [Int!]!) {
            enviarSolicitudCompra(
                datos: {
                    nombres: "Pedro"
                    apellidos: "Martinez"
                    telefono: "71234567"
                    ganadoIds: $ganadoIds
                    observacion: "Solicitud de prueba"
                }
            ) {
                exito
                solicitudId
                mensaje
            }
        }
        """

        resultado = schema.execute_sync(
            consulta,
            variable_values={
                "ganadoIds": [self.animal.pk],
            },
        )

        self.assertIsNone(resultado.errors)

        respuesta = resultado.data["enviarSolicitudCompra"]

        self.assertTrue(respuesta["exito"])
        self.assertIsNotNone(respuesta["solicitudId"])

        solicitud = SolicitudCompra.objects.get(
            pk=respuesta["solicitudId"]
        )

        self.assertEqual(solicitud.estado, "PENDIENTE")
        self.assertEqual(solicitud.comprador.nombres, "Pedro")

        self.assertTrue(
            DetalleSolicitud.objects.filter(
                solicitud=solicitud,
                ganado=self.animal,
            ).exists()
        )

        self.assertEqual(User.objects.count(), usuarios_antes)

        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "DISPONIBLE")

    def test_mutacion_graphql_invalida_no_guarda_datos(self):
        """
        Una solicitud GraphQL de ganado vendido
        no debe guardar compradores ni solicitudes.
        """

        from config.schema import schema

        # Marcar el animal como vendido
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        # Contar registros antes de ejecutar la mutacion
        compradores_antes = Comprador.objects.count()
        solicitudes_antes = SolicitudCompra.objects.count()
        detalles_antes = DetalleSolicitud.objects.count()

        consulta = """
        mutation EnviarSolicitud($ganadoIds: [Int!]!) {
            enviarSolicitudCompra(
                datos: {
                    nombres: "Luis"
                    apellidos: "Flores"
                    telefono: "71234567"
                    ganadoIds: $ganadoIds
                    observacion: "Solicitud de ganado vendido"
                }
            ) {
                exito
                mensaje
                solicitudId
            }
        }
        """

        resultado = schema.execute_sync(
            consulta,
            variable_values={
                "ganadoIds": [self.animal.pk],
            },
        )

        # GraphQL debe responder sin errores internos
        self.assertIsNone(resultado.errors)

        respuesta = resultado.data["enviarSolicitudCompra"]

        # La solicitud debe ser rechazada
        self.assertFalse(respuesta["exito"])
        self.assertIsNone(respuesta["solicitudId"])

        # No se deben guardar registros nuevos
        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes,
        )

        self.assertEqual(
            SolicitudCompra.objects.count(),
            solicitudes_antes,
        )

        self.assertEqual(
            DetalleSolicitud.objects.count(),
            detalles_antes,
        )

        # El animal debe continuar vendido
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.estado,
            "VENDIDO",
        )

    def test_solicitud_graphql_http_sin_autenticacion(self):
        """
        Comprueba que un visitante pueda enviar
        una solicitud mediante HTTP POST sin iniciar sesion.
        """

        import json

        from django.contrib.auth import get_user_model

        User = get_user_model()
        usuarios_antes = User.objects.count()

        consulta = """
        mutation EnviarSolicitud($ganadoIds: [Int!]!) {
            enviarSolicitudCompra(
                datos: {
                    nombres: "Roberto"
                    apellidos: "Vargas"
                    telefono: "71234567"
                    ganadoIds: $ganadoIds
                    observacion: "Solicitud HTTP de prueba"
                }
            ) {
                exito
                solicitudId
                mensaje
            }
        }
        """

        respuesta_http = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": {
                    "ganadoIds": [self.animal.pk],
                },
            }),
            content_type="application/json",
        )

        # La API debe responder correctamente
        self.assertEqual(respuesta_http.status_code, 200)

        datos = respuesta_http.json()

        self.assertNotIn("errors", datos)

        resultado = datos["data"]["enviarSolicitudCompra"]

        self.assertTrue(resultado["exito"])
        self.assertIsNotNone(resultado["solicitudId"])

        # Comprobar los registros en PostgreSQL
        solicitud = SolicitudCompra.objects.get(
            pk=resultado["solicitudId"]
        )

        self.assertEqual(solicitud.estado, "PENDIENTE")
        self.assertEqual(solicitud.comprador.nombres, "Roberto")

        self.assertTrue(
            DetalleSolicitud.objects.filter(
                solicitud=solicitud,
                ganado=self.animal,
            ).exists()
        )

        # No debe crearse una cuenta de usuario
        self.assertEqual(User.objects.count(), usuarios_antes)

        # La solicitud no debe reservar ni vender ganado
        self.animal.refresh_from_db()
        self.assertEqual(self.animal.estado, "DISPONIBLE")
from django.test import SimpleTestCase


class SeguridadCorsGraphQLTests(SimpleTestCase):

    def test_cors_permite_react_y_no_autoriza_origen_desconocido(self):
        """
        Verifica los encabezados CORS del endpoint GraphQL.
        """

        origen_react = "http://localhost:5173"

        respuesta_permitida = self.client.options(
            "/graphql/",
            HTTP_ORIGIN=origen_react,
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )

        self.assertEqual(respuesta_permitida.status_code, 200)

        self.assertEqual(
            respuesta_permitida.headers.get(
                "Access-Control-Allow-Origin"
            ),
            origen_react,
        )

        origen_desconocido = "https://sitio-no-autorizado.example"

        respuesta_no_autorizada = self.client.options(
            "/graphql/",
            HTTP_ORIGIN=origen_desconocido,
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )

        self.assertNotIn(
            "Access-Control-Allow-Origin",
            respuesta_no_autorizada.headers,
        )
from django.contrib.auth import get_user_model
from django.test import TestCase


class SeguridadAdministradorGraphQLTests(TestCase):

    def test_visitante_no_puede_consultar_administrador(self):
        """
        Un visitante sin iniciar sesión no debe
        obtener información del administrador.
        """

        respuesta = self.client.post(
            "/graphql/",
            data={
                "query": "{ administradorActual }",
            },
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertIsNone(datos["data"])
        self.assertIn("errors", datos)

    def test_administrador_autenticado_puede_consultar_identidad(self):
        """
        Un administrador autenticado puede consultar
        su nombre de usuario desde GraphQL.
        """

        User = get_user_model()

        administrador = User.objects.create_superuser(
            username="admin_prueba",
            email="admin@example.com",
            password="ClaveTemporalPrueba123!",
        )

        self.client.force_login(administrador)

        respuesta = self.client.post(
            "/graphql/",
            data={
                "query": "{ administradorActual }",
            },
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertNotIn("errors", datos)
        self.assertEqual(
            datos["data"]["administradorActual"],
            "admin_prueba",
        )
        
    def test_usuario_normal_no_puede_consultar_administrador(self):
        """
        Un usuario autenticado sin permisos administrativos
        no debe acceder a informacion administrativa.
        """

        User = get_user_model()

        usuario_normal = User.objects.create_user(
            username="comprador_prueba",
            email="comprador@example.com",
            password="ClaveTemporal123!",
        )

        # Iniciar sesion como usuario normal
        self.client.force_login(usuario_normal)

        # Intentar consultar informacion administrativa
        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": "{ administradorActual }",
            }),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        # GraphQL debe rechazar la consulta
        self.assertIn("errors", datos)
        self.assertIsNone(datos["data"])

        self.assertIn(
            "No tienes autorización",
            datos["errors"][0]["message"],
        )
        
    def test_visitante_no_puede_ver_estadisticas_dashboard(self):
        """
        Verifica que un visitante sin autenticacion
        no pueda consultar las estadisticas privadas.
        """

        import json

        consulta = """
        {
            estadisticasDashboard {
                ganadoRegistrado
                solicitudesPendientes
                ventasRealizadas
                lotesRegistrados
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
            }),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        # GraphQL debe rechazar el acceso no autorizado.
        self.assertIn("errors", datos)
        self.assertIsNone(datos["data"])

        self.assertIn(
            "No tienes autorización",
            datos["errors"][0]["message"],
        )

    def test_administrador_consulta_estadisticas_reales(self):
        """
        Verifica que las estadisticas GraphQL coincidan
        con los registros de PostgreSQL.
        """

        import json

        from django.contrib.auth import get_user_model

        from ganado.models import Ganado, Lote
        from comercial.models import SolicitudCompra, Venta

        User = get_user_model()

        administrador = User.objects.create_superuser(
            username="admin_estadisticas",
            email="estadisticas@example.com",
            password="ClaveTemporal123!",
        )

        # Crear sesion administrativa
        self.client.force_login(administrador)

        consulta = """
        {
            estadisticasDashboard {
                ganadoRegistrado
                solicitudesPendientes
                ventasRealizadas
                lotesRegistrados
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({"query": consulta}),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertNotIn("errors", datos)

        estadisticas = datos["data"]["estadisticasDashboard"]

        # Comprobar los valores contra PostgreSQL
        self.assertEqual(
            estadisticas["ganadoRegistrado"],
            Ganado.objects.count(),
        )

        self.assertEqual(
            estadisticas["solicitudesPendientes"],
            SolicitudCompra.objects.filter(
                estado="PENDIENTE"
            ).count(),
        )

        self.assertEqual(
            estadisticas["ventasRealizadas"],
            Venta.objects.filter(
                estado="CONFIRMADA"
            ).count(),
        )

        self.assertEqual(
            estadisticas["lotesRegistrados"],
            Lote.objects.count(),
        )

class SeguridadGanadoAdministrativoTests(TestCase):
    """
    Verifica la seguridad de la consulta
    ganadoAdministrativo de BoviMec.
    """

    def test_visitante_no_puede_consultar_ganado(self):
        import json

        consulta = """
        {
            ganadoAdministrativo {
                id
                codigo
                nombreIdentificador
                estado
                publicado
                precio
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({"query": consulta}),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertIn("errors", datos)
        self.assertIsNone(datos["data"])

        self.assertIn(
            "No tienes autorización",
            datos["errors"][0]["message"],
        )

    def test_administrador_puede_consultar_ganado(self):
        import json
        from django.contrib.auth import get_user_model

        User = get_user_model()

        administrador = User.objects.create_superuser(
            username="admin_ganado_prueba",
            email="admin_ganado@example.com",
            password="ClaveTemporal123!",
        )

        self.client.force_login(administrador)

        consulta = """
        {
            ganadoAdministrativo {
                id
                codigo
                nombreIdentificador
                raza
                sexo
                fechaNacimiento
                precio
                estado
                publicado
                loteActual
                fechaRegistro
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({"query": consulta}),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertNotIn("errors", datos)
        self.assertIsInstance(
            datos["data"]["ganadoAdministrativo"],
            list,
        )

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

# ==========================================
# BOVIMEC - PRUEBAS GRAPHQL DE SOLICITUDES
# ==========================================

import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from compradores.models import Comprador
from comercial.models import SolicitudCompra


class SolicitudesAdministrativasGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_graphql_solicitudes",
            email="admin_solicitudes@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="normal_graphql_solicitudes",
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

    def test_administrador_lista_solicitudes(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql("""
            query {
                solicitudesAdministrativas {
                    id
                    estado
                    observacion
                    totalAnimales
                    comprador {
                        nombres
                        apellidos
                    }
                }
            }
        """)

        self.assertNotIn("errors", resultado)

        solicitudes = resultado["data"][
            "solicitudesAdministrativas"
        ]

        self.assertEqual(len(solicitudes), 1)
        self.assertEqual(
            solicitudes[0]["estado"],
            "PENDIENTE",
        )

    def test_administrador_consulta_detalle(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            query Detalle($solicitudId: Int!) {
                detalleSolicitudAdministrativa(
                    solicitudId: $solicitudId
                ) {
                    solicitud {
                        id
                        estado
                        comprador {
                            nombres
                            telefono
                        }
                    }
                    animales {
                        codigo
                    }
                }
            }
            """,
            {"solicitudId": self.solicitud.pk},
        )

        self.assertNotIn("errors", resultado)

        detalle = resultado["data"][
            "detalleSolicitudAdministrativa"
        ]

        self.assertEqual(
            detalle["solicitud"]["comprador"]["nombres"],
            "Carlos",
        )

        self.assertEqual(detalle["animales"], [])

    def test_administrador_actualiza_estado(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            mutation Cambiar(
                $datos: ActualizarEstadoSolicitudInput!
            ) {
                actualizarEstadoSolicitud(datos: $datos) {
                    exito
                    mensaje
                    solicitudId
                }
            }
            """,
            {
                "datos": {
                    "solicitudId": self.solicitud.pk,
                    "estado": "REVISADA",
                    "observacion": "Comprador contactado",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["actualizarEstadoSolicitud"]["exito"]
        )

        self.solicitud.refresh_from_db()

        self.assertEqual(self.solicitud.estado, "REVISADA")
        self.assertEqual(
            self.solicitud.observacion,
            "Comprador contactado",
        )

    def test_no_permite_aceptar_sin_reserva(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            mutation Cambiar(
                $datos: ActualizarEstadoSolicitudInput!
            ) {
                actualizarEstadoSolicitud(datos: $datos) {
                    exito
                    mensaje
                }
            }
            """,
            {
                "datos": {
                    "solicitudId": self.solicitud.pk,
                    "estado": "ACEPTADA",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"]["actualizarEstadoSolicitud"]["exito"]
        )

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "PENDIENTE")

    def test_visitante_no_puede_listar(self):
        resultado = self.ejecutar_graphql("""
            query {
                solicitudesAdministrativas {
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

        # GraphQL puede devolver data=None
        # cuando se rechaza un campo obligatorio.
        datos = resultado.get("data")

        if datos is not None:
            self.assertIsNone(
                datos.get("solicitudesAdministrativas")
            )

    def test_usuario_normal_no_puede_actualizar(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.ejecutar_graphql(
            """
            mutation Cambiar(
                $datos: ActualizarEstadoSolicitudInput!
            ) {
                actualizarEstadoSolicitud(datos: $datos) {
                    exito
                    mensaje
                }
            }
            """,
            {
                "datos": {
                    "solicitudId": self.solicitud.pk,
                    "estado": "REVISADA",
                }
            },
        )

        self.assertIn("errors", resultado)

        self.solicitud.refresh_from_db()
        self.assertEqual(self.solicitud.estado, "PENDIENTE")


