
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from .services import (
    iniciar_sesion_administrador,
    cerrar_sesion_administrador,
)


class AutenticacionAdministradorTests(TestCase):

    def setUp(self):
        User = get_user_model()

        self.administrador = User.objects.create_superuser(
            username="admin_bovimec",
            email="admin@example.com",
            password="ClaveSegura123!",
        )

        self.usuario_normal = User.objects.create_user(
            username="usuario_normal",
            email="usuario@example.com",
            password="ClaveUsuario123!",
        )

    def test_administrador_puede_iniciar_sesion(self):
        """
        Un administrador activo puede iniciar sesión
        con credenciales correctas.
        """

        request = self.client.request().wsgi_request

        usuario = iniciar_sesion_administrador(
            request,
            usuario="admin_bovimec",
            contrasena="ClaveSegura123!",
        )

        self.assertEqual(
            usuario.pk,
            self.administrador.pk,
        )

        self.assertTrue(usuario.is_staff)

    def test_usuario_normal_no_puede_iniciar_sesion(self):
        """
        Un usuario sin permisos administrativos
        no puede iniciar sesión como administrador.
        """

        request = self.client.request().wsgi_request

        with self.assertRaises(ValidationError):
            iniciar_sesion_administrador(
                request,
                usuario="usuario_normal",
                contrasena="ClaveUsuario123!",
            )

    def test_contrasena_incorrecta_es_rechazada(self):
        """
        Una contraseña incorrecta no permite
        iniciar sesión.
        """

        request = self.client.request().wsgi_request

        with self.assertRaises(ValidationError):
            iniciar_sesion_administrador(
                request,
                usuario="admin_bovimec",
                contrasena="ClaveIncorrecta",
            )

    def test_administrador_puede_cerrar_sesion(self):
        """
        El cierre de sesión elimina la
        autenticación del usuario.
        """

        self.client.force_login(self.administrador)

        request = self.client.request().wsgi_request

        cerrar_sesion_administrador(request)

        self.assertNotIn(
            "_auth_user_id",
            request.session,
        )

import json

from django.contrib.auth import get_user_model
from django.test import Client, TestCase


class AutenticacionHTTPTests(TestCase):
    """
    Pruebas HTTP de autenticacion y proteccion CSRF.
    """

    def setUp(self):
        User = get_user_model()

        self.administrador = User.objects.create_superuser(
            username="admin_http",
            email="admin_http@example.com",
            password="ClavePrueba123!",
        )

        # Cliente que comprueba la proteccion CSRF.
        self.cliente = Client(enforce_csrf_checks=True)

    def obtener_token_csrf(self):
        respuesta = self.cliente.get("/api/auth/csrf/")

        self.assertEqual(respuesta.status_code, 200)

        return self.cliente.cookies["csrftoken"].value

    def test_login_correcto_con_csrf(self):
        token = self.obtener_token_csrf()

        respuesta = self.cliente.post(
            "/api/auth/login/",
            data=json.dumps({
                "usuario": "admin_http",
                "contrasena": "ClavePrueba123!",
            }),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )

        self.assertEqual(respuesta.status_code, 200)
        self.assertTrue(respuesta.json()["exito"])
        self.assertEqual(
            respuesta.json()["usuario"],
            "admin_http",
        )

        self.assertIn(
            "_auth_user_id",
            self.cliente.session,
        )

    def test_login_rechaza_contrasena_incorrecta(self):
        token = self.obtener_token_csrf()

        respuesta = self.cliente.post(
            "/api/auth/login/",
            data=json.dumps({
                "usuario": "admin_http",
                "contrasena": "ContrasenaIncorrecta",
            }),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )

        self.assertEqual(respuesta.status_code, 401)
        self.assertFalse(respuesta.json()["exito"])

        self.assertNotIn(
            "_auth_user_id",
            self.cliente.session,
        )

    def test_login_rechaza_peticion_sin_csrf(self):
        respuesta = self.cliente.post(
            "/api/auth/login/",
            data=json.dumps({
                "usuario": "admin_http",
                "contrasena": "ClavePrueba123!",
            }),
            content_type="application/json",
        )

        self.assertEqual(respuesta.status_code, 403)

        self.assertNotIn(
            "_auth_user_id",
            self.cliente.session,
        )

    def test_logout_correcto_con_csrf(self):
        token = self.obtener_token_csrf()

        self.cliente.force_login(self.administrador)

        # Django puede rotar el token CSRF al iniciar sesion.
        token = self.obtener_token_csrf()

        respuesta = self.cliente.post(
            "/api/auth/logout/",
            data=json.dumps({}),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )

        self.assertEqual(respuesta.status_code, 200)
        self.assertTrue(respuesta.json()["exito"])

        self.assertNotIn(
            "_auth_user_id",
            self.cliente.session,
        )

    def test_logout_invalida_acceso_administrativo(self):
        """
        Después de cerrar sesión, el administrador
        no debe poder acceder a información protegida.
        """

        # 1. Iniciar sesión como administrador
        self.cliente.force_login(self.administrador)

        # 2. Comprobar que la sesión está activa
        respuesta = self.cliente.get("/api/auth/session/")

        self.assertEqual(respuesta.status_code, 200)
        self.assertTrue(respuesta.json()["autenticado"])

        # 3. Obtener el token CSRF
        token = self.obtener_token_csrf()

        # 4. Cerrar sesión
        respuesta_logout = self.cliente.post(
            "/api/auth/logout/",
            data=json.dumps({}),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )

        self.assertEqual(respuesta_logout.status_code, 200)
        self.assertTrue(respuesta_logout.json()["exito"])

        # 5. Intentar consultar la sesión nuevamente
        respuesta_final = self.cliente.get("/api/auth/session/")

        self.assertEqual(respuesta_final.status_code, 401)
        self.assertFalse(respuesta_final.json()["autenticado"])

        # 6. Confirmar que la sesión fue eliminada
        self.assertNotIn(
            "_auth_user_id",
            self.cliente.session,
        )
