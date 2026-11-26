# backend/compradores/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/compradores/tests.py)

472 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 3 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 5 | ` from .models import Comprador ` | Importa ` Comprador ` desde ` .models `. |
| 8 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 9 | ` # PRUEBAS AUTOMATIZADAS DE COMPRADORES - BOVIMEC ` | Comentario que describe ` PRUEBAS AUTOMATIZADAS DE COMPRADORES - BOVIMEC `. |
| 10 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 12 | ` class CompradorTests(TestCase): ` | Define la clase ` CompradorTests ` que hereda de ` TestCase `. |
| 14 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 15 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 16 | ` Crear un comprador ficticio antes de cada prueba. ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 20 | ` nombres="Carlos Alberto", ` | Asigna o pasa ` "Carlos Alberto" ` al nombre ` nombres `. |
| 21 | ` apellidos="Perez Vargas", ` | Asigna o pasa ` "Perez Vargas" ` al nombre ` apellidos `. |
| 22 | ` ci_nit="98765432", ` | Asigna o pasa ` "98765432" ` al nombre ` ci_nit `. |
| 23 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 24 | ` email="carlos.prueba@example.com", ` | Asigna o pasa ` "carlos.prueba@example.com" ` al nombre ` email `. |
| 25 | ` direccion="Santa Cruz de la Sierra", ` | Asigna o pasa ` "Santa Cruz de la Sierra" ` al nombre ` direccion `. |
| 26 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 29 | ` def test_registrar_comprador(self): ` | Define la función ` test_registrar_comprador ` con los parámetros ` self `. |
| 30 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 31 | ` Verifica que un comprador se registre correctamente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 34 | ` comprador = Comprador.objects.get( ` | Asigna el resultado de ` Comprador.objects.get ` a ` comprador `. |
| 35 | ` ci_nit="98765432" ` | Asigna o pasa ` "98765432" ` al nombre ` ci_nit `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 39 | ` comprador.nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` "Carlos Alberto" ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 43 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 44 | ` comprador.apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` "Perez Vargas" ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 48 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 49 | ` comprador.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` "ACTIVO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 53 | ` def test_no_duplicar_ci_nit(self): ` | Define la función ` test_no_duplicar_ci_nit ` con los parámetros ` self `. |
| 54 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 55 | ` Verifica que no se puedan registrar dos compradores ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` con el mismo CI/NIT. ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 57 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 59 | ` with self.assertRaises(IntegrityError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(IntegrityError) `. |
| 60 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 61 | ` Comprador.objects.create( ` | Crea una instancia con los valores indicados. |
| 62 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 63 | ` apellidos="Lopez", ` | Asigna o pasa ` "Lopez" ` al nombre ` apellidos `. |
| 64 | ` ci_nit="98765432", ` | Asigna o pasa ` "98765432" ` al nombre ` ci_nit `. |
| 65 | ` telefono="70098765", ` | Asigna o pasa ` "70098765" ` al nombre ` telefono `. |
| 66 | ` email="juan.prueba@example.com", ` | Asigna o pasa ` "juan.prueba@example.com" ` al nombre ` email `. |
| 67 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 68 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 71 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 72 | ` Comprador.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 73 | ` ci_nit="98765432" ` | Asigna o pasa ` "98765432" ` al nombre ` ci_nit `. |
| 74 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 75 | ` 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 77 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 78 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 80 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 81 | ` from compradores.services import registrar_comprador_publico ` | Importa ` registrar_comprador_publico ` desde ` compradores.services `. |
| 84 | ` class RegistroCompradorPublicoTests(TestCase): ` | Define la clase ` RegistroCompradorPublicoTests ` que hereda de ` TestCase `. |
| 86 | ` def test_registrar_comprador_sin_cuenta_usuario(self): ` | Define la función ` test_registrar_comprador_sin_cuenta_usuario ` con los parámetros ` self `. |
| 87 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 88 | ` Verifica que un comprador pueda registrar ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` sus datos sin crear una cuenta de usuario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 90 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 92 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 93 | ` usuarios_antes = User.objects.count() ` | Asigna ` User.objects.count() ` a ` usuarios_antes `. |
| 95 | ` comprador = registrar_comprador_publico( ` | Asigna el resultado de ` registrar_comprador_publico ` a ` comprador `. |
| 96 | ` nombres="Pedro", ` | Asigna o pasa ` "Pedro" ` al nombre ` nombres `. |
| 97 | ` apellidos="Gomez", ` | Asigna o pasa ` "Gomez" ` al nombre ` apellidos `. |
| 98 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 99 | ` email="pedro@example.com", ` | Asigna o pasa ` "pedro@example.com" ` al nombre ` email `. |
| 100 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 103 | ` self.assertEqual(comprador.nombres, "Pedro") ` | Verifica que ambos valores sean iguales. |
| 104 | ` self.assertEqual(comprador.apellidos, "Gomez") ` | Verifica que ambos valores sean iguales. |
| 105 | ` self.assertEqual(comprador.estado, "ACTIVO") ` | Verifica que ambos valores sean iguales. |
| 107 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 108 | ` Comprador.objects.filter(pk=comprador.pk).exists() ` | Filtra los resultados con los criterios indicados. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 111 | ` # No se debe crear una cuenta para iniciar sesión. ` | Comentario que describe ` No se debe crear una cuenta para iniciar sesión. `. |
| 112 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 113 | ` User.objects.count(), ` | Cuenta los elementos que coinciden. |
| 114 | ` usuarios_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 116 | ` def test_no_registrar_comprador_sin_nombre(self): ` | Define la función ` test_no_registrar_comprador_sin_nombre ` con los parámetros ` self `. |
| 117 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 118 | ` Verifica que no se registre un comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` cuyo nombre contiene solamente espacios. ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 122 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 124 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 126 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 127 | ` registrar_comprador_publico( ` | Invoca ` registrar_comprador_publico ` con los argumentos indicados. |
| 128 | ` nombres=" ", ` | Asigna o pasa ` " " ` al nombre ` nombres `. |
| 129 | ` apellidos="Gomez", ` | Asigna o pasa ` "Gomez" ` al nombre ` apellidos `. |
| 130 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 131 | ` email="prueba@example.com", ` | Asigna o pasa ` "prueba@example.com" ` al nombre ` email `. |
| 132 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 135 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 136 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 137 | ` compradores_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 139 | ` def test_no_registrar_comprador_sin_nombre(self): ` | Define la función ` test_no_registrar_comprador_sin_nombre ` con los parámetros ` self `. |
| 140 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 141 | ` Verifica que no se registre un comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 142 | ` cuyo nombre contiene solamente espacios. ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 143 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 145 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 147 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 149 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 150 | ` registrar_comprador_publico( ` | Invoca ` registrar_comprador_publico ` con los argumentos indicados. |
| 151 | ` nombres=" ", ` | Asigna o pasa ` " " ` al nombre ` nombres `. |
| 152 | ` apellidos="Gomez", ` | Asigna o pasa ` "Gomez" ` al nombre ` apellidos `. |
| 153 | ` telefono="70012345", ` | Asigna o pasa ` "70012345" ` al nombre ` telefono `. |
| 154 | ` email="prueba@example.com", ` | Asigna o pasa ` "prueba@example.com" ` al nombre ` email `. |
| 155 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 158 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 159 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 160 | ` compradores_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 163 | ` def test_no_registrar_comprador_telefono_invalido(self): ` | Define la función ` test_no_registrar_comprador_telefono_invalido ` con los parámetros ` self `. |
| 164 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 165 | ` Verifica que no se registre un comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 166 | ` con un telefono que contiene letras. ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 167 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 169 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 171 | ` compradores_antes = Comprador.objects.count() ` | Asigna ` Comprador.objects.count() ` a ` compradores_antes `. |
| 173 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 174 | ` registrar_comprador_publico( ` | Invoca ` registrar_comprador_publico ` con los argumentos indicados. |
| 175 | ` nombres="Pedro", ` | Asigna o pasa ` "Pedro" ` al nombre ` nombres `. |
| 176 | ` apellidos="Gomez", ` | Asigna o pasa ` "Gomez" ` al nombre ` apellidos `. |
| 177 | ` telefono="ABC12345", ` | Asigna o pasa ` "ABC12345" ` al nombre ` telefono `. |
| 178 | ` email="pedro@example.com", ` | Asigna o pasa ` "pedro@example.com" ` al nombre ` email `. |
| 179 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 182 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 183 | ` Comprador.objects.count(), ` | Cuenta los elementos que coinciden. |
| 184 | ` compradores_antes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 185 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 187 | ` # ========================================== ` | Comentario o separador visual del código. |
| 188 | ` # BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES ` | Comentario que describe ` BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES `. |
| 189 | ` # ========================================== ` | Comentario o separador visual del código. |
| 191 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 192 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 193 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 195 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 196 | ` from compradores.services import ( ` | Importa ` registrar_comprador_administrativo, editar_comprador ` desde ` compradores.services `. |
| 197 | ` registrar_comprador_administrativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 198 | ` editar_comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 199 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 202 | ` class CompradoresAdministrativosTests(TestCase): ` | Define la clase ` CompradoresAdministrativosTests ` que hereda de ` TestCase `. |
| 204 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 205 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 207 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 208 | ` username="admin_compradores_prueba", ` | Asigna o pasa ` "admin_compradores_prueba" ` al nombre ` username `. |
| 209 | ` email="admin_compradores@example.com", ` | Asigna o pasa ` "admin_compradores@example.com" ` al nombre ` email `. |
| 210 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 213 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 214 | ` username="usuario_compradores_prueba", ` | Asigna o pasa ` "usuario_compradores_prueba" ` al nombre ` username `. |
| 215 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 218 | ` def test_administrador_registra_comprador(self): ` | Define la función ` test_administrador_registra_comprador ` con los parámetros ` self `. |
| 219 | ` comprador = registrar_comprador_administrativo( ` | Asigna el resultado de ` registrar_comprador_administrativo ` a ` comprador `. |
| 220 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 221 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 222 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 223 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 224 | ` ci_nit="12345678", ` | Asigna o pasa ` "12345678" ` al nombre ` ci_nit `. |
| 225 | ` email="juan@example.com", ` | Asigna o pasa ` "juan@example.com" ` al nombre ` email `. |
| 226 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 229 | ` self.assertEqual(comprador.nombres, "Juan") ` | Verifica que ambos valores sean iguales. |
| 230 | ` self.assertEqual(comprador.estado, "ACTIVO") ` | Verifica que ambos valores sean iguales. |
| 231 | ` self.assertEqual(Comprador.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 233 | ` def test_no_permite_ci_nit_duplicado(self): ` | Define la función ` test_no_permite_ci_nit_duplicado ` con los parámetros ` self `. |
| 234 | ` registrar_comprador_administrativo( ` | Invoca ` registrar_comprador_administrativo ` con los argumentos indicados. |
| 235 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 236 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 237 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 238 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 239 | ` ci_nit="12345678", ` | Asigna o pasa ` "12345678" ` al nombre ` ci_nit `. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 242 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 243 | ` registrar_comprador_administrativo( ` | Invoca ` registrar_comprador_administrativo ` con los argumentos indicados. |
| 244 | ` nombres="Pedro", ` | Asigna o pasa ` "Pedro" ` al nombre ` nombres `. |
| 245 | ` apellidos="López", ` | Asigna o pasa ` "López" ` al nombre ` apellidos `. |
| 246 | ` telefono="72345678", ` | Asigna o pasa ` "72345678" ` al nombre ` telefono `. |
| 247 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 248 | ` ci_nit="12345678", ` | Asigna o pasa ` "12345678" ` al nombre ` ci_nit `. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
| 251 | ` self.assertEqual(Comprador.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 253 | ` def test_rechaza_telefono_invalido(self): ` | Define la función ` test_rechaza_telefono_invalido ` con los parámetros ` self `. |
| 254 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 255 | ` registrar_comprador_administrativo( ` | Invoca ` registrar_comprador_administrativo ` con los argumentos indicados. |
| 256 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 257 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 258 | ` telefono="123", ` | Asigna o pasa ` "123" ` al nombre ` telefono `. |
| 259 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 255. |
| 262 | ` def test_administrador_edita_comprador(self): ` | Define la función ` test_administrador_edita_comprador ` con los parámetros ` self `. |
| 263 | ` comprador = registrar_comprador_administrativo( ` | Asigna el resultado de ` registrar_comprador_administrativo ` a ` comprador `. |
| 264 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 265 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 266 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 267 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 268 | ` ) ` | Delimita la estructura de la instrucción de la línea 263. |
| 270 | ` editar_comprador( ` | Invoca ` editar_comprador ` con los argumentos indicados. |
| 271 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 272 | ` nombres="Juan Carlos", ` | Asigna o pasa ` "Juan Carlos" ` al nombre ` nombres `. |
| 273 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 274 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 275 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 276 | ` estado="INACTIVO", ` | Asigna o pasa ` "INACTIVO" ` al nombre ` estado `. |
| 277 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 279 | ` comprador.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 281 | ` self.assertEqual(comprador.nombres, "Juan Carlos") ` | Verifica que ambos valores sean iguales. |
| 282 | ` self.assertEqual(comprador.estado, "INACTIVO") ` | Verifica que ambos valores sean iguales. |
| 284 | ` def test_usuario_normal_no_registra_comprador(self): ` | Define la función ` test_usuario_normal_no_registra_comprador ` con los parámetros ` self `. |
| 285 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 286 | ` registrar_comprador_administrativo( ` | Invoca ` registrar_comprador_administrativo ` con los argumentos indicados. |
| 287 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 288 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 289 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 290 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 293 | ` self.assertEqual(Comprador.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 295 | ` def test_usuario_normal_no_edita_comprador(self): ` | Define la función ` test_usuario_normal_no_edita_comprador ` con los parámetros ` self `. |
| 296 | ` comprador = registrar_comprador_administrativo( ` | Asigna el resultado de ` registrar_comprador_administrativo ` a ` comprador `. |
| 297 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 298 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 299 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 300 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 296. |
| 303 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 304 | ` editar_comprador( ` | Invoca ` editar_comprador ` con los argumentos indicados. |
| 305 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 306 | ` nombres="Nombre modificado", ` | Asigna o pasa ` "Nombre modificado" ` al nombre ` nombres `. |
| 307 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 308 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 309 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 304. |
| 312 | ` comprador.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 314 | ` self.assertEqual(comprador.nombres, "Juan") ` | Verifica que ambos valores sean iguales. |
| 316 | ` # ========================================== ` | Comentario o separador visual del código. |
| 317 | ` # BOVIMEC - PRUEBAS GRAPHQL DE COMPRADORES ` | Comentario que describe ` BOVIMEC - PRUEBAS GRAPHQL DE COMPRADORES `. |
| 318 | ` # ========================================== ` | Comentario o separador visual del código. |
| 320 | ` import json ` | Importa ` json `. |
| 322 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 323 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 325 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 328 | ` class CompradoresGraphQLTests(TestCase): ` | Define la clase ` CompradoresGraphQLTests ` que hereda de ` TestCase `. |
| 330 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 331 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 333 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 334 | ` username="admin_graphql_compradores", ` | Asigna o pasa ` "admin_graphql_compradores" ` al nombre ` username `. |
| 335 | ` email="graphql_compradores@example.com", ` | Asigna o pasa ` "graphql_compradores@example.com" ` al nombre ` email `. |
| 336 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 337 | ` ) ` | Delimita la estructura de la instrucción de la línea 333. |
| 339 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 340 | ` username="normal_graphql_compradores", ` | Asigna o pasa ` "normal_graphql_compradores" ` al nombre ` username `. |
| 341 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 342 | ` ) ` | Delimita la estructura de la instrucción de la línea 339. |
| 344 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 345 | ` nombres="Juan", ` | Asigna o pasa ` "Juan" ` al nombre ` nombres `. |
| 346 | ` apellidos="Pérez", ` | Asigna o pasa ` "Pérez" ` al nombre ` apellidos `. |
| 347 | ` ci_nit="12345678", ` | Asigna o pasa ` "12345678" ` al nombre ` ci_nit `. |
| 348 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 349 | ` email="juan@example.com", ` | Asigna o pasa ` "juan@example.com" ` al nombre ` email `. |
| 350 | ` direccion="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` direccion `. |
| 351 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 352 | ` ) ` | Delimita la estructura de la instrucción de la línea 344. |
| 354 | ` def ejecutar_graphql(self, consulta, variables=None): ` | Define la función ` ejecutar_graphql ` con los parámetros ` self, consulta, variables `. |
| 355 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 356 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 357 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 358 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 359 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 360 | ` }), ` | Delimita la estructura de la instrucción de la línea 355. |
| 361 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 362 | ` ) ` | Delimita la estructura de la instrucción de la línea 355. |
| 364 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 365 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 367 | ` # ====================================== ` | Comentario o separador visual del código. |
| 368 | ` # LISTAR COMPRADORES ` | Comentario que describe ` LISTAR COMPRADORES `. |
| 369 | ` # ====================================== ` | Comentario o separador visual del código. |
| 371 | ` def test_administrador_lista_compradores(self): ` | Define la función ` test_administrador_lista_compradores ` con los parámetros ` self `. |
| 372 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 374 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 375 | ` query { ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 376 | ` compradoresAdministrativos { ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 377 | ` id ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 378 | ` nombres ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 379 | ` apellidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 380 | ` telefono ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 381 | ` estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 382 | ` } ` | Delimita la estructura de la instrucción de la línea 374. |
| 383 | ` } ` | Delimita la estructura de la instrucción de la línea 374. |
| 384 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 386 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 388 | ` compradores = resultado["data"][ ` | Asigna ` resultado['data']['compradoresAdministrativos'] ` a ` compradores `. |
| 389 | ` "compradoresAdministrativos" ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 390 | ` ] ` | Delimita la estructura de la instrucción de la línea 388. |
| 392 | ` self.assertEqual(len(compradores), 1) ` | Verifica que ambos valores sean iguales. |
| 393 | ` self.assertEqual(compradores[0]["nombres"], "Juan") ` | Verifica que ambos valores sean iguales. |
| 395 | ` # ====================================== ` | Comentario o separador visual del código. |
| 396 | ` # DETALLE DE COMPRADOR ` | Comentario que describe ` DETALLE DE COMPRADOR `. |
| 397 | ` # ====================================== ` | Comentario o separador visual del código. |
| 399 | ` def test_administrador_consulta_detalle(self): ` | Define la función ` test_administrador_consulta_detalle ` con los parámetros ` self `. |
| 400 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 402 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 403 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 404 | ` query Detalle($compradorId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Detalle `. |
| 405 | ` detalleCompradorAdministrativo( ` | Invoca ` detalleCompradorAdministrativo ` con los argumentos indicados. |
| 406 | ` compradorId: $compradorId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` compradorId: $compradorId `. |
| 407 | ` ) { ` | Delimita la estructura de la instrucción de la línea 402. |
| 408 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 409 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 410 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 411 | ` ciNit ` | Solicita los campos GraphQL ` ciNit ` para esta respuesta. |
| 412 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 413 | ` email ` | Solicita los campos GraphQL ` email ` para esta respuesta. |
| 414 | ` direccion ` | Solicita los campos GraphQL ` direccion ` para esta respuesta. |
| 415 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 416 | ` } ` | Delimita la estructura de la instrucción de la línea 402. |
| 417 | ` } ` | Delimita la estructura de la instrucción de la línea 402. |
| 418 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 419 | ` {"compradorId": self.comprador.pk}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"compradorId": self.comprador.pk}, `. |
| 420 | ` ) ` | Delimita la estructura de la instrucción de la línea 402. |
| 422 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 424 | ` comprador = resultado["data"][ ` | Asigna ` resultado['data']['detalleCompradorAdministrativo'] ` a ` comprador `. |
| 425 | ` "detalleCompradorAdministrativo" ` | Aporta un valor o parte de la instrucción iniciada en la línea 424. |
| 426 | ` ] ` | Delimita la estructura de la instrucción de la línea 424. |
| 428 | ` self.assertEqual(comprador["ciNit"], "12345678") ` | Verifica que ambos valores sean iguales. |
| 429 | ` self.assertEqual(comprador["telefono"], "71234567") ` | Verifica que ambos valores sean iguales. |
| 431 | ` # ====================================== ` | Comentario o separador visual del código. |
| 432 | ` # REGISTRAR COMPRADOR ` | Comentario que describe ` REGISTRAR COMPRADOR `. |
| 433 | ` # ====================================== ` | Comentario o separador visual del código. |
| 435 | ` def test_administrador_crea_comprador(self): ` | Define la función ` test_administrador_crea_comprador ` con los parámetros ` self `. |
| 436 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 438 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 439 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 438. |
| 440 | ` mutation Crear($datos: RegistroCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Crear `. |
| 441 | ` crearComprador(datos: $datos) { ` | Solicita el campo GraphQL ` crearComprador ` y abre su selección de campos internos. |
| 442 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 443 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 444 | ` compradorId ` | Solicita los campos GraphQL ` compradorId ` para esta respuesta. |
| 445 | ` } ` | Delimita la estructura de la instrucción de la línea 438. |
| 446 | ` } ` | Delimita la estructura de la instrucción de la línea 438. |
| 447 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 438. |
| 448 | ` { ` | Delimita la estructura de la instrucción de la línea 438. |
| 449 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 450 | ` "nombres": "Pedro", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "nombres": "Pedro", `. |
| 451 | ` "apellidos": "López", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "apellidos": "López", `. |
| 452 | ` "telefono": "72345678", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "telefono": "72345678", `. |
| 453 | ` "ciNit": "87654321", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ciNit": "87654321", `. |
| 454 | ` "email": "pedro@example.com", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "email": "pedro@example.com", `. |
| 455 | ` "direccion": "Vallegrande", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "direccion": "Vallegrande", `. |
| 456 | ` "estado": "ACTIVO", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "estado": "ACTIVO", `. |
| 457 | ` } ` | Delimita la estructura de la instrucción de la línea 438. |
| 458 | ` }, ` | Delimita la estructura de la instrucción de la línea 438. |
| 459 | ` ) ` | Delimita la estructura de la instrucción de la línea 438. |
| 461 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 463 | ` respuesta = resultado["data"]["crearComprador"] ` | Asigna ` resultado['data']['crearComprador'] ` a ` respuesta `. |
| 465 | ` self.assertTrue(respuesta["exito"]) ` | Verifica que la condición sea verdadera. |
| 466 | ` self.assertEqual(Comprador.objects.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 468 | ` # ====================================== ` | Comentario o separador visual del código. |
| 469 | ` # EDITAR COMPRADOR ` | Comentario que describe ` EDITAR COMPRADOR `. |
| 470 | ` # ====================================== ` | Comentario o separador visual del código. |
| 472 | ` def test_administrador_actualiza_comprador(self): ` | Define la función ` test_administrador_actualiza_comprador ` con los parámetros ` self `. |
| 473 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 475 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 476 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 475. |
| 477 | ` mutation Editar($datos: EditarCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Editar `. |
| 478 | ` actualizarComprador(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarComprador ` y abre su selección de campos internos. |
| 479 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 480 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 481 | ` compradorId ` | Solicita los campos GraphQL ` compradorId ` para esta respuesta. |
| 482 | ` } ` | Delimita la estructura de la instrucción de la línea 475. |
| 483 | ` } ` | Delimita la estructura de la instrucción de la línea 475. |
| 484 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 475. |
| 485 | ` { ` | Delimita la estructura de la instrucción de la línea 475. |
| 486 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 487 | ` "compradorId": self.comprador.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "compradorId": self.comprador.pk, `. |
| 488 | ` "nombres": "Juan Carlos", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "nombres": "Juan Carlos", `. |
| 489 | ` "apellidos": "Pérez", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "apellidos": "Pérez", `. |
| 490 | ` "telefono": "71234567", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "telefono": "71234567", `. |
| 491 | ` "ciNit": "12345678", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ciNit": "12345678", `. |
| 492 | ` "email": "juan@example.com", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "email": "juan@example.com", `. |
| 493 | ` "direccion": "Santa Cruz", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "direccion": "Santa Cruz", `. |
| 494 | ` "estado": "INACTIVO", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "estado": "INACTIVO", `. |
| 495 | ` } ` | Delimita la estructura de la instrucción de la línea 475. |
| 496 | ` }, ` | Delimita la estructura de la instrucción de la línea 475. |
| 497 | ` ) ` | Delimita la estructura de la instrucción de la línea 475. |
| 499 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 500 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 501 | ` resultado["data"]["actualizarComprador"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 500. |
| 502 | ` ) ` | Delimita la estructura de la instrucción de la línea 500. |
| 504 | ` self.comprador.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 506 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 507 | ` self.comprador.nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 508 | ` "Juan Carlos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 509 | ` ) ` | Delimita la estructura de la instrucción de la línea 506. |
| 510 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 511 | ` self.comprador.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 510. |
| 512 | ` "INACTIVO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 510. |
| 513 | ` ) ` | Delimita la estructura de la instrucción de la línea 510. |
| 515 | ` # ====================================== ` | Comentario o separador visual del código. |
| 516 | ` # VALIDAR CI/NIT DUPLICADO ` | Comentario que describe ` VALIDAR CI/NIT DUPLICADO `. |
| 517 | ` # ====================================== ` | Comentario o separador visual del código. |
| 519 | ` def test_no_permite_ci_duplicado(self): ` | Define la función ` test_no_permite_ci_duplicado ` con los parámetros ` self `. |
| 520 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 522 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 523 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 522. |
| 524 | ` mutation Crear($datos: RegistroCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Crear `. |
| 525 | ` crearComprador(datos: $datos) { ` | Solicita el campo GraphQL ` crearComprador ` y abre su selección de campos internos. |
| 526 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 527 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 528 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 529 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 530 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 522. |
| 531 | ` { ` | Delimita la estructura de la instrucción de la línea 522. |
| 532 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 533 | ` "nombres": "Pedro", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "nombres": "Pedro", `. |
| 534 | ` "apellidos": "López", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "apellidos": "López", `. |
| 535 | ` "telefono": "72345678", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "telefono": "72345678", `. |
| 536 | ` "ciNit": "12345678", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ciNit": "12345678", `. |
| 537 | ` } ` | Delimita la estructura de la instrucción de la línea 522. |
| 538 | ` }, ` | Delimita la estructura de la instrucción de la línea 522. |
| 539 | ` ) ` | Delimita la estructura de la instrucción de la línea 522. |
| 541 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 542 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 543 | ` resultado["data"]["crearComprador"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 542. |
| 544 | ` ) ` | Delimita la estructura de la instrucción de la línea 542. |
| 545 | ` self.assertEqual(Comprador.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 547 | ` # ====================================== ` | Comentario o separador visual del código. |
| 548 | ` # SEGURIDAD: VISITANTE ` | Comentario que describe ` SEGURIDAD: VISITANTE `. |
| 549 | ` # ====================================== ` | Comentario o separador visual del código. |
| 551 | ` def test_visitante_no_puede_listar(self): ` | Define la función ` test_visitante_no_puede_listar ` con los parámetros ` self `. |
| 553 | ` # ====================================== ` | Comentario o separador visual del código. |
| 554 | ` # SEGURIDAD: USUARIO NORMAL ` | Comentario que describe ` SEGURIDAD: USUARIO NORMAL `. |
| 555 | ` # ====================================== ` | Comentario o separador visual del código. |
| 557 | ` def test_usuario_normal_no_puede_crear(self): ` | Define la función ` test_usuario_normal_no_puede_crear ` con los parámetros ` self `. |
| 558 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 560 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 561 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 560. |
| 562 | ` mutation Crear($datos: RegistroCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Crear `. |
| 563 | ` crearComprador(datos: $datos) { ` | Solicita el campo GraphQL ` crearComprador ` y abre su selección de campos internos. |
| 564 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 565 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 566 | ` } ` | Delimita la estructura de la instrucción de la línea 560. |
| 567 | ` } ` | Delimita la estructura de la instrucción de la línea 560. |
| 568 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 560. |
| 569 | ` { ` | Delimita la estructura de la instrucción de la línea 560. |
| 570 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 571 | ` "nombres": "Pedro", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "nombres": "Pedro", `. |
| 572 | ` "apellidos": "López", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "apellidos": "López", `. |
| 573 | ` "telefono": "72345678", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "telefono": "72345678", `. |
| 574 | ` } ` | Delimita la estructura de la instrucción de la línea 560. |
| 575 | ` }, ` | Delimita la estructura de la instrucción de la línea 560. |
| 576 | ` ) ` | Delimita la estructura de la instrucción de la línea 560. |
| 578 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 579 | ` self.assertEqual(Comprador.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
