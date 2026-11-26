# backend/ganado/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/tests.py)

1.935 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 4 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 5 | ` import json ` | Importa ` json `. |
| 6 | ` from ganado.models import Ganado, Lote, MovimientoLote, Raza ` | Importa ` Ganado, Lote, MovimientoLote, Raza ` desde ` ganado.models `. |
| 7 | ` from ganado.services import ( ` | Importa ` ingresar_ganado_lote, trasladar_ganado_lote, retirar_ganado_lote ` desde ` ganado.services `. |
| 8 | ` ingresar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` trasladar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` retirar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 13 | ` class MovimientoLoteTests(TestCase): ` | Define la clase ` MovimientoLoteTests ` que hereda de ` TestCase `. |
| 15 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 16 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 17 | ` Prepara los datos necesarios para cada prueba. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 20 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 22 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 23 | ` username="admin_prueba", ` | Asigna o pasa ` "admin_prueba" ` al nombre ` username `. |
| 24 | ` email="admin@bovimec.test", ` | Asigna o pasa ` "admin@bovimec.test" ` al nombre ` email `. |
| 25 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 28 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 29 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 30 | ` descripcion="Raza bovina de prueba", ` | Asigna o pasa ` "Raza bovina de prueba" ` al nombre ` descripcion `. |
| 31 | ` activo=True ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 34 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 35 | ` codigo="LOTE-001", ` | Asigna o pasa ` "LOTE-001" ` al nombre ` codigo `. |
| 36 | ` nombre="Lote de prueba", ` | Asigna o pasa ` "Lote de prueba" ` al nombre ` nombre `. |
| 37 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 40 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 41 | ` codigo="BOV-001", ` | Asigna o pasa ` "BOV-001" ` al nombre ` codigo `. |
| 42 | ` nombre_identificador="Toro de prueba", ` | Asigna o pasa ` "Toro de prueba" ` al nombre ` nombre_identificador `. |
| 43 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 44 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 45 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 46 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 47 | ` publicado=False ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 50 | ` def test_ingresar_ganado_a_lote(self): ` | Define la función ` test_ingresar_ganado_a_lote ` con los parámetros ` self `. |
| 51 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 52 | ` Comprueba que el animal ingresa al lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` y que se registra su movimiento. ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 56 | ` movimiento = ingresar_ganado_lote( ` | Asigna el resultado de ` ingresar_ganado_lote ` a ` movimiento `. |
| 57 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 58 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 59 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 62 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 64 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 65 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 69 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 70 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` "INGRESO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 72 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 74 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 75 | ` movimiento.lote_destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 79 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 80 | ` movimiento.lote_origen ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 83 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 84 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 85 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 88 | ` def test_trasladar_ganado_entre_lotes(self): ` | Define la función ` test_trasladar_ganado_entre_lotes ` con los parámetros ` self `. |
| 89 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 90 | ` Verifica que un animal pueda trasladarse ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` entre dos lotes y que se conserve el historial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 92 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 94 | ` # Crear un segundo lote ` | Comentario que describe ` Crear un segundo lote `. |
| 95 | ` lote_destino = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote_destino `. |
| 96 | ` codigo="LOTE-002", ` | Asigna o pasa ` "LOTE-002" ` al nombre ` codigo `. |
| 97 | ` nombre="Lote de destino", ` | Asigna o pasa ` "Lote de destino" ` al nombre ` nombre `. |
| 98 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 101 | ` # Ingresar primero el animal al lote inicial ` | Comentario que describe ` Ingresar primero el animal al lote inicial `. |
| 102 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 103 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 104 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 105 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 108 | ` # Trasladar el animal al segundo lote ` | Comentario que describe ` Trasladar el animal al segundo lote `. |
| 109 | ` movimiento = trasladar_ganado_lote( ` | Asigna el resultado de ` trasladar_ganado_lote ` a ` movimiento `. |
| 110 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 111 | ` lote_destino_id=lote_destino.id, ` | Asigna o pasa ` lote_destino.id ` al nombre ` lote_destino_id `. |
| 112 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 115 | ` # Actualizar los datos del animal ` | Comentario que describe ` Actualizar los datos del animal `. |
| 116 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 118 | ` # Verificar el nuevo lote actual ` | Comentario que describe ` Verificar el nuevo lote actual `. |
| 119 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 120 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 121 | ` lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 124 | ` # Verificar el tipo de movimiento ` | Comentario que describe ` Verificar el tipo de movimiento `. |
| 125 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 126 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` "TRASLADO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 130 | ` # Verificar el lote anterior ` | Comentario que describe ` Verificar el lote anterior `. |
| 131 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 132 | ` movimiento.lote_origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 136 | ` # Verificar el lote de destino ` | Comentario que describe ` Verificar el lote de destino `. |
| 137 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 138 | ` movimiento.lote_destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 142 | ` # Deben existir dos movimientos: ` | Comentario que describe ` Deben existir dos movimientos: `. |
| 143 | ` # un INGRESO y un TRASLADO ` | Comentario que describe ` un INGRESO y un TRASLADO `. |
| 144 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 145 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 146 | ` 2 ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 149 | ` def test_retirar_ganado_de_lote(self): ` | Define la función ` test_retirar_ganado_de_lote ` con los parámetros ` self `. |
| 150 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 151 | ` Verifica que el animal salga de su lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` conserve su historial y mantenga su estado comercial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 153 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 155 | ` # 1. Ingresar el animal a un lote ` | Comentario que describe ` 1. Ingresar el animal a un lote `. |
| 156 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 157 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 158 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 159 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 156. |
| 162 | ` # 2. Retirar el animal del lote ` | Comentario que describe ` 2. Retirar el animal del lote `. |
| 163 | ` movimiento = retirar_ganado_lote( ` | Asigna el resultado de ` retirar_ganado_lote ` a ` movimiento `. |
| 164 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 165 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 166 | ` motivo="Salida de prueba" ` | Asigna o pasa ` "Salida de prueba" ` al nombre ` motivo `. |
| 167 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 169 | ` # 3. Actualizar los datos del animal ` | Comentario que describe ` 3. Actualizar los datos del animal `. |
| 170 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 172 | ` # 4. Verificar que el animal quedó sin lote ` | Comentario que describe ` 4. Verificar que el animal quedó sin lote `. |
| 173 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 174 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 177 | ` # 5. Verificar el tipo de movimiento ` | Comentario que describe ` 5. Verificar el tipo de movimiento `. |
| 178 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 179 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 180 | ` "SALIDA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 178. |
| 183 | ` # 6. Verificar el lote de origen ` | Comentario que describe ` 6. Verificar el lote de origen `. |
| 184 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 185 | ` movimiento.lote_origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 186 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 187 | ` ) ` | Delimita la estructura de la instrucción de la línea 184. |
| 189 | ` # 7. Verificar que no existe lote de destino ` | Comentario que describe ` 7. Verificar que no existe lote de destino `. |
| 190 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 191 | ` movimiento.lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 194 | ` # 8. Verificar el motivo registrado ` | Comentario que describe ` 8. Verificar el motivo registrado `. |
| 195 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 196 | ` movimiento.motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` "Salida de prueba" ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 200 | ` # 9. Verificar que conserva su estado comercial ` | Comentario que describe ` 9. Verificar que conserva su estado comercial `. |
| 201 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 202 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` "DISPONIBLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 204 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 206 | ` # 10. Verificar que conserva los dos movimientos ` | Comentario que describe ` 10. Verificar que conserva los dos movimientos `. |
| 207 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 208 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 209 | ` 2 ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 212 | ` def test_no_ingresar_ganado_a_lote_inactivo(self): ` | Define la función ` test_no_ingresar_ganado_a_lote_inactivo ` con los parámetros ` self `. |
| 213 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 214 | ` Verifica que un animal no pueda ingresar ` | Aporta un valor o parte de la instrucción iniciada en la línea 213. |
| 215 | ` a un lote inactivo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 213. |
| 216 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 213. |
| 218 | ` # Desactivar el lote ` | Comentario que describe ` Desactivar el lote `. |
| 219 | ` self.lote.estado = "INACTIVO" ` | Asigna ` 'INACTIVO' ` a ` self.lote.estado `. |
| 220 | ` self.lote.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 222 | ` # Intentar ingresar el animal ` | Comentario que describe ` Intentar ingresar el animal `. |
| 223 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 224 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 225 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 226 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 227 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 230 | ` # Actualizar los datos del animal ` | Comentario que describe ` Actualizar los datos del animal `. |
| 231 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 233 | ` # El animal debe continuar sin lote ` | Comentario que describe ` El animal debe continuar sin lote `. |
| 234 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 235 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 238 | ` # No debe registrarse ningún movimiento ` | Comentario que describe ` No debe registrarse ningún movimiento `. |
| 239 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 240 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 241 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 244 | ` def test_no_ingresar_ganado_vendido_a_lote(self): ` | Define la función ` test_no_ingresar_ganado_vendido_a_lote ` con los parámetros ` self `. |
| 245 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 246 | ` Verifica que un animal vendido no pueda ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 247 | ` ingresar a ningún lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 248 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 250 | ` # 1. Marcar el animal como vendido ` | Comentario que describe ` 1. Marcar el animal como vendido `. |
| 251 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 252 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 254 | ` # 2. Intentar ingresar el animal al lote ` | Comentario que describe ` 2. Intentar ingresar el animal al lote `. |
| 255 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 256 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 257 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 258 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 259 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 256. |
| 262 | ` # 3. Actualizar los datos desde PostgreSQL ` | Comentario que describe ` 3. Actualizar los datos desde PostgreSQL `. |
| 263 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 265 | ` # 4. El animal debe continuar vendido ` | Comentario que describe ` 4. El animal debe continuar vendido `. |
| 266 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 267 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 268 | ` "VENDIDO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 269 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 271 | ` # 5. El animal debe continuar sin lote ` | Comentario que describe ` 5. El animal debe continuar sin lote `. |
| 272 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 273 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 272. |
| 276 | ` # 6. No debe registrarse ningún movimiento ` | Comentario que describe ` 6. No debe registrarse ningún movimiento `. |
| 277 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 278 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 279 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 280 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 282 | ` def test_usuario_sin_permisos_no_puede_ingresar_ganado(self): ` | Define la función ` test_usuario_sin_permisos_no_puede_ingresar_ganado ` con los parámetros ` self `. |
| 283 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 284 | ` Verifica que un usuario sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 283. |
| 285 | ` no pueda ingresar ganado a un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 283. |
| 286 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 283. |
| 288 | ` # Crear un usuario sin permisos administrativos ` | Comentario que describe ` Crear un usuario sin permisos administrativos `. |
| 289 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 291 | ` usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` usuario_normal `. |
| 292 | ` username="usuario_prueba", ` | Asigna o pasa ` "usuario_prueba" ` al nombre ` username `. |
| 293 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 294 | ` ) ` | Delimita la estructura de la instrucción de la línea 291. |
| 296 | ` # Verificar que no es administrador ` | Comentario que describe ` Verificar que no es administrador `. |
| 297 | ` self.assertFalse(usuario_normal.is_staff) ` | Verifica que la condición sea falsa. |
| 299 | ` # Intentar ingresar el animal ` | Comentario que describe ` Intentar ingresar el animal `. |
| 300 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 301 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 302 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 303 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 304 | ` usuario=usuario_normal ` | Asigna o pasa ` usuario_normal ` al nombre ` usuario `. |
| 305 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 307 | ` # Actualizar los datos del animal ` | Comentario que describe ` Actualizar los datos del animal `. |
| 308 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 310 | ` # Verificar que continúa sin lote ` | Comentario que describe ` Verificar que continúa sin lote `. |
| 311 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 312 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 311. |
| 315 | ` # Verificar que no se registró un movimiento ` | Comentario que describe ` Verificar que no se registró un movimiento `. |
| 316 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 317 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 318 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 319 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 321 | ` def test_no_ingresar_dos_veces_ganado_a_lote(self): ` | Define la función ` test_no_ingresar_dos_veces_ganado_a_lote ` con los parámetros ` self `. |
| 322 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 323 | ` Verifica que un animal no pueda ingresar ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 324 | ` dos veces mientras ya pertenece a un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 325 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 327 | ` # 1. Registrar el primer ingreso ` | Comentario que describe ` 1. Registrar el primer ingreso `. |
| 328 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 329 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 330 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 331 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 332 | ` ) ` | Delimita la estructura de la instrucción de la línea 328. |
| 334 | ` # 2. Comprobar que ingresó correctamente ` | Comentario que describe ` 2. Comprobar que ingresó correctamente `. |
| 335 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 337 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 338 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 340 | ` ) ` | Delimita la estructura de la instrucción de la línea 337. |
| 342 | ` # 3. Intentar ingresar nuevamente ` | Comentario que describe ` 3. Intentar ingresar nuevamente `. |
| 343 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 344 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 345 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 346 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 347 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 348 | ` ) ` | Delimita la estructura de la instrucción de la línea 344. |
| 350 | ` # 4. Comprobar que el lote no cambió ` | Comentario que describe ` 4. Comprobar que el lote no cambió `. |
| 351 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 353 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 354 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 353. |
| 355 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 353. |
| 356 | ` ) ` | Delimita la estructura de la instrucción de la línea 353. |
| 358 | ` # 5. Solo debe existir un movimiento ` | Comentario que describe ` 5. Solo debe existir un movimiento `. |
| 359 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 360 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 361 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 359. |
| 362 | ` ) ` | Delimita la estructura de la instrucción de la línea 359. |
| 364 | ` # 6. El movimiento debe ser INGRESO ` | Comentario que describe ` 6. El movimiento debe ser INGRESO `. |
| 365 | ` movimiento = MovimientoLote.objects.first() ` | Asigna ` MovimientoLote.objects.first() ` a ` movimiento `. |
| 367 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 368 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 367. |
| 369 | ` "INGRESO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 367. |
| 370 | ` ) ` | Delimita la estructura de la instrucción de la línea 367. |
| 372 | ` def test_no_trasladar_ganado_a_lote_inactivo(self): ` | Define la función ` test_no_trasladar_ganado_a_lote_inactivo ` con los parámetros ` self `. |
| 373 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 374 | ` Verifica que un animal no pueda trasladarse ` | Aporta un valor o parte de la instrucción iniciada en la línea 373. |
| 375 | ` a un lote inactivo y conserve su ubicación. ` | Aporta un valor o parte de la instrucción iniciada en la línea 373. |
| 376 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 373. |
| 378 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 379 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 380 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 381 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 382 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 383 | ` ) ` | Delimita la estructura de la instrucción de la línea 379. |
| 385 | ` # 2. Crear un lote de destino inactivo ` | Comentario que describe ` 2. Crear un lote de destino inactivo `. |
| 386 | ` lote_inactivo = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote_inactivo `. |
| 387 | ` codigo="LOTE-002", ` | Asigna o pasa ` "LOTE-002" ` al nombre ` codigo `. |
| 388 | ` nombre="Lote inactivo de prueba", ` | Asigna o pasa ` "Lote inactivo de prueba" ` al nombre ` nombre `. |
| 389 | ` estado="INACTIVO" ` | Asigna o pasa ` "INACTIVO" ` al nombre ` estado `. |
| 390 | ` ) ` | Delimita la estructura de la instrucción de la línea 386. |
| 392 | ` # 3. Intentar trasladar el animal ` | Comentario que describe ` 3. Intentar trasladar el animal `. |
| 393 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 394 | ` trasladar_ganado_lote( ` | Invoca ` trasladar_ganado_lote ` con los argumentos indicados. |
| 395 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 396 | ` lote_destino_id=lote_inactivo.id, ` | Asigna o pasa ` lote_inactivo.id ` al nombre ` lote_destino_id `. |
| 397 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 398 | ` ) ` | Delimita la estructura de la instrucción de la línea 394. |
| 400 | ` # 4. Actualizar los datos del animal ` | Comentario que describe ` 4. Actualizar los datos del animal `. |
| 401 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 403 | ` # 5. Verificar que conserva su lote original ` | Comentario que describe ` 5. Verificar que conserva su lote original `. |
| 404 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 405 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 404. |
| 406 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 404. |
| 407 | ` ) ` | Delimita la estructura de la instrucción de la línea 404. |
| 409 | ` # 6. Verificar que solo existe el ingreso inicial ` | Comentario que describe ` 6. Verificar que solo existe el ingreso inicial `. |
| 410 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 411 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 412 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 410. |
| 413 | ` ) ` | Delimita la estructura de la instrucción de la línea 410. |
| 415 | ` # 7. Comprobar que no se registró un traslado ` | Comentario que describe ` 7. Comprobar que no se registró un traslado `. |
| 416 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 417 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 418 | ` tipo_movimiento="TRASLADO" ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 419 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 420 | ` ) ` | Delimita la estructura de la instrucción de la línea 416. |
| 422 | ` def test_no_trasladar_ganado_vendido(self): ` | Define la función ` test_no_trasladar_ganado_vendido ` con los parámetros ` self `. |
| 423 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 424 | ` Verifica que un animal vendido no pueda ` | Aporta un valor o parte de la instrucción iniciada en la línea 423. |
| 425 | ` trasladarse entre lotes. ` | Aporta un valor o parte de la instrucción iniciada en la línea 423. |
| 426 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 423. |
| 428 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 429 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 430 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 431 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 432 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 429. |
| 435 | ` # 2. Crear un segundo lote activo ` | Comentario que describe ` 2. Crear un segundo lote activo `. |
| 436 | ` lote_destino = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote_destino `. |
| 437 | ` codigo="LOTE-002", ` | Asigna o pasa ` "LOTE-002" ` al nombre ` codigo `. |
| 438 | ` nombre="Lote de destino", ` | Asigna o pasa ` "Lote de destino" ` al nombre ` nombre `. |
| 439 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 440 | ` ) ` | Delimita la estructura de la instrucción de la línea 436. |
| 442 | ` # 3. Marcar el animal como vendido ` | Comentario que describe ` 3. Marcar el animal como vendido `. |
| 443 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 444 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 446 | ` # 4. Intentar trasladar el animal vendido ` | Comentario que describe ` 4. Intentar trasladar el animal vendido `. |
| 447 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 448 | ` trasladar_ganado_lote( ` | Invoca ` trasladar_ganado_lote ` con los argumentos indicados. |
| 449 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 450 | ` lote_destino_id=lote_destino.id, ` | Asigna o pasa ` lote_destino.id ` al nombre ` lote_destino_id `. |
| 451 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 452 | ` ) ` | Delimita la estructura de la instrucción de la línea 448. |
| 454 | ` # 5. Actualizar los datos desde PostgreSQL ` | Comentario que describe ` 5. Actualizar los datos desde PostgreSQL `. |
| 455 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 457 | ` # 6. Verificar que continúa vendido ` | Comentario que describe ` 6. Verificar que continúa vendido `. |
| 458 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 459 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 458. |
| 460 | ` "VENDIDO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 458. |
| 461 | ` ) ` | Delimita la estructura de la instrucción de la línea 458. |
| 463 | ` # 7. Verificar que conserva el lote original ` | Comentario que describe ` 7. Verificar que conserva el lote original `. |
| 464 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 465 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 464. |
| 466 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 464. |
| 467 | ` ) ` | Delimita la estructura de la instrucción de la línea 464. |
| 469 | ` # 8. Verificar que no se registró un traslado ` | Comentario que describe ` 8. Verificar que no se registró un traslado `. |
| 470 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 471 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 472 | ` tipo_movimiento="TRASLADO" ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 473 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 474 | ` ) ` | Delimita la estructura de la instrucción de la línea 470. |
| 476 | ` # 9. Debe conservarse únicamente el ingreso ` | Comentario que describe ` 9. Debe conservarse únicamente el ingreso `. |
| 477 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 478 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 479 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 477. |
| 480 | ` ) ` | Delimita la estructura de la instrucción de la línea 477. |
| 482 | ` def test_usuario_sin_permisos_no_puede_trasladar_ganado(self): ` | Define la función ` test_usuario_sin_permisos_no_puede_trasladar_ganado ` con los parámetros ` self `. |
| 483 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 484 | ` Verifica que un usuario sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 483. |
| 485 | ` no pueda trasladar un animal entre lotes. ` | Aporta un valor o parte de la instrucción iniciada en la línea 483. |
| 486 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 483. |
| 488 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 489 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 490 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 491 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 492 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 493 | ` ) ` | Delimita la estructura de la instrucción de la línea 489. |
| 495 | ` # 2. Crear un lote de destino activo ` | Comentario que describe ` 2. Crear un lote de destino activo `. |
| 496 | ` lote_destino = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote_destino `. |
| 497 | ` codigo="LOTE-002", ` | Asigna o pasa ` "LOTE-002" ` al nombre ` codigo `. |
| 498 | ` nombre="Lote de destino", ` | Asigna o pasa ` "Lote de destino" ` al nombre ` nombre `. |
| 499 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 500 | ` ) ` | Delimita la estructura de la instrucción de la línea 496. |
| 502 | ` # 3. Crear un usuario sin permisos administrativos ` | Comentario que describe ` 3. Crear un usuario sin permisos administrativos `. |
| 503 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 505 | ` usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` usuario_normal `. |
| 506 | ` username="usuario_traslado", ` | Asigna o pasa ` "usuario_traslado" ` al nombre ` username `. |
| 507 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 508 | ` ) ` | Delimita la estructura de la instrucción de la línea 505. |
| 510 | ` self.assertFalse(usuario_normal.is_staff) ` | Verifica que la condición sea falsa. |
| 512 | ` # 4. Intentar realizar el traslado ` | Comentario que describe ` 4. Intentar realizar el traslado `. |
| 513 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 514 | ` trasladar_ganado_lote( ` | Invoca ` trasladar_ganado_lote ` con los argumentos indicados. |
| 515 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 516 | ` lote_destino_id=lote_destino.id, ` | Asigna o pasa ` lote_destino.id ` al nombre ` lote_destino_id `. |
| 517 | ` usuario=usuario_normal ` | Asigna o pasa ` usuario_normal ` al nombre ` usuario `. |
| 518 | ` ) ` | Delimita la estructura de la instrucción de la línea 514. |
| 520 | ` # 5. Actualizar los datos desde PostgreSQL ` | Comentario que describe ` 5. Actualizar los datos desde PostgreSQL `. |
| 521 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 523 | ` # 6. Verificar que conserva su lote inicial ` | Comentario que describe ` 6. Verificar que conserva su lote inicial `. |
| 524 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 525 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 524. |
| 526 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 524. |
| 527 | ` ) ` | Delimita la estructura de la instrucción de la línea 524. |
| 529 | ` # 7. Verificar que no se registró un traslado ` | Comentario que describe ` 7. Verificar que no se registró un traslado `. |
| 530 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 531 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 532 | ` tipo_movimiento="TRASLADO" ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 533 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 534 | ` ) ` | Delimita la estructura de la instrucción de la línea 530. |
| 536 | ` # 8. Debe conservarse únicamente el ingreso ` | Comentario que describe ` 8. Debe conservarse únicamente el ingreso `. |
| 537 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 538 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 539 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 537. |
| 540 | ` ) ` | Delimita la estructura de la instrucción de la línea 537. |
| 542 | ` def test_usuario_sin_permisos_no_puede_retirar_ganado(self): ` | Define la función ` test_usuario_sin_permisos_no_puede_retirar_ganado ` con los parámetros ` self `. |
| 543 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 544 | ` Verifica que un usuario sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 543. |
| 545 | ` no pueda retirar un animal de su lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 543. |
| 546 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 543. |
| 548 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 549 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 550 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 551 | ` lote_id=self.lote.id, ` | Asigna o pasa ` self.lote.id ` al nombre ` lote_id `. |
| 552 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 553 | ` ) ` | Delimita la estructura de la instrucción de la línea 549. |
| 555 | ` # 2. Crear un usuario sin permisos administrativos ` | Comentario que describe ` 2. Crear un usuario sin permisos administrativos `. |
| 556 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 558 | ` usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` usuario_normal `. |
| 559 | ` username="usuario_salida", ` | Asigna o pasa ` "usuario_salida" ` al nombre ` username `. |
| 560 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 561 | ` ) ` | Delimita la estructura de la instrucción de la línea 558. |
| 563 | ` self.assertFalse(usuario_normal.is_staff) ` | Verifica que la condición sea falsa. |
| 565 | ` # 3. Intentar retirar el animal sin autorización ` | Comentario que describe ` 3. Intentar retirar el animal sin autorización `. |
| 566 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 567 | ` retirar_ganado_lote( ` | Invoca ` retirar_ganado_lote ` con los argumentos indicados. |
| 568 | ` ganado_id=self.animal.id, ` | Asigna o pasa ` self.animal.id ` al nombre ` ganado_id `. |
| 569 | ` usuario=usuario_normal, ` | Asigna o pasa ` usuario_normal ` al nombre ` usuario `. |
| 570 | ` motivo="Salida no autorizada" ` | Asigna o pasa ` "Salida no autorizada" ` al nombre ` motivo `. |
| 571 | ` ) ` | Delimita la estructura de la instrucción de la línea 567. |
| 573 | ` # 4. Actualizar los datos del animal ` | Comentario que describe ` 4. Actualizar los datos del animal `. |
| 574 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 576 | ` # 5. Verificar que permanece en su lote original ` | Comentario que describe ` 5. Verificar que permanece en su lote original `. |
| 577 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 578 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 577. |
| 579 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 577. |
| 580 | ` ) ` | Delimita la estructura de la instrucción de la línea 577. |
| 582 | ` # 6. Verificar que conserva su estado comercial ` | Comentario que describe ` 6. Verificar que conserva su estado comercial `. |
| 583 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 584 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 583. |
| 585 | ` "DISPONIBLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 583. |
| 586 | ` ) ` | Delimita la estructura de la instrucción de la línea 583. |
| 588 | ` # 7. Verificar que no se registró una salida ` | Comentario que describe ` 7. Verificar que no se registró una salida `. |
| 589 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 590 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 591 | ` tipo_movimiento="SALIDA" ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 592 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 593 | ` ) ` | Delimita la estructura de la instrucción de la línea 589. |
| 595 | ` # 8. Solo debe existir el ingreso inicial ` | Comentario que describe ` 8. Solo debe existir el ingreso inicial `. |
| 596 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 597 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 598 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 599 | ` ) ` | Delimita la estructura de la instrucción de la línea 596. |
| 601 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 602 | ` # PRUEBAS DE FORMULARIOS ADMINISTRATIVOS DE BOVIMEC ` | Comentario que describe ` PRUEBAS DE FORMULARIOS ADMINISTRATIVOS DE BOVIMEC `. |
| 603 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 605 | ` class MovimientosAdminTests(TestCase): ` | Define la clase ` MovimientosAdminTests ` que hereda de ` TestCase `. |
| 607 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 608 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 610 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 611 | ` username="admin_web_prueba", ` | Asigna o pasa ` "admin_web_prueba" ` al nombre ` username `. |
| 612 | ` email="adminweb@bovimec.test", ` | Asigna o pasa ` "adminweb@bovimec.test" ` al nombre ` email `. |
| 613 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 614 | ` ) ` | Delimita la estructura de la instrucción de la línea 610. |
| 616 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 617 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 618 | ` descripcion="Raza de prueba", ` | Asigna o pasa ` "Raza de prueba" ` al nombre ` descripcion `. |
| 619 | ` activo=True ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 620 | ` ) ` | Delimita la estructura de la instrucción de la línea 616. |
| 622 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 623 | ` codigo="LOTE-WEB-001", ` | Asigna o pasa ` "LOTE-WEB-001" ` al nombre ` codigo `. |
| 624 | ` nombre="Lote de prueba web", ` | Asigna o pasa ` "Lote de prueba web" ` al nombre ` nombre `. |
| 625 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 626 | ` ) ` | Delimita la estructura de la instrucción de la línea 622. |
| 628 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 629 | ` codigo="BOV-WEB-001", ` | Asigna o pasa ` "BOV-WEB-001" ` al nombre ` codigo `. |
| 630 | ` nombre_identificador="Toro de prueba web", ` | Asigna o pasa ` "Toro de prueba web" ` al nombre ` nombre_identificador `. |
| 631 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 632 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 633 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 634 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 635 | ` publicado=False ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 636 | ` ) ` | Delimita la estructura de la instrucción de la línea 628. |
| 638 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 640 | ` def test_ingreso_desde_django_admin(self): ` | Define la función ` test_ingreso_desde_django_admin ` con los parámetros ` self `. |
| 641 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 642 | ` Comprueba que el formulario administrativo ` | Aporta un valor o parte de la instrucción iniciada en la línea 641. |
| 643 | ` registre el ingreso de un animal a un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 641. |
| 644 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 641. |
| 646 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 647 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 646. |
| 648 | ` { ` | Delimita la estructura de la instrucción de la línea 646. |
| 649 | ` "operacion": "ingreso", ` | Especifica el valor o tipo de ` operacion ` mediante ` "ingreso" `. |
| 650 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 651 | ` "lote_destino": self.lote.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` self.lote.pk `. |
| 652 | ` } ` | Delimita la estructura de la instrucción de la línea 646. |
| 653 | ` ) ` | Delimita la estructura de la instrucción de la línea 646. |
| 655 | ` # Un ingreso exitoso redirige al formulario. ` | Comentario que describe ` Un ingreso exitoso redirige al formulario. `. |
| 656 | ` self.assertEqual(respuesta.status_code, 302) ` | Verifica que ambos valores sean iguales. |
| 658 | ` # Comprobar que se actualizó el lote del animal. ` | Comentario que describe ` Comprobar que se actualizó el lote del animal. `. |
| 659 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 661 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 662 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 661. |
| 663 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 661. |
| 664 | ` ) ` | Delimita la estructura de la instrucción de la línea 661. |
| 666 | ` # Comprobar que se registró el historial. ` | Comentario que describe ` Comprobar que se registró el historial. `. |
| 667 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 668 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 669 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 667. |
| 670 | ` ) ` | Delimita la estructura de la instrucción de la línea 667. |
| 672 | ` movimiento = MovimientoLote.objects.first() ` | Asigna ` MovimientoLote.objects.first() ` a ` movimiento `. |
| 674 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 675 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 674. |
| 676 | ` "INGRESO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 674. |
| 677 | ` ) ` | Delimita la estructura de la instrucción de la línea 674. |
| 679 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 680 | ` movimiento.lote_destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 679. |
| 681 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 679. |
| 682 | ` ) ` | Delimita la estructura de la instrucción de la línea 679. |
| 684 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 685 | ` movimiento.usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 684. |
| 686 | ` self.admin ` | Aporta un valor o parte de la instrucción iniciada en la línea 684. |
| 687 | ` ) ` | Delimita la estructura de la instrucción de la línea 684. |
| 689 | ` def test_traslado_desde_django_admin(self): ` | Define la función ` test_traslado_desde_django_admin ` con los parámetros ` self `. |
| 690 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 691 | ` Verifica que el formulario administrativo ` | Aporta un valor o parte de la instrucción iniciada en la línea 690. |
| 692 | ` traslade un animal y conserve su historial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 690. |
| 693 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 690. |
| 695 | ` # 1. Crear un segundo lote activo ` | Comentario que describe ` 1. Crear un segundo lote activo `. |
| 696 | ` lote_destino = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote_destino `. |
| 697 | ` codigo="LOTE-WEB-002", ` | Asigna o pasa ` "LOTE-WEB-002" ` al nombre ` codigo `. |
| 698 | ` nombre="Lote de destino web", ` | Asigna o pasa ` "Lote de destino web" ` al nombre ` nombre `. |
| 699 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 700 | ` ) ` | Delimita la estructura de la instrucción de la línea 696. |
| 702 | ` # 2. Ingresar el animal al primer lote ` | Comentario que describe ` 2. Ingresar el animal al primer lote `. |
| 703 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 704 | ` ganado_id=self.animal.pk, ` | Asigna o pasa ` self.animal.pk ` al nombre ` ganado_id `. |
| 705 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 706 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 707 | ` ) ` | Delimita la estructura de la instrucción de la línea 703. |
| 709 | ` # 3. Enviar el formulario de traslado ` | Comentario que describe ` 3. Enviar el formulario de traslado `. |
| 710 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 711 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 710. |
| 712 | ` { ` | Delimita la estructura de la instrucción de la línea 710. |
| 713 | ` "operacion": "traslado", ` | Especifica el valor o tipo de ` operacion ` mediante ` "traslado" `. |
| 714 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 715 | ` "lote_destino": lote_destino.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` lote_destino.pk `. |
| 716 | ` } ` | Delimita la estructura de la instrucción de la línea 710. |
| 717 | ` ) ` | Delimita la estructura de la instrucción de la línea 710. |
| 719 | ` # 4. Verificar la redirección ` | Comentario que describe ` 4. Verificar la redirección `. |
| 720 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 721 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 720. |
| 722 | ` 302 ` | Aporta un valor o parte de la instrucción iniciada en la línea 720. |
| 723 | ` ) ` | Delimita la estructura de la instrucción de la línea 720. |
| 725 | ` # 5. Actualizar la información del animal ` | Comentario que describe ` 5. Actualizar la información del animal `. |
| 726 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 728 | ` # 6. Verificar el nuevo lote ` | Comentario que describe ` 6. Verificar el nuevo lote `. |
| 729 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 730 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 729. |
| 731 | ` lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 729. |
| 732 | ` ) ` | Delimita la estructura de la instrucción de la línea 729. |
| 734 | ` # 7. Verificar que existen dos movimientos ` | Comentario que describe ` 7. Verificar que existen dos movimientos `. |
| 735 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 736 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 737 | ` 2 ` | Aporta un valor o parte de la instrucción iniciada en la línea 735. |
| 738 | ` ) ` | Delimita la estructura de la instrucción de la línea 735. |
| 740 | ` # 8. Consultar el traslado registrado ` | Comentario que describe ` 8. Consultar el traslado registrado `. |
| 741 | ` movimiento = MovimientoLote.objects.get( ` | Asigna el resultado de ` MovimientoLote.objects.get ` a ` movimiento `. |
| 742 | ` tipo_movimiento="TRASLADO" ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 743 | ` ) ` | Delimita la estructura de la instrucción de la línea 741. |
| 745 | ` # 9. Comprobar origen y destino ` | Comentario que describe ` 9. Comprobar origen y destino `. |
| 746 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 747 | ` movimiento.lote_origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 746. |
| 748 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 746. |
| 749 | ` ) ` | Delimita la estructura de la instrucción de la línea 746. |
| 751 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 752 | ` movimiento.lote_destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 751. |
| 753 | ` lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 751. |
| 754 | ` ) ` | Delimita la estructura de la instrucción de la línea 751. |
| 756 | ` # 10. Verificar el usuario responsable ` | Comentario que describe ` 10. Verificar el usuario responsable `. |
| 757 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 758 | ` movimiento.usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 757. |
| 759 | ` self.admin ` | Aporta un valor o parte de la instrucción iniciada en la línea 757. |
| 760 | ` ) ` | Delimita la estructura de la instrucción de la línea 757. |
| 762 | ` def test_salida_desde_django_admin(self): ` | Define la función ` test_salida_desde_django_admin ` con los parámetros ` self `. |
| 763 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 764 | ` Verifica que el administrador pueda retirar ` | Aporta un valor o parte de la instrucción iniciada en la línea 763. |
| 765 | ` un animal de su lote y conservar el historial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 763. |
| 766 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 763. |
| 768 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 769 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 770 | ` ganado_id=self.animal.pk, ` | Asigna o pasa ` self.animal.pk ` al nombre ` ganado_id `. |
| 771 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 772 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 773 | ` ) ` | Delimita la estructura de la instrucción de la línea 769. |
| 775 | ` # 2. Enviar el formulario de salida ` | Comentario que describe ` 2. Enviar el formulario de salida `. |
| 776 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 777 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 776. |
| 778 | ` { ` | Delimita la estructura de la instrucción de la línea 776. |
| 779 | ` "operacion": "salida", ` | Especifica el valor o tipo de ` operacion ` mediante ` "salida" `. |
| 780 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 781 | ` "motivo": "Salida de prueba automatizada", ` | Especifica el valor o tipo de ` motivo ` mediante ` "Salida de prueba automatizada" `. |
| 782 | ` } ` | Delimita la estructura de la instrucción de la línea 776. |
| 783 | ` ) ` | Delimita la estructura de la instrucción de la línea 776. |
| 785 | ` # 3. Verificar que Django redirige correctamente ` | Comentario que describe ` 3. Verificar que Django redirige correctamente `. |
| 786 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 787 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 786. |
| 788 | ` 302 ` | Aporta un valor o parte de la instrucción iniciada en la línea 786. |
| 789 | ` ) ` | Delimita la estructura de la instrucción de la línea 786. |
| 791 | ` # 4. Actualizar los datos del animal ` | Comentario que describe ` 4. Actualizar los datos del animal `. |
| 792 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 794 | ` # 5. Verificar que quedó sin lote ` | Comentario que describe ` 5. Verificar que quedó sin lote `. |
| 795 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 796 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 797 | ` ) ` | Delimita la estructura de la instrucción de la línea 795. |
| 799 | ` # 6. Verificar que conserva su estado comercial ` | Comentario que describe ` 6. Verificar que conserva su estado comercial `. |
| 800 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 801 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 800. |
| 802 | ` "DISPONIBLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 800. |
| 803 | ` ) ` | Delimita la estructura de la instrucción de la línea 800. |
| 805 | ` # 7. Comprobar que existen dos movimientos ` | Comentario que describe ` 7. Comprobar que existen dos movimientos `. |
| 806 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 807 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 808 | ` 2 ` | Aporta un valor o parte de la instrucción iniciada en la línea 806. |
| 809 | ` ) ` | Delimita la estructura de la instrucción de la línea 806. |
| 811 | ` # 8. Consultar el movimiento de salida ` | Comentario que describe ` 8. Consultar el movimiento de salida `. |
| 812 | ` movimiento = MovimientoLote.objects.get( ` | Asigna el resultado de ` MovimientoLote.objects.get ` a ` movimiento `. |
| 813 | ` tipo_movimiento="SALIDA" ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 814 | ` ) ` | Delimita la estructura de la instrucción de la línea 812. |
| 816 | ` # 9. Verificar el lote de origen ` | Comentario que describe ` 9. Verificar el lote de origen `. |
| 817 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 818 | ` movimiento.lote_origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 817. |
| 819 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 817. |
| 820 | ` ) ` | Delimita la estructura de la instrucción de la línea 817. |
| 822 | ` # 10. Verificar que no hay lote de destino ` | Comentario que describe ` 10. Verificar que no hay lote de destino `. |
| 823 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 824 | ` movimiento.lote_destino ` | Aporta un valor o parte de la instrucción iniciada en la línea 823. |
| 825 | ` ) ` | Delimita la estructura de la instrucción de la línea 823. |
| 827 | ` # 11. Verificar el motivo ` | Comentario que describe ` 11. Verificar el motivo `. |
| 828 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 829 | ` movimiento.motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 828. |
| 830 | ` "Salida de prueba automatizada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 828. |
| 831 | ` ) ` | Delimita la estructura de la instrucción de la línea 828. |
| 833 | ` # 12. Verificar el usuario responsable ` | Comentario que describe ` 12. Verificar el usuario responsable `. |
| 834 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 835 | ` movimiento.usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 834. |
| 836 | ` self.admin ` | Aporta un valor o parte de la instrucción iniciada en la línea 834. |
| 837 | ` ) ` | Delimita la estructura de la instrucción de la línea 834. |
| 839 | ` def test_usuario_anonimo_no_puede_ingresar_ganado(self): ` | Define la función ` test_usuario_anonimo_no_puede_ingresar_ganado ` con los parámetros ` self `. |
| 840 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 841 | ` Verifica que un usuario sin iniciar sesión ` | Aporta un valor o parte de la instrucción iniciada en la línea 840. |
| 842 | ` no pueda registrar ingresos desde Django Admin. ` | Aporta un valor o parte de la instrucción iniciada en la línea 840. |
| 843 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 840. |
| 845 | ` # Cerrar la sesión administrativa de prueba ` | Comentario que describe ` Cerrar la sesión administrativa de prueba `. |
| 846 | ` self.client.logout() ` | Invoca ` self.client.logout ` con los argumentos indicados. |
| 848 | ` # Intentar registrar un ingreso ` | Comentario que describe ` Intentar registrar un ingreso `. |
| 849 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 850 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 849. |
| 851 | ` { ` | Delimita la estructura de la instrucción de la línea 849. |
| 852 | ` "operacion": "ingreso", ` | Especifica el valor o tipo de ` operacion ` mediante ` "ingreso" `. |
| 853 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 854 | ` "lote_destino": self.lote.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` self.lote.pk `. |
| 855 | ` } ` | Delimita la estructura de la instrucción de la línea 849. |
| 856 | ` ) ` | Delimita la estructura de la instrucción de la línea 849. |
| 858 | ` # Django debe redirigir al inicio de sesión ` | Comentario que describe ` Django debe redirigir al inicio de sesión `. |
| 859 | ` self.assertEqual(respuesta.status_code, 302) ` | Verifica que ambos valores sean iguales. |
| 861 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 862 | ` "/admin/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 861. |
| 863 | ` respuesta.url ` | Aporta un valor o parte de la instrucción iniciada en la línea 861. |
| 864 | ` ) ` | Delimita la estructura de la instrucción de la línea 861. |
| 866 | ` # El animal debe permanecer sin lote ` | Comentario que describe ` El animal debe permanecer sin lote `. |
| 867 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 869 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 870 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 869. |
| 871 | ` ) ` | Delimita la estructura de la instrucción de la línea 869. |
| 873 | ` # No debe registrarse ningún movimiento ` | Comentario que describe ` No debe registrarse ningún movimiento `. |
| 874 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 875 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 876 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 874. |
| 877 | ` ) ` | Delimita la estructura de la instrucción de la línea 874. |
| 879 | ` def test_usuario_normal_no_puede_ingresar_desde_admin(self): ` | Define la función ` test_usuario_normal_no_puede_ingresar_desde_admin ` con los parámetros ` self `. |
| 880 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 881 | ` Comprueba que un usuario autenticado sin permisos ` | Aporta un valor o parte de la instrucción iniciada en la línea 880. |
| 882 | ` administrativos no pueda registrar movimientos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 880. |
| 883 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 880. |
| 885 | ` # Crear usuario sin permisos administrativos ` | Comentario que describe ` Crear usuario sin permisos administrativos `. |
| 886 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 888 | ` usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` usuario_normal `. |
| 889 | ` username="usuario_web_normal", ` | Asigna o pasa ` "usuario_web_normal" ` al nombre ` username `. |
| 890 | ` password = [valor omitido] ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 891 | ` ) ` | Delimita la estructura de la instrucción de la línea 888. |
| 893 | ` # Verificar que no es administrador ` | Comentario que describe ` Verificar que no es administrador `. |
| 894 | ` self.assertFalse(usuario_normal.is_staff) ` | Verifica que la condición sea falsa. |
| 896 | ` # Iniciar sesión como usuario normal ` | Comentario que describe ` Iniciar sesión como usuario normal `. |
| 897 | ` self.client.force_login(usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 899 | ` # Intentar registrar el ingreso de un animal ` | Comentario que describe ` Intentar registrar el ingreso de un animal `. |
| 900 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 901 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 900. |
| 902 | ` { ` | Delimita la estructura de la instrucción de la línea 900. |
| 903 | ` "operacion": "ingreso", ` | Especifica el valor o tipo de ` operacion ` mediante ` "ingreso" `. |
| 904 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 905 | ` "lote_destino": self.lote.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` self.lote.pk `. |
| 906 | ` } ` | Delimita la estructura de la instrucción de la línea 900. |
| 907 | ` ) ` | Delimita la estructura de la instrucción de la línea 900. |
| 909 | ` # Django Admin debe rechazar el acceso ` | Comentario que describe ` Django Admin debe rechazar el acceso `. |
| 910 | ` # y redirigir al formulario de inicio de sesión ` | Comentario que describe ` y redirigir al formulario de inicio de sesión `. |
| 911 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 912 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 911. |
| 913 | ` 302 ` | Aporta un valor o parte de la instrucción iniciada en la línea 911. |
| 914 | ` ) ` | Delimita la estructura de la instrucción de la línea 911. |
| 916 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 917 | ` "/admin/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 916. |
| 918 | ` respuesta.url ` | Aporta un valor o parte de la instrucción iniciada en la línea 916. |
| 919 | ` ) ` | Delimita la estructura de la instrucción de la línea 916. |
| 921 | ` # Comprobar que el animal sigue sin lote ` | Comentario que describe ` Comprobar que el animal sigue sin lote `. |
| 922 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 924 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 925 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 924. |
| 926 | ` ) ` | Delimita la estructura de la instrucción de la línea 924. |
| 928 | ` # No debe haberse creado ningún movimiento ` | Comentario que describe ` No debe haberse creado ningún movimiento `. |
| 929 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 930 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 931 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 929. |
| 932 | ` ) ` | Delimita la estructura de la instrucción de la línea 929. |
| 934 | ` def test_staff_sin_permiso_cambio_no_puede_ingresar(self): ` | Define la función ` test_staff_sin_permiso_cambio_no_puede_ingresar ` con los parámetros ` self `. |
| 935 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 936 | ` Comprueba que un usuario staff sin permiso ` | Aporta un valor o parte de la instrucción iniciada en la línea 935. |
| 937 | ` de modificación de Ganado no pueda ingresar ` | Aporta un valor o parte de la instrucción iniciada en la línea 935. |
| 938 | ` animales desde Django Admin. ` | Aporta un valor o parte de la instrucción iniciada en la línea 935. |
| 939 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 935. |
| 941 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 943 | ` # Crear usuario que puede acceder a Django Admin ` | Comentario que describe ` Crear usuario que puede acceder a Django Admin `. |
| 944 | ` usuario_staff = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` usuario_staff `. |
| 945 | ` username="staff_sin_permiso", ` | Asigna o pasa ` "staff_sin_permiso" ` al nombre ` username `. |
| 946 | ` password = [valor omitido], ` | Asigna o pasa ` "PruebaSegura2026!" ` al nombre ` password `. |
| 947 | ` is_staff=True, ` | Asigna o pasa ` True ` al nombre ` is_staff `. |
| 948 | ` is_active=True, ` | Asigna o pasa ` True ` al nombre ` is_active `. |
| 949 | ` ) ` | Delimita la estructura de la instrucción de la línea 944. |
| 951 | ` # Verificar que no tiene permiso de modificación ` | Comentario que describe ` Verificar que no tiene permiso de modificación `. |
| 952 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 953 | ` usuario_staff.has_perm("ganado.change_ganado") ` | Invoca ` usuario_staff.has_perm ` con los argumentos indicados. |
| 954 | ` ) ` | Delimita la estructura de la instrucción de la línea 952. |
| 956 | ` # Iniciar sesión con este usuario ` | Comentario que describe ` Iniciar sesión con este usuario `. |
| 957 | ` self.client.force_login(usuario_staff) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 959 | ` # Intentar registrar un ingreso ` | Comentario que describe ` Intentar registrar un ingreso `. |
| 960 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 961 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 960. |
| 962 | ` { ` | Delimita la estructura de la instrucción de la línea 960. |
| 963 | ` "operacion": "ingreso", ` | Especifica el valor o tipo de ` operacion ` mediante ` "ingreso" `. |
| 964 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 965 | ` "lote_destino": self.lote.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` self.lote.pk `. |
| 966 | ` }, ` | Delimita la estructura de la instrucción de la línea 960. |
| 967 | ` ) ` | Delimita la estructura de la instrucción de la línea 960. |
| 969 | ` # Debe rechazar la operación ` | Comentario que describe ` Debe rechazar la operación `. |
| 970 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 971 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 970. |
| 972 | ` 403 ` | Aporta un valor o parte de la instrucción iniciada en la línea 970. |
| 973 | ` ) ` | Delimita la estructura de la instrucción de la línea 970. |
| 975 | ` # El animal debe permanecer sin lote ` | Comentario que describe ` El animal debe permanecer sin lote `. |
| 976 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 978 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 979 | ` self.animal.lote_actual ` | Aporta un valor o parte de la instrucción iniciada en la línea 978. |
| 980 | ` ) ` | Delimita la estructura de la instrucción de la línea 978. |
| 982 | ` # No debe registrarse ningún movimiento ` | Comentario que describe ` No debe registrarse ningún movimiento `. |
| 983 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 984 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 985 | ` 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 983. |
| 986 | ` ) ` | Delimita la estructura de la instrucción de la línea 983. |
| 988 | ` def test_admin_rechaza_traslado_al_mismo_lote(self): ` | Define la función ` test_admin_rechaza_traslado_al_mismo_lote ` con los parámetros ` self `. |
| 989 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 990 | ` Comprueba que Django Admin rechace trasladar ` | Aporta un valor o parte de la instrucción iniciada en la línea 989. |
| 991 | ` un animal al lote donde ya se encuentra. ` | Aporta un valor o parte de la instrucción iniciada en la línea 989. |
| 992 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 989. |
| 994 | ` # Ingresar el animal al lote inicial ` | Comentario que describe ` Ingresar el animal al lote inicial `. |
| 995 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 996 | ` ganado_id=self.animal.pk, ` | Asigna o pasa ` self.animal.pk ` al nombre ` ganado_id `. |
| 997 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 998 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 999 | ` ) ` | Delimita la estructura de la instrucción de la línea 995. |
| 1001 | ` # Intentar trasladarlo al mismo lote desde Admin ` | Comentario que describe ` Intentar trasladarlo al mismo lote desde Admin `. |
| 1002 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 1003 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1002. |
| 1004 | ` { ` | Delimita la estructura de la instrucción de la línea 1002. |
| 1005 | ` "operacion": "traslado", ` | Especifica el valor o tipo de ` operacion ` mediante ` "traslado" `. |
| 1006 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 1007 | ` "lote_destino": self.lote.pk, ` | Especifica el valor o tipo de ` lote_destino ` mediante ` self.lote.pk `. |
| 1008 | ` } ` | Delimita la estructura de la instrucción de la línea 1002. |
| 1009 | ` ) ` | Delimita la estructura de la instrucción de la línea 1002. |
| 1011 | ` # El formulario debe mostrarse con errores ` | Comentario que describe ` El formulario debe mostrarse con errores `. |
| 1012 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1013 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1012. |
| 1014 | ` 200 ` | Aporta un valor o parte de la instrucción iniciada en la línea 1012. |
| 1015 | ` ) ` | Delimita la estructura de la instrucción de la línea 1012. |
| 1017 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1018 | ` respuesta.context["formulario_traslado"].is_valid() ` | Invoca ` .is_valid ` con los argumentos indicados. |
| 1019 | ` ) ` | Delimita la estructura de la instrucción de la línea 1017. |
| 1021 | ` # Comprobar el mensaje de validación ` | Comentario que describe ` Comprobar el mensaje de validación `. |
| 1022 | ` self.assertContains( ` | Invoca ` self.assertContains ` con los argumentos indicados. |
| 1023 | ` respuesta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1022. |
| 1024 | ` "El animal ya pertenece al lote seleccionado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 1022. |
| 1025 | ` ) ` | Delimita la estructura de la instrucción de la línea 1022. |
| 1027 | ` # Verificar que el animal conserva su lote ` | Comentario que describe ` Verificar que el animal conserva su lote `. |
| 1028 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1030 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1031 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1030. |
| 1032 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 1030. |
| 1033 | ` ) ` | Delimita la estructura de la instrucción de la línea 1030. |
| 1035 | ` # No debe existir ningún traslado ` | Comentario que describe ` No debe existir ningún traslado `. |
| 1036 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1037 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 1038 | ` tipo_movimiento="TRASLADO" ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 1039 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 1040 | ` ) ` | Delimita la estructura de la instrucción de la línea 1036. |
| 1042 | ` # Debe conservarse únicamente el ingreso ` | Comentario que describe ` Debe conservarse únicamente el ingreso `. |
| 1043 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1044 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1045 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 1043. |
| 1046 | ` ) ` | Delimita la estructura de la instrucción de la línea 1043. |
| 1048 | ` def test_admin_rechaza_salida_sin_motivo(self): ` | Define la función ` test_admin_rechaza_salida_sin_motivo ` con los parámetros ` self `. |
| 1049 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1050 | ` Comprueba que Django Admin rechace una salida ` | Aporta un valor o parte de la instrucción iniciada en la línea 1049. |
| 1051 | ` cuando no se especifica el motivo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1049. |
| 1052 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1049. |
| 1054 | ` # 1. Ingresar el animal al lote inicial ` | Comentario que describe ` 1. Ingresar el animal al lote inicial `. |
| 1055 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 1056 | ` ganado_id=self.animal.pk, ` | Asigna o pasa ` self.animal.pk ` al nombre ` ganado_id `. |
| 1057 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 1058 | ` usuario=self.admin ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 1059 | ` ) ` | Delimita la estructura de la instrucción de la línea 1055. |
| 1061 | ` # 2. Intentar registrar una salida sin motivo ` | Comentario que describe ` 2. Intentar registrar una salida sin motivo `. |
| 1062 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 1063 | ` "/admin/ganado/ganado/movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1062. |
| 1064 | ` { ` | Delimita la estructura de la instrucción de la línea 1062. |
| 1065 | ` "operacion": "salida", ` | Especifica el valor o tipo de ` operacion ` mediante ` "salida" `. |
| 1066 | ` "ganado": self.animal.pk, ` | Especifica el valor o tipo de ` ganado ` mediante ` self.animal.pk `. |
| 1067 | ` "motivo": "", ` | Especifica el valor o tipo de ` motivo ` mediante ` "" `. |
| 1068 | ` } ` | Delimita la estructura de la instrucción de la línea 1062. |
| 1069 | ` ) ` | Delimita la estructura de la instrucción de la línea 1062. |
| 1071 | ` # 3. Django debe mostrar el formulario con errores ` | Comentario que describe ` 3. Django debe mostrar el formulario con errores `. |
| 1072 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1073 | ` respuesta.status_code, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1072. |
| 1074 | ` 200 ` | Aporta un valor o parte de la instrucción iniciada en la línea 1072. |
| 1075 | ` ) ` | Delimita la estructura de la instrucción de la línea 1072. |
| 1077 | ` # 4. Verificar que el campo motivo sea obligatorio ` | Comentario que describe ` 4. Verificar que el campo motivo sea obligatorio `. |
| 1078 | ` formulario = respuesta.context["formulario_salida"] ` | Asigna ` respuesta.context['formulario_salida'] ` a ` formulario `. |
| 1080 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1081 | ` formulario.is_valid() ` | Invoca ` formulario.is_valid ` con los argumentos indicados. |
| 1082 | ` ) ` | Delimita la estructura de la instrucción de la línea 1080. |
| 1084 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 1085 | ` "motivo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1084. |
| 1086 | ` formulario.errors ` | Aporta un valor o parte de la instrucción iniciada en la línea 1084. |
| 1087 | ` ) ` | Delimita la estructura de la instrucción de la línea 1084. |
| 1089 | ` # 5. Actualizar los datos del animal ` | Comentario que describe ` 5. Actualizar los datos del animal `. |
| 1090 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1092 | ` # 6. El animal debe continuar en su lote original ` | Comentario que describe ` 6. El animal debe continuar en su lote original `. |
| 1093 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1094 | ` self.animal.lote_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1093. |
| 1095 | ` self.lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 1093. |
| 1096 | ` ) ` | Delimita la estructura de la instrucción de la línea 1093. |
| 1098 | ` # 7. Su estado comercial no debe modificarse ` | Comentario que describe ` 7. Su estado comercial no debe modificarse `. |
| 1099 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1100 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1099. |
| 1101 | ` "DISPONIBLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 1099. |
| 1102 | ` ) ` | Delimita la estructura de la instrucción de la línea 1099. |
| 1104 | ` # 8. No debe registrarse ningún movimiento de salida ` | Comentario que describe ` 8. No debe registrarse ningún movimiento de salida `. |
| 1105 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1106 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 1107 | ` tipo_movimiento="SALIDA" ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 1108 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 1109 | ` ) ` | Delimita la estructura de la instrucción de la línea 1105. |
| 1111 | ` # 9. Solo debe conservarse el ingreso inicial ` | Comentario que describe ` 9. Solo debe conservarse el ingreso inicial `. |
| 1112 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1113 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1114 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 1112. |
| 1115 | ` ) ` | Delimita la estructura de la instrucción de la línea 1112. |
| 1116 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 1117 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 1119 | ` from config.schema import schema ` | Importa ` schema ` desde ` config.schema `. |
| 1120 | ` from ganado.models import Raza, Ganado ` | Importa ` Raza, Ganado ` desde ` ganado.models `. |
| 1123 | ` class CatalogoGraphQLTests(TestCase): ` | Define la clase ` CatalogoGraphQLTests ` que hereda de ` TestCase `. |
| 1125 | ` def test_catalogo_oculta_ganado_vendido_y_no_publicado(self): ` | Define la función ` test_catalogo_oculta_ganado_vendido_y_no_publicado ` con los parámetros ` self `. |
| 1126 | ` raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` raza `. |
| 1127 | ` nombre="Raza catalogo prueba", ` | Asigna o pasa ` "Raza catalogo prueba" ` al nombre ` nombre `. |
| 1128 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 1129 | ` ) ` | Delimita la estructura de la instrucción de la línea 1126. |
| 1131 | ` datos_base = { ` | Asigna ` {'raza': raza, 'sexo': 'MACHO', 'precio': '8500.00'} ` a ` datos_base `. |
| 1132 | ` "raza": raza, ` | Especifica el valor o tipo de ` raza ` mediante ` raza `. |
| 1133 | ` "sexo": "MACHO", ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" `. |
| 1134 | ` "precio": "8500.00", ` | Especifica el valor o tipo de ` precio ` mediante ` "8500.00" `. |
| 1135 | ` } ` | Delimita la estructura de la instrucción de la línea 1131. |
| 1137 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1138 | ` codigo="CAT-001", ` | Asigna o pasa ` "CAT-001" ` al nombre ` codigo `. |
| 1139 | ` nombre_identificador="Animal publicado", ` | Asigna o pasa ` "Animal publicado" ` al nombre ` nombre_identificador `. |
| 1140 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 1141 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 1142 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1137. |
| 1143 | ` ) ` | Delimita la estructura de la instrucción de la línea 1137. |
| 1145 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1146 | ` codigo="CAT-002", ` | Asigna o pasa ` "CAT-002" ` al nombre ` codigo `. |
| 1147 | ` nombre_identificador="Animal vendido", ` | Asigna o pasa ` "Animal vendido" ` al nombre ` nombre_identificador `. |
| 1148 | ` estado="VENDIDO", ` | Asigna o pasa ` "VENDIDO" ` al nombre ` estado `. |
| 1149 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 1150 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1145. |
| 1151 | ` ) ` | Delimita la estructura de la instrucción de la línea 1145. |
| 1153 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1154 | ` codigo="CAT-003", ` | Asigna o pasa ` "CAT-003" ` al nombre ` codigo `. |
| 1155 | ` nombre_identificador="Animal no publicado", ` | Asigna o pasa ` "Animal no publicado" ` al nombre ` nombre_identificador `. |
| 1156 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 1157 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 1158 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1153. |
| 1159 | ` ) ` | Delimita la estructura de la instrucción de la línea 1153. |
| 1161 | ` resultado = schema.execute_sync( ` | Asigna el resultado de ` schema.execute_sync ` a ` resultado `. |
| 1162 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1161. |
| 1163 | ` { ` | Delimita la estructura de la instrucción de la línea 1161. |
| 1164 | ` ganadoDisponible { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1161. |
| 1165 | ` codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 1161. |
| 1166 | ` } ` | Delimita la estructura de la instrucción de la línea 1161. |
| 1167 | ` } ` | Delimita la estructura de la instrucción de la línea 1161. |
| 1168 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1161. |
| 1169 | ` ) ` | Delimita la estructura de la instrucción de la línea 1161. |
| 1171 | ` self.assertIsNone(resultado.errors) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1173 | ` codigos = [ ` | Asigna ` [animal['codigo'] for animal in resultado.data['ganadoDisponible']] ` a ` codigos `. |
| 1174 | ` animal["codigo"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1173. |
| 1175 | ` for animal in resultado.data["ganadoDisponible"] ` | Recorre los elementos según ` animal in resultado.data["ganadoDisponible"] `. |
| 1176 | ` ] ` | Delimita la estructura de la instrucción de la línea 1173. |
| 1178 | ` self.assertEqual(codigos, ["CAT-001"]) ` | Verifica que ambos valores sean iguales. |
| 1180 | ` def test_detalle_ganado_oculta_animales_no_publicados_y_vendidos(self): ` | Define la función ` test_detalle_ganado_oculta_animales_no_publicados_y_vendidos ` con los parámetros ` self `. |
| 1181 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1182 | ` Verifica que detalleGanado solamente devuelva ` | Aporta un valor o parte de la instrucción iniciada en la línea 1181. |
| 1183 | ` animales disponibles y publicados. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1181. |
| 1184 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1181. |
| 1186 | ` raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` raza `. |
| 1187 | ` nombre="Raza detalle GraphQL", ` | Asigna o pasa ` "Raza detalle GraphQL" ` al nombre ` nombre `. |
| 1188 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 1189 | ` ) ` | Delimita la estructura de la instrucción de la línea 1186. |
| 1191 | ` datos_base = { ` | Asigna ` {'raza': raza, 'sexo': 'MACHO', 'precio': '8500.00'} ` a ` datos_base `. |
| 1192 | ` "raza": raza, ` | Especifica el valor o tipo de ` raza ` mediante ` raza `. |
| 1193 | ` "sexo": "MACHO", ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" `. |
| 1194 | ` "precio": "8500.00", ` | Especifica el valor o tipo de ` precio ` mediante ` "8500.00" `. |
| 1195 | ` } ` | Delimita la estructura de la instrucción de la línea 1191. |
| 1197 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1198 | ` codigo="DET-001", ` | Asigna o pasa ` "DET-001" ` al nombre ` codigo `. |
| 1199 | ` nombre_identificador="Animal visible", ` | Asigna o pasa ` "Animal visible" ` al nombre ` nombre_identificador `. |
| 1200 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 1201 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 1202 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1197. |
| 1203 | ` ) ` | Delimita la estructura de la instrucción de la línea 1197. |
| 1205 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1206 | ` codigo="DET-002", ` | Asigna o pasa ` "DET-002" ` al nombre ` codigo `. |
| 1207 | ` nombre_identificador="Animal vendido", ` | Asigna o pasa ` "Animal vendido" ` al nombre ` nombre_identificador `. |
| 1208 | ` estado="VENDIDO", ` | Asigna o pasa ` "VENDIDO" ` al nombre ` estado `. |
| 1209 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 1210 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1205. |
| 1211 | ` ) ` | Delimita la estructura de la instrucción de la línea 1205. |
| 1213 | ` Ganado.objects.create( ` | Crea una instancia con los valores indicados. |
| 1214 | ` codigo="DET-003", ` | Asigna o pasa ` "DET-003" ` al nombre ` codigo `. |
| 1215 | ` nombre_identificador="Animal no publicado", ` | Asigna o pasa ` "Animal no publicado" ` al nombre ` nombre_identificador `. |
| 1216 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 1217 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 1218 | ` **datos_base, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1213. |
| 1219 | ` ) ` | Delimita la estructura de la instrucción de la línea 1213. |
| 1221 | ` for codigo, debe_aparecer in [ ` | Recorre ` [('DET-001', True), ('DET-002', False), ('DET-003', False)] ` y asigna cada elemento a ` (codigo, debe_aparecer) `. |
| 1222 | ` ("DET-001", True), ` | Aporta un valor o parte de la instrucción iniciada en la línea 1221. |
| 1223 | ` ("DET-002", False), ` | Aporta un valor o parte de la instrucción iniciada en la línea 1221. |
| 1224 | ` ("DET-003", False), ` | Aporta un valor o parte de la instrucción iniciada en la línea 1221. |
| 1225 | ` ]: ` | Delimita la estructura de la instrucción de la línea 1221. |
| 1226 | ` with self.subTest(codigo=codigo): ` | Ejecuta el bloque bajo el contexto de ` self.subTest(codigo=codigo) `. |
| 1227 | ` resultado = schema.execute_sync( ` | Asigna el resultado de ` schema.execute_sync ` a ` resultado `. |
| 1228 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1227. |
| 1229 | ` query ConsultarGanado($codigo: String!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConsultarGanado `. |
| 1230 | ` detalleGanado(codigo: $codigo) { ` | Solicita el campo GraphQL ` detalleGanado ` y abre su selección de campos internos. |
| 1231 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 1232 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 1233 | ` } ` | Delimita la estructura de la instrucción de la línea 1227. |
| 1234 | ` } ` | Delimita la estructura de la instrucción de la línea 1227. |
| 1235 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1227. |
| 1236 | ` variable_values={"codigo": codigo}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` variable_values={"codigo": codigo}, `. |
| 1237 | ` ) ` | Delimita la estructura de la instrucción de la línea 1227. |
| 1239 | ` self.assertIsNone(resultado.errors) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1241 | ` detalle = resultado.data["detalleGanado"] ` | Asigna ` resultado.data['detalleGanado'] ` a ` detalle `. |
| 1243 | ` if debe_aparecer: ` | Ejecuta esta rama si se cumple ` debe_aparecer `. |
| 1244 | ` self.assertIsNotNone(detalle) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 1245 | ` self.assertEqual(detalle["codigo"], codigo) ` | Verifica que ambos valores sean iguales. |
| 1246 | ` else: ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` else: `. |
| 1247 | ` self.assertIsNone(detalle) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1249 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 1251 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1252 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 1253 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 1255 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 1256 | ` from ganado.services import registrar_ganado ` | Importa ` registrar_ganado ` desde ` ganado.services `. |
| 1259 | ` class RegistroGanadoTests(TestCase): ` | Define la clase ` RegistroGanadoTests ` que hereda de ` TestCase `. |
| 1260 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1261 | ` Pruebas automatizadas del registro de ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1260. |
| 1262 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1260. |
| 1264 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1265 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 1267 | ` self.administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` self.administrador `. |
| 1268 | ` username="admin_registro_ganado", ` | Asigna o pasa ` "admin_registro_ganado" ` al nombre ` username `. |
| 1269 | ` email="admin_registro@example.com", ` | Asigna o pasa ` "admin_registro@example.com" ` al nombre ` email `. |
| 1270 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1271 | ` ) ` | Delimita la estructura de la instrucción de la línea 1267. |
| 1273 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 1274 | ` nombre="Nelore", ` | Asigna o pasa ` "Nelore" ` al nombre ` nombre `. |
| 1275 | ` ) ` | Delimita la estructura de la instrucción de la línea 1273. |
| 1277 | ` def datos_validos(self): ` | Define la función ` datos_validos ` con los parámetros ` self `. |
| 1278 | ` return { ` | Devuelve ` {'codigo': 'BOV-001', 'nombre_identificador': 'Toro de prueba', 'raza_id': self.raza.pk, 'sexo': 'MACHO', 'precio': '4500.00', 'usuari… ` al llamador. |
| 1279 | ` "codigo": "BOV-001", ` | Especifica el valor o tipo de ` codigo ` mediante ` "BOV-001" `. |
| 1280 | ` "nombre_identificador": "Toro de prueba", ` | Especifica el valor o tipo de ` nombre_identificador ` mediante ` "Toro de prueba" `. |
| 1281 | ` "raza_id": self.raza.pk, ` | Especifica el valor o tipo de ` raza_id ` mediante ` self.raza.pk `. |
| 1282 | ` "sexo": "MACHO", ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" `. |
| 1283 | ` "precio": "4500.00", ` | Especifica el valor o tipo de ` precio ` mediante ` "4500.00" `. |
| 1284 | ` "usuario": self.administrador, ` | Especifica el valor o tipo de ` usuario ` mediante ` self.administrador `. |
| 1285 | ` } ` | Delimita la estructura de la instrucción de la línea 1278. |
| 1287 | ` def test_registrar_ganado_correctamente(self): ` | Define la función ` test_registrar_ganado_correctamente ` con los parámetros ` self `. |
| 1288 | ` animal = registrar_ganado( ` | Asigna el resultado de ` registrar_ganado ` a ` animal `. |
| 1289 | ` **self.datos_validos() ` | Invoca ` self.datos_validos ` con los argumentos indicados. |
| 1290 | ` ) ` | Delimita la estructura de la instrucción de la línea 1288. |
| 1292 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1293 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1294 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1292. |
| 1295 | ` ) ` | Delimita la estructura de la instrucción de la línea 1292. |
| 1297 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1298 | ` animal.codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1297. |
| 1299 | ` "BOV-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1297. |
| 1300 | ` ) ` | Delimita la estructura de la instrucción de la línea 1297. |
| 1302 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1303 | ` animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1302. |
| 1304 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1302. |
| 1305 | ` ) ` | Delimita la estructura de la instrucción de la línea 1302. |
| 1307 | ` self.assertFalse(animal.publicado) ` | Verifica que la condición sea falsa. |
| 1309 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1310 | ` animal.precio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1309. |
| 1311 | ` Decimal("4500.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 1312 | ` ) ` | Delimita la estructura de la instrucción de la línea 1309. |
| 1314 | ` self.assertIsNone(animal.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1316 | ` def test_rechazar_codigo_duplicado(self): ` | Define la función ` test_rechazar_codigo_duplicado ` con los parámetros ` self `. |
| 1317 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1319 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1321 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1322 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1324 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1325 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1326 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1324. |
| 1327 | ` ) ` | Delimita la estructura de la instrucción de la línea 1324. |
| 1329 | ` def test_rechazar_precio_negativo(self): ` | Define la función ` test_rechazar_precio_negativo ` con los parámetros ` self `. |
| 1330 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1331 | ` datos["precio"] = "-100.00" ` | Asigna ` '-100.00' ` a ` datos['precio'] `. |
| 1333 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1334 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1336 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1337 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1338 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1336. |
| 1339 | ` ) ` | Delimita la estructura de la instrucción de la línea 1336. |
| 1341 | ` def test_rechazar_sexo_invalido(self): ` | Define la función ` test_rechazar_sexo_invalido ` con los parámetros ` self `. |
| 1342 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1343 | ` datos["sexo"] = "OTRO" ` | Asigna ` 'OTRO' ` a ` datos['sexo'] `. |
| 1345 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1346 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1348 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1349 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1350 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1348. |
| 1351 | ` ) ` | Delimita la estructura de la instrucción de la línea 1348. |
| 1353 | ` def test_rechazar_usuario_no_autorizado(self): ` | Define la función ` test_rechazar_usuario_no_autorizado ` con los parámetros ` self `. |
| 1354 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1355 | ` datos["usuario"] = None ` | Asigna ` None ` a ` datos['usuario'] `. |
| 1357 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1358 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1360 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1361 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1362 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1360. |
| 1363 | ` ) ` | Delimita la estructura de la instrucción de la línea 1360. |
| 1365 | ` def test_rechazar_raza_inexistente(self): ` | Define la función ` test_rechazar_raza_inexistente ` con los parámetros ` self `. |
| 1366 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1367 | ` datos["raza_id"] = 999999 ` | Asigna ` 999999 ` a ` datos['raza_id'] `. |
| 1369 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 1370 | ` registrar_ganado(**datos) ` | Invoca ` registrar_ganado ` con los argumentos indicados. |
| 1372 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1373 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1374 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1372. |
| 1375 | ` ) ` | Delimita la estructura de la instrucción de la línea 1372. |
| 1377 | ` def test_registrar_ganado_en_lote_crea_movimiento(self): ` | Define la función ` test_registrar_ganado_en_lote_crea_movimiento ` con los parámetros ` self `. |
| 1378 | ` from ganado.models import Lote, MovimientoLote ` | Importa ` Lote, MovimientoLote ` desde ` ganado.models `. |
| 1380 | ` # Crear un lote activo para la prueba ` | Comentario que describe ` Crear un lote activo para la prueba `. |
| 1381 | ` lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote `. |
| 1382 | ` codigo="LOT-001", ` | Asigna o pasa ` "LOT-001" ` al nombre ` codigo `. |
| 1383 | ` nombre="Lote de prueba", ` | Asigna o pasa ` "Lote de prueba" ` al nombre ` nombre `. |
| 1384 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1385 | ` ) ` | Delimita la estructura de la instrucción de la línea 1381. |
| 1387 | ` # Preparar los datos del animal ` | Comentario que describe ` Preparar los datos del animal `. |
| 1388 | ` datos = self.datos_validos() ` | Asigna ` self.datos_validos() ` a ` datos `. |
| 1389 | ` datos["lote_id"] = lote.pk ` | Asigna ` lote.pk ` a ` datos['lote_id'] `. |
| 1391 | ` # Registrar el animal en el lote ` | Comentario que describe ` Registrar el animal en el lote `. |
| 1392 | ` animal = registrar_ganado(**datos) ` | Asigna ` registrar_ganado(**datos) ` a ` animal `. |
| 1394 | ` # Comprobar que el animal pertenece al lote ` | Comentario que describe ` Comprobar que el animal pertenece al lote `. |
| 1395 | ` animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1397 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1398 | ` animal.lote_actual_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1397. |
| 1399 | ` lote.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1397. |
| 1400 | ` ) ` | Delimita la estructura de la instrucción de la línea 1397. |
| 1402 | ` # Comprobar que se creó exactamente un movimiento ` | Comentario que describe ` Comprobar que se creó exactamente un movimiento `. |
| 1403 | ` movimientos = MovimientoLote.objects.filter( ` | Asigna el resultado de ` MovimientoLote.objects.filter ` a ` movimientos `. |
| 1404 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 1405 | ` ) ` | Delimita la estructura de la instrucción de la línea 1403. |
| 1407 | ` self.assertEqual(movimientos.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 1409 | ` movimiento = movimientos.first() ` | Asigna ` movimientos.first() ` a ` movimiento `. |
| 1411 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1412 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1411. |
| 1413 | ` "INGRESO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1411. |
| 1414 | ` ) ` | Delimita la estructura de la instrucción de la línea 1411. |
| 1416 | ` self.assertIsNone(movimiento.lote_origen_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1418 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1419 | ` movimiento.lote_destino_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1418. |
| 1420 | ` lote.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1418. |
| 1421 | ` ) ` | Delimita la estructura de la instrucción de la línea 1418. |
| 1423 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1424 | ` movimiento.usuario_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1423. |
| 1425 | ` self.administrador.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1423. |
| 1426 | ` ) ` | Delimita la estructura de la instrucción de la línea 1423. |
| 1429 | ` class RegistroGanadoGraphQLTests(TestCase): ` | Define la clase ` RegistroGanadoGraphQLTests ` que hereda de ` TestCase `. |
| 1430 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1431 | ` Verifica los permisos y el registro de ganado ` | Aporta un valor o parte de la instrucción iniciada en la línea 1430. |
| 1432 | ` mediante la API GraphQL de BoviMec. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1430. |
| 1433 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1430. |
| 1435 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1436 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1437 | ` from ganado.models import Raza ` | Importa ` Raza ` desde ` ganado.models `. |
| 1439 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 1441 | ` self.administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` self.administrador `. |
| 1442 | ` username="admin_graphql_ganado", ` | Asigna o pasa ` "admin_graphql_ganado" ` al nombre ` username `. |
| 1443 | ` email="admin_graphql@example.com", ` | Asigna o pasa ` "admin_graphql@example.com" ` al nombre ` email `. |
| 1444 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1445 | ` ) ` | Delimita la estructura de la instrucción de la línea 1441. |
| 1447 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 1448 | ` nombre="Nelore", ` | Asigna o pasa ` "Nelore" ` al nombre ` nombre `. |
| 1449 | ` ) ` | Delimita la estructura de la instrucción de la línea 1447. |
| 1451 | ` def ejecutar_mutacion(self): ` | Define la función ` ejecutar_mutacion ` con los parámetros ` self `. |
| 1452 | ` import json ` | Importa ` json `. |
| 1454 | ` mutacion = """ ` | Asigna ` '\n mutation {\n registrarGanado(\n datos: {\n codigo: "BOV-GQL-001"\n nombreIdentificador: "Toro GraphQL"\n razaId: %d\n sexo: "MACHO… ` a ` mutacion `. |
| 1455 | ` mutation { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1454. |
| 1456 | ` registrarGanado( ` | Invoca ` registrarGanado ` con los argumentos indicados. |
| 1457 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 1458 | ` codigo: "BOV-GQL-001" ` | Especifica el valor o tipo de ` codigo ` mediante ` "BOV-GQL-001" `. |
| 1459 | ` nombreIdentificador: "Toro GraphQL" ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` "Toro GraphQL" `. |
| 1460 | ` razaId: %d ` | Especifica el valor o tipo de ` razaId ` mediante ` %d `. |
| 1461 | ` sexo: "MACHO" ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" `. |
| 1462 | ` precio: "5500.00" ` | Especifica el valor o tipo de ` precio ` mediante ` "5500.00" `. |
| 1463 | ` publicado: false ` | Especifica el valor o tipo de ` publicado ` mediante ` false `. |
| 1464 | ` } ` | Delimita la estructura de la instrucción de la línea 1454. |
| 1465 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1454. |
| 1466 | ` exito ` | Aporta un valor o parte de la instrucción iniciada en la línea 1454. |
| 1467 | ` mensaje ` | Aporta un valor o parte de la instrucción iniciada en la línea 1454. |
| 1468 | ` ganadoId ` | Aporta un valor o parte de la instrucción iniciada en la línea 1454. |
| 1469 | ` } ` | Delimita la estructura de la instrucción de la línea 1454. |
| 1470 | ` } ` | Delimita la estructura de la instrucción de la línea 1454. |
| 1471 | ` """ % self.raza.pk ` | Aporta un valor o parte de la instrucción iniciada en la línea 1454. |
| 1473 | ` return self.client.post( ` | Devuelve el resultado de ` self.client.post ` al llamador. |
| 1474 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1473. |
| 1475 | ` data=json.dumps({"query": mutacion}), ` | Asigna o pasa ` json.dumps({"query": mutacion}) ` al nombre ` data `. |
| 1476 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 1477 | ` ) ` | Delimita la estructura de la instrucción de la línea 1473. |
| 1479 | ` def test_visitante_no_puede_registrar_ganado(self): ` | Define la función ` test_visitante_no_puede_registrar_ganado ` con los parámetros ` self `. |
| 1480 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 1482 | ` respuesta = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` respuesta `. |
| 1483 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 1485 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 1486 | ` self.assertEqual(Ganado.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 1488 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 1489 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1488. |
| 1490 | ` datos["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1488. |
| 1491 | ` ) ` | Delimita la estructura de la instrucción de la línea 1488. |
| 1493 | ` def test_usuario_normal_no_puede_registrar_ganado(self): ` | Define la función ` test_usuario_normal_no_puede_registrar_ganado ` con los parámetros ` self `. |
| 1494 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1495 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 1497 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 1499 | ` usuario = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` usuario `. |
| 1500 | ` username="usuario_normal_ganado", ` | Asigna o pasa ` "usuario_normal_ganado" ` al nombre ` username `. |
| 1501 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1502 | ` ) ` | Delimita la estructura de la instrucción de la línea 1499. |
| 1504 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1506 | ` respuesta = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` respuesta `. |
| 1507 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 1509 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 1510 | ` self.assertEqual(Ganado.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 1512 | ` def test_administrador_registra_ganado(self): ` | Define la función ` test_administrador_registra_ganado ` con los parámetros ` self `. |
| 1513 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 1515 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1517 | ` respuesta = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` respuesta `. |
| 1518 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 1520 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 1522 | ` resultado = datos["data"]["registrarGanado"] ` | Asigna ` datos['data']['registrarGanado'] ` a ` resultado `. |
| 1524 | ` self.assertTrue(resultado["exito"]) ` | Verifica que la condición sea verdadera. |
| 1525 | ` self.assertIsNotNone(resultado["ganadoId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 1527 | ` animal = Ganado.objects.get( ` | Asigna el resultado de ` Ganado.objects.get ` a ` animal `. |
| 1528 | ` pk=resultado["ganadoId"] ` | Asigna o pasa ` resultado["ganadoId"] ` al nombre ` pk `. |
| 1529 | ` ) ` | Delimita la estructura de la instrucción de la línea 1527. |
| 1531 | ` self.assertEqual(animal.codigo, "BOV-GQL-001") ` | Verifica que ambos valores sean iguales. |
| 1532 | ` self.assertEqual(animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 1533 | ` self.assertFalse(animal.publicado) ` | Verifica que la condición sea falsa. |
| 1535 | ` def test_no_permite_registrar_codigo_duplicado(self): ` | Define la función ` test_no_permite_registrar_codigo_duplicado ` con los parámetros ` self `. |
| 1536 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 1538 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1540 | ` primera = self.ejecutar_mutacion().json() ` | Asigna ` self.ejecutar_mutacion().json() ` a ` primera `. |
| 1541 | ` segunda = self.ejecutar_mutacion().json() ` | Asigna ` self.ejecutar_mutacion().json() ` a ` segunda `. |
| 1543 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1544 | ` primera["data"]["registrarGanado"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1543. |
| 1545 | ` ) ` | Delimita la estructura de la instrucción de la línea 1543. |
| 1547 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1548 | ` segunda["data"]["registrarGanado"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1547. |
| 1549 | ` ) ` | Delimita la estructura de la instrucción de la línea 1547. |
| 1551 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1552 | ` Ganado.objects.filter(codigo="BOV-GQL-001").count(), ` | Filtra los resultados con los criterios indicados. |
| 1553 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1551. |
| 1554 | ` ) ` | Delimita la estructura de la instrucción de la línea 1551. |
| 1556 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 1557 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1559 | ` from ganado.models import Ganado, Raza, Lote, MovimientoLote ` | Importa ` Ganado, Raza, Lote, MovimientoLote ` desde ` ganado.models `. |
| 1560 | ` from ganado.services import registrar_ganado ` | Importa ` registrar_ganado ` desde ` ganado.services `. |
| 1565 | ` class DetalleGanadoGraphQLTests(TestCase): ` | Define la clase ` DetalleGanadoGraphQLTests ` que hereda de ` TestCase `. |
| 1566 | ` """Pruebas del detalle e historial administrativo.""" ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1568 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1569 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1570 | ` from ganado.models import Raza, Lote ` | Importa ` Raza, Lote ` desde ` ganado.models `. |
| 1571 | ` from ganado.services import registrar_ganado ` | Importa ` registrar_ganado ` desde ` ganado.services `. |
| 1573 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 1575 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 1576 | ` username="admin_detalle_ganado", ` | Asigna o pasa ` "admin_detalle_ganado" ` al nombre ` username `. |
| 1577 | ` email="detalle@example.com", ` | Asigna o pasa ` "detalle@example.com" ` al nombre ` email `. |
| 1578 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1579 | ` ) ` | Delimita la estructura de la instrucción de la línea 1575. |
| 1581 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 1582 | ` nombre="Brahman detalle", ` | Asigna o pasa ` "Brahman detalle" ` al nombre ` nombre `. |
| 1583 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 1584 | ` ) ` | Delimita la estructura de la instrucción de la línea 1581. |
| 1586 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 1587 | ` codigo="LOTE-DET-001", ` | Asigna o pasa ` "LOTE-DET-001" ` al nombre ` codigo `. |
| 1588 | ` nombre="Lote de pruebas de detalle", ` | Asigna o pasa ` "Lote de pruebas de detalle" ` al nombre ` nombre `. |
| 1589 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1590 | ` ) ` | Delimita la estructura de la instrucción de la línea 1586. |
| 1592 | ` self.animal = registrar_ganado( ` | Asigna el resultado de ` registrar_ganado ` a ` self.animal `. |
| 1593 | ` codigo="BOV-DET-001", ` | Asigna o pasa ` "BOV-DET-001" ` al nombre ` codigo `. |
| 1594 | ` nombre_identificador="Toro de detalle", ` | Asigna o pasa ` "Toro de detalle" ` al nombre ` nombre_identificador `. |
| 1595 | ` raza_id=self.raza.pk, ` | Asigna o pasa ` self.raza.pk ` al nombre ` raza_id `. |
| 1596 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 1597 | ` precio="6500.00", ` | Asigna o pasa ` "6500.00" ` al nombre ` precio `. |
| 1598 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1599 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 1600 | ` ) ` | Delimita la estructura de la instrucción de la línea 1592. |
| 1602 | ` def consultar_detalle(self): ` | Define la función ` consultar_detalle ` con los parámetros ` self `. |
| 1603 | ` import json ` | Importa ` json `. |
| 1605 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 1606 | ` query ConsultarDetalle($ganadoId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConsultarDetalle `. |
| 1607 | ` detalleGanadoAdministrativo(ganadoId: $ganadoId) { ` | Solicita el campo GraphQL ` detalleGanadoAdministrativo ` y abre su selección de campos internos. |
| 1608 | ` animal { ` | Solicita el campo GraphQL ` animal ` y abre su selección de campos internos. |
| 1609 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1610 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 1611 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 1612 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 1613 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 1614 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 1615 | ` } ` | Delimita la estructura de la instrucción de la línea 1605. |
| 1616 | ` movimientos { ` | Solicita el campo GraphQL ` movimientos ` y abre su selección de campos internos. |
| 1617 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1618 | ` tipoMovimiento ` | Solicita los campos GraphQL ` tipoMovimiento ` para esta respuesta. |
| 1619 | ` loteOrigen ` | Solicita los campos GraphQL ` loteOrigen ` para esta respuesta. |
| 1620 | ` loteDestino ` | Solicita los campos GraphQL ` loteDestino ` para esta respuesta. |
| 1621 | ` fechaMovimiento ` | Solicita los campos GraphQL ` fechaMovimiento ` para esta respuesta. |
| 1622 | ` motivo ` | Solicita los campos GraphQL ` motivo ` para esta respuesta. |
| 1623 | ` usuario ` | Solicita los campos GraphQL ` usuario ` para esta respuesta. |
| 1624 | ` } ` | Delimita la estructura de la instrucción de la línea 1605. |
| 1625 | ` } ` | Delimita la estructura de la instrucción de la línea 1605. |
| 1626 | ` } ` | Delimita la estructura de la instrucción de la línea 1605. |
| 1627 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1605. |
| 1629 | ` return self.client.post( ` | Devuelve el resultado de ` self.client.post ` al llamador. |
| 1630 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1629. |
| 1631 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 1632 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 1633 | ` "variables": { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 1634 | ` "ganadoId": self.animal.pk, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` self.animal.pk `. |
| 1635 | ` }, ` | Delimita la estructura de la instrucción de la línea 1629. |
| 1636 | ` }), ` | Delimita la estructura de la instrucción de la línea 1629. |
| 1637 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 1638 | ` ) ` | Delimita la estructura de la instrucción de la línea 1629. |
| 1640 | ` def verificar_acceso_denegado(self, respuesta): ` | Define la función ` verificar_acceso_denegado ` con los parámetros ` self, respuesta `. |
| 1641 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 1643 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 1645 | ` self.assertIn("errors", datos) ` | Verifica que el elemento esté presente. |
| 1646 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 1647 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1646. |
| 1648 | ` datos["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1646. |
| 1649 | ` ) ` | Delimita la estructura de la instrucción de la línea 1646. |
| 1650 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1651 | ` datos["data"]["detalleGanadoAdministrativo"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1650. |
| 1652 | ` ) ` | Delimita la estructura de la instrucción de la línea 1650. |
| 1654 | ` def test_visitante_no_puede_consultar_detalle(self): ` | Define la función ` test_visitante_no_puede_consultar_detalle ` con los parámetros ` self `. |
| 1655 | ` respuesta = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` respuesta `. |
| 1656 | ` self.verificar_acceso_denegado(respuesta) ` | Invoca ` self.verificar_acceso_denegado ` con los argumentos indicados. |
| 1658 | ` def test_usuario_normal_no_puede_consultar_detalle(self): ` | Define la función ` test_usuario_normal_no_puede_consultar_detalle ` con los parámetros ` self `. |
| 1659 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1661 | ` usuario = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` usuario `. |
| 1662 | ` username="usuario_detalle", ` | Asigna o pasa ` "usuario_detalle" ` al nombre ` username `. |
| 1663 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1664 | ` ) ` | Delimita la estructura de la instrucción de la línea 1661. |
| 1666 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1668 | ` respuesta = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` respuesta `. |
| 1669 | ` self.verificar_acceso_denegado(respuesta) ` | Invoca ` self.verificar_acceso_denegado ` con los argumentos indicados. |
| 1671 | ` def test_administrador_consulta_detalle_e_historial(self): ` | Define la función ` test_administrador_consulta_detalle_e_historial ` con los parámetros ` self `. |
| 1672 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1674 | ` respuesta = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` respuesta `. |
| 1676 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 1678 | ` datos = respuesta.json() ` | Asigna ` respuesta.json() ` a ` datos `. |
| 1679 | ` self.assertNotIn("errors", datos) ` | Verifica que el elemento esté ausente. |
| 1681 | ` detalle = datos["data"]["detalleGanadoAdministrativo"] ` | Asigna ` datos['data']['detalleGanadoAdministrativo'] ` a ` detalle `. |
| 1683 | ` self.assertIsNotNone(detalle) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 1684 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1685 | ` detalle["animal"]["codigo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1684. |
| 1686 | ` "BOV-DET-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1684. |
| 1687 | ` ) ` | Delimita la estructura de la instrucción de la línea 1684. |
| 1688 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1689 | ` detalle["animal"]["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1688. |
| 1690 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1688. |
| 1691 | ` ) ` | Delimita la estructura de la instrucción de la línea 1688. |
| 1693 | ` movimientos = detalle["movimientos"] ` | Asigna ` detalle['movimientos'] ` a ` movimientos `. |
| 1695 | ` self.assertEqual(len(movimientos), 1) ` | Verifica que ambos valores sean iguales. |
| 1696 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1697 | ` movimientos[0]["tipoMovimiento"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1696. |
| 1698 | ` "INGRESO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1696. |
| 1699 | ` ) ` | Delimita la estructura de la instrucción de la línea 1696. |
| 1700 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1701 | ` movimientos[0]["loteOrigen"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1700. |
| 1702 | ` ) ` | Delimita la estructura de la instrucción de la línea 1700. |
| 1703 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1704 | ` movimientos[0]["usuario"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1703. |
| 1705 | ` self.administrador.username, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1703. |
| 1706 | ` ) ` | Delimita la estructura de la instrucción de la línea 1703. |
| 1708 | ` def test_consulta_no_modifica_movimientos(self): ` | Define la función ` test_consulta_no_modifica_movimientos ` con los parámetros ` self `. |
| 1709 | ` from ganado.models import MovimientoLote ` | Importa ` MovimientoLote ` desde ` ganado.models `. |
| 1711 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1713 | ` cantidad_antes = MovimientoLote.objects.count() ` | Asigna ` MovimientoLote.objects.count() ` a ` cantidad_antes `. |
| 1715 | ` respuesta = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` respuesta `. |
| 1717 | ` self.assertNotIn("errors", respuesta.json()) ` | Verifica que el elemento esté ausente. |
| 1719 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1720 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 1721 | ` cantidad_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1719. |
| 1722 | ` ) ` | Delimita la estructura de la instrucción de la línea 1719. |
| 1727 | ` class MovimientosGanadoGraphQLTests(TestCase): ` | Define la clase ` MovimientosGanadoGraphQLTests ` que hereda de ` TestCase `. |
| 1728 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1729 | ` Pruebas de ingreso, traslado y salida de ganado ` | Aporta un valor o parte de la instrucción iniciada en la línea 1728. |
| 1730 | ` mediante GraphQL en BoviMec. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1728. |
| 1731 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1728. |
| 1733 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1734 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 1736 | ` self.administrador = User.objects.create_superuser( ` | Asigna el resultado de ` User.objects.create_superuser ` a ` self.administrador `. |
| 1737 | ` username="admin_movimientos", ` | Asigna o pasa ` "admin_movimientos" ` al nombre ` username `. |
| 1738 | ` email="movimientos@example.com", ` | Asigna o pasa ` "movimientos@example.com" ` al nombre ` email `. |
| 1739 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1740 | ` ) ` | Delimita la estructura de la instrucción de la línea 1736. |
| 1742 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 1743 | ` nombre="Brahman movimientos", ` | Asigna o pasa ` "Brahman movimientos" ` al nombre ` nombre `. |
| 1744 | ` ) ` | Delimita la estructura de la instrucción de la línea 1742. |
| 1746 | ` self.lote_1 = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote_1 `. |
| 1747 | ` codigo="LOTE-MOV-001", ` | Asigna o pasa ` "LOTE-MOV-001" ` al nombre ` codigo `. |
| 1748 | ` nombre="Lote de origen", ` | Asigna o pasa ` "Lote de origen" ` al nombre ` nombre `. |
| 1749 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1750 | ` ) ` | Delimita la estructura de la instrucción de la línea 1746. |
| 1752 | ` self.lote_2 = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote_2 `. |
| 1753 | ` codigo="LOTE-MOV-002", ` | Asigna o pasa ` "LOTE-MOV-002" ` al nombre ` codigo `. |
| 1754 | ` nombre="Lote de destino", ` | Asigna o pasa ` "Lote de destino" ` al nombre ` nombre `. |
| 1755 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 1756 | ` ) ` | Delimita la estructura de la instrucción de la línea 1752. |
| 1758 | ` self.animal = registrar_ganado( ` | Asigna el resultado de ` registrar_ganado ` a ` self.animal `. |
| 1759 | ` codigo="BOV-MOV-001", ` | Asigna o pasa ` "BOV-MOV-001" ` al nombre ` codigo `. |
| 1760 | ` nombre_identificador="Toro de movimientos", ` | Asigna o pasa ` "Toro de movimientos" ` al nombre ` nombre_identificador `. |
| 1761 | ` raza_id=self.raza.pk, ` | Asigna o pasa ` self.raza.pk ` al nombre ` raza_id `. |
| 1762 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 1763 | ` precio="6000.00", ` | Asigna o pasa ` "6000.00" ` al nombre ` precio `. |
| 1764 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1765 | ` ) ` | Delimita la estructura de la instrucción de la línea 1758. |
| 1767 | ` def ejecutar_mutacion(self, consulta): ` | Define la función ` ejecutar_mutacion ` con los parámetros ` self, consulta `. |
| 1768 | ` return self.client.post( ` | Devuelve el resultado de ` self.client.post('/graphql/', data=json.dumps({'query': consulta}), content_type='application/json').json ` al llamador. |
| 1769 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1768. |
| 1770 | ` data=json.dumps({"query": consulta}), ` | Asigna o pasa ` json.dumps({"query": consulta}) ` al nombre ` data `. |
| 1771 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 1772 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 1774 | ` def mutacion_ingreso(self): ` | Define la función ` mutacion_ingreso ` con los parámetros ` self `. |
| 1775 | ` return """ ` | Devuelve ` '\n mutation {\n ingresarGanadoALote(\n ganadoId: %d\n loteId: %d\n ) {\n exito\n mensaje\n movimientoId\n ganadoId\n }\n }\n ' % (sel… ` al llamador. |
| 1776 | ` mutation { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1777 | ` ingresarGanadoALote( ` | Invoca ` ingresarGanadoALote ` con los argumentos indicados. |
| 1778 | ` ganadoId: %d ` | Especifica el valor o tipo de ` ganadoId ` mediante ` %d `. |
| 1779 | ` loteId: %d ` | Especifica el valor o tipo de ` loteId ` mediante ` %d `. |
| 1780 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1775. |
| 1781 | ` exito ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1782 | ` mensaje ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1783 | ` movimientoId ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1784 | ` ganadoId ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1785 | ` } ` | Delimita la estructura de la instrucción de la línea 1775. |
| 1786 | ` } ` | Delimita la estructura de la instrucción de la línea 1775. |
| 1787 | ` """ % (self.animal.pk, self.lote_1.pk) ` | Aporta un valor o parte de la instrucción iniciada en la línea 1775. |
| 1789 | ` def mutacion_traslado(self): ` | Define la función ` mutacion_traslado ` con los parámetros ` self `. |
| 1790 | ` return """ ` | Devuelve ` '\n mutation {\n trasladarGanadoDeLote(\n ganadoId: %d\n loteDestinoId: %d\n ) {\n exito\n mensaje\n movimientoId\n }\n }\n ' % (self.… ` al llamador. |
| 1791 | ` mutation { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1790. |
| 1792 | ` trasladarGanadoDeLote( ` | Invoca ` trasladarGanadoDeLote ` con los argumentos indicados. |
| 1793 | ` ganadoId: %d ` | Especifica el valor o tipo de ` ganadoId ` mediante ` %d `. |
| 1794 | ` loteDestinoId: %d ` | Especifica el valor o tipo de ` loteDestinoId ` mediante ` %d `. |
| 1795 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1790. |
| 1796 | ` exito ` | Aporta un valor o parte de la instrucción iniciada en la línea 1790. |
| 1797 | ` mensaje ` | Aporta un valor o parte de la instrucción iniciada en la línea 1790. |
| 1798 | ` movimientoId ` | Aporta un valor o parte de la instrucción iniciada en la línea 1790. |
| 1799 | ` } ` | Delimita la estructura de la instrucción de la línea 1790. |
| 1800 | ` } ` | Delimita la estructura de la instrucción de la línea 1790. |
| 1801 | ` """ % (self.animal.pk, self.lote_2.pk) ` | Aporta un valor o parte de la instrucción iniciada en la línea 1790. |
| 1803 | ` def mutacion_salida(self): ` | Define la función ` mutacion_salida ` con los parámetros ` self `. |
| 1804 | ` return """ ` | Devuelve ` '\n mutation {\n retirarGanadoDeLote(\n ganadoId: %d\n motivo: "Cambio de manejo"\n ) {\n exito\n mensaje\n movimientoId\n }\n }\n ' %… ` al llamador. |
| 1805 | ` mutation { ` | Aporta un valor o parte de la instrucción iniciada en la línea 1804. |
| 1806 | ` retirarGanadoDeLote( ` | Invoca ` retirarGanadoDeLote ` con los argumentos indicados. |
| 1807 | ` ganadoId: %d ` | Especifica el valor o tipo de ` ganadoId ` mediante ` %d `. |
| 1808 | ` motivo: "Cambio de manejo" ` | Especifica el valor o tipo de ` motivo ` mediante ` "Cambio de manejo" `. |
| 1809 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1804. |
| 1810 | ` exito ` | Aporta un valor o parte de la instrucción iniciada en la línea 1804. |
| 1811 | ` mensaje ` | Aporta un valor o parte de la instrucción iniciada en la línea 1804. |
| 1812 | ` movimientoId ` | Aporta un valor o parte de la instrucción iniciada en la línea 1804. |
| 1813 | ` } ` | Delimita la estructura de la instrucción de la línea 1804. |
| 1814 | ` } ` | Delimita la estructura de la instrucción de la línea 1804. |
| 1815 | ` """ % self.animal.pk ` | Aporta un valor o parte de la instrucción iniciada en la línea 1804. |
| 1817 | ` def test_visitante_no_puede_ingresar_ganado(self): ` | Define la función ` test_visitante_no_puede_ingresar_ganado ` con los parámetros ` self `. |
| 1818 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 1819 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1820 | ` ) ` | Delimita la estructura de la instrucción de la línea 1818. |
| 1822 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 1824 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1826 | ` self.assertIsNone(self.animal.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1827 | ` self.assertEqual(MovimientoLote.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 1829 | ` def test_usuario_normal_no_puede_ingresar_ganado(self): ` | Define la función ` test_usuario_normal_no_puede_ingresar_ganado ` con los parámetros ` self `. |
| 1830 | ` usuario = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` usuario `. |
| 1831 | ` username="usuario_movimientos", ` | Asigna o pasa ` "usuario_movimientos" ` al nombre ` username `. |
| 1832 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 1833 | ` ) ` | Delimita la estructura de la instrucción de la línea 1830. |
| 1835 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1837 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 1838 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1839 | ` ) ` | Delimita la estructura de la instrucción de la línea 1837. |
| 1841 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 1843 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1844 | ` self.assertIsNone(self.animal.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1845 | ` self.assertEqual(MovimientoLote.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 1847 | ` def test_administrador_ingresa_ganado(self): ` | Define la función ` test_administrador_ingresa_ganado ` con los parámetros ` self `. |
| 1848 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1850 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 1851 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1852 | ` ) ` | Delimita la estructura de la instrucción de la línea 1850. |
| 1854 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1855 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1856 | ` resultado["data"]["ingresarGanadoALote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1855. |
| 1857 | ` ) ` | Delimita la estructura de la instrucción de la línea 1855. |
| 1859 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1861 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1862 | ` self.animal.lote_actual_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1861. |
| 1863 | ` self.lote_1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1861. |
| 1864 | ` ) ` | Delimita la estructura de la instrucción de la línea 1861. |
| 1866 | ` movimiento = MovimientoLote.objects.get( ` | Asigna el resultado de ` MovimientoLote.objects.get ` a ` movimiento `. |
| 1867 | ` ganado=self.animal ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 1868 | ` ) ` | Delimita la estructura de la instrucción de la línea 1866. |
| 1870 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1871 | ` movimiento.tipo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1870. |
| 1872 | ` "INGRESO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1870. |
| 1873 | ` ) ` | Delimita la estructura de la instrucción de la línea 1870. |
| 1874 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1875 | ` movimiento.lote_destino_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1874. |
| 1876 | ` self.lote_1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1874. |
| 1877 | ` ) ` | Delimita la estructura de la instrucción de la línea 1874. |
| 1879 | ` def test_administrador_traslada_ganado(self): ` | Define la función ` test_administrador_traslada_ganado ` con los parámetros ` self `. |
| 1880 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1882 | ` ingreso = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` ingreso `. |
| 1883 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1884 | ` ) ` | Delimita la estructura de la instrucción de la línea 1882. |
| 1885 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1886 | ` ingreso["data"]["ingresarGanadoALote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1885. |
| 1887 | ` ) ` | Delimita la estructura de la instrucción de la línea 1885. |
| 1889 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 1890 | ` self.mutacion_traslado() ` | Invoca ` self.mutacion_traslado ` con los argumentos indicados. |
| 1891 | ` ) ` | Delimita la estructura de la instrucción de la línea 1889. |
| 1893 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1894 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1895 | ` resultado["data"]["trasladarGanadoDeLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1894. |
| 1896 | ` ) ` | Delimita la estructura de la instrucción de la línea 1894. |
| 1898 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1900 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1901 | ` self.animal.lote_actual_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1900. |
| 1902 | ` self.lote_2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1900. |
| 1903 | ` ) ` | Delimita la estructura de la instrucción de la línea 1900. |
| 1905 | ` traslado = MovimientoLote.objects.get( ` | Asigna el resultado de ` MovimientoLote.objects.get ` a ` traslado `. |
| 1906 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 1907 | ` tipo_movimiento="TRASLADO", ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 1908 | ` ) ` | Delimita la estructura de la instrucción de la línea 1905. |
| 1910 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1911 | ` traslado.lote_origen_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1910. |
| 1912 | ` self.lote_1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1910. |
| 1913 | ` ) ` | Delimita la estructura de la instrucción de la línea 1910. |
| 1914 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1915 | ` traslado.lote_destino_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1914. |
| 1916 | ` self.lote_2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1914. |
| 1917 | ` ) ` | Delimita la estructura de la instrucción de la línea 1914. |
| 1919 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1920 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 1921 | ` ganado=self.animal ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 1922 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 1923 | ` 2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1919. |
| 1924 | ` ) ` | Delimita la estructura de la instrucción de la línea 1919. |
| 1926 | ` def test_administrador_retira_ganado(self): ` | Define la función ` test_administrador_retira_ganado ` con los parámetros ` self `. |
| 1927 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1929 | ` ingreso = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` ingreso `. |
| 1930 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1931 | ` ) ` | Delimita la estructura de la instrucción de la línea 1929. |
| 1932 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1933 | ` ingreso["data"]["ingresarGanadoALote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1932. |
| 1934 | ` ) ` | Delimita la estructura de la instrucción de la línea 1932. |
| 1936 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 1937 | ` self.mutacion_salida() ` | Invoca ` self.mutacion_salida ` con los argumentos indicados. |
| 1938 | ` ) ` | Delimita la estructura de la instrucción de la línea 1936. |
| 1940 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 1941 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1942 | ` resultado["data"]["retirarGanadoDeLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1941. |
| 1943 | ` ) ` | Delimita la estructura de la instrucción de la línea 1941. |
| 1945 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 1947 | ` self.assertIsNone(self.animal.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1949 | ` salida = MovimientoLote.objects.get( ` | Asigna el resultado de ` MovimientoLote.objects.get ` a ` salida `. |
| 1950 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 1951 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 1952 | ` ) ` | Delimita la estructura de la instrucción de la línea 1949. |
| 1954 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1955 | ` salida.lote_origen_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1954. |
| 1956 | ` self.lote_1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1954. |
| 1957 | ` ) ` | Delimita la estructura de la instrucción de la línea 1954. |
| 1958 | ` self.assertIsNone(salida.lote_destino_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 1959 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1960 | ` salida.motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1959. |
| 1961 | ` "Cambio de manejo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1959. |
| 1962 | ` ) ` | Delimita la estructura de la instrucción de la línea 1959. |
| 1964 | ` def test_no_permite_ingreso_duplicado(self): ` | Define la función ` test_no_permite_ingreso_duplicado ` con los parámetros ` self `. |
| 1965 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 1967 | ` primero = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` primero `. |
| 1968 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1969 | ` ) ` | Delimita la estructura de la instrucción de la línea 1967. |
| 1970 | ` segundo = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` segundo `. |
| 1971 | ` self.mutacion_ingreso() ` | Invoca ` self.mutacion_ingreso ` con los argumentos indicados. |
| 1972 | ` ) ` | Delimita la estructura de la instrucción de la línea 1970. |
| 1974 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 1975 | ` primero["data"]["ingresarGanadoALote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1974. |
| 1976 | ` ) ` | Delimita la estructura de la instrucción de la línea 1974. |
| 1977 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1978 | ` segundo["data"]["ingresarGanadoALote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 1977. |
| 1979 | ` ) ` | Delimita la estructura de la instrucción de la línea 1977. |
| 1981 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1982 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 1983 | ` ganado=self.animal ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 1984 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 1985 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1981. |
| 1986 | ` ) ` | Delimita la estructura de la instrucción de la línea 1981. |
| 1988 | ` # ============================================ ` | Comentario o separador visual del código. |
| 1989 | ` # BOVIMEC - PRUEBAS DE REGISTRO DE LOTES ` | Comentario que describe ` BOVIMEC - PRUEBAS DE REGISTRO DE LOTES `. |
| 1990 | ` # ============================================ ` | Comentario o separador visual del código. |
| 1992 | ` class RegistroLoteGraphQLTests(TestCase): ` | Define la clase ` RegistroLoteGraphQLTests ` que hereda de ` TestCase `. |
| 1993 | ` """Verifica el registro de lotes mediante GraphQL.""" ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1995 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 1996 | ` import json ` | Importa ` json `. |
| 1997 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 1999 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 2001 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 2002 | ` username="admin_registro_lotes", ` | Asigna o pasa ` "admin_registro_lotes" ` al nombre ` username `. |
| 2003 | ` email="lotes@example.com", ` | Asigna o pasa ` "lotes@example.com" ` al nombre ` email `. |
| 2004 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2005 | ` ) ` | Delimita la estructura de la instrucción de la línea 2001. |
| 2007 | ` def ejecutar_mutacion(self, codigo="LOTE-003"): ` | Define la función ` ejecutar_mutacion ` con los parámetros ` self, codigo `. |
| 2008 | ` import json ` | Importa ` json `. |
| 2010 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 2011 | ` mutation RegistrarLote($datos: RegistroLoteInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarLote `. |
| 2012 | ` crearLote(datos: $datos) { ` | Solicita el campo GraphQL ` crearLote ` y abre su selección de campos internos. |
| 2013 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 2014 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 2015 | ` loteId ` | Solicita los campos GraphQL ` loteId ` para esta respuesta. |
| 2016 | ` } ` | Delimita la estructura de la instrucción de la línea 2010. |
| 2017 | ` } ` | Delimita la estructura de la instrucción de la línea 2010. |
| 2018 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 2010. |
| 2020 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 2021 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2020. |
| 2022 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 2023 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 2024 | ` "variables": { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 2025 | ` "datos": { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 2026 | ` "codigo": codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` codigo `. |
| 2027 | ` "nombre": "Lote de engorde", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Lote de engorde" `. |
| 2028 | ` "descripcion": "Lote de prueba automatizada", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Lote de prueba automatizada" `. |
| 2029 | ` "estado": "ACTIVO", ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" `. |
| 2030 | ` }, ` | Delimita la estructura de la instrucción de la línea 2020. |
| 2031 | ` }, ` | Delimita la estructura de la instrucción de la línea 2020. |
| 2032 | ` }), ` | Delimita la estructura de la instrucción de la línea 2020. |
| 2033 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 2034 | ` ) ` | Delimita la estructura de la instrucción de la línea 2020. |
| 2036 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 2038 | ` def test_administrador_puede_registrar_lote(self): ` | Define la función ` test_administrador_puede_registrar_lote ` con los parámetros ` self `. |
| 2039 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2041 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2043 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2045 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2046 | ` self.assertTrue(resultado["data"]["crearLote"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 2048 | ` lote = Lote.objects.get(codigo="LOTE-003") ` | Asigna ` Lote.objects.get(codigo='LOTE-003') ` a ` lote `. |
| 2050 | ` self.assertEqual(lote.nombre, "Lote de engorde") ` | Verifica que ambos valores sean iguales. |
| 2051 | ` self.assertEqual(lote.estado, "ACTIVO") ` | Verifica que ambos valores sean iguales. |
| 2053 | ` def test_no_permite_codigo_duplicado(self): ` | Define la función ` test_no_permite_codigo_duplicado ` con los parámetros ` self `. |
| 2054 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2056 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2058 | ` primero = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` primero `. |
| 2059 | ` segundo = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` segundo `. |
| 2061 | ` self.assertTrue(primero["data"]["crearLote"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 2062 | ` self.assertFalse(segundo["data"]["crearLote"]["exito"]) ` | Verifica que la condición sea falsa. |
| 2063 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2064 | ` Lote.objects.filter(codigo="LOTE-003").count(), ` | Filtra los resultados con los criterios indicados. |
| 2065 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2063. |
| 2066 | ` ) ` | Delimita la estructura de la instrucción de la línea 2063. |
| 2068 | ` def test_visitante_no_puede_registrar_lote(self): ` | Define la función ` test_visitante_no_puede_registrar_lote ` con los parámetros ` self `. |
| 2069 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2071 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2073 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2074 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 2075 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2074. |
| 2076 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 2074. |
| 2077 | ` ) ` | Delimita la estructura de la instrucción de la línea 2074. |
| 2078 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 2079 | ` Lote.objects.filter(codigo="LOTE-003").exists() ` | Filtra los resultados con los criterios indicados. |
| 2080 | ` ) ` | Delimita la estructura de la instrucción de la línea 2078. |
| 2082 | ` def test_usuario_normal_no_puede_registrar_lote(self): ` | Define la función ` test_usuario_normal_no_puede_registrar_lote ` con los parámetros ` self `. |
| 2083 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2084 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2086 | ` usuario = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` usuario `. |
| 2087 | ` username="usuario_normal_lotes", ` | Asigna o pasa ` "usuario_normal_lotes" ` al nombre ` username `. |
| 2088 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2089 | ` ) ` | Delimita la estructura de la instrucción de la línea 2086. |
| 2091 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2093 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2095 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2096 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 2097 | ` Lote.objects.filter(codigo="LOTE-003").exists() ` | Filtra los resultados con los criterios indicados. |
| 2098 | ` ) ` | Delimita la estructura de la instrucción de la línea 2096. |
| 2100 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2101 | ` # BOVIMEC - PRUEBAS DE EDICIÓN DE LOTES ` | Comentario que describe ` BOVIMEC - PRUEBAS DE EDICIÓN DE LOTES `. |
| 2102 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2104 | ` class EditarLoteGraphQLTests(TestCase): ` | Define la clase ` EditarLoteGraphQLTests ` que hereda de ` TestCase `. |
| 2106 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 2107 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2108 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2110 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 2112 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 2113 | ` username="admin_editar_lotes", ` | Asigna o pasa ` "admin_editar_lotes" ` al nombre ` username `. |
| 2114 | ` email="editar_lotes@example.com", ` | Asigna o pasa ` "editar_lotes@example.com" ` al nombre ` email `. |
| 2115 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2116 | ` ) ` | Delimita la estructura de la instrucción de la línea 2112. |
| 2118 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 2119 | ` codigo="LOTE-EDIT-001", ` | Asigna o pasa ` "LOTE-EDIT-001" ` al nombre ` codigo `. |
| 2120 | ` nombre="Lote original", ` | Asigna o pasa ` "Lote original" ` al nombre ` nombre `. |
| 2121 | ` descripcion="Descripción inicial", ` | Asigna o pasa ` "Descripción inicial" ` al nombre ` descripcion `. |
| 2122 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 2123 | ` ) ` | Delimita la estructura de la instrucción de la línea 2118. |
| 2125 | ` def ejecutar_mutacion( ` | Define la función ` ejecutar_mutacion ` con los parámetros ` self, nombre, descripcion, estado `. |
| 2126 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2125. |
| 2127 | ` nombre="Lote actualizado", ` | Asigna o pasa ` "Lote actualizado" ` al nombre ` nombre `. |
| 2128 | ` descripcion="Descripción actualizada", ` | Asigna o pasa ` "Descripción actualizada" ` al nombre ` descripcion `. |
| 2129 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 2130 | ` ): ` | Delimita la estructura de la instrucción de la línea 2125. |
| 2131 | ` import json ` | Importa ` json `. |
| 2133 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 2134 | ` mutation ActualizarLote($datos: EditarLoteInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarLote `. |
| 2135 | ` actualizarLote(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarLote ` y abre su selección de campos internos. |
| 2136 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 2137 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 2138 | ` loteId ` | Solicita los campos GraphQL ` loteId ` para esta respuesta. |
| 2139 | ` } ` | Delimita la estructura de la instrucción de la línea 2133. |
| 2140 | ` } ` | Delimita la estructura de la instrucción de la línea 2133. |
| 2141 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 2133. |
| 2143 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 2144 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2143. |
| 2145 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 2146 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 2147 | ` "variables": { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 2148 | ` "datos": { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 2149 | ` "loteId": self.lote.pk, ` | Especifica el valor o tipo de ` loteId ` mediante ` self.lote.pk `. |
| 2150 | ` "nombre": nombre, ` | Especifica el valor o tipo de ` nombre ` mediante ` nombre `. |
| 2151 | ` "descripcion": descripcion, ` | Especifica el valor o tipo de ` descripcion ` mediante ` descripcion `. |
| 2152 | ` "estado": estado, ` | Especifica el valor o tipo de ` estado ` mediante ` estado `. |
| 2153 | ` } ` | Delimita la estructura de la instrucción de la línea 2143. |
| 2154 | ` }, ` | Delimita la estructura de la instrucción de la línea 2143. |
| 2155 | ` }), ` | Delimita la estructura de la instrucción de la línea 2143. |
| 2156 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 2157 | ` ) ` | Delimita la estructura de la instrucción de la línea 2143. |
| 2159 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 2161 | ` def test_administrador_edita_lote(self): ` | Define la función ` test_administrador_edita_lote ` con los parámetros ` self `. |
| 2162 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2164 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2166 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2167 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 2168 | ` resultado["data"]["actualizarLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2167. |
| 2169 | ` ) ` | Delimita la estructura de la instrucción de la línea 2167. |
| 2171 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2173 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2174 | ` self.lote.nombre, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2173. |
| 2175 | ` "Lote actualizado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2173. |
| 2176 | ` ) ` | Delimita la estructura de la instrucción de la línea 2173. |
| 2177 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2178 | ` self.lote.descripcion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2177. |
| 2179 | ` "Descripción actualizada", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2177. |
| 2180 | ` ) ` | Delimita la estructura de la instrucción de la línea 2177. |
| 2181 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2182 | ` self.lote.codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2181. |
| 2183 | ` "LOTE-EDIT-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2181. |
| 2184 | ` ) ` | Delimita la estructura de la instrucción de la línea 2181. |
| 2186 | ` def test_no_permite_nombre_vacio(self): ` | Define la función ` test_no_permite_nombre_vacio ` con los parámetros ` self `. |
| 2187 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2189 | ` resultado = self.ejecutar_mutacion(nombre="") ` | Asigna ` self.ejecutar_mutacion(nombre='') ` a ` resultado `. |
| 2191 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2192 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 2193 | ` resultado["data"]["actualizarLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2192. |
| 2194 | ` ) ` | Delimita la estructura de la instrucción de la línea 2192. |
| 2196 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2197 | ` self.assertEqual(self.lote.nombre, "Lote original") ` | Verifica que ambos valores sean iguales. |
| 2199 | ` def test_desactivar_lote_sin_animales(self): ` | Define la función ` test_desactivar_lote_sin_animales ` con los parámetros ` self `. |
| 2200 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2202 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 2203 | ` estado="INACTIVO" ` | Asigna o pasa ` "INACTIVO" ` al nombre ` estado `. |
| 2204 | ` ) ` | Delimita la estructura de la instrucción de la línea 2202. |
| 2206 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2207 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 2208 | ` resultado["data"]["actualizarLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2207. |
| 2209 | ` ) ` | Delimita la estructura de la instrucción de la línea 2207. |
| 2211 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2212 | ` self.assertEqual(self.lote.estado, "INACTIVO") ` | Verifica que ambos valores sean iguales. |
| 2214 | ` def test_no_desactivar_lote_con_animales(self): ` | Define la función ` test_no_desactivar_lote_con_animales ` con los parámetros ` self `. |
| 2215 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 2217 | ` raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` raza `. |
| 2218 | ` nombre="Brahman edición", ` | Asigna o pasa ` "Brahman edición" ` al nombre ` nombre `. |
| 2219 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 2220 | ` ) ` | Delimita la estructura de la instrucción de la línea 2217. |
| 2222 | ` animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` animal `. |
| 2223 | ` codigo="BOV-EDIT-001", ` | Asigna o pasa ` "BOV-EDIT-001" ` al nombre ` codigo `. |
| 2224 | ` nombre_identificador="Toro del lote", ` | Asigna o pasa ` "Toro del lote" ` al nombre ` nombre_identificador `. |
| 2225 | ` raza=raza, ` | Asigna o pasa ` raza ` al nombre ` raza `. |
| 2226 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 2227 | ` precio="5000.00", ` | Asigna o pasa ` "5000.00" ` al nombre ` precio `. |
| 2228 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 2229 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 2230 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 2231 | ` ) ` | Delimita la estructura de la instrucción de la línea 2222. |
| 2233 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2235 | ` resultado = self.ejecutar_mutacion( ` | Asigna el resultado de ` self.ejecutar_mutacion ` a ` resultado `. |
| 2236 | ` estado="INACTIVO" ` | Asigna o pasa ` "INACTIVO" ` al nombre ` estado `. |
| 2237 | ` ) ` | Delimita la estructura de la instrucción de la línea 2235. |
| 2239 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2240 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 2241 | ` resultado["data"]["actualizarLote"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2240. |
| 2242 | ` ) ` | Delimita la estructura de la instrucción de la línea 2240. |
| 2244 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2245 | ` animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2247 | ` self.assertEqual(self.lote.estado, "ACTIVO") ` | Verifica que ambos valores sean iguales. |
| 2248 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2249 | ` animal.lote_actual_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2248. |
| 2250 | ` self.lote.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2248. |
| 2251 | ` ) ` | Delimita la estructura de la instrucción de la línea 2248. |
| 2253 | ` def test_visitante_no_puede_editar_lote(self): ` | Define la función ` test_visitante_no_puede_editar_lote ` con los parámetros ` self `. |
| 2254 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2256 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2257 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 2258 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2257. |
| 2259 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 2257. |
| 2260 | ` ) ` | Delimita la estructura de la instrucción de la línea 2257. |
| 2262 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2263 | ` self.assertEqual(self.lote.nombre, "Lote original") ` | Verifica que ambos valores sean iguales. |
| 2265 | ` def test_usuario_normal_no_puede_editar_lote(self): ` | Define la función ` test_usuario_normal_no_puede_editar_lote ` con los parámetros ` self `. |
| 2266 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2268 | ` usuario = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` usuario `. |
| 2269 | ` username="usuario_edicion_lotes", ` | Asigna o pasa ` "usuario_edicion_lotes" ` al nombre ` username `. |
| 2270 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2271 | ` ) ` | Delimita la estructura de la instrucción de la línea 2268. |
| 2273 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2275 | ` resultado = self.ejecutar_mutacion() ` | Asigna ` self.ejecutar_mutacion() ` a ` resultado `. |
| 2277 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2279 | ` self.lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 2280 | ` self.assertEqual(self.lote.nombre, "Lote original") ` | Verifica que ambos valores sean iguales. |
| 2282 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2283 | ` # BOVIMEC - PRUEBAS DEL DETALLE DE LOTES ` | Comentario que describe ` BOVIMEC - PRUEBAS DEL DETALLE DE LOTES `. |
| 2284 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2286 | ` class DetalleLoteGraphQLTests(TestCase): ` | Define la clase ` DetalleLoteGraphQLTests ` que hereda de ` TestCase `. |
| 2288 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 2289 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2290 | ` from ganado.models import Lote, Raza, Ganado ` | Importa ` Lote, Raza, Ganado ` desde ` ganado.models `. |
| 2292 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 2294 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 2295 | ` username="admin_detalle_lote", ` | Asigna o pasa ` "admin_detalle_lote" ` al nombre ` username `. |
| 2296 | ` email="detalle_lote@example.com", ` | Asigna o pasa ` "detalle_lote@example.com" ` al nombre ` email `. |
| 2297 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2298 | ` ) ` | Delimita la estructura de la instrucción de la línea 2294. |
| 2300 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 2301 | ` codigo="LOTE-DETALLE-001", ` | Asigna o pasa ` "LOTE-DETALLE-001" ` al nombre ` codigo `. |
| 2302 | ` nombre="Lote de prueba", ` | Asigna o pasa ` "Lote de prueba" ` al nombre ` nombre `. |
| 2303 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 2304 | ` ) ` | Delimita la estructura de la instrucción de la línea 2300. |
| 2306 | ` raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` raza `. |
| 2307 | ` nombre="Brahman detalle lote", ` | Asigna o pasa ` "Brahman detalle lote" ` al nombre ` nombre `. |
| 2308 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 2309 | ` ) ` | Delimita la estructura de la instrucción de la línea 2306. |
| 2311 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 2312 | ` codigo="BOV-DETALLE-001", ` | Asigna o pasa ` "BOV-DETALLE-001" ` al nombre ` codigo `. |
| 2313 | ` nombre_identificador="Toro de prueba", ` | Asigna o pasa ` "Toro de prueba" ` al nombre ` nombre_identificador `. |
| 2314 | ` raza=raza, ` | Asigna o pasa ` raza ` al nombre ` raza `. |
| 2315 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 2316 | ` precio="6500.00", ` | Asigna o pasa ` "6500.00" ` al nombre ` precio `. |
| 2317 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 2318 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 2319 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 2320 | ` ) ` | Delimita la estructura de la instrucción de la línea 2311. |
| 2322 | ` def consultar_detalle(self): ` | Define la función ` consultar_detalle ` con los parámetros ` self `. |
| 2323 | ` import json ` | Importa ` json `. |
| 2325 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 2326 | ` query DetalleLote($loteId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleLote `. |
| 2327 | ` detalleLoteAdministrativo(loteId: $loteId) { ` | Solicita el campo GraphQL ` detalleLoteAdministrativo ` y abre su selección de campos internos. |
| 2328 | ` lote { ` | Solicita el campo GraphQL ` lote ` y abre su selección de campos internos. |
| 2329 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 2330 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 2331 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 2332 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 2333 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 2334 | ` } ` | Delimita la estructura de la instrucción de la línea 2325. |
| 2335 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 2336 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 2337 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 2338 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 2339 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 2340 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 2341 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 2342 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 2343 | ` } ` | Delimita la estructura de la instrucción de la línea 2325. |
| 2344 | ` } ` | Delimita la estructura de la instrucción de la línea 2325. |
| 2345 | ` } ` | Delimita la estructura de la instrucción de la línea 2325. |
| 2346 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 2325. |
| 2348 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 2349 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2348. |
| 2350 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 2351 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 2352 | ` "variables": {"loteId": self.lote.pk}, ` | Especifica el valor o tipo de ` variables ` mediante ` {"loteId": self.lote.pk} `. |
| 2353 | ` }), ` | Delimita la estructura de la instrucción de la línea 2348. |
| 2354 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 2355 | ` ) ` | Delimita la estructura de la instrucción de la línea 2348. |
| 2357 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 2359 | ` def test_administrador_consulta_animales_del_lote(self): ` | Define la función ` test_administrador_consulta_animales_del_lote ` con los parámetros ` self `. |
| 2360 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2362 | ` resultado = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` resultado `. |
| 2364 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2366 | ` detalle = resultado["data"]["detalleLoteAdministrativo"] ` | Asigna ` resultado['data']['detalleLoteAdministrativo'] ` a ` detalle `. |
| 2368 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2369 | ` detalle["lote"]["codigo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 2368. |
| 2370 | ` "LOTE-DETALLE-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2368. |
| 2371 | ` ) ` | Delimita la estructura de la instrucción de la línea 2368. |
| 2373 | ` self.assertEqual(detalle["lote"]["totalAnimales"], 1) ` | Verifica que ambos valores sean iguales. |
| 2374 | ` self.assertEqual(len(detalle["animales"]), 1) ` | Verifica que ambos valores sean iguales. |
| 2376 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2377 | ` detalle["animales"][0]["codigo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 2376. |
| 2378 | ` "BOV-DETALLE-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2376. |
| 2379 | ` ) ` | Delimita la estructura de la instrucción de la línea 2376. |
| 2381 | ` def test_visitante_no_puede_consultar_detalle(self): ` | Define la función ` test_visitante_no_puede_consultar_detalle ` con los parámetros ` self `. |
| 2382 | ` resultado = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` resultado `. |
| 2384 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2385 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 2386 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2385. |
| 2387 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 2385. |
| 2388 | ` ) ` | Delimita la estructura de la instrucción de la línea 2385. |
| 2389 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 2390 | ` resultado["data"]["detalleLoteAdministrativo"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2389. |
| 2391 | ` ) ` | Delimita la estructura de la instrucción de la línea 2389. |
| 2393 | ` def test_usuario_normal_no_puede_consultar_detalle(self): ` | Define la función ` test_usuario_normal_no_puede_consultar_detalle ` con los parámetros ` self `. |
| 2394 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2396 | ` usuario = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` usuario `. |
| 2397 | ` username="usuario_detalle_lote", ` | Asigna o pasa ` "usuario_detalle_lote" ` al nombre ` username `. |
| 2398 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 2399 | ` ) ` | Delimita la estructura de la instrucción de la línea 2396. |
| 2401 | ` self.client.force_login(usuario) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2403 | ` resultado = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` resultado `. |
| 2405 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 2406 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 2407 | ` resultado["data"]["detalleLoteAdministrativo"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 2406. |
| 2408 | ` ) ` | Delimita la estructura de la instrucción de la línea 2406. |
| 2410 | ` def test_consulta_no_modifica_animales(self): ` | Define la función ` test_consulta_no_modifica_animales ` con los parámetros ` self `. |
| 2411 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 2413 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 2415 | ` cantidad_antes = Ganado.objects.count() ` | Asigna ` Ganado.objects.count() ` a ` cantidad_antes `. |
| 2417 | ` resultado = self.consultar_detalle() ` | Asigna ` self.consultar_detalle() ` a ` resultado `. |
| 2419 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 2421 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 2422 | ` Ganado.objects.count(), ` | Cuenta los elementos que coinciden. |
| 2423 | ` cantidad_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2421. |
| 2424 | ` ) ` | Delimita la estructura de la instrucción de la línea 2421. |
