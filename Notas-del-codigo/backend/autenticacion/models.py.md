# backend/autenticacion/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/autenticacion/models.py)

101 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` # ========================================== ` | Comentario o separador visual del código. |
| 3 | ` # BOVIMEC - PRUEBAS ADMINISTRATIVAS ` | Comentario que describe ` BOVIMEC - PRUEBAS ADMINISTRATIVAS `. |
| 4 | ` # DE SOLICITUDES DE COMPRA ` | Comentario que describe ` DE SOLICITUDES DE COMPRA `. |
| 5 | ` # ========================================== ` | Comentario o separador visual del código. |
| 7 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 8 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 9 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 11 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 12 | ` from comercial.models import SolicitudCompra ` | Importa ` SolicitudCompra ` desde ` comercial.models `. |
| 13 | ` from comercial.services import actualizar_estado_solicitud ` | Importa ` actualizar_estado_solicitud ` desde ` comercial.services `. |
| 16 | ` class GestionSolicitudesAdministrativasTests(TestCase): ` | Define la clase ` GestionSolicitudesAdministrativasTests ` que hereda de ` TestCase `. |
| 18 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 19 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 21 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 22 | ` username="admin_solicitudes_test", ` | Asigna o pasa ` "admin_solicitudes_test" ` al nombre ` username `. |
| 23 | ` email="solicitudes_test@example.com", ` | Asigna o pasa ` "solicitudes_test@example.com" ` al nombre ` email `. |
| 24 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 27 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 28 | ` username="usuario_solicitudes_test", ` | Asigna o pasa ` "usuario_solicitudes_test" ` al nombre ` username `. |
| 29 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 32 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 33 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 34 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 35 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 36 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 39 | ` self.solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` self.solicitud `. |
| 40 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 41 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 42 | ` observacion="Solicitud de prueba", ` | Asigna o pasa ` "Solicitud de prueba" ` al nombre ` observacion `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 45 | ` def test_administrador_marca_solicitud_revisada(self): ` | Define la función ` test_administrador_marca_solicitud_revisada ` con los parámetros ` self `. |
| 46 | ` solicitud = actualizar_estado_solicitud( ` | Asigna el resultado de ` actualizar_estado_solicitud ` a ` solicitud `. |
| 47 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 48 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 49 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 52 | ` self.assertEqual(solicitud.estado, "REVISADA") ` | Verifica que ambos valores sean iguales. |
| 54 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 55 | ` self.assertEqual(self.solicitud.estado, "REVISADA") ` | Verifica que ambos valores sean iguales. |
| 57 | ` def test_administrador_rechaza_solicitud(self): ` | Define la función ` test_administrador_rechaza_solicitud ` con los parámetros ` self `. |
| 58 | ` solicitud = actualizar_estado_solicitud( ` | Asigna el resultado de ` actualizar_estado_solicitud ` a ` solicitud `. |
| 59 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 60 | ` estado="RECHAZADA", ` | Asigna o pasa ` "RECHAZADA" ` al nombre ` estado `. |
| 61 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 64 | ` self.assertEqual(solicitud.estado, "RECHAZADA") ` | Verifica que ambos valores sean iguales. |
| 66 | ` def test_no_permite_aceptar_sin_reserva(self): ` | Define la función ` test_no_permite_aceptar_sin_reserva ` con los parámetros ` self `. |
| 67 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 68 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 69 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 70 | ` estado="ACEPTADA", ` | Asigna o pasa ` "ACEPTADA" ` al nombre ` estado `. |
| 71 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 72 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 74 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 75 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 77 | ` def test_usuario_normal_no_cambia_estado(self): ` | Define la función ` test_usuario_normal_no_cambia_estado ` con los parámetros ` self `. |
| 78 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 79 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 80 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 81 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 82 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 85 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 86 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 88 | ` def test_actualizar_observacion(self): ` | Define la función ` test_actualizar_observacion ` con los parámetros ` self `. |
| 89 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 90 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 91 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 92 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 93 | ` observacion="Comprador contactado", ` | Asigna o pasa ` "Comprador contactado" ` al nombre ` observacion `. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 96 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 98 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 99 | ` self.solicitud.observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` "Comprador contactado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` def test_no_reactivar_solicitud_rechazada(self): ` | Define la función ` test_no_reactivar_solicitud_rechazada ` con los parámetros ` self `. |
| 104 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 105 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 106 | ` estado="RECHAZADA", ` | Asigna o pasa ` "RECHAZADA" ` al nombre ` estado `. |
| 107 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 110 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 111 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 112 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 113 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 114 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 117 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 118 | ` self.assertEqual(self.solicitud.estado, "RECHAZADA") ` | Verifica que ambos valores sean iguales. |
| 119 | ` from django.conf import settings ` | Importa ` settings ` desde ` django.conf `. |
| 120 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 123 | ` class SugerenciaBoviMec(models.Model): ` | Define la clase ` SugerenciaBoviMec ` que hereda de ` models.Model `. |
| 124 | ` autor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE) ` | Asigna ` models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE) ` a ` autor `. |
| 125 | ` texto = models.TextField(max_length=1000) ` | Asigna ` models.TextField(max_length=1000) ` a ` texto `. |
| 126 | ` fecha = models.DateTimeField(auto_now_add=True) ` | Asigna ` models.DateTimeField(auto_now_add=True) ` a ` fecha `. |
| 128 | ` class Meta: ` | Define la clase ` Meta `. |
| 129 | ` ordering = ["-fecha", "-pk"] ` | Asigna ` ['-fecha', '-pk'] ` a ` ordering `. |
