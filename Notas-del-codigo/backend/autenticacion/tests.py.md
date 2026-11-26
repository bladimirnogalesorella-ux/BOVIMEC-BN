# backend/autenticacion/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/autenticacion/tests.py)

192 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from .services import ( ` | Importa ` iniciar_sesion_administrador, cerrar_sesion_administrador ` desde ` .services `. |
| 7 | ` iniciar_sesion_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 8 | ` cerrar_sesion_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 9 | ` ) ` | Delimita la estructura de la instrucción de la línea 6. |
| 12 | ` class AutenticacionAdministradorTests(TestCase): ` | Define la clase ` AutenticacionAdministradorTests ` que hereda de ` TestCase `. |
| 14 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 15 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 17 | ` self.administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` self.administrador `. |
| 18 | ` username="admin_bovimec", ` | Asigna o pasa ` "admin_bovimec" ` al nombre ` username `. |
| 19 | ` email="admin@example.com", ` | Asigna o pasa ` "admin@example.com" ` al nombre ` email `. |
| 20 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveSegura123!" ` al nombre ` password `. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 23 | ` self.usuario_normal = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` self.usuario_normal `. |
| 24 | ` username="usuario_normal", ` | Asigna o pasa ` "usuario_normal" ` al nombre ` username `. |
| 25 | ` email="usuario@example.com", ` | Asigna o pasa ` "usuario@example.com" ` al nombre ` email `. |
| 26 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveUsuario123!" ` al nombre ` password `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` def test_administrador_puede_iniciar_sesion(self): ` | Define la función ` test_administrador_puede_iniciar_sesion ` con los parámetros ` self `. |
| 30 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 31 | ` Un administrador activo puede iniciar sesión ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` con credenciales correctas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 33 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 35 | ` request = self.client.request().wsgi_request ` | Asigna ` self.client.request().wsgi_request ` a ` request `. |
| 37 | ` usuario = iniciar_sesion_administrador( ` | Asigna el resultado de ` iniciar_sesion_administrador ` a ` usuario `. |
| 38 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` usuario="admin_bovimec", ` | Asigna o pasa ` "admin_bovimec" ` al nombre ` usuario `. |
| 40 | ` contrasena = [valor omitido], ` | Asigna o pasa ` "ClaveSegura123!" ` al nombre ` contrasena `. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 43 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 44 | ` usuario.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` self.administrador.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 48 | ` self.assertTrue(usuario.is_staff) ` | Verifica que la condición sea verdadera. |
| 50 | ` def test_usuario_normal_no_puede_iniciar_sesion(self): ` | Define la función ` test_usuario_normal_no_puede_iniciar_sesion ` con los parámetros ` self `. |
| 51 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 52 | ` Un usuario sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` no puede iniciar sesión como administrador. ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 56 | ` request = self.client.request().wsgi_request ` | Asigna ` self.client.request().wsgi_request ` a ` request `. |
| 58 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 59 | ` iniciar_sesion_administrador( ` | Invoca ` iniciar_sesion_administrador ` con los argumentos indicados. |
| 60 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 61 | ` usuario="usuario_normal", ` | Asigna o pasa ` "usuario_normal" ` al nombre ` usuario `. |
| 62 | ` contrasena = [valor omitido], ` | Asigna o pasa ` "ClaveUsuario123!" ` al nombre ` contrasena `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 65 | ` def test_contrasena_incorrecta_es_rechazada(self): ` | Define la función ` test_contrasena_incorrecta_es_rechazada ` con los parámetros ` self `. |
| 66 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 67 | ` Una contraseña incorrecta no permite ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` iniciar sesión. ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 69 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 71 | ` request = self.client.request().wsgi_request ` | Asigna ` self.client.request().wsgi_request ` a ` request `. |
| 73 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 74 | ` iniciar_sesion_administrador( ` | Invoca ` iniciar_sesion_administrador ` con los argumentos indicados. |
| 75 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` usuario="admin_bovimec", ` | Asigna o pasa ` "admin_bovimec" ` al nombre ` usuario `. |
| 77 | ` contrasena = [valor omitido], ` | Asigna o pasa ` "ClaveIncorrecta" ` al nombre ` contrasena `. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 80 | ` def test_administrador_puede_cerrar_sesion(self): ` | Define la función ` test_administrador_puede_cerrar_sesion ` con los parámetros ` self `. |
| 81 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 82 | ` El cierre de sesión elimina la ` | Aporta un valor o parte de la instrucción iniciada en la línea 81. |
| 83 | ` autenticación del usuario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 81. |
| 84 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 81. |
| 86 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 88 | ` request = self.client.request().wsgi_request ` | Asigna ` self.client.request().wsgi_request ` a ` request `. |
| 90 | ` cerrar_sesion_administrador(request) ` | Invoca ` cerrar_sesion_administrador ` con los argumentos indicados. |
| 92 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 93 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 94 | ` request.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 97 | ` import json ` | Importa ` json `. |
| 99 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 100 | ` from django.test import Client, TestCase ` | Importa ` Client, TestCase ` desde ` django.test `. |
| 103 | ` class AutenticacionHTTPTests(TestCase): ` | Define la clase ` AutenticacionHTTPTests ` que hereda de ` TestCase `. |
| 104 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 105 | ` Pruebas HTTP de autenticacion y proteccion CSRF. ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 108 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 109 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 111 | ` self.administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` self.administrador `. |
| 112 | ` username="admin_http", ` | Asigna o pasa ` "admin_http" ` al nombre ` username `. |
| 113 | ` email="admin_http@example.com", ` | Asigna o pasa ` "admin_http@example.com" ` al nombre ` email `. |
| 114 | ` password = [valor omitido], ` | Asigna o pasa ` "ClavePrueba123!" ` al nombre ` password `. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 117 | ` # Cliente que comprueba la proteccion CSRF. ` | Comentario que describe ` Cliente que comprueba la proteccion CSRF. `. |
| 118 | ` self.cliente = Client(enforce_csrf_checks=True) ` | Asigna ` Client(enforce_csrf_checks=True) ` a ` self.cliente `. |
| 120 | ` def obtener_token_csrf(self): ` | Define la función ` obtener_token_csrf ` con los parámetros ` self `. |
| 121 | ` respuesta = self.cliente.get("/api/auth/csrf/") ` | Asigna ` self.cliente.get('/api/auth/csrf/') ` a ` respuesta `. |
| 123 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 125 | ` return self.cliente.cookies["csrftoken"].value ` | Devuelve ` self.cliente.cookies['csrftoken'].value ` al llamador. |
| 127 | ` def test_login_correcto_con_csrf(self): ` | Define la función ` test_login_correcto_con_csrf ` con los parámetros ` self `. |
| 128 | ` token = self.obtener_token_csrf() ` | Asigna ` self.obtener_token_csrf() ` a ` token `. |
| 130 | ` respuesta = self.cliente.post( ` | Asigna el resultado de ` self.cliente.post ` a ` respuesta `. |
| 131 | ` "/api/auth/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 133 | ` "usuario": "admin_http", ` | Especifica el valor o tipo de ` usuario ` mediante ` "admin_http" `. |
| 134 | ` "contrasena": "ClavePrueba123!", ` | Especifica el valor o tipo de ` contrasena ` mediante ` "ClavePrueba123!" `. |
| 135 | ` }), ` | Delimita la estructura de la instrucción de la línea 130. |
| 136 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 137 | ` HTTP_X_CSRFTOKEN=token, ` | Asigna o pasa ` token ` al nombre ` HTTP_X_CSRFTOKEN `. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 140 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 141 | ` self.assertTrue(respuesta.json()["exito"]) ` | Verifica que la condición sea verdadera. |
| 142 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 143 | ` respuesta.json()["usuario"], ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 144 | ` "admin_http", ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 148 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` self.cliente.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 152 | ` def test_login_rechaza_contrasena_incorrecta(self): ` | Define la función ` test_login_rechaza_contrasena_incorrecta ` con los parámetros ` self `. |
| 153 | ` token = self.obtener_token_csrf() ` | Asigna ` self.obtener_token_csrf() ` a ` token `. |
| 155 | ` respuesta = self.cliente.post( ` | Asigna el resultado de ` self.cliente.post ` a ` respuesta `. |
| 156 | ` "/api/auth/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 157 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 158 | ` "usuario": "admin_http", ` | Especifica el valor o tipo de ` usuario ` mediante ` "admin_http" `. |
| 159 | ` "contrasena": "ContrasenaIncorrecta", ` | Especifica el valor o tipo de ` contrasena ` mediante ` "ContrasenaIncorrecta" `. |
| 160 | ` }), ` | Delimita la estructura de la instrucción de la línea 155. |
| 161 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 162 | ` HTTP_X_CSRFTOKEN=token, ` | Asigna o pasa ` token ` al nombre ` HTTP_X_CSRFTOKEN `. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 165 | ` self.assertEqual(respuesta.status_code, 401) ` | Verifica que ambos valores sean iguales. |
| 166 | ` self.assertFalse(respuesta.json()["exito"]) ` | Verifica que la condición sea falsa. |
| 168 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 169 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 170 | ` self.cliente.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 173 | ` def test_login_rechaza_peticion_sin_csrf(self): ` | Define la función ` test_login_rechaza_peticion_sin_csrf ` con los parámetros ` self `. |
| 174 | ` respuesta = self.cliente.post( ` | Asigna el resultado de ` self.cliente.post ` a ` respuesta `. |
| 175 | ` "/api/auth/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 177 | ` "usuario": "admin_http", ` | Especifica el valor o tipo de ` usuario ` mediante ` "admin_http" `. |
| 178 | ` "contrasena": "ClavePrueba123!", ` | Especifica el valor o tipo de ` contrasena ` mediante ` "ClavePrueba123!" `. |
| 179 | ` }), ` | Delimita la estructura de la instrucción de la línea 174. |
| 180 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 183 | ` self.assertEqual(respuesta.status_code, 403) ` | Verifica que ambos valores sean iguales. |
| 185 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 186 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 187 | ` self.cliente.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` def test_logout_correcto_con_csrf(self): ` | Define la función ` test_logout_correcto_con_csrf ` con los parámetros ` self `. |
| 191 | ` token = self.obtener_token_csrf() ` | Asigna ` self.obtener_token_csrf() ` a ` token `. |
| 193 | ` self.cliente.force_login(self.administrador) ` | Invoca ` self.cliente.force_login ` con los argumentos indicados. |
| 195 | ` # Django puede rotar el token CSRF al iniciar sesion. ` | Comentario que describe ` Django puede rotar el token CSRF al iniciar sesion. `. |
| 196 | ` token = self.obtener_token_csrf() ` | Asigna ` self.obtener_token_csrf() ` a ` token `. |
| 198 | ` respuesta = self.cliente.post( ` | Asigna el resultado de ` self.cliente.post ` a ` respuesta `. |
| 199 | ` "/api/auth/logout/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 200 | ` data=json.dumps({}), ` | Asigna o pasa ` json.dumps({}) ` al nombre ` data `. |
| 201 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 202 | ` HTTP_X_CSRFTOKEN=token, ` | Asigna o pasa ` token ` al nombre ` HTTP_X_CSRFTOKEN `. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 205 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 206 | ` self.assertTrue(respuesta.json()["exito"]) ` | Verifica que la condición sea verdadera. |
| 208 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 209 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 210 | ` self.cliente.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 208. |
| 213 | ` def test_logout_invalida_acceso_administrativo(self): ` | Define la función ` test_logout_invalida_acceso_administrativo ` con los parámetros ` self `. |
| 214 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 215 | ` Después de cerrar sesión, el administrador ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` no debe poder acceder a información protegida. ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 217 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 219 | ` # 1. Iniciar sesión como administrador ` | Comentario que describe ` 1. Iniciar sesión como administrador `. |
| 220 | ` self.cliente.force_login(self.administrador) ` | Invoca ` self.cliente.force_login ` con los argumentos indicados. |
| 222 | ` # 2. Comprobar que la sesión está activa ` | Comentario que describe ` 2. Comprobar que la sesión está activa `. |
| 223 | ` respuesta = self.cliente.get("/api/auth/session/") ` | Asigna ` self.cliente.get('/api/auth/session/') ` a ` respuesta `. |
| 225 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 226 | ` self.assertTrue(respuesta.json()["autenticado"]) ` | Verifica que la condición sea verdadera. |
| 228 | ` # 3. Obtener el token CSRF ` | Comentario que describe ` 3. Obtener el token CSRF `. |
| 229 | ` token = self.obtener_token_csrf() ` | Asigna ` self.obtener_token_csrf() ` a ` token `. |
| 231 | ` # 4. Cerrar sesión ` | Comentario que describe ` 4. Cerrar sesión `. |
| 232 | ` respuesta_logout = self.cliente.post( ` | Asigna el resultado de ` self.cliente.post ` a ` respuesta_logout `. |
| 233 | ` "/api/auth/logout/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 234 | ` data=json.dumps({}), ` | Asigna o pasa ` json.dumps({}) ` al nombre ` data `. |
| 235 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 236 | ` HTTP_X_CSRFTOKEN=token, ` | Asigna o pasa ` token ` al nombre ` HTTP_X_CSRFTOKEN `. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 239 | ` self.assertEqual(respuesta_logout.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 240 | ` self.assertTrue(respuesta_logout.json()["exito"]) ` | Verifica que la condición sea verdadera. |
| 242 | ` # 5. Intentar consultar la sesión nuevamente ` | Comentario que describe ` 5. Intentar consultar la sesión nuevamente `. |
| 243 | ` respuesta_final = self.cliente.get("/api/auth/session/") ` | Asigna ` self.cliente.get('/api/auth/session/') ` a ` respuesta_final `. |
| 245 | ` self.assertEqual(respuesta_final.status_code, 401) ` | Verifica que ambos valores sean iguales. |
| 246 | ` self.assertFalse(respuesta_final.json()["autenticado"]) ` | Verifica que la condición sea falsa. |
| 248 | ` # 6. Confirmar que la sesión fue eliminada ` | Comentario que describe ` 6. Confirmar que la sesión fue eliminada `. |
| 249 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 250 | ` "_auth_user_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 251 | ` self.cliente.session, ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 249. |
