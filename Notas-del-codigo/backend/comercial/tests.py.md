# backend/comercial/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/tests.py)

1.090 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` import json ` | Importa ` json `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 7 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 8 | ` from ganado.models import Raza, Ganado ` | Importa ` Raza, Ganado ` desde ` ganado.models `. |
| 9 | ` from comercial.models import SolicitudCompra, DetalleSolicitud ` | Importa ` SolicitudCompra, DetalleSolicitud ` desde ` comercial.models `. |
| 11 | ` from comercial.services import ( ` | Importa ` registrar_solicitud_compra, registrar_solicitud_publica ` desde ` comercial.services `. |
| 12 | ` registrar_solicitud_compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` registrar_solicitud_publica, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 17 | ` class SolicitudCompraTests(TestCase): ` | Define la clase ` SolicitudCompraTests ` que hereda de ` TestCase `. |
| 18 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 19 | ` Pruebas automatizadas de solicitudes de compra. ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 22 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 24 | ` # Crear un comprador ficticio ` | Comentario que describe ` Crear un comprador ficticio `. |
| 25 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 26 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 27 | ` apellidos="Perez", ` | Asigna o pasa ` "Perez" ` al nombre ` apellidos `. |
| 28 | ` ci_nit="98765432", ` | Asigna o pasa ` "98765432" ` al nombre ` ci_nit `. |
| 29 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 30 | ` email="carlos@example.com", ` | Asigna o pasa ` "carlos@example.com" ` al nombre ` email `. |
| 31 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 32 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 35 | ` # Crear una raza bovina ` | Comentario que describe ` Crear una raza bovina `. |
| 36 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 37 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 38 | ` descripcion="Raza de prueba", ` | Asigna o pasa ` "Raza de prueba" ` al nombre ` descripcion `. |
| 39 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 42 | ` # Crear un animal disponible y publicado ` | Comentario que describe ` Crear un animal disponible y publicado `. |
| 43 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 44 | ` codigo="BOV-COM-001", ` | Asigna o pasa ` "BOV-COM-001" ` al nombre ` codigo `. |
| 45 | ` nombre_identificador="Toro comercial de prueba", ` | Asigna o pasa ` "Toro comercial de prueba" ` al nombre ` nombre_identificador `. |
| 46 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 47 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 48 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 49 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 50 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 53 | ` def test_registrar_solicitud_sin_reservar_ganado(self): ` | Define la función ` test_registrar_solicitud_sin_reservar_ganado ` con los parámetros ` self `. |
| 54 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 55 | ` Comprueba que una solicitud se registre ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` sin modificar el estado comercial del animal. ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 57 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 59 | ` # Registrar la solicitud ` | Comentario que describe ` Registrar la solicitud `. |
| 60 | ` solicitud = registrar_solicitud_compra( ` | Asigna el resultado de ` registrar_solicitud_compra ` a ` solicitud `. |
| 61 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 62 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 63 | ` observacion="Solicitud de prueba", ` | Asigna o pasa ` "Solicitud de prueba" ` al nombre ` observacion `. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 66 | ` # Verificar los datos de la solicitud ` | Comentario que describe ` Verificar los datos de la solicitud `. |
| 67 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 68 | ` solicitud.comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` self.comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 72 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 73 | ` solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 74 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 77 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 78 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 79 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 82 | ` # Verificar el detalle de la solicitud ` | Comentario que describe ` Verificar el detalle de la solicitud `. |
| 83 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 84 | ` DetalleSolicitud.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 85 | ` solicitud=solicitud, ` | Asigna o pasa ` solicitud ` al nombre ` solicitud `. |
| 86 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 87 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 88 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 91 | ` # Actualizar los datos del animal ` | Comentario que describe ` Actualizar los datos del animal `. |
| 92 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 94 | ` # El animal debe continuar disponible ` | Comentario que describe ` El animal debe continuar disponible `. |
| 95 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 96 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` # El animal debe continuar publicado ` | Comentario que describe ` El animal debe continuar publicado `. |
| 101 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 102 | ` self.animal.publicado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 105 | ` def test_no_solicitar_ganado_vendido(self): ` | Define la función ` test_no_solicitar_ganado_vendido ` con los parámetros ` self `. |
| 106 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 107 | ` Verifica que BoviMec rechace solicitudes ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` de compra de animales vendidos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 109 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 111 | ` # 1. Marcar el animal como vendido ` | Comentario que describe ` 1. Marcar el animal como vendido `. |
| 112 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 113 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 115 | ` # 2. Intentar registrar una solicitud ` | Comentario que describe ` 2. Intentar registrar una solicitud `. |
| 116 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 117 | ` registrar_solicitud_compra( ` | Invoca ` registrar_solicitud_compra ` con los argumentos indicados. |
| 118 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 119 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 120 | ` observacion="Intento de solicitar ganado vendido", ` | Asigna o pasa ` "Intento de solicitar ganado vendido" ` al nombre ` observacion `. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 123 | ` # 3. Comprobar que no se creó la solicitud ` | Comentario que describe ` 3. Comprobar que no se creó la solicitud `. |
| 124 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 125 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 126 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 129 | ` # 4. Comprobar que no se crearon detalles ` | Comentario que describe ` 4. Comprobar que no se crearon detalles `. |
| 130 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 131 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 132 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` # 5. Verificar que el animal continúa vendido ` | Comentario que describe ` 5. Verificar que el animal continúa vendido `. |
| 136 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 138 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 139 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 143 | ` def test_no_solicitar_ganado_no_publicado(self): ` | Define la función ` test_no_solicitar_ganado_no_publicado ` con los parámetros ` self `. |
| 144 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 145 | ` Verifica que no se puedan registrar solicitudes ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` de compra para animales no publicados. ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 147 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 149 | ` # 1. Quitar el animal del catalogo publico ` | Comentario que describe ` 1. Quitar el animal del catalogo publico `. |
| 150 | ` self.animal.publicado = False ` | Asigna ` False ` a ` self.animal.publicado `. |
| 151 | ` self.animal.save(update_fields=["publicado"]) ` | Guarda los cambios de la instancia. |
| 153 | ` # 2. Intentar registrar la solicitud ` | Comentario que describe ` 2. Intentar registrar la solicitud `. |
| 154 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 155 | ` registrar_solicitud_compra( ` | Invoca ` registrar_solicitud_compra ` con los argumentos indicados. |
| 156 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 157 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 158 | ` observacion="Solicitud de animal no publicado", ` | Asigna o pasa ` "Solicitud de animal no publicado" ` al nombre ` observacion `. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 161 | ` # 3. Verificar que no se creo ninguna solicitud ` | Comentario que describe ` 3. Verificar que no se creo ninguna solicitud `. |
| 162 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 163 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 164 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 167 | ` # 4. Verificar que no se crearon detalles ` | Comentario que describe ` 4. Verificar que no se crearon detalles `. |
| 168 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 169 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 170 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 173 | ` # 5. Verificar que el animal sigue disponible ` | Comentario que describe ` 5. Verificar que el animal sigue disponible `. |
| 174 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 176 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 177 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 181 | ` # 6. Verificar que continua sin publicarse ` | Comentario que describe ` 6. Verificar que continua sin publicarse `. |
| 182 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 183 | ` self.animal.publicado ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` def test_no_duplicar_ganado_en_solicitud(self): ` | Define la función ` test_no_duplicar_ganado_en_solicitud ` con los parámetros ` self `. |
| 187 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 188 | ` Verifica que un mismo animal no pueda ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` seleccionarse dos veces en una solicitud. ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 190 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 192 | ` # 1. Intentar solicitar el mismo animal dos veces ` | Comentario que describe ` 1. Intentar solicitar el mismo animal dos veces `. |
| 193 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 194 | ` registrar_solicitud_compra( ` | Invoca ` registrar_solicitud_compra ` con los argumentos indicados. |
| 195 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 196 | ` ganado_ids=[ ` | Asigna o pasa ` [ ` al nombre ` ganado_ids `. |
| 197 | ` self.animal.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 198 | ` self.animal.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 199 | ` ], ` | Delimita la estructura de la instrucción de la línea 194. |
| 200 | ` observacion="Solicitud con ganado duplicado", ` | Asigna o pasa ` "Solicitud con ganado duplicado" ` al nombre ` observacion `. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 194. |
| 203 | ` # 2. Verificar que no se creó ninguna solicitud ` | Comentario que describe ` 2. Verificar que no se creó ninguna solicitud `. |
| 204 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 205 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 206 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 209 | ` # 3. Verificar que no se creó ningún detalle ` | Comentario que describe ` 3. Verificar que no se creó ningún detalle `. |
| 210 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 211 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 212 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 210. |
| 215 | ` # 4. Actualizar el animal desde PostgreSQL ` | Comentario que describe ` 4. Actualizar el animal desde PostgreSQL `. |
| 216 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 218 | ` # 5. Verificar que continúa disponible ` | Comentario que describe ` 5. Verificar que continúa disponible `. |
| 219 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 220 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` # 6. Verificar que continúa publicado ` | Comentario que describe ` 6. Verificar que continúa publicado `. |
| 225 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 226 | ` self.animal.publicado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 225. |
| 229 | ` def test_no_registrar_solicitud_sin_animales(self): ` | Define la función ` test_no_registrar_solicitud_sin_animales ` con los parámetros ` self `. |
| 230 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 231 | ` Verifica que no se pueda registrar una solicitud ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` de compra sin seleccionar al menos un animal. ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 233 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 235 | ` # 1. Intentar registrar una solicitud sin animales ` | Comentario que describe ` 1. Intentar registrar una solicitud sin animales `. |
| 236 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 237 | ` registrar_solicitud_compra( ` | Invoca ` registrar_solicitud_compra ` con los argumentos indicados. |
| 238 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 239 | ` ganado_ids=[], ` | Asigna o pasa ` [] ` al nombre ` ganado_ids `. |
| 240 | ` observacion="Solicitud sin animales", ` | Asigna o pasa ` "Solicitud sin animales" ` al nombre ` observacion `. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 243 | ` # 2. Verificar que no se creo ninguna solicitud ` | Comentario que describe ` 2. Verificar que no se creo ninguna solicitud `. |
| 244 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 245 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 246 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 244. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 249 | ` # 3. Verificar que no se crearon detalles ` | Comentario que describe ` 3. Verificar que no se crearon detalles `. |
| 250 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 251 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 252 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 255 | ` # 4. Actualizar el animal desde PostgreSQL ` | Comentario que describe ` 4. Actualizar el animal desde PostgreSQL `. |
| 256 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 258 | ` # 5. Comprobar que el animal sigue disponible ` | Comentario que describe ` 5. Comprobar que el animal sigue disponible `. |
| 259 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 260 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 262 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 264 | ` # 6. Comprobar que continua publicado ` | Comentario que describe ` 6. Comprobar que continua publicado `. |
| 265 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 266 | ` self.animal.publicado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 267 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 269 | ` def test_no_registrar_solicitud_comprador_inactivo(self): ` | Define la función ` test_no_registrar_solicitud_comprador_inactivo ` con los parámetros ` self `. |
| 270 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 271 | ` Verifica que un comprador inactivo no pueda ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 272 | ` registrar solicitudes de compra. ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 273 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 275 | ` # 1. Marcar al comprador como inactivo ` | Comentario que describe ` 1. Marcar al comprador como inactivo `. |
| 276 | ` self.comprador.estado = "INACTIVO" ` | Asigna ` 'INACTIVO' ` a ` self.comprador.estado `. |
| 277 | ` self.comprador.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 279 | ` # 2. Intentar registrar una solicitud ` | Comentario que describe ` 2. Intentar registrar una solicitud `. |
| 280 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 281 | ` registrar_solicitud_compra( ` | Invoca ` registrar_solicitud_compra ` con los argumentos indicados. |
| 282 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 283 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 284 | ` observacion="Solicitud de comprador inactivo", ` | Asigna o pasa ` "Solicitud de comprador inactivo" ` al nombre ` observacion `. |
| 285 | ` ) ` | Delimita la estructura de la instrucción de la línea 281. |
| 287 | ` # 3. Comprobar que no se creó la solicitud ` | Comentario que describe ` 3. Comprobar que no se creó la solicitud `. |
| 288 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 289 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 290 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 288. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 288. |
| 293 | ` # 4. Comprobar que no se crearon detalles ` | Comentario que describe ` 4. Comprobar que no se crearon detalles `. |
| 294 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 295 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 296 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 297 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 299 | ` # 5. Verificar que el comprador sigue inactivo ` | Comentario que describe ` 5. Verificar que el comprador sigue inactivo `. |
| 300 | ` self.comprador.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 302 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 303 | ` self.comprador.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 304 | ` "INACTIVO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 305 | ` ) ` | Delimita la estructura de la instrucción de la línea 302. |
| 307 | ` # 6. Verificar que el animal sigue disponible ` | Comentario que describe ` 6. Verificar que el animal sigue disponible `. |
| 308 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 310 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 311 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 312 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 310. |
| 315 | ` # 7. Verificar que el animal sigue publicado ` | Comentario que describe ` 7. Verificar que el animal sigue publicado `. |
| 316 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 317 | ` self.animal.publicado ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 318 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 320 | ` def test_solicitud_publica_fallida_no_guarda_comprador(self): ` | Define la función ` test_solicitud_publica_fallida_no_guarda_comprador ` con los parámetros ` self `. |
| 321 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 322 | ` Verifica que una solicitud publica fallida ` | Aporta un valor o parte de la instrucción iniciada en la línea 321. |
| 323 | ` no deje compradores ni solicitudes registradas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 321. |
| 324 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 321. |
| 326 | ` # 1. Marcar el animal como vendido ` | Comentario que describe ` 1. Marcar el animal como vendido `. |
| 327 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 328 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 330 | ` # 2. Contar los registros antes del intento ` | Comentario que describe ` 2. Contar los registros antes del intento `. |
| 331 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 332 | ` solicitudes_antes = SolicitudCompra.objects.count() ` | Asigna ` SolicitudCompra.objects.count() ` a ` solicitudes_antes `. |
| 333 | ` detalles_antes = DetalleSolicitud.objects.count() ` | Asigna ` DetalleSolicitud.objects.count() ` a ` detalles_antes `. |
| 335 | ` # 3. Intentar una solicitud publica invalida ` | Comentario que describe ` 3. Intentar una solicitud publica invalida `. |
| 336 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 337 | ` registrar_solicitud_publica( ` | Invoca ` registrar_solicitud_publica ` con los argumentos indicados. |
| 338 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 339 | ` apellidos="Lopez", ` | Asigna o pasa ` "Lopez" ` al nombre ` apellidos `. |
| 340 | ` telefono="70000000", ` | Asigna o pasa ` "70000000" ` al nombre ` telefono `. |
| 341 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 342 | ` email="juan@example.com", ` | Asigna o pasa ` "juan@example.com" ` al nombre ` email `. |
| 343 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 344 | ` observacion="Intento de compra de ganado vendido", ` | Asigna o pasa ` "Intento de compra de ganado vendido" ` al nombre ` observacion `. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 337. |
| 347 | ` # 4. Verificar que no se guardo el comprador ` | Comentario que describe ` 4. Verificar que no se guardo el comprador `. |
| 348 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 349 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 350 | ` compradores_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 348. |
| 351 | ` ) ` | Delimita la estructura de la instrucción de la línea 348. |
| 353 | ` # 5. Verificar que no se guardo la solicitud ` | Comentario que describe ` 5. Verificar que no se guardo la solicitud `. |
| 354 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 355 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 356 | ` solicitudes_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 354. |
| 357 | ` ) ` | Delimita la estructura de la instrucción de la línea 354. |
| 359 | ` # 6. Verificar que no se guardaron detalles ` | Comentario que describe ` 6. Verificar que no se guardaron detalles `. |
| 360 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 361 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 362 | ` detalles_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 360. |
| 363 | ` ) ` | Delimita la estructura de la instrucción de la línea 360. |
| 365 | ` # 7. El animal debe continuar vendido ` | Comentario que describe ` 7. El animal debe continuar vendido `. |
| 366 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 368 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 369 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 368. |
| 370 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 368. |
| 371 | ` ) ` | Delimita la estructura de la instrucción de la línea 368. |
| 373 | ` def test_solicitud_publica_valida_sin_cuenta_usuario(self): ` | Define la función ` test_solicitud_publica_valida_sin_cuenta_usuario ` con los parámetros ` self `. |
| 374 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 375 | ` Verifica que una solicitud publica valida ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 376 | ` registre al comprador y al animal solicitado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 377 | ` sin crear una cuenta de usuario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 378 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 380 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 382 | ` # 1. Contar los usuarios antes de la solicitud ` | Comentario que describe ` 1. Contar los usuarios antes de la solicitud `. |
| 383 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 384 | ` usuarios_antes = User.objects.count() ` | Asigna ` User.objects.count() ` a ` usuarios_antes `. |
| 385 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 387 | ` # 2. Registrar una solicitud publica ` | Comentario que describe ` 2. Registrar una solicitud publica `. |
| 388 | ` solicitud = registrar_solicitud_publica( ` | Asigna el resultado de ` registrar_solicitud_publica ` a ` solicitud `. |
| 389 | ` nombres="Maria", ` | Asigna o pasa ` "Maria" ` al nombre ` nombres `. |
| 390 | ` apellidos="Gomez", ` | Asigna o pasa ` "Gomez" ` al nombre ` apellidos `. |
| 391 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 392 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 393 | ` email="maria@example.com", ` | Asigna o pasa ` "maria@example.com" ` al nombre ` email `. |
| 394 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 395 | ` observacion="Quiero comprar este animal", ` | Asigna o pasa ` "Quiero comprar este animal" ` al nombre ` observacion `. |
| 396 | ` ) ` | Delimita la estructura de la instrucción de la línea 388. |
| 398 | ` # 3. Verificar los datos del comprador ` | Comentario que describe ` 3. Verificar los datos del comprador `. |
| 399 | ` comprador = solicitud.comprador ` | Asigna ` solicitud.comprador ` a ` comprador `. |
| 401 | ` self.assertEqual(comprador.nombres, "Maria") ` | Verifica que ambos valores sean iguales. |
| 402 | ` self.assertEqual(comprador.apellidos, "Gomez") ` | Verifica que ambos valores sean iguales. |
| 403 | ` self.assertEqual(comprador.estado, "ACTIVO") ` | Verifica que ambos valores sean iguales. |
| 405 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 406 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 407 | ` compradores_antes + 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 405. |
| 408 | ` ) ` | Delimita la estructura de la instrucción de la línea 405. |
| 410 | ` # 4. Verificar la solicitud ` | Comentario que describe ` 4. Verificar la solicitud `. |
| 411 | ` self.assertEqual(solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 413 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 414 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 415 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 413. |
| 416 | ` ) ` | Delimita la estructura de la instrucción de la línea 413. |
| 418 | ` # 5. Verificar el animal solicitado ` | Comentario que describe ` 5. Verificar el animal solicitado `. |
| 419 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 420 | ` DetalleSolicitud.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 421 | ` solicitud=solicitud, ` | Asigna o pasa ` solicitud ` al nombre ` solicitud `. |
| 422 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 423 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 424 | ` ) ` | Delimita la estructura de la instrucción de la línea 419. |
| 426 | ` # 6. No se debe crear una cuenta de usuario ` | Comentario que describe ` 6. No se debe crear una cuenta de usuario `. |
| 427 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 428 | ` User.objects.count(), ` | Cuenta los elementos que coinciden. |
| 429 | ` usuarios_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 427. |
| 430 | ` ) ` | Delimita la estructura de la instrucción de la línea 427. |
| 432 | ` # 7. El ganado debe continuar disponible ` | Comentario que describe ` 7. El ganado debe continuar disponible `. |
| 433 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 435 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 436 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 435. |
| 437 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 435. |
| 438 | ` ) ` | Delimita la estructura de la instrucción de la línea 435. |
| 440 | ` self.assertTrue(self.animal.publicado) ` | Verifica que la condición sea verdadera. |
| 442 | ` def test_mutacion_graphql_solicitud_sin_autenticacion(self): ` | Define la función ` test_mutacion_graphql_solicitud_sin_autenticacion ` con los parámetros ` self `. |
| 443 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 444 | ` Verifica que un comprador pueda enviar ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 445 | ` una solicitud GraphQL sin iniciar sesión. ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 446 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 448 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 449 | ` from config.schema import schema ` | Importa ` schema ` desde ` config.schema `. |
| 451 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 452 | ` usuarios_antes = User.objects.count() ` | Asigna ` User.objects.count() ` a ` usuarios_antes `. |
| 454 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 455 | ` mutation EnviarSolicitud($ganadoIds: [Int!]!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` EnviarSolicitud `. |
| 456 | ` enviarSolicitudCompra( ` | Invoca ` enviarSolicitudCompra ` con los argumentos indicados. |
| 457 | ` datos: { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: { `. |
| 458 | ` nombres: "Pedro" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` nombres: "Pedro" `. |
| 459 | ` apellidos: "Martinez" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` apellidos: "Martinez" `. |
| 460 | ` telefono: "71234567" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` telefono: "71234567" `. |
| 461 | ` ganadoIds: $ganadoIds ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoIds: $ganadoIds `. |
| 462 | ` observacion: "Solicitud de prueba" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: "Solicitud de prueba" `. |
| 463 | ` } ` | Delimita la estructura de la instrucción de la línea 454. |
| 464 | ` ) { ` | Delimita la estructura de la instrucción de la línea 454. |
| 465 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 466 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 467 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 468 | ` } ` | Delimita la estructura de la instrucción de la línea 454. |
| 469 | ` } ` | Delimita la estructura de la instrucción de la línea 454. |
| 470 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 454. |
| 472 | ` resultado = schema.execute_sync( ` | Asigna el resultado de ` schema.execute_sync ` a ` resultado `. |
| 473 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 472. |
| 474 | ` variable_values={ ` | Asigna o pasa ` { ` al nombre ` variable_values `. |
| 475 | ` "ganadoIds": [self.animal.pk], ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` [self.animal.pk] `. |
| 476 | ` }, ` | Delimita la estructura de la instrucción de la línea 472. |
| 477 | ` ) ` | Delimita la estructura de la instrucción de la línea 472. |
| 479 | ` self.assertIsNone(resultado.errors) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 481 | ` respuesta = resultado.data["enviarSolicitudCompra"] ` | Asigna ` resultado.data['enviarSolicitudCompra'] ` a ` respuesta `. |
| 483 | ` self.assertTrue(respuesta["exito"]) ` | Verifica que la condición sea verdadera. |
| 484 | ` self.assertIsNotNone(respuesta["solicitudId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 486 | ` solicitud = SolicitudCompra.objects.get( ` | Asigna el resultado de ` SolicitudCompra.objects.get ` a ` solicitud `. |
| 487 | ` pk=respuesta["solicitudId"] ` | Asigna o pasa ` respuesta["solicitudId"] ` al nombre ` pk `. |
| 488 | ` ) ` | Delimita la estructura de la instrucción de la línea 486. |
| 490 | ` self.assertEqual(solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 491 | ` self.assertEqual(solicitud.comprador.nombres, "Pedro") ` | Verifica que ambos valores sean iguales. |
| 493 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 494 | ` DetalleSolicitud.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 495 | ` solicitud=solicitud, ` | Asigna o pasa ` solicitud ` al nombre ` solicitud `. |
| 496 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 497 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 498 | ` ) ` | Delimita la estructura de la instrucción de la línea 493. |
| 500 | ` self.assertEqual(User.objects.count(), usuarios_antes) ` | Verifica que ambos valores sean iguales. |
| 502 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 503 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 505 | ` def test_mutacion_graphql_invalida_no_guarda_datos(self): ` | Define la función ` test_mutacion_graphql_invalida_no_guarda_datos ` con los parámetros ` self `. |
| 506 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 507 | ` Una solicitud GraphQL de ganado vendido ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 508 | ` no debe guardar compradores ni solicitudes. ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 509 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 511 | ` from config.schema import schema ` | Importa ` schema ` desde ` config.schema `. |
| 513 | ` # Marcar el animal como vendido ` | Comentario que describe ` Marcar el animal como vendido `. |
| 514 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 515 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 517 | ` # Contar registros antes de ejecutar la mutacion ` | Comentario que describe ` Contar registros antes de ejecutar la mutacion `. |
| 518 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 519 | ` solicitudes_antes = SolicitudCompra.objects.count() ` | Asigna ` SolicitudCompra.objects.count() ` a ` solicitudes_antes `. |
| 520 | ` detalles_antes = DetalleSolicitud.objects.count() ` | Asigna ` DetalleSolicitud.objects.count() ` a ` detalles_antes `. |
| 522 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 523 | ` mutation EnviarSolicitud($ganadoIds: [Int!]!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` EnviarSolicitud `. |
| 524 | ` enviarSolicitudCompra( ` | Invoca ` enviarSolicitudCompra ` con los argumentos indicados. |
| 525 | ` datos: { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: { `. |
| 526 | ` nombres: "Luis" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` nombres: "Luis" `. |
| 527 | ` apellidos: "Flores" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` apellidos: "Flores" `. |
| 528 | ` telefono: "71234567" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` telefono: "71234567" `. |
| 529 | ` ganadoIds: $ganadoIds ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoIds: $ganadoIds `. |
| 530 | ` observacion: "Solicitud de ganado vendido" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: "Solicitud de ganado vendido" `. |
| 531 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 532 | ` ) { ` | Delimita la estructura de la instrucción de la línea 522. |
| 533 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 534 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 535 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 536 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 537 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 538 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 522. |
| 540 | ` resultado = schema.execute_sync( ` | Asigna el resultado de ` schema.execute_sync ` a ` resultado `. |
| 541 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 540. |
| 542 | ` variable_values={ ` | Asigna o pasa ` { ` al nombre ` variable_values `. |
| 543 | ` "ganadoIds": [self.animal.pk], ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` [self.animal.pk] `. |
| 544 | ` }, ` | Delimita la estructura de la instrucción de la línea 540. |
| 545 | ` ) ` | Delimita la estructura de la instrucción de la línea 540. |
| 547 | ` # GraphQL debe responder sin errores internos ` | Comentario que describe ` GraphQL debe responder sin errores internos `. |
| 548 | ` self.assertIsNone(resultado.errors) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 550 | ` respuesta = resultado.data["enviarSolicitudCompra"] ` | Asigna ` resultado.data['enviarSolicitudCompra'] ` a ` respuesta `. |
| 552 | ` # La solicitud debe ser rechazada ` | Comentario que describe ` La solicitud debe ser rechazada `. |
| 553 | ` self.assertFalse(respuesta["exito"]) ` | Verifica que la condición sea falsa. |
| 554 | ` self.assertIsNone(respuesta["solicitudId"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 556 | ` # No se deben guardar registros nuevos ` | Comentario que describe ` No se deben guardar registros nuevos `. |
| 557 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 558 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 559 | ` compradores_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 557. |
| 560 | ` ) ` | Delimita la estructura de la instrucción de la línea 557. |
| 562 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 563 | ` SolicitudCompra.objects.count(), ` | Cuenta los elementos que coinciden. |
| 564 | ` solicitudes_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 562. |
| 565 | ` ) ` | Delimita la estructura de la instrucción de la línea 562. |
| 567 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 568 | ` DetalleSolicitud.objects.count(), ` | Cuenta los elementos que coinciden. |
| 569 | ` detalles_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 567. |
| 570 | ` ) ` | Delimita la estructura de la instrucción de la línea 567. |
| 572 | ` # El animal debe continuar vendido ` | Comentario que describe ` El animal debe continuar vendido `. |
| 573 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 575 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 576 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 575. |
| 577 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 575. |
| 578 | ` ) ` | Delimita la estructura de la instrucción de la línea 575. |
| 580 | ` def test_solicitud_graphql_http_sin_autenticacion(self): ` | Define la función ` test_solicitud_graphql_http_sin_autenticacion ` con los parámetros ` self `. |
| 581 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 582 | ` Comprueba que un visitante pueda enviar ` | Aporta un valor o parte de la instrucción iniciada en la línea 581. |
| 583 | ` una solicitud mediante HTTP POST sin iniciar sesion. ` | Aporta un valor o parte de la instrucción iniciada en la línea 581. |
| 584 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 581. |
| 586 | ` import json ` | Importa ` json `. |
| 588 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 590 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 591 | ` usuarios_antes = User.objects.count() ` | Asigna ` User.objects.count() ` a ` usuarios_antes `. |
| 593 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 594 | ` mutation EnviarSolicitud($ganadoIds: [Int!]!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` EnviarSolicitud `. |
| 595 | ` enviarSolicitudCompra( ` | Invoca ` enviarSolicitudCompra ` con los argumentos indicados. |
| 596 | ` datos: { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: { `. |
| 597 | ` nombres: "Roberto" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` nombres: "Roberto" `. |
| 598 | ` apellidos: "Vargas" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` apellidos: "Vargas" `. |
| 599 | ` telefono: "71234567" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` telefono: "71234567" `. |
| 600 | ` ganadoIds: $ganadoIds ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoIds: $ganadoIds `. |
| 601 | ` observacion: "Solicitud HTTP de prueba" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: "Solicitud HTTP de prueba" `. |
| 602 | ` } ` | Delimita la estructura de la instrucción de la línea 593. |
| 603 | ` ) { ` | Delimita la estructura de la instrucción de la línea 593. |
| 604 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 605 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 606 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 607 | ` } ` | Delimita la estructura de la instrucción de la línea 593. |
| 608 | ` } ` | Delimita la estructura de la instrucción de la línea 593. |
| 609 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 593. |
| 611 | ` respuesta_http = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta_http `. |
| 612 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 611. |
| 613 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 614 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 615 | ` "variables": { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 616 | ` "ganadoIds": [self.animal.pk], ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` [self.animal.pk] `. |
| 617 | ` }, ` | Delimita la estructura de la instrucción de la línea 611. |
| 618 | ` }), ` | Delimita la estructura de la instrucción de la línea 611. |
| 619 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 620 | ` ) ` | Delimita la estructura de la instrucción de la línea 611. |
| 622 | ` # La API debe responder correctamente ` | Comentario que describe ` La API debe responder correctamente `. |
| 623 | ` self.assertEqual(respuesta_http.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 625 | ` datos = respuesta_http.json() ` | Asigna ` respuesta_http.json() ` a ` datos `. |
| 627 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 629 | ` resultado = datos["data"]["enviarSolicitudCompra"] ` | Asigna ` datos['data']['enviarSolicitudCompra'] ` a ` resultado `. |
| 631 | ` self.assertTrue(resultado["exito"]) ` | Verifica que la condición sea verdadera. |
| 632 | ` self.assertIsNotNone(resultado["solicitudId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 634 | ` # Comprobar los registros en PostgreSQL ` | Comentario que describe ` Comprobar los registros en PostgreSQL `. |
| 635 | ` solicitud = SolicitudCompra.objects.get( ` | Asigna el resultado de ` SolicitudCompra.objects.get ` a ` solicitud `. |
| 636 | ` pk=resultado["solicitudId"] ` | Asigna o pasa ` resultado["solicitudId"] ` al nombre ` pk `. |
| 637 | ` ) ` | Delimita la estructura de la instrucción de la línea 635. |
| 639 | ` self.assertEqual(solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 640 | ` self.assertEqual(solicitud.comprador.nombres, "Roberto") ` | Verifica que ambos valores sean iguales. |
| 642 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 643 | ` DetalleSolicitud.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 644 | ` solicitud=solicitud, ` | Asigna o pasa ` solicitud ` al nombre ` solicitud `. |
| 645 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 646 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 647 | ` ) ` | Delimita la estructura de la instrucción de la línea 642. |
| 649 | ` # No debe crearse una cuenta de usuario ` | Comentario que describe ` No debe crearse una cuenta de usuario `. |
| 650 | ` self.assertEqual(User.objects.count(), usuarios_antes) ` | Verifica que ambos valores sean iguales. |
| 652 | ` # La solicitud no debe reservar ni vender ganado ` | Comentario que describe ` La solicitud no debe reservar ni vender ganado `. |
| 653 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 654 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 655 | ` from django.test import SimpleTestCase ` | Importa ` SimpleTestCase ` desde ` django.test `. |
| 658 | ` class SeguridadCorsGraphQLTests(SimpleTestCase): ` | Define la clase ` SeguridadCorsGraphQLTests ` que hereda de ` SimpleTestCase `. |
| 660 | ` def test_cors_permite_react_y_no_autoriza_origen_desconocido(self): ` | Define la función ` test_cors_permite_react_y_no_autoriza_origen_desconocido ` con los parámetros ` self `. |
| 661 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 662 | ` Verifica los encabezados CORS del endpoint GraphQL. ` | Aporta un valor o parte de la instrucción iniciada en la línea 661. |
| 663 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 661. |
| 665 | ` origen_react = "http://localhost:5173" ` | Asigna ` 'http://localhost:5173' ` a ` origen_react `. |
| 667 | ` respuesta_permitida = self.client.options( ` | Asigna el resultado de ` self.client.options ` a ` respuesta_permitida `. |
| 668 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 667. |
| 669 | ` HTTP_ORIGIN=origen_react, ` | Asigna o pasa ` origen_react ` al nombre ` HTTP_ORIGIN `. |
| 670 | ` HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST", ` | Asigna o pasa ` "POST" ` al nombre ` HTTP_ACCESS_CONTROL_REQUEST_METHOD `. |
| 671 | ` ) ` | Delimita la estructura de la instrucción de la línea 667. |
| 673 | ` self.assertEqual(respuesta_permitida.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 675 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 676 | ` respuesta_permitida.headers.get( ` | Invoca ` respuesta_permitida.headers.get ` con los argumentos indicados. |
| 677 | ` "Access-Control-Allow-Origin" ` | Aporta un valor o parte de la instrucción iniciada en la línea 675. |
| 678 | ` ), ` | Delimita la estructura de la instrucción de la línea 675. |
| 679 | ` origen_react, ` | Aporta un valor o parte de la instrucción iniciada en la línea 675. |
| 680 | ` ) ` | Delimita la estructura de la instrucción de la línea 675. |
| 682 | ` origen_desconocido = "https://sitio-no-autorizado.example" ` | Asigna ` 'https://sitio-no-autorizado.example' ` a ` origen_desconocido `. |
| 684 | ` respuesta_no_autorizada = self.client.options( ` | Asigna el resultado de ` self.client.options ` a ` respuesta_no_autorizada `. |
| 685 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 684. |
| 686 | ` HTTP_ORIGIN=origen_desconocido, ` | Asigna o pasa ` origen_desconocido ` al nombre ` HTTP_ORIGIN `. |
| 687 | ` HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST", ` | Asigna o pasa ` "POST" ` al nombre ` HTTP_ACCESS_CONTROL_REQUEST_METHOD `. |
| 688 | ` ) ` | Delimita la estructura de la instrucción de la línea 684. |
| 690 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 691 | ` "Access-Control-Allow-Origin", ` | Aporta un valor o parte de la instrucción iniciada en la línea 690. |
| 692 | ` respuesta_no_autorizada.headers, ` | Aporta un valor o parte de la instrucción iniciada en la línea 690. |
| 693 | ` ) ` | Delimita la estructura de la instrucción de la línea 690. |
| 694 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 695 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 698 | ` class SeguridadAdministradorGraphQLTests(TestCase): ` | Define la clase ` SeguridadAdministradorGraphQLTests ` que hereda de ` TestCase `. |
| 700 | ` def test_visitante_no_puede_consultar_administrador(self): ` | Define la función ` test_visitante_no_puede_consultar_administrador ` con los parámetros ` self `. |
| 701 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 702 | ` Un visitante sin iniciar sesión no debe ` | Aporta un valor o parte de la instrucción iniciada en la línea 701. |
| 703 | ` obtener información del administrador. ` | Aporta un valor o parte de la instrucción iniciada en la línea 701. |
| 704 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 701. |
| 706 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 707 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 706. |
| 708 | ` data={ ` | Asigna o pasa ` { ` al nombre ` data `. |
| 709 | ` "query": "{ administradorActual }", ` | Especifica el valor o tipo de ` query ` mediante ` "{ administradorActual }" `. |
| 710 | ` }, ` | Delimita la estructura de la instrucción de la línea 706. |
| 711 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 712 | ` ) ` | Delimita la estructura de la instrucción de la línea 706. |
| 714 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 716 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 718 | ` self.assertIsNone(datos["data"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 719 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 721 | ` def test_administrador_autenticado_puede_consultar_identidad(self): ` | Define la función ` test_administrador_autenticado_puede_consultar_identidad ` con los parámetros ` self `. |
| 722 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 723 | ` Un administrador autenticado puede consultar ` | Aporta un valor o parte de la instrucción iniciada en la línea 722. |
| 724 | ` su nombre de usuario desde GraphQL. ` | Aporta un valor o parte de la instrucción iniciada en la línea 722. |
| 725 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 722. |
| 727 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 729 | ` administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` administrador `. |
| 730 | ` username="admin_prueba", ` | Asigna o pasa ` "admin_prueba" ` al nombre ` username `. |
| 731 | ` email="admin@example.com", ` | Asigna o pasa ` "admin@example.com" ` al nombre ` email `. |
| 732 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporalPrueba123!" ` al nombre ` password `. |
| 733 | ` ) ` | Delimita la estructura de la instrucción de la línea 729. |
| 735 | ` self.client.force_login(administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 737 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 738 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 737. |
| 739 | ` data={ ` | Asigna o pasa ` { ` al nombre ` data `. |
| 740 | ` "query": "{ administradorActual }", ` | Especifica el valor o tipo de ` query ` mediante ` "{ administradorActual }" `. |
| 741 | ` }, ` | Delimita la estructura de la instrucción de la línea 737. |
| 742 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 743 | ` ) ` | Delimita la estructura de la instrucción de la línea 737. |
| 745 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 747 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 749 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 750 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 751 | ` datos["data"]["administradorActual"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 750. |
| 752 | ` "admin_prueba", ` | Aporta un valor o parte de la instrucción iniciada en la línea 750. |
| 753 | ` ) ` | Delimita la estructura de la instrucción de la línea 750. |
| 755 | ` def test_usuario_normal_no_puede_consultar_administrador(self): ` | Define la función ` test_usuario_normal_no_puede_consultar_administrador ` con los parámetros ` self `. |
| 756 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 757 | ` Un usuario autenticado sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 756. |
| 758 | ` no debe acceder a informacion administrativa. ` | Aporta un valor o parte de la instrucción iniciada en la línea 756. |
| 759 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 756. |
| 761 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 763 | ` usuario_normal = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` usuario_normal `. |
| 764 | ` username="comprador_prueba", ` | Asigna o pasa ` "comprador_prueba" ` al nombre ` username `. |
| 765 | ` email="comprador@example.com", ` | Asigna o pasa ` "comprador@example.com" ` al nombre ` email `. |
| 766 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 767 | ` ) ` | Delimita la estructura de la instrucción de la línea 763. |
| 769 | ` # Iniciar sesion como usuario normal ` | Comentario que describe ` Iniciar sesion como usuario normal `. |
| 770 | ` self.client.force_login(usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 772 | ` # Intentar consultar informacion administrativa ` | Comentario que describe ` Intentar consultar informacion administrativa `. |
| 773 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 774 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 773. |
| 775 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 776 | ` "query": "{ administradorActual }", ` | Especifica el valor o tipo de ` query ` mediante ` "{ administradorActual }" `. |
| 777 | ` }), ` | Delimita la estructura de la instrucción de la línea 773. |
| 778 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 779 | ` ) ` | Delimita la estructura de la instrucción de la línea 773. |
| 781 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 783 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 785 | ` # GraphQL debe rechazar la consulta ` | Comentario que describe ` GraphQL debe rechazar la consulta `. |
| 786 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 787 | ` self.assertIsNone(datos["data"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 789 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 790 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 789. |
| 791 | ` datos["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 789. |
| 792 | ` ) ` | Delimita la estructura de la instrucción de la línea 789. |
| 794 | ` def test_visitante_no_puede_ver_estadisticas_dashboard(self): ` | Define la función ` test_visitante_no_puede_ver_estadisticas_dashboard ` con los parámetros ` self `. |
| 795 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 796 | ` Verifica que un visitante sin autenticacion ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 797 | ` no pueda consultar las estadisticas privadas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 798 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 800 | ` import json ` | Importa ` json `. |
| 802 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 803 | ` { ` | Delimita la estructura de la instrucción de la línea 802. |
| 804 | ` estadisticasDashboard { ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 805 | ` ganadoRegistrado ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 806 | ` solicitudesPendientes ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 807 | ` ventasRealizadas ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 808 | ` lotesRegistrados ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 809 | ` } ` | Delimita la estructura de la instrucción de la línea 802. |
| 810 | ` } ` | Delimita la estructura de la instrucción de la línea 802. |
| 811 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 802. |
| 813 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 814 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 813. |
| 815 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 816 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 817 | ` }), ` | Delimita la estructura de la instrucción de la línea 813. |
| 818 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 819 | ` ) ` | Delimita la estructura de la instrucción de la línea 813. |
| 821 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 823 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 825 | ` # GraphQL debe rechazar el acceso no autorizado. ` | Comentario que describe ` GraphQL debe rechazar el acceso no autorizado. `. |
| 826 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 827 | ` self.assertIsNone(datos["data"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 829 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 830 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 829. |
| 831 | ` datos["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 829. |
| 832 | ` ) ` | Delimita la estructura de la instrucción de la línea 829. |
| 834 | ` def test_administrador_consulta_estadisticas_reales(self): ` | Define la función ` test_administrador_consulta_estadisticas_reales ` con los parámetros ` self `. |
| 835 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 836 | ` Verifica que las estadisticas GraphQL coincidan ` | Aporta un valor o parte de la instrucción iniciada en la línea 835. |
| 837 | ` con los registros de PostgreSQL. ` | Aporta un valor o parte de la instrucción iniciada en la línea 835. |
| 838 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 835. |
| 840 | ` import json ` | Importa ` json `. |
| 842 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 844 | ` from ganado.models import Ganado, Lote ` | Importa ` Ganado, Lote ` desde ` ganado.models `. |
| 845 | ` from comercial.models import SolicitudCompra, Venta ` | Importa ` SolicitudCompra, Venta ` desde ` comercial.models `. |
| 847 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 849 | ` administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` administrador `. |
| 850 | ` username="admin_estadisticas", ` | Asigna o pasa ` "admin_estadisticas" ` al nombre ` username `. |
| 851 | ` email="estadisticas@example.com", ` | Asigna o pasa ` "estadisticas@example.com" ` al nombre ` email `. |
| 852 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 853 | ` ) ` | Delimita la estructura de la instrucción de la línea 849. |
| 855 | ` # Crear sesion administrativa ` | Comentario que describe ` Crear sesion administrativa `. |
| 856 | ` self.client.force_login(administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 858 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 859 | ` { ` | Delimita la estructura de la instrucción de la línea 858. |
| 860 | ` estadisticasDashboard { ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 861 | ` ganadoRegistrado ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 862 | ` solicitudesPendientes ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 863 | ` ventasRealizadas ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 864 | ` lotesRegistrados ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 865 | ` } ` | Delimita la estructura de la instrucción de la línea 858. |
| 866 | ` } ` | Delimita la estructura de la instrucción de la línea 858. |
| 867 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 858. |
| 869 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 870 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 869. |
| 871 | ` data=json.dumps({"query": consulta}), ` | Asigna o pasa ` json.dumps({"query": consulta}) ` al nombre ` data `. |
| 872 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 873 | ` ) ` | Delimita la estructura de la instrucción de la línea 869. |
| 875 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 877 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 879 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 881 | ` estadisticas = datos["data"]["estadisticasDashboard"] ` | Asigna ` datos['data']['estadisticasDashboard'] ` a ` estadisticas `. |
| 883 | ` # Comprobar los valores contra PostgreSQL ` | Comentario que describe ` Comprobar los valores contra PostgreSQL `. |
| 884 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 885 | ` estadisticas["ganadoRegistrado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 884. |
| 886 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 887 | ` ) ` | Delimita la estructura de la instrucción de la línea 884. |
| 889 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 890 | ` estadisticas["solicitudesPendientes"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 889. |
| 891 | ` SolicitudCompra.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 892 | ` estado="PENDIENTE" ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 893 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 894 | ` ) ` | Delimita la estructura de la instrucción de la línea 889. |
| 896 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 897 | ` estadisticas["ventasRealizadas"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 896. |
| 898 | ` Venta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 899 | ` estado="CONFIRMADA" ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 900 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 901 | ` ) ` | Delimita la estructura de la instrucción de la línea 896. |
| 903 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 904 | ` estadisticas["lotesRegistrados"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 903. |
| 905 | ` Lote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 906 | ` ) ` | Delimita la estructura de la instrucción de la línea 903. |
| 908 | ` class SeguridadGanadoAdministrativoTests(TestCase): ` | Define la clase ` SeguridadGanadoAdministrativoTests ` que hereda de ` TestCase `. |
| 909 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 910 | ` Verifica la seguridad de la consulta ` | Aporta un valor o parte de la instrucción iniciada en la línea 909. |
| 911 | ` ganadoAdministrativo de BoviMec. ` | Aporta un valor o parte de la instrucción iniciada en la línea 909. |
| 912 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 909. |
| 914 | ` def test_visitante_no_puede_consultar_ganado(self): ` | Define la función ` test_visitante_no_puede_consultar_ganado ` con los parámetros ` self `. |
| 915 | ` import json ` | Importa ` json `. |
| 917 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 918 | ` { ` | Delimita la estructura de la instrucción de la línea 917. |
| 919 | ` ganadoAdministrativo { ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 920 | ` id ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 921 | ` codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 922 | ` nombreIdentificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 923 | ` estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 924 | ` publicado ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 925 | ` precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 926 | ` } ` | Delimita la estructura de la instrucción de la línea 917. |
| 927 | ` } ` | Delimita la estructura de la instrucción de la línea 917. |
| 928 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 917. |
| 930 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 931 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 930. |
| 932 | ` data=json.dumps({"query": consulta}), ` | Asigna o pasa ` json.dumps({"query": consulta}) ` al nombre ` data `. |
| 933 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 934 | ` ) ` | Delimita la estructura de la instrucción de la línea 930. |
| 936 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 938 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 940 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 941 | ` self.assertIsNone(datos["data"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 943 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 944 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 943. |
| 945 | ` datos["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 943. |
| 946 | ` ) ` | Delimita la estructura de la instrucción de la línea 943. |
| 948 | ` def test_administrador_puede_consultar_ganado(self): ` | Define la función ` test_administrador_puede_consultar_ganado ` con los parámetros ` self `. |
| 949 | ` import json ` | Importa ` json `. |
| 950 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 952 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 954 | ` administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` administrador `. |
| 955 | ` username="admin_ganado_prueba", ` | Asigna o pasa ` "admin_ganado_prueba" ` al nombre ` username `. |
| 956 | ` email="admin_ganado@example.com", ` | Asigna o pasa ` "admin_ganado@example.com" ` al nombre ` email `. |
| 957 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 958 | ` ) ` | Delimita la estructura de la instrucción de la línea 954. |
| 960 | ` self.client.force_login(administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 962 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 963 | ` { ` | Delimita la estructura de la instrucción de la línea 962. |
| 964 | ` ganadoAdministrativo { ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 965 | ` id ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 966 | ` codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 967 | ` nombreIdentificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 968 | ` raza ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 969 | ` sexo ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 970 | ` fechaNacimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 971 | ` precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 972 | ` estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 973 | ` publicado ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 974 | ` loteActual ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 975 | ` fechaRegistro ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 976 | ` } ` | Delimita la estructura de la instrucción de la línea 962. |
| 977 | ` } ` | Delimita la estructura de la instrucción de la línea 962. |
| 978 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 962. |
| 980 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 981 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 980. |
| 982 | ` data=json.dumps({"query": consulta}), ` | Asigna o pasa ` json.dumps({"query": consulta}) ` al nombre ` data `. |
| 983 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 984 | ` ) ` | Delimita la estructura de la instrucción de la línea 980. |
| 986 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 988 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 990 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 991 | ` self.assertIsInstance( ` | Invoca ` self.assertIsInstance ` con los argumentos indicados. |
| 992 | ` datos["data"]["ganadoAdministrativo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 991. |
| 993 | ` list, ` | Aporta un valor o parte de la instrucción iniciada en la línea 991. |
| 994 | ` ) ` | Delimita la estructura de la instrucción de la línea 991. |
| 996 | ` # ========================================== ` | Comentario o separador visual del código. |
| 997 | ` # BOVIMEC - PRUEBAS ADMINISTRATIVAS ` | Comentario que describe ` BOVIMEC - PRUEBAS ADMINISTRATIVAS `. |
| 998 | ` # DE SOLICITUDES DE COMPRA ` | Comentario que describe ` DE SOLICITUDES DE COMPRA `. |
| 999 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1001 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1002 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 1003 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 1005 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 1006 | ` from comercial.models import SolicitudCompra ` | Importa ` SolicitudCompra ` desde ` comercial.models `. |
| 1007 | ` from comercial.services import actualizar_estado_solicitud ` | Importa ` actualizar_estado_solicitud ` desde ` comercial.services `. |
| 1010 | ` class GestionSolicitudesAdministrativasTests(TestCase): ` | Define la clase ` GestionSolicitudesAdministrativasTests ` que hereda de ` TestCase `. |
| 1012 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1013 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 1015 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 1016 | ` username="admin_solicitudes_test", ` | Asigna o pasa ` "admin_solicitudes_test" ` al nombre ` username `. |
| 1017 | ` email="solicitudes_test@example.com", ` | Asigna o pasa ` "solicitudes_test@example.com" ` al nombre ` email `. |
| 1018 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1019 | ` ) ` | Delimita la estructura de la instrucción de la línea 1015. |
| 1021 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 1022 | ` username="usuario_solicitudes_test", ` | Asigna o pasa ` "usuario_solicitudes_test" ` al nombre ` username `. |
| 1023 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1024 | ` ) ` | Delimita la estructura de la instrucción de la línea 1021. |
| 1026 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 1027 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 1028 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 1029 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 1030 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1031 | ` ) ` | Delimita la estructura de la instrucción de la línea 1026. |
| 1033 | ` self.solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` self.solicitud `. |
| 1034 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 1035 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 1036 | ` observacion="Solicitud de prueba", ` | Asigna o pasa ` "Solicitud de prueba" ` al nombre ` observacion `. |
| 1037 | ` ) ` | Delimita la estructura de la instrucción de la línea 1033. |
| 1039 | ` def test_administrador_marca_solicitud_revisada(self): ` | Define la función ` test_administrador_marca_solicitud_revisada ` con los parámetros ` self `. |
| 1040 | ` solicitud = actualizar_estado_solicitud( ` | Asigna el resultado de ` actualizar_estado_solicitud ` a ` solicitud `. |
| 1041 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1042 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 1043 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1044 | ` ) ` | Delimita la estructura de la instrucción de la línea 1040. |
| 1046 | ` self.assertEqual(solicitud.estado, "REVISADA") ` | Verifica que ambos valores sean iguales. |
| 1048 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1049 | ` self.assertEqual(self.solicitud.estado, "REVISADA") ` | Verifica que ambos valores sean iguales. |
| 1051 | ` def test_administrador_rechaza_solicitud(self): ` | Define la función ` test_administrador_rechaza_solicitud ` con los parámetros ` self `. |
| 1052 | ` solicitud = actualizar_estado_solicitud( ` | Asigna el resultado de ` actualizar_estado_solicitud ` a ` solicitud `. |
| 1053 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1054 | ` estado="RECHAZADA", ` | Asigna o pasa ` "RECHAZADA" ` al nombre ` estado `. |
| 1055 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1056 | ` ) ` | Delimita la estructura de la instrucción de la línea 1052. |
| 1058 | ` self.assertEqual(solicitud.estado, "RECHAZADA") ` | Verifica que ambos valores sean iguales. |
| 1060 | ` def test_no_permite_aceptar_sin_reserva(self): ` | Define la función ` test_no_permite_aceptar_sin_reserva ` con los parámetros ` self `. |
| 1061 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1062 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 1063 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1064 | ` estado="ACEPTADA", ` | Asigna o pasa ` "ACEPTADA" ` al nombre ` estado `. |
| 1065 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1066 | ` ) ` | Delimita la estructura de la instrucción de la línea 1062. |
| 1068 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1069 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 1071 | ` def test_usuario_normal_no_cambia_estado(self): ` | Define la función ` test_usuario_normal_no_cambia_estado ` con los parámetros ` self `. |
| 1072 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1073 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 1074 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1075 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 1076 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 1077 | ` ) ` | Delimita la estructura de la instrucción de la línea 1073. |
| 1079 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1080 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 1082 | ` def test_actualizar_observacion(self): ` | Define la función ` test_actualizar_observacion ` con los parámetros ` self `. |
| 1083 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 1084 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1085 | ` estado="REVISADA", ` | Asigna o pasa ` "REVISADA" ` al nombre ` estado `. |
| 1086 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1087 | ` observacion="Comprador contactado", ` | Asigna o pasa ` "Comprador contactado" ` al nombre ` observacion `. |
| 1088 | ` ) ` | Delimita la estructura de la instrucción de la línea 1083. |
| 1090 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1092 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1093 | ` self.solicitud.observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1092. |
| 1094 | ` "Comprador contactado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1092. |
| 1095 | ` ) ` | Delimita la estructura de la instrucción de la línea 1092. |
| 1097 | ` def test_no_reactivar_solicitud_rechazada(self): ` | Define la función ` test_no_reactivar_solicitud_rechazada ` con los parámetros ` self `. |
| 1098 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 1099 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1100 | ` estado="RECHAZADA", ` | Asigna o pasa ` "RECHAZADA" ` al nombre ` estado `. |
| 1101 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1102 | ` ) ` | Delimita la estructura de la instrucción de la línea 1098. |
| 1104 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1105 | ` actualizar_estado_solicitud( ` | Invoca ` actualizar_estado_solicitud ` con los argumentos indicados. |
| 1106 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 1107 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 1108 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1109 | ` ) ` | Delimita la estructura de la instrucción de la línea 1105. |
| 1111 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1112 | ` self.assertEqual(self.solicitud.estado, "RECHAZADA") ` | Verifica que ambos valores sean iguales. |
| 1114 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1115 | ` # BOVIMEC - PRUEBAS GRAPHQL DE SOLICITUDES ` | Comentario que describe ` BOVIMEC - PRUEBAS GRAPHQL DE SOLICITUDES `. |
| 1116 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1118 | ` import json ` | Importa ` json `. |
| 1120 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1121 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 1123 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 1124 | ` from comercial.models import SolicitudCompra ` | Importa ` SolicitudCompra ` desde ` comercial.models `. |
| 1127 | ` class SolicitudesAdministrativasGraphQLTests(TestCase): ` | Define la clase ` SolicitudesAdministrativasGraphQLTests ` que hereda de ` TestCase `. |
| 1129 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1130 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 1132 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 1133 | ` username="admin_graphql_solicitudes", ` | Asigna o pasa ` "admin_graphql_solicitudes" ` al nombre ` username `. |
| 1134 | ` email="admin_solicitudes@example.com", ` | Asigna o pasa ` "admin_solicitudes@example.com" ` al nombre ` email `. |
| 1135 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1136 | ` ) ` | Delimita la estructura de la instrucción de la línea 1132. |
| 1138 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 1139 | ` username="normal_graphql_solicitudes", ` | Asigna o pasa ` "normal_graphql_solicitudes" ` al nombre ` username `. |
| 1140 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1141 | ` ) ` | Delimita la estructura de la instrucción de la línea 1138. |
| 1143 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 1144 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 1145 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 1146 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 1147 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1148 | ` ) ` | Delimita la estructura de la instrucción de la línea 1143. |
| 1150 | ` self.solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` self.solicitud `. |
| 1151 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 1152 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 1153 | ` observacion="Solicitud de prueba", ` | Asigna o pasa ` "Solicitud de prueba" ` al nombre ` observacion `. |
| 1154 | ` ) ` | Delimita la estructura de la instrucción de la línea 1150. |
| 1156 | ` def ejecutar_graphql(self, consulta, variables=None): ` | Define la función ` ejecutar_graphql ` con los parámetros ` self, consulta, variables `. |
| 1157 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 1158 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1157. |
| 1159 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 1160 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 1161 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 1162 | ` }), ` | Delimita la estructura de la instrucción de la línea 1157. |
| 1163 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 1164 | ` ) ` | Delimita la estructura de la instrucción de la línea 1157. |
| 1166 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 1168 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 1170 | ` def test_administrador_lista_solicitudes(self): ` | Define la función ` test_administrador_lista_solicitudes ` con los parámetros ` self `. |
| 1171 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1173 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1174 | ` query { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1175 | ` solicitudesAdministrativas { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1176 | ` id ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1177 | ` estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1178 | ` observacion ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1179 | ` totalAnimales ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1180 | ` comprador { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1181 | ` nombres ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1182 | ` apellidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1183 | ` } ` | Delimita la estructura de la instrucción de la línea 1173. |
| 1184 | ` } ` | Delimita la estructura de la instrucción de la línea 1173. |
| 1185 | ` } ` | Delimita la estructura de la instrucción de la línea 1173. |
| 1186 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1188 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1190 | ` solicitudes = resultado["data"][ ` | Asigna ` resultado['data']['solicitudesAdministrativas'] ` a ` solicitudes `. |
| 1191 | ` "solicitudesAdministrativas" ` | Aporta un valor o parte de la instrucción iniciada en la línea 1190. |
| 1192 | ` ] ` | Delimita la estructura de la instrucción de la línea 1190. |
| 1194 | ` self.assertEqual(len(solicitudes), 1) ` | Verifica que ambos valores sean iguales. |
| 1195 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1196 | ` solicitudes[0]["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1195. |
| 1197 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1195. |
| 1198 | ` ) ` | Delimita la estructura de la instrucción de la línea 1195. |
| 1200 | ` def test_administrador_consulta_detalle(self): ` | Define la función ` test_administrador_consulta_detalle ` con los parámetros ` self `. |
| 1201 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1203 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1204 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1203. |
| 1205 | ` query Detalle($solicitudId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Detalle `. |
| 1206 | ` detalleSolicitudAdministrativa( ` | Invoca ` detalleSolicitudAdministrativa ` con los argumentos indicados. |
| 1207 | ` solicitudId: $solicitudId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` solicitudId: $solicitudId `. |
| 1208 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1209 | ` solicitud { ` | Solicita el campo GraphQL ` solicitud ` y abre su selección de campos internos. |
| 1210 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1211 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 1212 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 1213 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 1214 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 1215 | ` } ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1216 | ` } ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1217 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 1218 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 1219 | ` } ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1220 | ` } ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1221 | ` } ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1222 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1203. |
| 1223 | ` {"solicitudId": self.solicitud.pk}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"solicitudId": self.solicitud.pk}, `. |
| 1224 | ` ) ` | Delimita la estructura de la instrucción de la línea 1203. |
| 1226 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1228 | ` detalle = resultado["data"][ ` | Asigna ` resultado['data']['detalleSolicitudAdministrativa'] ` a ` detalle `. |
| 1229 | ` "detalleSolicitudAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 1228. |
| 1230 | ` ] ` | Delimita la estructura de la instrucción de la línea 1228. |
| 1232 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1233 | ` detalle["solicitud"]["comprador"]["nombres"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1232. |
| 1234 | ` "Carlos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1232. |
| 1235 | ` ) ` | Delimita la estructura de la instrucción de la línea 1232. |
| 1237 | ` self.assertEqual(detalle["animales"], []) ` | Verifica que ambos valores sean iguales. |
| 1239 | ` def test_administrador_actualiza_estado(self): ` | Define la función ` test_administrador_actualiza_estado ` con los parámetros ` self `. |
| 1240 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1242 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1243 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1242. |
| 1244 | ` mutation Cambiar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cambiar `. |
| 1245 | ` $datos: ActualizarEstadoSolicitudInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: ActualizarEstadoSolicitudInput! `. |
| 1246 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1247 | ` actualizarEstadoSolicitud(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarEstadoSolicitud ` y abre su selección de campos internos. |
| 1248 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 1249 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 1250 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 1251 | ` } ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1252 | ` } ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1253 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1242. |
| 1254 | ` { ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1255 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 1256 | ` "solicitudId": self.solicitud.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "solicitudId": self.solicitud.pk, `. |
| 1257 | ` "estado": "REVISADA", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "estado": "REVISADA", `. |
| 1258 | ` "observacion": "Comprador contactado", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "observacion": "Comprador contactado", `. |
| 1259 | ` } ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1260 | ` }, ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1261 | ` ) ` | Delimita la estructura de la instrucción de la línea 1242. |
| 1263 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1264 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1265 | ` resultado["data"]["actualizarEstadoSolicitud"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1264. |
| 1266 | ` ) ` | Delimita la estructura de la instrucción de la línea 1264. |
| 1268 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1270 | ` self.assertEqual(self.solicitud.estado, "REVISADA") ` | Verifica que ambos valores sean iguales. |
| 1271 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1272 | ` self.solicitud.observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1271. |
| 1273 | ` "Comprador contactado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1271. |
| 1274 | ` ) ` | Delimita la estructura de la instrucción de la línea 1271. |
| 1276 | ` def test_no_permite_aceptar_sin_reserva(self): ` | Define la función ` test_no_permite_aceptar_sin_reserva ` con los parámetros ` self `. |
| 1277 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1279 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1280 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1279. |
| 1281 | ` mutation Cambiar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cambiar `. |
| 1282 | ` $datos: ActualizarEstadoSolicitudInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: ActualizarEstadoSolicitudInput! `. |
| 1283 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1284 | ` actualizarEstadoSolicitud(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarEstadoSolicitud ` y abre su selección de campos internos. |
| 1285 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 1286 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 1287 | ` } ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1288 | ` } ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1289 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1279. |
| 1290 | ` { ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1291 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 1292 | ` "solicitudId": self.solicitud.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "solicitudId": self.solicitud.pk, `. |
| 1293 | ` "estado": "ACEPTADA", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "estado": "ACEPTADA", `. |
| 1294 | ` } ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1295 | ` }, ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1296 | ` ) ` | Delimita la estructura de la instrucción de la línea 1279. |
| 1298 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1299 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1300 | ` resultado["data"]["actualizarEstadoSolicitud"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1299. |
| 1301 | ` ) ` | Delimita la estructura de la instrucción de la línea 1299. |
| 1303 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1304 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 1306 | ` def test_visitante_no_puede_listar(self): ` | Define la función ` test_visitante_no_puede_listar ` con los parámetros ` self `. |
| 1307 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1308 | ` query { ` | Solicita el campo GraphQL ` query ` y abre su selección de campos internos. |
| 1309 | ` solicitudesAdministrativas { ` | Solicita el campo GraphQL ` solicitudesAdministrativas ` y abre su selección de campos internos. |
| 1310 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1311 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 1312 | ` } ` | Delimita la estructura de la instrucción de la línea 1307. |
| 1313 | ` } ` | Delimita la estructura de la instrucción de la línea 1307. |
| 1314 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 1307. |
| 1316 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 1318 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 1319 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1318. |
| 1320 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1318. |
| 1321 | ` ) ` | Delimita la estructura de la instrucción de la línea 1318. |
| 1323 | ` # GraphQL puede devolver data=None ` | Comentario que describe ` GraphQL puede devolver data=None `. |
| 1324 | ` # cuando se rechaza un campo obligatorio. ` | Comentario que describe ` cuando se rechaza un campo obligatorio. `. |
| 1325 | ` datos = resultado.get("data") ` | Asigna ` resultado.get('data') ` a ` datos `. |
| 1327 | ` if datos is not None: ` | Ejecuta esta rama si se cumple ` datos is not None `. |
| 1328 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1329 | ` datos.get("solicitudesAdministrativas") ` | Invoca ` datos.get ` con los argumentos indicados. |
| 1330 | ` ) ` | Delimita la estructura de la instrucción de la línea 1328. |
| 1332 | ` def test_usuario_normal_no_puede_actualizar(self): ` | Define la función ` test_usuario_normal_no_puede_actualizar ` con los parámetros ` self `. |
| 1333 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1335 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 1336 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1335. |
| 1337 | ` mutation Cambiar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cambiar `. |
| 1338 | ` $datos: ActualizarEstadoSolicitudInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: ActualizarEstadoSolicitudInput! `. |
| 1339 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1340 | ` actualizarEstadoSolicitud(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarEstadoSolicitud ` y abre su selección de campos internos. |
| 1341 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 1342 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 1343 | ` } ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1344 | ` } ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1345 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1335. |
| 1346 | ` { ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1347 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 1348 | ` "solicitudId": self.solicitud.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "solicitudId": self.solicitud.pk, `. |
| 1349 | ` "estado": "REVISADA", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "estado": "REVISADA", `. |
| 1350 | ` } ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1351 | ` }, ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1352 | ` ) ` | Delimita la estructura de la instrucción de la línea 1335. |
| 1354 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 1356 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1357 | ` self.assertEqual(self.solicitud.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
