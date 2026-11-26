
from django.db import IntegrityError, transaction
from django.test import TestCase

from .models import Comprador


# ============================================================
# PRUEBAS AUTOMATIZADAS DE COMPRADORES - BOVIMEC
# ============================================================

class CompradorTests(TestCase):

    def setUp(self):
        """
        Crear un comprador ficticio antes de cada prueba.
        """

        self.comprador = Comprador.objects.create(
            nombres="Carlos Alberto",
            apellidos="Perez Vargas",
            ci_nit="98765432",
            telefono="70012345",
            email="carlos.prueba@example.com",
            direccion="Santa Cruz de la Sierra",
            estado="ACTIVO",
        )

    def test_registrar_comprador(self):
        """
        Verifica que un comprador se registre correctamente.
        """

        comprador = Comprador.objects.get(
            ci_nit="98765432"
        )

        self.assertEqual(
            comprador.nombres,
            "Carlos Alberto"
        )

        self.assertEqual(
            comprador.apellidos,
            "Perez Vargas"
        )

        self.assertEqual(
            comprador.estado,
            "ACTIVO"
        )

    def test_no_duplicar_ci_nit(self):
        """
        Verifica que no se puedan registrar dos compradores
        con el mismo CI/NIT.
        """

        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                Comprador.objects.create(
                    nombres="Juan",
                    apellidos="Lopez",
                    ci_nit="98765432",
                    telefono="70098765",
                    email="juan.prueba@example.com",
                    direccion="Santa Cruz",
                    estado="ACTIVO",
                )

        self.assertEqual(
            Comprador.objects.filter(
                ci_nit="98765432"
            ).count(),
            1
        )
from django.test import TestCase
from django.contrib.auth import get_user_model

from compradores.models import Comprador
from compradores.services import registrar_comprador_publico


class RegistroCompradorPublicoTests(TestCase):

    def test_registrar_comprador_sin_cuenta_usuario(self):
        """
        Verifica que un comprador pueda registrar
        sus datos sin crear una cuenta de usuario.
        """

        User = get_user_model()
        usuarios_antes = User.objects.count()

        comprador = registrar_comprador_publico(
            nombres="Pedro",
            apellidos="Gomez",
            telefono="70012345",
            email="pedro@example.com",
            direccion="Santa Cruz",
        )

        self.assertEqual(comprador.nombres, "Pedro")
        self.assertEqual(comprador.apellidos, "Gomez")
        self.assertEqual(comprador.estado, "ACTIVO")

        self.assertTrue(
            Comprador.objects.filter(pk=comprador.pk).exists()
        )

        # No se debe crear una cuenta para iniciar sesión.
        self.assertEqual(
            User.objects.count(),
            usuarios_antes,
        )
    def test_no_registrar_comprador_sin_nombre(self):
        """
        Verifica que no se registre un comprador
        cuyo nombre contiene solamente espacios.
        """

        from django.core.exceptions import ValidationError

        compradores_antes = Comprador.objects.count()

        with self.assertRaises(ValidationError):
            registrar_comprador_publico(
                nombres="   ",
                apellidos="Gomez",
                telefono="70012345",
                email="prueba@example.com",
                direccion="Santa Cruz",
            )

        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes,
        )
    def test_no_registrar_comprador_sin_nombre(self):
        """
        Verifica que no se registre un comprador
        cuyo nombre contiene solamente espacios.
        """

        from django.core.exceptions import ValidationError

        compradores_antes = Comprador.objects.count()

        with self.assertRaises(ValidationError):
            registrar_comprador_publico(
                nombres="   ",
                apellidos="Gomez",
                telefono="70012345",
                email="prueba@example.com",
                direccion="Santa Cruz",
            )

        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes,
        )

    def test_no_registrar_comprador_telefono_invalido(self):
        """
        Verifica que no se registre un comprador
        con un telefono que contiene letras.
        """

        from django.core.exceptions import ValidationError

        compradores_antes = Comprador.objects.count()

        with self.assertRaises(ValidationError):
            registrar_comprador_publico(
                nombres="Pedro",
                apellidos="Gomez",
                telefono="ABC12345",
                email="pedro@example.com",
                direccion="Santa Cruz",
            )

        self.assertEqual(
            Comprador.objects.count(),
            compradores_antes,
        )

