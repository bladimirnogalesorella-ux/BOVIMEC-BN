
from django.core.exceptions import ValidationError
from django.contrib.auth import get_user_model
from django.test import TestCase
import json
from ganado.models import Ganado, Lote, MovimientoLote, Raza
from ganado.services import (
    ingresar_ganado_lote,
    trasladar_ganado_lote,
    retirar_ganado_lote,
)

class MovimientoLoteTests(TestCase):

    def setUp(self):
        """
        Prepara los datos necesarios para cada prueba.
        """

        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_prueba",
            email="admin@bovimec.test",
            password="PruebaSegura2026!"
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
            descripcion="Raza bovina de prueba",
            activo=True
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-001",
            nombre="Lote de prueba",
            estado="ACTIVO"
        )

        self.animal = Ganado.objects.create(
            codigo="BOV-001",
            nombre_identificador="Toro de prueba",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=False
        )

    def test_ingresar_ganado_a_lote(self):
        """
        Comprueba que el animal ingresa al lote
        y que se registra su movimiento.
        """

        movimiento = ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        self.assertEqual(
            movimiento.tipo_movimiento,
            "INGRESO"
        )

        self.assertEqual(
            movimiento.lote_destino,
            self.lote
        )

        self.assertIsNone(
            movimiento.lote_origen
        )

        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )
        
    def test_trasladar_ganado_entre_lotes(self):
        """
        Verifica que un animal pueda trasladarse
        entre dos lotes y que se conserve el historial.
        """

        # Crear un segundo lote
        lote_destino = Lote.objects.create(
            codigo="LOTE-002",
            nombre="Lote de destino",
            estado="ACTIVO"
        )

        # Ingresar primero el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # Trasladar el animal al segundo lote
        movimiento = trasladar_ganado_lote(
            ganado_id=self.animal.id,
            lote_destino_id=lote_destino.id,
            usuario=self.admin
        )

        # Actualizar los datos del animal
        self.animal.refresh_from_db()

        # Verificar el nuevo lote actual
        self.assertEqual(
            self.animal.lote_actual,
            lote_destino
        )

        # Verificar el tipo de movimiento
        self.assertEqual(
            movimiento.tipo_movimiento,
            "TRASLADO"
        )

        # Verificar el lote anterior
        self.assertEqual(
            movimiento.lote_origen,
            self.lote
        )

        # Verificar el lote de destino
        self.assertEqual(
            movimiento.lote_destino,
            lote_destino
        )

        # Deben existir dos movimientos:
        # un INGRESO y un TRASLADO
        self.assertEqual(
            MovimientoLote.objects.count(),
            2
        )
        
    def test_retirar_ganado_de_lote(self):
        """
        Verifica que el animal salga de su lote,
        conserve su historial y mantenga su estado comercial.
        """

        # 1. Ingresar el animal a un lote
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Retirar el animal del lote
        movimiento = retirar_ganado_lote(
            ganado_id=self.animal.id,
            usuario=self.admin,
            motivo="Salida de prueba"
        )

        # 3. Actualizar los datos del animal
        self.animal.refresh_from_db()

        # 4. Verificar que el animal quedó sin lote
        self.assertIsNone(
            self.animal.lote_actual
        )

        # 5. Verificar el tipo de movimiento
        self.assertEqual(
            movimiento.tipo_movimiento,
            "SALIDA"
        )

        # 6. Verificar el lote de origen
        self.assertEqual(
            movimiento.lote_origen,
            self.lote
        )

        # 7. Verificar que no existe lote de destino
        self.assertIsNone(
            movimiento.lote_destino
        )

        # 8. Verificar el motivo registrado
        self.assertEqual(
            movimiento.motivo,
            "Salida de prueba"
        )

        # 9. Verificar que conserva su estado comercial
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE"
        )

        # 10. Verificar que conserva los dos movimientos
        self.assertEqual(
            MovimientoLote.objects.count(),
            2
        )
        
    def test_no_ingresar_ganado_a_lote_inactivo(self):
        """
        Verifica que un animal no pueda ingresar
        a un lote inactivo.
        """

        # Desactivar el lote
        self.lote.estado = "INACTIVO"
        self.lote.save(update_fields=["estado"])

        # Intentar ingresar el animal
        with self.assertRaises(ValidationError):
            ingresar_ganado_lote(
                ganado_id=self.animal.id,
                lote_id=self.lote.id,
                usuario=self.admin
            )

        # Actualizar los datos del animal
        self.animal.refresh_from_db()

        # El animal debe continuar sin lote
        self.assertIsNone(
            self.animal.lote_actual
        )

        # No debe registrarse ningún movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )
        
    def test_no_ingresar_ganado_vendido_a_lote(self):
        """
        Verifica que un animal vendido no pueda
        ingresar a ningún lote.
        """

        # 1. Marcar el animal como vendido
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        # 2. Intentar ingresar el animal al lote
        with self.assertRaises(ValidationError):
            ingresar_ganado_lote(
                ganado_id=self.animal.id,
                lote_id=self.lote.id,
                usuario=self.admin
            )

        # 3. Actualizar los datos desde PostgreSQL
        self.animal.refresh_from_db()

        # 4. El animal debe continuar vendido
        self.assertEqual(
            self.animal.estado,
            "VENDIDO"
        )

        # 5. El animal debe continuar sin lote
        self.assertIsNone(
            self.animal.lote_actual
        )

        # 6. No debe registrarse ningún movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )
        
    def test_usuario_sin_permisos_no_puede_ingresar_ganado(self):
        """
        Verifica que un usuario sin permisos administrativos
        no pueda ingresar ganado a un lote.
        """

        # Crear un usuario sin permisos administrativos
        Usuario = get_user_model()

        usuario_normal = Usuario.objects.create_user(
            username="usuario_prueba",
            password="PruebaSegura2026!"
        )

        # Verificar que no es administrador
        self.assertFalse(usuario_normal.is_staff)

        # Intentar ingresar el animal
        with self.assertRaises(ValidationError):
            ingresar_ganado_lote(
                ganado_id=self.animal.id,
                lote_id=self.lote.id,
                usuario=usuario_normal
            )

        # Actualizar los datos del animal
        self.animal.refresh_from_db()

        # Verificar que continúa sin lote
        self.assertIsNone(
            self.animal.lote_actual
        )

        # Verificar que no se registró un movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )
        
    def test_no_ingresar_dos_veces_ganado_a_lote(self):
        """
        Verifica que un animal no pueda ingresar
        dos veces mientras ya pertenece a un lote.
        """

        # 1. Registrar el primer ingreso
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Comprobar que ingresó correctamente
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 3. Intentar ingresar nuevamente
        with self.assertRaises(ValidationError):
            ingresar_ganado_lote(
                ganado_id=self.animal.id,
                lote_id=self.lote.id,
                usuario=self.admin
            )

        # 4. Comprobar que el lote no cambió
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 5. Solo debe existir un movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )

        # 6. El movimiento debe ser INGRESO
        movimiento = MovimientoLote.objects.first()

        self.assertEqual(
            movimiento.tipo_movimiento,
            "INGRESO"
        )
        
    def test_no_trasladar_ganado_a_lote_inactivo(self):
        """
        Verifica que un animal no pueda trasladarse
        a un lote inactivo y conserve su ubicación.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Crear un lote de destino inactivo
        lote_inactivo = Lote.objects.create(
            codigo="LOTE-002",
            nombre="Lote inactivo de prueba",
            estado="INACTIVO"
        )

        # 3. Intentar trasladar el animal
        with self.assertRaises(ValidationError):
            trasladar_ganado_lote(
                ganado_id=self.animal.id,
                lote_destino_id=lote_inactivo.id,
                usuario=self.admin
            )

        # 4. Actualizar los datos del animal
        self.animal.refresh_from_db()

        # 5. Verificar que conserva su lote original
        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 6. Verificar que solo existe el ingreso inicial
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )

        # 7. Comprobar que no se registró un traslado
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="TRASLADO"
            ).exists()
        )
        
    def test_no_trasladar_ganado_vendido(self):
        """
        Verifica que un animal vendido no pueda
        trasladarse entre lotes.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Crear un segundo lote activo
        lote_destino = Lote.objects.create(
            codigo="LOTE-002",
            nombre="Lote de destino",
            estado="ACTIVO"
        )

        # 3. Marcar el animal como vendido
        self.animal.estado = "VENDIDO"
        self.animal.save(update_fields=["estado"])

        # 4. Intentar trasladar el animal vendido
        with self.assertRaises(ValidationError):
            trasladar_ganado_lote(
                ganado_id=self.animal.id,
                lote_destino_id=lote_destino.id,
                usuario=self.admin
            )

        # 5. Actualizar los datos desde PostgreSQL
        self.animal.refresh_from_db()

        # 6. Verificar que continúa vendido
        self.assertEqual(
            self.animal.estado,
            "VENDIDO"
        )

        # 7. Verificar que conserva el lote original
        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 8. Verificar que no se registró un traslado
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="TRASLADO"
            ).exists()
        )

        # 9. Debe conservarse únicamente el ingreso
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )
        
    def test_usuario_sin_permisos_no_puede_trasladar_ganado(self):
        """
        Verifica que un usuario sin permisos administrativos
        no pueda trasladar un animal entre lotes.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Crear un lote de destino activo
        lote_destino = Lote.objects.create(
            codigo="LOTE-002",
            nombre="Lote de destino",
            estado="ACTIVO"
        )

        # 3. Crear un usuario sin permisos administrativos
        Usuario = get_user_model()

        usuario_normal = Usuario.objects.create_user(
            username="usuario_traslado",
            password="PruebaSegura2026!"
        )

        self.assertFalse(usuario_normal.is_staff)

        # 4. Intentar realizar el traslado
        with self.assertRaises(ValidationError):
            trasladar_ganado_lote(
                ganado_id=self.animal.id,
                lote_destino_id=lote_destino.id,
                usuario=usuario_normal
            )

        # 5. Actualizar los datos desde PostgreSQL
        self.animal.refresh_from_db()

        # 6. Verificar que conserva su lote inicial
        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 7. Verificar que no se registró un traslado
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="TRASLADO"
            ).exists()
        )

        # 8. Debe conservarse únicamente el ingreso
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )
        
    def test_usuario_sin_permisos_no_puede_retirar_ganado(self):
        """
        Verifica que un usuario sin permisos administrativos
        no pueda retirar un animal de su lote.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.id,
            lote_id=self.lote.id,
            usuario=self.admin
        )

        # 2. Crear un usuario sin permisos administrativos
        Usuario = get_user_model()

        usuario_normal = Usuario.objects.create_user(
            username="usuario_salida",
            password="PruebaSegura2026!"
        )

        self.assertFalse(usuario_normal.is_staff)

        # 3. Intentar retirar el animal sin autorización
        with self.assertRaises(ValidationError):
            retirar_ganado_lote(
                ganado_id=self.animal.id,
                usuario=usuario_normal,
                motivo="Salida no autorizada"
            )

        # 4. Actualizar los datos del animal
        self.animal.refresh_from_db()

        # 5. Verificar que permanece en su lote original
        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 6. Verificar que conserva su estado comercial
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE"
        )

        # 7. Verificar que no se registró una salida
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="SALIDA"
            ).exists()
        )

        # 8. Solo debe existir el ingreso inicial
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )

# ============================================================
# PRUEBAS DE FORMULARIOS ADMINISTRATIVOS DE BOVIMEC
# ============================================================

class MovimientosAdminTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_web_prueba",
            email="adminweb@bovimec.test",
            password="PruebaSegura2026!"
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
            descripcion="Raza de prueba",
            activo=True
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-WEB-001",
            nombre="Lote de prueba web",
            estado="ACTIVO"
        )

        self.animal = Ganado.objects.create(
            codigo="BOV-WEB-001",
            nombre_identificador="Toro de prueba web",
            raza=self.raza,
            sexo="MACHO",
            precio="8500.00",
            estado="DISPONIBLE",
            publicado=False
        )

        self.client.force_login(self.admin)

    def test_ingreso_desde_django_admin(self):
        """
        Comprueba que el formulario administrativo
        registre el ingreso de un animal a un lote.
        """

        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "ingreso",
                "ganado": self.animal.pk,
                "lote_destino": self.lote.pk,
            }
        )

        # Un ingreso exitoso redirige al formulario.
        self.assertEqual(respuesta.status_code, 302)

        # Comprobar que se actualizó el lote del animal.
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # Comprobar que se registró el historial.
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )

        movimiento = MovimientoLote.objects.first()

        self.assertEqual(
            movimiento.tipo_movimiento,
            "INGRESO"
        )

        self.assertEqual(
            movimiento.lote_destino,
            self.lote
        )

        self.assertEqual(
            movimiento.usuario,
            self.admin
        )

    def test_traslado_desde_django_admin(self):
        """
        Verifica que el formulario administrativo
        traslade un animal y conserve su historial.
        """

        # 1. Crear un segundo lote activo
        lote_destino = Lote.objects.create(
            codigo="LOTE-WEB-002",
            nombre="Lote de destino web",
            estado="ACTIVO"
        )

        # 2. Ingresar el animal al primer lote
        ingresar_ganado_lote(
            ganado_id=self.animal.pk,
            lote_id=self.lote.pk,
            usuario=self.admin
        )

        # 3. Enviar el formulario de traslado
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "traslado",
                "ganado": self.animal.pk,
                "lote_destino": lote_destino.pk,
            }
        )

        # 4. Verificar la redirección
        self.assertEqual(
            respuesta.status_code,
            302
        )

        # 5. Actualizar la información del animal
        self.animal.refresh_from_db()

        # 6. Verificar el nuevo lote
        self.assertEqual(
            self.animal.lote_actual,
            lote_destino
        )

        # 7. Verificar que existen dos movimientos
        self.assertEqual(
            MovimientoLote.objects.count(),
            2
        )

        # 8. Consultar el traslado registrado
        movimiento = MovimientoLote.objects.get(
            tipo_movimiento="TRASLADO"
        )

        # 9. Comprobar origen y destino
        self.assertEqual(
            movimiento.lote_origen,
            self.lote
        )

        self.assertEqual(
            movimiento.lote_destino,
            lote_destino
        )

        # 10. Verificar el usuario responsable
        self.assertEqual(
            movimiento.usuario,
            self.admin
        )

    def test_salida_desde_django_admin(self):
        """
        Verifica que el administrador pueda retirar
        un animal de su lote y conservar el historial.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.pk,
            lote_id=self.lote.pk,
            usuario=self.admin
        )

        # 2. Enviar el formulario de salida
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "salida",
                "ganado": self.animal.pk,
                "motivo": "Salida de prueba automatizada",
            }
        )

        # 3. Verificar que Django redirige correctamente
        self.assertEqual(
            respuesta.status_code,
            302
        )

        # 4. Actualizar los datos del animal
        self.animal.refresh_from_db()

        # 5. Verificar que quedó sin lote
        self.assertIsNone(
            self.animal.lote_actual
        )

        # 6. Verificar que conserva su estado comercial
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE"
        )

        # 7. Comprobar que existen dos movimientos
        self.assertEqual(
            MovimientoLote.objects.count(),
            2
        )

        # 8. Consultar el movimiento de salida
        movimiento = MovimientoLote.objects.get(
            tipo_movimiento="SALIDA"
        )

        # 9. Verificar el lote de origen
        self.assertEqual(
            movimiento.lote_origen,
            self.lote
        )

        # 10. Verificar que no hay lote de destino
        self.assertIsNone(
            movimiento.lote_destino
        )

        # 11. Verificar el motivo
        self.assertEqual(
            movimiento.motivo,
            "Salida de prueba automatizada"
        )

        # 12. Verificar el usuario responsable
        self.assertEqual(
            movimiento.usuario,
            self.admin
        )

    def test_usuario_anonimo_no_puede_ingresar_ganado(self):
        """
        Verifica que un usuario sin iniciar sesión
        no pueda registrar ingresos desde Django Admin.
        """

        # Cerrar la sesión administrativa de prueba
        self.client.logout()

        # Intentar registrar un ingreso
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "ingreso",
                "ganado": self.animal.pk,
                "lote_destino": self.lote.pk,
            }
        )

        # Django debe redirigir al inicio de sesión
        self.assertEqual(respuesta.status_code, 302)

        self.assertIn(
            "/admin/login/",
            respuesta.url
        )

        # El animal debe permanecer sin lote
        self.animal.refresh_from_db()

        self.assertIsNone(
            self.animal.lote_actual
        )

        # No debe registrarse ningún movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )

    def test_usuario_normal_no_puede_ingresar_desde_admin(self):
        """
        Comprueba que un usuario autenticado sin permisos
        administrativos no pueda registrar movimientos.
        """

        # Crear usuario sin permisos administrativos
        Usuario = get_user_model()

        usuario_normal = Usuario.objects.create_user(
            username="usuario_web_normal",
            password="PruebaSegura2026!"
        )

        # Verificar que no es administrador
        self.assertFalse(usuario_normal.is_staff)

        # Iniciar sesión como usuario normal
        self.client.force_login(usuario_normal)

        # Intentar registrar el ingreso de un animal
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "ingreso",
                "ganado": self.animal.pk,
                "lote_destino": self.lote.pk,
            }
        )

        # Django Admin debe rechazar el acceso
        # y redirigir al formulario de inicio de sesión
        self.assertEqual(
            respuesta.status_code,
            302
        )

        self.assertIn(
            "/admin/login/",
            respuesta.url
        )

        # Comprobar que el animal sigue sin lote
        self.animal.refresh_from_db()

        self.assertIsNone(
            self.animal.lote_actual
        )

        # No debe haberse creado ningún movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )

    def test_staff_sin_permiso_cambio_no_puede_ingresar(self):
        """
        Comprueba que un usuario staff sin permiso
        de modificación de Ganado no pueda ingresar
        animales desde Django Admin.
        """

        Usuario = get_user_model()

        # Crear usuario que puede acceder a Django Admin
        usuario_staff = Usuario.objects.create_user(
            username="staff_sin_permiso",
            password="PruebaSegura2026!",
            is_staff=True,
            is_active=True,
        )

        # Verificar que no tiene permiso de modificación
        self.assertFalse(
            usuario_staff.has_perm("ganado.change_ganado")
        )

        # Iniciar sesión con este usuario
        self.client.force_login(usuario_staff)

        # Intentar registrar un ingreso
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "ingreso",
                "ganado": self.animal.pk,
                "lote_destino": self.lote.pk,
            },
        )

        # Debe rechazar la operación
        self.assertEqual(
            respuesta.status_code,
            403
        )

        # El animal debe permanecer sin lote
        self.animal.refresh_from_db()

        self.assertIsNone(
            self.animal.lote_actual
        )

        # No debe registrarse ningún movimiento
        self.assertEqual(
            MovimientoLote.objects.count(),
            0
        )

    def test_admin_rechaza_traslado_al_mismo_lote(self):
        """
        Comprueba que Django Admin rechace trasladar
        un animal al lote donde ya se encuentra.
        """

        # Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.pk,
            lote_id=self.lote.pk,
            usuario=self.admin
        )

        # Intentar trasladarlo al mismo lote desde Admin
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "traslado",
                "ganado": self.animal.pk,
                "lote_destino": self.lote.pk,
            }
        )

        # El formulario debe mostrarse con errores
        self.assertEqual(
            respuesta.status_code,
            200
        )

        self.assertFalse(
            respuesta.context["formulario_traslado"].is_valid()
        )

        # Comprobar el mensaje de validación
        self.assertContains(
            respuesta,
            "El animal ya pertenece al lote seleccionado."
        )

        # Verificar que el animal conserva su lote
        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # No debe existir ningún traslado
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="TRASLADO"
            ).exists()
        )

        # Debe conservarse únicamente el ingreso
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )

    def test_admin_rechaza_salida_sin_motivo(self):
        """
        Comprueba que Django Admin rechace una salida
        cuando no se especifica el motivo.
        """

        # 1. Ingresar el animal al lote inicial
        ingresar_ganado_lote(
            ganado_id=self.animal.pk,
            lote_id=self.lote.pk,
            usuario=self.admin
        )

        # 2. Intentar registrar una salida sin motivo
        respuesta = self.client.post(
            "/admin/ganado/ganado/movimientos/",
            {
                "operacion": "salida",
                "ganado": self.animal.pk,
                "motivo": "",
            }
        )

        # 3. Django debe mostrar el formulario con errores
        self.assertEqual(
            respuesta.status_code,
            200
        )

        # 4. Verificar que el campo motivo sea obligatorio
        formulario = respuesta.context["formulario_salida"]

        self.assertFalse(
            formulario.is_valid()
        )

        self.assertIn(
            "motivo",
            formulario.errors
        )

        # 5. Actualizar los datos del animal
        self.animal.refresh_from_db()

        # 6. El animal debe continuar en su lote original
        self.assertEqual(
            self.animal.lote_actual,
            self.lote
        )

        # 7. Su estado comercial no debe modificarse
        self.assertEqual(
            self.animal.estado,
            "DISPONIBLE"
        )

        # 8. No debe registrarse ningún movimiento de salida
        self.assertFalse(
            MovimientoLote.objects.filter(
                tipo_movimiento="SALIDA"
            ).exists()
        )

        # 9. Solo debe conservarse el ingreso inicial
        self.assertEqual(
            MovimientoLote.objects.count(),
            1
        )
from django.test import TestCase
from django.utils import timezone

from config.schema import schema
from ganado.models import Raza, Ganado


class CatalogoGraphQLTests(TestCase):

    def test_catalogo_oculta_ganado_vendido_y_no_publicado(self):
        raza = Raza.objects.create(
            nombre="Raza catalogo prueba",
            activo=True,
        )

        datos_base = {
            "raza": raza,
            "sexo": "MACHO",
            "precio": "8500.00",
        }

        Ganado.objects.create(
            codigo="CAT-001",
            nombre_identificador="Animal publicado",
            estado="DISPONIBLE",
            publicado=True,
            **datos_base,
        )

        Ganado.objects.create(
            codigo="CAT-002",
            nombre_identificador="Animal vendido",
            estado="VENDIDO",
            publicado=True,
            **datos_base,
        )

        Ganado.objects.create(
            codigo="CAT-003",
            nombre_identificador="Animal no publicado",
            estado="DISPONIBLE",
            publicado=False,
            **datos_base,
        )

        resultado = schema.execute_sync(
            """
            {
                ganadoDisponible {
                    codigo
                }
            }
            """
        )

        self.assertIsNone(resultado.errors)

        codigos = [
            animal["codigo"]
            for animal in resultado.data["ganadoDisponible"]
        ]

        self.assertEqual(codigos, ["CAT-001"])
        
    def test_detalle_ganado_oculta_animales_no_publicados_y_vendidos(self):
        """
        Verifica que detalleGanado solamente devuelva
        animales disponibles y publicados.
        """

        raza = Raza.objects.create(
            nombre="Raza detalle GraphQL",
            activo=True,
        )

        datos_base = {
            "raza": raza,
            "sexo": "MACHO",
            "precio": "8500.00",
        }

        Ganado.objects.create(
            codigo="DET-001",
            nombre_identificador="Animal visible",
            estado="DISPONIBLE",
            publicado=True,
            **datos_base,
        )

        Ganado.objects.create(
            codigo="DET-002",
            nombre_identificador="Animal vendido",
            estado="VENDIDO",
            publicado=True,
            **datos_base,
        )

        Ganado.objects.create(
            codigo="DET-003",
            nombre_identificador="Animal no publicado",
            estado="DISPONIBLE",
            publicado=False,
            **datos_base,
        )

        for codigo, debe_aparecer in [
            ("DET-001", True),
            ("DET-002", False),
            ("DET-003", False),
        ]:
            with self.subTest(codigo=codigo):
                resultado = schema.execute_sync(
                    """
                    query ConsultarGanado($codigo: String!) {
                        detalleGanado(codigo: $codigo) {
                            codigo
                            nombreIdentificador
                        }
                    }
                    """,
                    variable_values={"codigo": codigo},
                )

                self.assertIsNone(resultado.errors)

                detalle = resultado.data["detalleGanado"]

                if debe_aparecer:
                    self.assertIsNotNone(detalle)
                    self.assertEqual(detalle["codigo"], codigo)
                else:
                    self.assertIsNone(detalle)

from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from ganado.models import Ganado, Raza
from ganado.services import registrar_ganado


class RegistroGanadoTests(TestCase):
    """
    Pruebas automatizadas del registro de ganado.
    """

    def setUp(self):
        User = get_user_model()

        self.administrador = User.objects.create_superuser(
            username="admin_registro_ganado",
            email="admin_registro@example.com",
            password="ClaveTemporal123!",
        )

        self.raza = Raza.objects.create(
            nombre="Nelore",
        )

    def datos_validos(self):
        return {
            "codigo": "BOV-001",
            "nombre_identificador": "Toro de prueba",
            "raza_id": self.raza.pk,
            "sexo": "MACHO",
            "precio": "4500.00",
            "usuario": self.administrador,
        }

    def test_registrar_ganado_correctamente(self):
        animal = registrar_ganado(
            **self.datos_validos()
        )

        self.assertEqual(
            Ganado.objects.count(),
            1,
        )

        self.assertEqual(
            animal.codigo,
            "BOV-001",
        )

        self.assertEqual(
            animal.estado,
            "DISPONIBLE",
        )

        self.assertFalse(animal.publicado)

        self.assertEqual(
            animal.precio,
            Decimal("4500.00"),
        )

        self.assertIsNone(animal.lote_actual_id)

    def test_rechazar_codigo_duplicado(self):
        datos = self.datos_validos()

        registrar_ganado(**datos)

        with self.assertRaises(ValidationError):
            registrar_ganado(**datos)

        self.assertEqual(
            Ganado.objects.count(),
            1,
        )

    def test_rechazar_precio_negativo(self):
        datos = self.datos_validos()
        datos["precio"] = "-100.00"

        with self.assertRaises(ValidationError):
            registrar_ganado(**datos)

        self.assertEqual(
            Ganado.objects.count(),
            0,
        )

    def test_rechazar_sexo_invalido(self):
        datos = self.datos_validos()
        datos["sexo"] = "OTRO"

        with self.assertRaises(ValidationError):
            registrar_ganado(**datos)

        self.assertEqual(
            Ganado.objects.count(),
            0,
        )

    def test_rechazar_usuario_no_autorizado(self):
        datos = self.datos_validos()
        datos["usuario"] = None

        with self.assertRaises(ValidationError):
            registrar_ganado(**datos)

        self.assertEqual(
            Ganado.objects.count(),
            0,
        )

    def test_rechazar_raza_inexistente(self):
        datos = self.datos_validos()
        datos["raza_id"] = 999999

        with self.assertRaises(ValidationError):
            registrar_ganado(**datos)

        self.assertEqual(
            Ganado.objects.count(),
            0,
        )

    def test_registrar_ganado_en_lote_crea_movimiento(self):
        from ganado.models import Lote, MovimientoLote

        # Crear un lote activo para la prueba
        lote = Lote.objects.create(
            codigo="LOT-001",
            nombre="Lote de prueba",
            estado="ACTIVO",
        )

        # Preparar los datos del animal
        datos = self.datos_validos()
        datos["lote_id"] = lote.pk

        # Registrar el animal en el lote
        animal = registrar_ganado(**datos)

        # Comprobar que el animal pertenece al lote
        animal.refresh_from_db()

        self.assertEqual(
            animal.lote_actual_id,
            lote.pk,
        )

        # Comprobar que se creó exactamente un movimiento
        movimientos = MovimientoLote.objects.filter(
            ganado=animal,
        )

        self.assertEqual(movimientos.count(), 1)

        movimiento = movimientos.first()

        self.assertEqual(
            movimiento.tipo_movimiento,
            "INGRESO",
        )

        self.assertIsNone(movimiento.lote_origen_id)

        self.assertEqual(
            movimiento.lote_destino_id,
            lote.pk,
        )

        self.assertEqual(
            movimiento.usuario_id,
            self.administrador.pk,
        )


class RegistroGanadoGraphQLTests(TestCase):
    """
    Verifica los permisos y el registro de ganado
    mediante la API GraphQL de BoviMec.
    """

    def setUp(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Raza

        User = get_user_model()

        self.administrador = User.objects.create_superuser(
            username="admin_graphql_ganado",
            email="admin_graphql@example.com",
            password="ClaveTemporal123!",
        )

        self.raza = Raza.objects.create(
            nombre="Nelore",
        )

    def ejecutar_mutacion(self):
        import json

        mutacion = """
        mutation {
            registrarGanado(
                datos: {
                    codigo: "BOV-GQL-001"
                    nombreIdentificador: "Toro GraphQL"
                    razaId: %d
                    sexo: "MACHO"
                    precio: "5500.00"
                    publicado: false
                }
            ) {
                exito
                mensaje
                ganadoId
            }
        }
        """ % self.raza.pk

        return self.client.post(
            "/graphql/",
            data=json.dumps({"query": mutacion}),
            content_type="application/json",
        )

    def test_visitante_no_puede_registrar_ganado(self):
        from ganado.models import Ganado

        respuesta = self.ejecutar_mutacion()
        datos = respuesta.json()

        self.assertIn("errors", datos)
        self.assertEqual(Ganado.objects.count(), 0)

        self.assertIn(
            "No tienes autorización",
            datos["errors"][0]["message"],
        )

    def test_usuario_normal_no_puede_registrar_ganado(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Ganado

        User = get_user_model()

        usuario = User.objects.create_user(
            username="usuario_normal_ganado",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        respuesta = self.ejecutar_mutacion()
        datos = respuesta.json()

        self.assertIn("errors", datos)
        self.assertEqual(Ganado.objects.count(), 0)

    def test_administrador_registra_ganado(self):
        from ganado.models import Ganado

        self.client.force_login(self.administrador)

        respuesta = self.ejecutar_mutacion()
        datos = respuesta.json()

        self.assertNotIn("errors", datos)

        resultado = datos["data"]["registrarGanado"]

        self.assertTrue(resultado["exito"])
        self.assertIsNotNone(resultado["ganadoId"])

        animal = Ganado.objects.get(
            pk=resultado["ganadoId"]
        )

        self.assertEqual(animal.codigo, "BOV-GQL-001")
        self.assertEqual(animal.estado, "DISPONIBLE")
        self.assertFalse(animal.publicado)

    def test_no_permite_registrar_codigo_duplicado(self):
        from ganado.models import Ganado

        self.client.force_login(self.administrador)

        primera = self.ejecutar_mutacion().json()
        segunda = self.ejecutar_mutacion().json()

        self.assertTrue(
            primera["data"]["registrarGanado"]["exito"]
        )

        self.assertFalse(
            segunda["data"]["registrarGanado"]["exito"]
        )

        self.assertEqual(
            Ganado.objects.filter(codigo="BOV-GQL-001").count(),
            1,
        )

from django.test import TestCase
from django.contrib.auth import get_user_model

from ganado.models import Ganado, Raza, Lote, MovimientoLote
from ganado.services import registrar_ganado




class DetalleGanadoGraphQLTests(TestCase):
    """Pruebas del detalle e historial administrativo."""

    def setUp(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Raza, Lote
        from ganado.services import registrar_ganado

        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_detalle_ganado",
            email="detalle@example.com",
            password="ClaveTemporal123!",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman detalle",
            activo=True,
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-DET-001",
            nombre="Lote de pruebas de detalle",
            estado="ACTIVO",
        )

        self.animal = registrar_ganado(
            codigo="BOV-DET-001",
            nombre_identificador="Toro de detalle",
            raza_id=self.raza.pk,
            sexo="MACHO",
            precio="6500.00",
            usuario=self.administrador,
            lote_id=self.lote.pk,
        )

    def consultar_detalle(self):
        import json

        consulta = """
        query ConsultarDetalle($ganadoId: Int!) {
            detalleGanadoAdministrativo(ganadoId: $ganadoId) {
                animal {
                    id
                    codigo
                    nombreIdentificador
                    raza
                    estado
                    loteActual
                }
                movimientos {
                    id
                    tipoMovimiento
                    loteOrigen
                    loteDestino
                    fechaMovimiento
                    motivo
                    usuario
                }
            }
        }
        """

        return self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": {
                    "ganadoId": self.animal.pk,
                },
            }),
            content_type="application/json",
        )

    def verificar_acceso_denegado(self, respuesta):
        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()

        self.assertIn("errors", datos)
        self.assertIn(
            "No tienes autorización",
            datos["errors"][0]["message"],
        )
        self.assertIsNone(
            datos["data"]["detalleGanadoAdministrativo"]
        )

    def test_visitante_no_puede_consultar_detalle(self):
        respuesta = self.consultar_detalle()
        self.verificar_acceso_denegado(respuesta)

    def test_usuario_normal_no_puede_consultar_detalle(self):
        from django.contrib.auth import get_user_model

        usuario = get_user_model().objects.create_user(
            username="usuario_detalle",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        respuesta = self.consultar_detalle()
        self.verificar_acceso_denegado(respuesta)

    def test_administrador_consulta_detalle_e_historial(self):
        self.client.force_login(self.administrador)

        respuesta = self.consultar_detalle()

        self.assertEqual(respuesta.status_code, 200)

        datos = respuesta.json()
        self.assertNotIn("errors", datos)

        detalle = datos["data"]["detalleGanadoAdministrativo"]

        self.assertIsNotNone(detalle)
        self.assertEqual(
            detalle["animal"]["codigo"],
            "BOV-DET-001",
        )
        self.assertEqual(
            detalle["animal"]["estado"],
            "DISPONIBLE",
        )

        movimientos = detalle["movimientos"]

        self.assertEqual(len(movimientos), 1)
        self.assertEqual(
            movimientos[0]["tipoMovimiento"],
            "INGRESO",
        )
        self.assertIsNone(
            movimientos[0]["loteOrigen"]
        )
        self.assertEqual(
            movimientos[0]["usuario"],
            self.administrador.username,
        )

    def test_consulta_no_modifica_movimientos(self):
        from ganado.models import MovimientoLote

        self.client.force_login(self.administrador)

        cantidad_antes = MovimientoLote.objects.count()

        respuesta = self.consultar_detalle()

        self.assertNotIn("errors", respuesta.json())

        self.assertEqual(
            MovimientoLote.objects.count(),
            cantidad_antes,
        )




class MovimientosGanadoGraphQLTests(TestCase):
    """
    Pruebas de ingreso, traslado y salida de ganado
    mediante GraphQL en BoviMec.
    """

    def setUp(self):
        User = get_user_model()

        self.administrador = User.objects.create_superuser(
            username="admin_movimientos",
            email="movimientos@example.com",
            password="ClaveTemporal123!",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman movimientos",
        )

        self.lote_1 = Lote.objects.create(
            codigo="LOTE-MOV-001",
            nombre="Lote de origen",
            estado="ACTIVO",
        )

        self.lote_2 = Lote.objects.create(
            codigo="LOTE-MOV-002",
            nombre="Lote de destino",
            estado="ACTIVO",
        )

        self.animal = registrar_ganado(
            codigo="BOV-MOV-001",
            nombre_identificador="Toro de movimientos",
            raza_id=self.raza.pk,
            sexo="MACHO",
            precio="6000.00",
            usuario=self.administrador,
        )

    def ejecutar_mutacion(self, consulta):
        return self.client.post(
            "/graphql/",
            data=json.dumps({"query": consulta}),
            content_type="application/json",
        ).json()

    def mutacion_ingreso(self):
        return """
        mutation {
            ingresarGanadoALote(
                ganadoId: %d
                loteId: %d
            ) {
                exito
                mensaje
                movimientoId
                ganadoId
            }
        }
        """ % (self.animal.pk, self.lote_1.pk)

    def mutacion_traslado(self):
        return """
        mutation {
            trasladarGanadoDeLote(
                ganadoId: %d
                loteDestinoId: %d
            ) {
                exito
                mensaje
                movimientoId
            }
        }
        """ % (self.animal.pk, self.lote_2.pk)

    def mutacion_salida(self):
        return """
        mutation {
            retirarGanadoDeLote(
                ganadoId: %d
                motivo: "Cambio de manejo"
            ) {
                exito
                mensaje
                movimientoId
            }
        }
        """ % self.animal.pk

    def test_visitante_no_puede_ingresar_ganado(self):
        resultado = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )

        self.assertIn("errors", resultado)

        self.animal.refresh_from_db()

        self.assertIsNone(self.animal.lote_actual_id)
        self.assertEqual(MovimientoLote.objects.count(), 0)

    def test_usuario_normal_no_puede_ingresar_ganado(self):
        usuario = get_user_model().objects.create_user(
            username="usuario_movimientos",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        resultado = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )

        self.assertIn("errors", resultado)

        self.animal.refresh_from_db()
        self.assertIsNone(self.animal.lote_actual_id)
        self.assertEqual(MovimientoLote.objects.count(), 0)

    def test_administrador_ingresa_ganado(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["ingresarGanadoALote"]["exito"]
        )

        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual_id,
            self.lote_1.pk,
        )

        movimiento = MovimientoLote.objects.get(
            ganado=self.animal
        )

        self.assertEqual(
            movimiento.tipo_movimiento,
            "INGRESO",
        )
        self.assertEqual(
            movimiento.lote_destino_id,
            self.lote_1.pk,
        )

    def test_administrador_traslada_ganado(self):
        self.client.force_login(self.administrador)

        ingreso = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )
        self.assertTrue(
            ingreso["data"]["ingresarGanadoALote"]["exito"]
        )

        resultado = self.ejecutar_mutacion(
            self.mutacion_traslado()
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["trasladarGanadoDeLote"]["exito"]
        )

        self.animal.refresh_from_db()

        self.assertEqual(
            self.animal.lote_actual_id,
            self.lote_2.pk,
        )

        traslado = MovimientoLote.objects.get(
            ganado=self.animal,
            tipo_movimiento="TRASLADO",
        )

        self.assertEqual(
            traslado.lote_origen_id,
            self.lote_1.pk,
        )
        self.assertEqual(
            traslado.lote_destino_id,
            self.lote_2.pk,
        )

        self.assertEqual(
            MovimientoLote.objects.filter(
                ganado=self.animal
            ).count(),
            2,
        )

    def test_administrador_retira_ganado(self):
        self.client.force_login(self.administrador)

        ingreso = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )
        self.assertTrue(
            ingreso["data"]["ingresarGanadoALote"]["exito"]
        )

        resultado = self.ejecutar_mutacion(
            self.mutacion_salida()
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["retirarGanadoDeLote"]["exito"]
        )

        self.animal.refresh_from_db()

        self.assertIsNone(self.animal.lote_actual_id)

        salida = MovimientoLote.objects.get(
            ganado=self.animal,
            tipo_movimiento="SALIDA",
        )

        self.assertEqual(
            salida.lote_origen_id,
            self.lote_1.pk,
        )
        self.assertIsNone(salida.lote_destino_id)
        self.assertEqual(
            salida.motivo,
            "Cambio de manejo",
        )

    def test_no_permite_ingreso_duplicado(self):
        self.client.force_login(self.administrador)

        primero = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )
        segundo = self.ejecutar_mutacion(
            self.mutacion_ingreso()
        )

        self.assertTrue(
            primero["data"]["ingresarGanadoALote"]["exito"]
        )
        self.assertFalse(
            segundo["data"]["ingresarGanadoALote"]["exito"]
        )

        self.assertEqual(
            MovimientoLote.objects.filter(
                ganado=self.animal
            ).count(),
            1,
        )

# ============================================
# BOVIMEC - PRUEBAS DE REGISTRO DE LOTES
# ============================================

class RegistroLoteGraphQLTests(TestCase):
    """Verifica el registro de lotes mediante GraphQL."""

    def setUp(self):
        import json
        from django.contrib.auth import get_user_model

        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_registro_lotes",
            email="lotes@example.com",
            password="ClaveTemporal123!",
        )

    def ejecutar_mutacion(self, codigo="LOTE-003"):
        import json

        consulta = """
        mutation RegistrarLote($datos: RegistroLoteInput!) {
            crearLote(datos: $datos) {
                exito
                mensaje
                loteId
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": {
                    "datos": {
                        "codigo": codigo,
                        "nombre": "Lote de engorde",
                        "descripcion": "Lote de prueba automatizada",
                        "estado": "ACTIVO",
                    },
                },
            }),
            content_type="application/json",
        )

        return respuesta.json()

    def test_administrador_puede_registrar_lote(self):
        from ganado.models import Lote

        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion()

        self.assertNotIn("errors", resultado)
        self.assertTrue(resultado["data"]["crearLote"]["exito"])

        lote = Lote.objects.get(codigo="LOTE-003")

        self.assertEqual(lote.nombre, "Lote de engorde")
        self.assertEqual(lote.estado, "ACTIVO")

    def test_no_permite_codigo_duplicado(self):
        from ganado.models import Lote

        self.client.force_login(self.administrador)

        primero = self.ejecutar_mutacion()
        segundo = self.ejecutar_mutacion()

        self.assertTrue(primero["data"]["crearLote"]["exito"])
        self.assertFalse(segundo["data"]["crearLote"]["exito"])
        self.assertEqual(
            Lote.objects.filter(codigo="LOTE-003").count(),
            1,
        )

    def test_visitante_no_puede_registrar_lote(self):
        from ganado.models import Lote

        resultado = self.ejecutar_mutacion()

        self.assertIn("errors", resultado)
        self.assertIn(
            "No tienes autorización",
            resultado["errors"][0]["message"],
        )
        self.assertFalse(
            Lote.objects.filter(codigo="LOTE-003").exists()
        )

    def test_usuario_normal_no_puede_registrar_lote(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Lote

        usuario = get_user_model().objects.create_user(
            username="usuario_normal_lotes",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        resultado = self.ejecutar_mutacion()

        self.assertIn("errors", resultado)
        self.assertFalse(
            Lote.objects.filter(codigo="LOTE-003").exists()
        )

# ============================================
# BOVIMEC - PRUEBAS DE EDICIÓN DE LOTES
# ============================================

class EditarLoteGraphQLTests(TestCase):

    def setUp(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Lote

        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_editar_lotes",
            email="editar_lotes@example.com",
            password="ClaveTemporal123!",
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-EDIT-001",
            nombre="Lote original",
            descripcion="Descripción inicial",
            estado="ACTIVO",
        )

    def ejecutar_mutacion(
        self,
        nombre="Lote actualizado",
        descripcion="Descripción actualizada",
        estado="ACTIVO",
    ):
        import json

        consulta = """
        mutation ActualizarLote($datos: EditarLoteInput!) {
            actualizarLote(datos: $datos) {
                exito
                mensaje
                loteId
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": {
                    "datos": {
                        "loteId": self.lote.pk,
                        "nombre": nombre,
                        "descripcion": descripcion,
                        "estado": estado,
                    }
                },
            }),
            content_type="application/json",
        )

        return respuesta.json()

    def test_administrador_edita_lote(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion()

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["actualizarLote"]["exito"]
        )

        self.lote.refresh_from_db()

        self.assertEqual(
            self.lote.nombre,
            "Lote actualizado",
        )
        self.assertEqual(
            self.lote.descripcion,
            "Descripción actualizada",
        )
        self.assertEqual(
            self.lote.codigo,
            "LOTE-EDIT-001",
        )

    def test_no_permite_nombre_vacio(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion(nombre="")

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"]["actualizarLote"]["exito"]
        )

        self.lote.refresh_from_db()
        self.assertEqual(self.lote.nombre, "Lote original")

    def test_desactivar_lote_sin_animales(self):
        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion(
            estado="INACTIVO"
        )

        self.assertNotIn("errors", resultado)
        self.assertTrue(
            resultado["data"]["actualizarLote"]["exito"]
        )

        self.lote.refresh_from_db()
        self.assertEqual(self.lote.estado, "INACTIVO")

    def test_no_desactivar_lote_con_animales(self):
        from ganado.models import Ganado, Raza

        raza = Raza.objects.create(
            nombre="Brahman edición",
            activo=True,
        )

        animal = Ganado.objects.create(
            codigo="BOV-EDIT-001",
            nombre_identificador="Toro del lote",
            raza=raza,
            sexo="MACHO",
            precio="5000.00",
            estado="DISPONIBLE",
            publicado=False,
            lote_actual=self.lote,
        )

        self.client.force_login(self.administrador)

        resultado = self.ejecutar_mutacion(
            estado="INACTIVO"
        )

        self.assertNotIn("errors", resultado)
        self.assertFalse(
            resultado["data"]["actualizarLote"]["exito"]
        )

        self.lote.refresh_from_db()
        animal.refresh_from_db()

        self.assertEqual(self.lote.estado, "ACTIVO")
        self.assertEqual(
            animal.lote_actual_id,
            self.lote.pk,
        )

    def test_visitante_no_puede_editar_lote(self):
        resultado = self.ejecutar_mutacion()

        self.assertIn("errors", resultado)
        self.assertIn(
            "No tienes autorización",
            resultado["errors"][0]["message"],
        )

        self.lote.refresh_from_db()
        self.assertEqual(self.lote.nombre, "Lote original")

    def test_usuario_normal_no_puede_editar_lote(self):
        from django.contrib.auth import get_user_model

        usuario = get_user_model().objects.create_user(
            username="usuario_edicion_lotes",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        resultado = self.ejecutar_mutacion()

        self.assertIn("errors", resultado)

        self.lote.refresh_from_db()
        self.assertEqual(self.lote.nombre, "Lote original")

# ============================================
# BOVIMEC - PRUEBAS DEL DETALLE DE LOTES
# ============================================

class DetalleLoteGraphQLTests(TestCase):

    def setUp(self):
        from django.contrib.auth import get_user_model
        from ganado.models import Lote, Raza, Ganado

        Usuario = get_user_model()

        self.administrador = Usuario.objects.create_superuser(
            username="admin_detalle_lote",
            email="detalle_lote@example.com",
            password="ClaveTemporal123!",
        )

        self.lote = Lote.objects.create(
            codigo="LOTE-DETALLE-001",
            nombre="Lote de prueba",
            estado="ACTIVO",
        )

        raza = Raza.objects.create(
            nombre="Brahman detalle lote",
            activo=True,
        )

        self.animal = Ganado.objects.create(
            codigo="BOV-DETALLE-001",
            nombre_identificador="Toro de prueba",
            raza=raza,
            sexo="MACHO",
            precio="6500.00",
            estado="DISPONIBLE",
            publicado=False,
            lote_actual=self.lote,
        )

    def consultar_detalle(self):
        import json

        consulta = """
        query DetalleLote($loteId: Int!) {
            detalleLoteAdministrativo(loteId: $loteId) {
                lote {
                    id
                    codigo
                    nombre
                    estado
                    totalAnimales
                }
                animales {
                    id
                    codigo
                    nombreIdentificador
                    raza
                    sexo
                    precio
                    estado
                }
            }
        }
        """

        respuesta = self.client.post(
            "/graphql/",
            data=json.dumps({
                "query": consulta,
                "variables": {"loteId": self.lote.pk},
            }),
            content_type="application/json",
        )

        return respuesta.json()

    def test_administrador_consulta_animales_del_lote(self):
        self.client.force_login(self.administrador)

        resultado = self.consultar_detalle()

        self.assertNotIn("errors", resultado)

        detalle = resultado["data"]["detalleLoteAdministrativo"]

        self.assertEqual(
            detalle["lote"]["codigo"],
            "LOTE-DETALLE-001",
        )

        self.assertEqual(detalle["lote"]["totalAnimales"], 1)
        self.assertEqual(len(detalle["animales"]), 1)

        self.assertEqual(
            detalle["animales"][0]["codigo"],
            "BOV-DETALLE-001",
        )

    def test_visitante_no_puede_consultar_detalle(self):
        resultado = self.consultar_detalle()

        self.assertIn("errors", resultado)
        self.assertIn(
            "No tienes autorización",
            resultado["errors"][0]["message"],
        )
        self.assertIsNone(
            resultado["data"]["detalleLoteAdministrativo"]
        )

    def test_usuario_normal_no_puede_consultar_detalle(self):
        from django.contrib.auth import get_user_model

        usuario = get_user_model().objects.create_user(
            username="usuario_detalle_lote",
            password="ClaveTemporal123!",
        )

        self.client.force_login(usuario)

        resultado = self.consultar_detalle()

        self.assertIn("errors", resultado)
        self.assertIsNone(
            resultado["data"]["detalleLoteAdministrativo"]
        )

    def test_consulta_no_modifica_animales(self):
        from ganado.models import Ganado

        self.client.force_login(self.administrador)

        cantidad_antes = Ganado.objects.count()

        resultado = self.consultar_detalle()

        self.assertNotIn("errors", resultado)

        self.assertEqual(
            Ganado.objects.count(),
            cantidad_antes,
        )