# ==========================================
# BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES
# ==========================================

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from compradores.models import Comprador
from compradores.services import (
    registrar_comprador_administrativo,
    editar_comprador,
)


class CompradoresAdministrativosTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_compradores_prueba",
            email="admin_compradores@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_compradores_prueba",
            password="ClaveTemporal123!",
        )

    def test_administrador_registra_comprador(self):
        comprador = registrar_comprador_administrativo(
            nombres="Juan",
            apellidos="Pérez",
            telefono="71234567",
            usuario=self.administrador,
            ci_nit="12345678",
            email="juan@example.com",
            direccion="Santa Cruz",
        )

        self.assertEqual(comprador.nombres, "Juan")
        self.assertEqual(comprador.estado, "ACTIVO")
        self.assertEqual(Comprador.objects.count(), 1)

    def test_no_permite_ci_nit_duplicado(self):
        registrar_comprador_administrativo(
            nombres="Juan",
            apellidos="Pérez",
            telefono="71234567",
            usuario=self.administrador,
            ci_nit="12345678",
        )

        with self.assertRaises(ValidationError):
            registrar_comprador_administrativo(
                nombres="Pedro",
                apellidos="López",
                telefono="72345678",
                usuario=self.administrador,
                ci_nit="12345678",
            )

        self.assertEqual(Comprador.objects.count(), 1)

    def test_rechaza_telefono_invalido(self):
        with self.assertRaises(ValidationError):
            registrar_comprador_administrativo(
                nombres="Juan",
                apellidos="Pérez",
                telefono="123",
                usuario=self.administrador,
            )

    def test_administrador_edita_comprador(self):
        comprador = registrar_comprador_administrativo(
            nombres="Juan",
            apellidos="Pérez",
            telefono="71234567",
            usuario=self.administrador,
        )

        editar_comprador(
            comprador_id=comprador.pk,
            nombres="Juan Carlos",
            apellidos="Pérez",
            telefono="71234567",
            usuario=self.administrador,
            estado="INACTIVO",
        )

        comprador.refresh_from_db()

        self.assertEqual(comprador.nombres, "Juan Carlos")
        self.assertEqual(comprador.estado, "INACTIVO")

    def test_usuario_normal_no_registra_comprador(self):
        with self.assertRaises(ValidationError):
            registrar_comprador_administrativo(
                nombres="Juan",
                apellidos="Pérez",
                telefono="71234567",
                usuario=self.usuario_normal,
            )

        self.assertEqual(Comprador.objects.count(), 0)

    def test_usuario_normal_no_edita_comprador(self):
        comprador = registrar_comprador_administrativo(
            nombres="Juan",
            apellidos="Pérez",
            telefono="71234567",
            usuario=self.administrador,
        )

        with self.assertRaises(ValidationError):
            editar_comprador(
                comprador_id=comprador.pk,
                nombres="Nombre modificado",
                apellidos="Pérez",
                telefono="71234567",
                usuario=self.usuario_normal,
            )

        comprador.refresh_from_db()

        self.assertEqual(comprador.nombres, "Juan")

# ==========================================
# BOVIMEC - PRUEBAS GRAPHQL DE COMPRADORES
# ==========================================

import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from compradores.models import Comprador


class CompradoresGraphQLTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_graphql_compradores",
            email="graphql_compradores@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="normal_graphql_compradores",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Juan",
            apellidos="Pérez",
            ci_nit="12345678",
            telefono="71234567",
            email="juan@example.com",
            direccion="Santa Cruz",
            estado="ACTIVO",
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

    # ======================================
    # LISTAR COMPRADORES
    # ======================================

    def test_administrador_lista_compradores(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql("""
            query {
                compradoresAdministrativos {
                    id
                    nombres
                    apellidos
                    telefono
                    estado
                }
            }
        """)

        self.assertNotIn("errors", resultado)

        compradores = resultado["data"][
            "compradoresAdministrativos"
        ]

        self.assertEqual(len(compradores), 1)
        self.assertEqual(compradores[0]["nombres"], "Juan")

    # ======================================
    # DETALLE DE COMPRADOR
    # ======================================

    def test_administrador_consulta_detalle(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            query Detalle($compradorId: Int!) {
                detalleCompradorAdministrativo(
                    compradorId: $compradorId
                ) {
                    id
                    nombres
                    apellidos
                    ciNit
                    telefono
                    email
                    direccion
                    estado
                }
            }
            """,
            {"compradorId": self.comprador.pk},
        )

        self.assertNotIn("errors", resultado)

        comprador = resultado["data"][
            "detalleCompradorAdministrativo"
        ]

        self.assertEqual(comprador["ciNit"], "12345678")
        self.assertEqual(comprador["telefono"], "71234567")

    # ======================================
    # REGISTRAR COMPRADOR
    # ======================================

    def test_administrador_crea_comprador(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            mutation Crear($datos: RegistroCompradorInput!) {
                crearComprador(datos: $datos) {
                    exito
                    mensaje
                    compradorId
                }
            }
            """,
            {
                "datos": {
                    "nombres": "Pedro",
                    "apellidos": "López",
                    "telefono": "72345678",
                    "ciNit": "87654321",
                    "email": "pedro@example.com",
                    "direccion": "Vallegrande",
                    "estado": "ACTIVO",
                }
            },
        )

        self.assertNotIn("errors", resultado)

        respuesta = resultado["data"]["crearComprador"]

        self.assertTrue(respuesta["exito"])
        self.assertEqual(Comprador.objects.count(), 2)

    # ======================================
    # EDITAR COMPRADOR
    # ======================================

    def test_administrador_actualiza_comprador(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            mutation Editar($datos: EditarCompradorInput!) {
                actualizarComprador(datos: $datos) {
                    exito
                    mensaje
                    compradorId
                }
            }
            """,
            {
                "datos": {
                    "compradorId": self.comprador.pk,
                    "nombres": "Juan Carlos",
                    "apellidos": "Pérez",
                    "telefono": "71234567",
                    "ciNit": "12345678",
                    "email": "juan@example.com",
                    "direccion": "Santa Cruz",
                    "estado": "INACTIVO",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["actualizarComprador"]["exito"]
        )

        self.comprador.refresh_from_db()

        self.assertEqual(
            self.comprador.nombres,
            "Juan Carlos",
        )
        self.assertEqual(
            self.comprador.estado,
            "INACTIVO",
        )

    # ======================================
    # VALIDAR CI/NIT DUPLICADO
    # ======================================

    def test_no_permite_ci_duplicado(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_graphql(
            """
            mutation Crear($datos: RegistroCompradorInput!) {
                crearComprador(datos: $datos) {
                    exito
                    mensaje
                }
            }
            """,
            {
                "datos": {
                    "nombres": "Pedro",
                    "apellidos": "López",
                    "telefono": "72345678",
                    "ciNit": "12345678",
                }
            },
        )

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"]["crearComprador"]["exito"]
        )
        self.assertEqual(Comprador.objects.count(), 1)

    # ======================================
    # SEGURIDAD: VISITANTE
    # ======================================

def test_visitante_no_puede_listar(self):

    # ======================================
    # SEGURIDAD: USUARIO NORMAL
    # ======================================

    def test_usuario_normal_no_puede_crear(self):
        self.client.force_login(self.usuario_normal)

        resultado = self.ejecutar_graphql(
            """
            mutation Crear($datos: RegistroCompradorInput!) {
                crearComprador(datos: $datos) {
                    exito
                    mensaje
                }
            }
            """,
            {
                "datos": {
                    "nombres": "Pedro",
                    "apellidos": "López",
                    "telefono": "72345678",
                }
            },
        )

        self.assertIn("errors", resultado)
        self.assertEqual(Comprador.objects.count(), 1)
