# backend/ganado/test_graphql_cabezas_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_graphql_cabezas_v2.py)

889 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import UTC, datetime ` | Importa ` UTC, datetime ` desde ` datetime `. |
| 3 | ` from types import SimpleNamespace ` | Importa ` SimpleNamespace ` desde ` types `. |
| 4 | ` from typing import Any ` | Importa ` Any ` desde ` typing `. |
| 5 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 7 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 8 | ` from django.contrib.auth.models import AnonymousUser ` | Importa ` AnonymousUser ` desde ` django.contrib.auth.models `. |
| 9 | ` from django.test import RequestFactory, TestCase ` | Importa ` RequestFactory, TestCase ` desde ` django.test `. |
| 11 | ` from config.schema import schema ` | Importa ` schema ` desde ` config.schema `. |
| 12 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 14 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 15 | ` class GraphQLCabezasV2Tests(TestCase): ` | Define la clase ` GraphQLCabezasV2Tests ` que hereda de ` TestCase `. |
| 16 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 17 | ` Pruebas de integración de GraphQL para el inventario ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` de ganado por cabezas de BoviMec-V2. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 20 | ` Verifica: ` | Especifica el valor o tipo de ` Verifica ` con el contenido que sigue. |
| 21 | ` 1. Consulta autorizada del inventario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 22 | ` 2. Protección frente a usuarios sin permisos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 23 | ` 3. Protección frente a usuarios anónimos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 24 | ` 4. Consulta del historial de movimientos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 26 | ` Django utiliza una base de datos temporal para ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 27 | ` ejecutar estas pruebas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 28 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 30 | ` @classmethod ` | Aplica ` classmethod ` como decorador a ` setUpTestData `. |
| 31 | ` def setUpTestData(cls): ` | Define la función ` setUpTestData ` con los parámetros ` cls `. |
| 32 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 34 | ` cls.administrador = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` cls.administrador `. |
| 35 | ` username="admin_graphql_cabezas_v2", ` | Asigna o pasa ` "admin_graphql_cabezas_v2" ` al nombre ` username `. |
| 36 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 37 | ` is_staff=True, ` | Asigna o pasa ` True ` al nombre ` is_staff `. |
| 38 | ` is_active=True, ` | Asigna o pasa ` True ` al nombre ` is_active `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 41 | ` cls.usuario_normal = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` cls.usuario_normal `. |
| 42 | ` username="usuario_graphql_cabezas_v2", ` | Asigna o pasa ` "usuario_graphql_cabezas_v2" ` al nombre ` username `. |
| 43 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 44 | ` is_staff=False, ` | Asigna o pasa ` False ` al nombre ` is_staff `. |
| 45 | ` is_active=True, ` | Asigna o pasa ` True ` al nombre ` is_active `. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 48 | ` cls.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` cls.lote `. |
| 49 | ` codigo="TEST-GQL-CAB-001", ` | Asigna o pasa ` "TEST-GQL-CAB-001" ` al nombre ` codigo `. |
| 50 | ` nombre="Lote GraphQL de prueba", ` | Asigna o pasa ` "Lote GraphQL de prueba" ` al nombre ` nombre `. |
| 51 | ` descripcion="Pruebas de integración GraphQL", ` | Asigna o pasa ` "Pruebas de integración GraphQL" ` al nombre ` descripcion `. |
| 52 | ` cantidad_inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` cantidad_inicial `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 54 | ` cls.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` cls.comprador `. |
| 55 | ` nombres="Comprador", ` | Asigna o pasa ` "Comprador" ` al nombre ` nombres `. |
| 56 | ` apellidos="Prueba GraphQL", ` | Asigna o pasa ` "Prueba GraphQL" ` al nombre ` apellidos `. |
| 57 | ` ci_nit="TEST-GQL-CAB-001", ` | Asigna o pasa ` "TEST-GQL-CAB-001" ` al nombre ` ci_nit `. |
| 58 | ` telefono="70000000", ` | Asigna o pasa ` "70000000" ` al nombre ` telefono `. |
| 59 | ` email="graphql-cabezas@example.com", ` | Asigna o pasa ` "graphql-cabezas@example.com" ` al nombre ` email `. |
| 60 | ` direccion="Direccion temporal de pruebas", ` | Asigna o pasa ` "Direccion temporal de pruebas" ` al nombre ` direccion `. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 63 | ` def ejecutar( ` | Define la función ` ejecutar ` con los parámetros ` self, consulta, usuario, variables `. |
| 64 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` consulta: str, ` | Especifica el valor o tipo de ` consulta ` mediante ` str `. |
| 66 | ` usuario: Any = None, ` | Especifica el valor o tipo de ` usuario ` mediante ` Any = None `. |
| 67 | ` variables: dict[str, Any] \| None = None, ` | Especifica el valor o tipo de ` variables ` mediante ` dict[str, Any] \| None = None `. |
| 68 | ` ): ` | Delimita la estructura de la instrucción de la línea 63. |
| 69 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 70 | ` Ejecuta consultas GraphQL con un contexto ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` de autenticación equivalente al esperado ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 72 | ` por los resolvers de BoviMec-V2. ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 73 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 75 | ` request = RequestFactory().post("/graphql/") ` | Asigna ` RequestFactory().post('/graphql/') ` a ` request `. |
| 77 | ` if usuario is not None: ` | Ejecuta esta rama si se cumple ` usuario is not None `. |
| 78 | ` request.user = usuario ` | Asigna ` usuario ` a ` request.user `. |
| 79 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 80 | ` request.user = AnonymousUser() ` | Asigna ` AnonymousUser() ` a ` request.user `. |
| 82 | ` contexto = SimpleNamespace(request=request) ` | Asigna ` SimpleNamespace(request=request) ` a ` contexto `. |
| 84 | ` return schema.execute_sync( ` | Devuelve el resultado de ` schema.execute_sync ` al llamador. |
| 85 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` variable_values=variables or {}, ` | Asigna o pasa ` variables or {} ` al nombre ` variable_values `. |
| 87 | ` context_value=contexto, ` | Asigna o pasa ` contexto ` al nombre ` context_value `. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 90 | ` def test_01_resumen_autorizado(self): ` | Define la función ` test_01_resumen_autorizado ` con los parámetros ` self `. |
| 91 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 92 | ` Un administrador debe poder consultar ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 93 | ` correctamente las existencias de un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 94 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 96 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 97 | ` query Resumen($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Resumen `. |
| 98 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 99 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 100 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 101 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 102 | ` ventasPendientes ` | Solicita los campos GraphQL ` ventasPendientes ` para esta respuesta. |
| 103 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 104 | ` modoCompatible ` | Solicita los campos GraphQL ` modoCompatible ` para esta respuesta. |
| 105 | ` } ` | Delimita la estructura de la instrucción de la línea 96. |
| 106 | ` } ` | Delimita la estructura de la instrucción de la línea 96. |
| 107 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 109 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 110 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 112 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 113 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 114 | ` }, ` | Delimita la estructura de la instrucción de la línea 109. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 117 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 118 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` # Validación explícita para evitar errores ` | Comentario que describe ` Validación explícita para evitar errores `. |
| 123 | ` # de tipo OptionalSubscript en Pylance. ` | Comentario que describe ` de tipo OptionalSubscript en Pylance. `. |
| 124 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 126 | ` resumen = resultado.data["resumenCabezasLoteV2"] ` | Asigna ` resultado.data['resumenCabezasLoteV2'] ` a ` resumen `. |
| 128 | ` self.assertIsNotNone(resumen) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 130 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 131 | ` resumen["cantidadInicial"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` 100, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 136 | ` resumen["bajas"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 140 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 141 | ` resumen["ventasConfirmadas"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 142 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 145 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 146 | ` resumen["ventasPendientes"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 147 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 148 | ` ) ` | Delimita la estructura de la instrucción de la línea 145. |
| 150 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 151 | ` resumen["cabezasActuales"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` 100, ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 155 | ` def test_02_usuario_sin_permisos(self): ` | Define la función ` test_02_usuario_sin_permisos ` con los parámetros ` self `. |
| 156 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 157 | ` Un usuario autenticado sin permisos ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 158 | ` administrativos no debe acceder al inventario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 159 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 161 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 162 | ` query Resumen($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Resumen `. |
| 163 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 164 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 165 | ` } ` | Delimita la estructura de la instrucción de la línea 161. |
| 166 | ` } ` | Delimita la estructura de la instrucción de la línea 161. |
| 167 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 169 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 170 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 171 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 172 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 173 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 174 | ` }, ` | Delimita la estructura de la instrucción de la línea 169. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 177 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 178 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 179 | ` "Se esperaba un error de autorización.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 182 | ` # Pylance necesita saber que errors no es None. ` | Comentario que describe ` Pylance necesita saber que errors no es None. `. |
| 183 | ` assert resultado.errors is not None ` | Exige que ` resultado.errors is not None ` sea verdadero. |
| 185 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 186 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 187 | ` str(resultado.errors[0]), ` | Invoca ` str ` con los argumentos indicados. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` def test_03_usuario_anonimo(self): ` | Define la función ` test_03_usuario_anonimo ` con los parámetros ` self `. |
| 191 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 192 | ` Un visitante sin iniciar sesión no debe ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 193 | ` poder consultar el inventario administrativo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 194 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 196 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 197 | ` query Resumen($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Resumen `. |
| 198 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 199 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 200 | ` } ` | Delimita la estructura de la instrucción de la línea 196. |
| 201 | ` } ` | Delimita la estructura de la instrucción de la línea 196. |
| 202 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 204 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 205 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 207 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 208 | ` }, ` | Delimita la estructura de la instrucción de la línea 204. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 211 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 212 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 213 | ` "Se esperaba un error de autorización.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 214 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 216 | ` # Validación de tipo para Pylance. ` | Comentario que describe ` Validación de tipo para Pylance. `. |
| 217 | ` assert resultado.errors is not None ` | Exige que ` resultado.errors is not None ` sea verdadero. |
| 219 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 220 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` str(resultado.errors[0]), ` | Invoca ` str ` con los argumentos indicados. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` def test_04_movimientos_inicialmente_vacios(self): ` | Define la función ` test_04_movimientos_inicialmente_vacios ` con los parámetros ` self `. |
| 225 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 226 | ` Un lote sin ventas ni bajas registradas ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 227 | ` debe devolver una lista vacía de movimientos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 228 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 230 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 231 | ` query Movimientos($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Movimientos `. |
| 232 | ` movimientosCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` movimientosCabezasLoteV2 ` y abre su selección de campos internos. |
| 233 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 234 | ` tipo ` | Solicita los campos GraphQL ` tipo ` para esta respuesta. |
| 235 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 236 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 237 | ` causa ` | Solicita los campos GraphQL ` causa ` para esta respuesta. |
| 238 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 239 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 240 | ` estadoVenta ` | Solicita los campos GraphQL ` estadoVenta ` para esta respuesta. |
| 241 | ` } ` | Delimita la estructura de la instrucción de la línea 230. |
| 242 | ` } ` | Delimita la estructura de la instrucción de la línea 230. |
| 243 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 245 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 246 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 247 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 248 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 249 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 250 | ` }, ` | Delimita la estructura de la instrucción de la línea 245. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 253 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 254 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 253. |
| 255 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 253. |
| 256 | ` ) ` | Delimita la estructura de la instrucción de la línea 253. |
| 258 | ` # Evita reportOptionalSubscript. ` | Comentario que describe ` Evita reportOptionalSubscript. `. |
| 259 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 261 | ` movimientos = resultado.data[ ` | Asigna ` resultado.data['movimientosCabezasLoteV2'] ` a ` movimientos `. |
| 262 | ` "movimientosCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 261. |
| 263 | ` ] ` | Delimita la estructura de la instrucción de la línea 261. |
| 265 | ` self.assertIsNotNone(movimientos) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 267 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 268 | ` movimientos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 269 | ` [], ` | Delimita la estructura de la instrucción de la línea 267. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 267. |
| 272 | ` def consultar_resumen(self): ` | Define la función ` consultar_resumen ` con los parámetros ` self `. |
| 273 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 274 | ` query Resumen($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Resumen `. |
| 275 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 276 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 277 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 278 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 279 | ` ventasPendientes ` | Solicita los campos GraphQL ` ventasPendientes ` para esta respuesta. |
| 280 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 281 | ` } ` | Delimita la estructura de la instrucción de la línea 273. |
| 282 | ` } ` | Delimita la estructura de la instrucción de la línea 273. |
| 283 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 285 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 286 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 285. |
| 287 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 288 | ` variables={"loteId": str(self.lote.pk)}, ` | Asigna o pasa ` {"loteId": str(self.lote.pk)} ` al nombre ` variables `. |
| 289 | ` ) ` | Delimita la estructura de la instrucción de la línea 285. |
| 291 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 292 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 294 | ` resumen = resultado.data["resumenCabezasLoteV2"] ` | Asigna ` resultado.data['resumenCabezasLoteV2'] ` a ` resumen `. |
| 295 | ` self.assertIsNotNone(resumen) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 297 | ` return resumen ` | Devuelve ` resumen ` al llamador. |
| 299 | ` def registrar_venta_prueba(self, cantidad): ` | Define la función ` registrar_venta_prueba ` con los parámetros ` self, cantidad `. |
| 300 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 301 | ` mutation RegistrarVenta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarVenta `. |
| 302 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 303 | ` $compradorId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $compradorId: Int! `. |
| 304 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 305 | ` $precioTotal: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $precioTotal: String! `. |
| 306 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 307 | ` ) { ` | Delimita la estructura de la instrucción de la línea 300. |
| 308 | ` registrarVentaCabezasLoteV2( ` | Invoca ` registrarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 309 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 310 | ` compradorId: $compradorId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` compradorId: $compradorId `. |
| 311 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 312 | ` precioTotal: $precioTotal ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` precioTotal: $precioTotal `. |
| 313 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 314 | ` ) { ` | Delimita la estructura de la instrucción de la línea 300. |
| 315 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 316 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 317 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 318 | ` } ` | Delimita la estructura de la instrucción de la línea 300. |
| 319 | ` } ` | Delimita la estructura de la instrucción de la línea 300. |
| 320 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 322 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 323 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 324 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 325 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 326 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 327 | ` "compradorId": self.comprador.pk, ` | Especifica el valor o tipo de ` compradorId ` mediante ` self.comprador.pk `. |
| 328 | ` "cantidad": cantidad, ` | Especifica el valor o tipo de ` cantidad ` mediante ` cantidad `. |
| 329 | ` "precioTotal": "15000.00", ` | Especifica el valor o tipo de ` precioTotal ` mediante ` "15000.00" `. |
| 330 | ` "observacion": "Prueba automatizada", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Prueba automatizada" `. |
| 331 | ` }, ` | Delimita la estructura de la instrucción de la línea 322. |
| 332 | ` ) ` | Delimita la estructura de la instrucción de la línea 322. |
| 334 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 335 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 337 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarVentaCabezasLoteV2'] ` a ` respuesta `. |
| 338 | ` "registrarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` ] ` | Delimita la estructura de la instrucción de la línea 337. |
| 341 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 342 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 341. |
| 343 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 341. |
| 344 | ` ) ` | Delimita la estructura de la instrucción de la línea 341. |
| 346 | ` self.assertIsNotNone(respuesta["ventaId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 348 | ` return respuesta["ventaId"] ` | Devuelve ` respuesta['ventaId'] ` al llamador. |
| 350 | ` def test_05_baja_descuenta_existencias(self): ` | Define la función ` test_05_baja_descuenta_existencias ` con los parámetros ` self `. |
| 351 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 352 | ` mutation RegistrarBaja( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarBaja `. |
| 353 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 354 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 355 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 356 | ` $causa: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $causa: String! `. |
| 357 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 358 | ` ) { ` | Delimita la estructura de la instrucción de la línea 351. |
| 359 | ` registrarBajaCabezasLoteV2( ` | Invoca ` registrarBajaCabezasLoteV2 ` con los argumentos indicados. |
| 360 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 361 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 362 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 363 | ` causa: $causa ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` causa: $causa `. |
| 364 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 365 | ` ) { ` | Delimita la estructura de la instrucción de la línea 351. |
| 366 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 367 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 368 | ` movimientoId ` | Solicita los campos GraphQL ` movimientoId ` para esta respuesta. |
| 369 | ` } ` | Delimita la estructura de la instrucción de la línea 351. |
| 370 | ` } ` | Delimita la estructura de la instrucción de la línea 351. |
| 371 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 351. |
| 373 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 374 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 373. |
| 375 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 376 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 377 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 378 | ` "cantidad": 5, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 5 `. |
| 379 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 380 | ` "causa": "MORTALIDAD", ` | Especifica el valor o tipo de ` causa ` mediante ` "MORTALIDAD" `. |
| 381 | ` "observacion": "Baja temporal de prueba", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Baja temporal de prueba" `. |
| 382 | ` }, ` | Delimita la estructura de la instrucción de la línea 373. |
| 383 | ` ) ` | Delimita la estructura de la instrucción de la línea 373. |
| 385 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 386 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 388 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarBajaCabezasLoteV2'] ` a ` respuesta `. |
| 389 | ` "registrarBajaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 390 | ` ] ` | Delimita la estructura de la instrucción de la línea 388. |
| 392 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 393 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 392. |
| 394 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 392. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 392. |
| 397 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 399 | ` self.assertEqual(resumen["cantidadInicial"], 100) ` | Verifica que ambos valores sean iguales. |
| 400 | ` self.assertEqual(resumen["bajas"], 5) ` | Verifica que ambos valores sean iguales. |
| 401 | ` self.assertEqual(resumen["cabezasActuales"], 95) ` | Verifica que ambos valores sean iguales. |
| 403 | ` def test_06_venta_pendiente_no_descuenta(self): ` | Define la función ` test_06_venta_pendiente_no_descuenta ` con los parámetros ` self `. |
| 404 | ` self.registrar_venta_prueba(10) ` | Invoca ` self.registrar_venta_prueba ` con los argumentos indicados. |
| 406 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 408 | ` self.assertEqual(resumen["ventasPendientes"], 10) ` | Verifica que ambos valores sean iguales. |
| 409 | ` self.assertEqual(resumen["ventasConfirmadas"], 0) ` | Verifica que ambos valores sean iguales. |
| 410 | ` self.assertEqual(resumen["cabezasActuales"], 100) ` | Verifica que ambos valores sean iguales. |
| 412 | ` def test_07_confirmar_venta_descuenta(self): ` | Define la función ` test_07_confirmar_venta_descuenta ` con los parámetros ` self `. |
| 413 | ` venta_id = self.registrar_venta_prueba(10) ` | Asigna ` self.registrar_venta_prueba(10) ` a ` venta_id `. |
| 415 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 416 | ` mutation ConfirmarVenta($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ConfirmarVenta `. |
| 417 | ` confirmarVentaCabezasLoteV2( ` | Invoca ` confirmarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 418 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 419 | ` ) { ` | Delimita la estructura de la instrucción de la línea 415. |
| 420 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 421 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 422 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 423 | ` } ` | Delimita la estructura de la instrucción de la línea 415. |
| 424 | ` } ` | Delimita la estructura de la instrucción de la línea 415. |
| 425 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 415. |
| 427 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 428 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 427. |
| 429 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 430 | ` variables={"ventaId": str(venta_id)}, ` | Asigna o pasa ` {"ventaId": str(venta_id)} ` al nombre ` variables `. |
| 431 | ` ) ` | Delimita la estructura de la instrucción de la línea 427. |
| 433 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 434 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 436 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['confirmarVentaCabezasLoteV2'] ` a ` respuesta `. |
| 437 | ` "confirmarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 436. |
| 438 | ` ] ` | Delimita la estructura de la instrucción de la línea 436. |
| 440 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 441 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 442 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 443 | ` ) ` | Delimita la estructura de la instrucción de la línea 440. |
| 445 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 447 | ` self.assertEqual(resumen["ventasPendientes"], 0) ` | Verifica que ambos valores sean iguales. |
| 448 | ` self.assertEqual(resumen["ventasConfirmadas"], 10) ` | Verifica que ambos valores sean iguales. |
| 449 | ` self.assertEqual(resumen["cabezasActuales"], 90) ` | Verifica que ambos valores sean iguales. |
| 451 | ` def test_08_cancelar_venta_pendiente(self): ` | Define la función ` test_08_cancelar_venta_pendiente ` con los parámetros ` self `. |
| 452 | ` venta_id = self.registrar_venta_prueba(10) ` | Asigna ` self.registrar_venta_prueba(10) ` a ` venta_id `. |
| 454 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 455 | ` mutation CancelarVenta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CancelarVenta `. |
| 456 | ` $ventaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ventaId: ID! `. |
| 457 | ` $motivo: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $motivo: String! `. |
| 458 | ` ) { ` | Delimita la estructura de la instrucción de la línea 454. |
| 459 | ` cancelarVentaCabezasLoteV2( ` | Invoca ` cancelarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 460 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 461 | ` motivo: $motivo ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` motivo: $motivo `. |
| 462 | ` ) { ` | Delimita la estructura de la instrucción de la línea 454. |
| 463 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 464 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 465 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 466 | ` } ` | Delimita la estructura de la instrucción de la línea 454. |
| 467 | ` } ` | Delimita la estructura de la instrucción de la línea 454. |
| 468 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 454. |
| 470 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 471 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 470. |
| 472 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 473 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 474 | ` "ventaId": str(venta_id), ` | Especifica el valor o tipo de ` ventaId ` mediante ` str(venta_id) `. |
| 475 | ` "motivo": "Cancelacion de prueba", ` | Especifica el valor o tipo de ` motivo ` mediante ` "Cancelacion de prueba" `. |
| 476 | ` }, ` | Delimita la estructura de la instrucción de la línea 470. |
| 477 | ` ) ` | Delimita la estructura de la instrucción de la línea 470. |
| 479 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 480 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 482 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['cancelarVentaCabezasLoteV2'] ` a ` respuesta `. |
| 483 | ` "cancelarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 482. |
| 484 | ` ] ` | Delimita la estructura de la instrucción de la línea 482. |
| 486 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 487 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 486. |
| 488 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 486. |
| 489 | ` ) ` | Delimita la estructura de la instrucción de la línea 486. |
| 491 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 493 | ` self.assertEqual(resumen["ventasPendientes"], 0) ` | Verifica que ambos valores sean iguales. |
| 494 | ` self.assertEqual(resumen["ventasConfirmadas"], 0) ` | Verifica que ambos valores sean iguales. |
| 495 | ` self.assertEqual(resumen["cabezasActuales"], 100) ` | Verifica que ambos valores sean iguales. |
| 498 | ` def test_09_no_permitir_venta_superior_al_stock(self): ` | Define la función ` test_09_no_permitir_venta_superior_al_stock ` con los parámetros ` self `. |
| 499 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 500 | ` Verifica que el sistema rechace una venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 501 | ` cuando se solicita una cantidad superior ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 502 | ` a las existencias disponibles. ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 504 | ` Lote inicial: 100 cabezas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 505 | ` Venta solicitada: 101 cabezas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 506 | ` Resultado esperado: venta rechazada. ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 507 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 499. |
| 509 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 510 | ` mutation RegistrarVenta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarVenta `. |
| 511 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 512 | ` $compradorId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $compradorId: Int! `. |
| 513 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 514 | ` $precioTotal: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $precioTotal: String! `. |
| 515 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 516 | ` ) { ` | Delimita la estructura de la instrucción de la línea 509. |
| 517 | ` registrarVentaCabezasLoteV2( ` | Invoca ` registrarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 518 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 519 | ` compradorId: $compradorId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` compradorId: $compradorId `. |
| 520 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 521 | ` precioTotal: $precioTotal ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` precioTotal: $precioTotal `. |
| 522 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 523 | ` ) { ` | Delimita la estructura de la instrucción de la línea 509. |
| 524 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 525 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 526 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 527 | ` } ` | Delimita la estructura de la instrucción de la línea 509. |
| 528 | ` } ` | Delimita la estructura de la instrucción de la línea 509. |
| 529 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 509. |
| 531 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 532 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 531. |
| 533 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 534 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 535 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 536 | ` "compradorId": self.comprador.pk, ` | Especifica el valor o tipo de ` compradorId ` mediante ` self.comprador.pk `. |
| 537 | ` "cantidad": 101, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 101 `. |
| 538 | ` "precioTotal": "15000.00", ` | Especifica el valor o tipo de ` precioTotal ` mediante ` "15000.00" `. |
| 539 | ` "observacion": "Prueba de venta sin stock", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Prueba de venta sin stock" `. |
| 540 | ` }, ` | Delimita la estructura de la instrucción de la línea 531. |
| 541 | ` ) ` | Delimita la estructura de la instrucción de la línea 531. |
| 543 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 544 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 543. |
| 545 | ` resultado.errors, ` | Aporta un valor o parte de la instrucción iniciada en la línea 543. |
| 546 | ` ) ` | Delimita la estructura de la instrucción de la línea 543. |
| 548 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 550 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarVentaCabezasLoteV2'] ` a ` respuesta `. |
| 551 | ` "registrarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 550. |
| 552 | ` ] ` | Delimita la estructura de la instrucción de la línea 550. |
| 554 | ` # La operación debe ser rechazada. ` | Comentario que describe ` La operación debe ser rechazada. `. |
| 555 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 556 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 555. |
| 557 | ` "El sistema permitió una venta superior al stock.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 555. |
| 558 | ` ) ` | Delimita la estructura de la instrucción de la línea 555. |
| 560 | ` # Debe informar la cantidad disponible. ` | Comentario que describe ` Debe informar la cantidad disponible. `. |
| 561 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 562 | ` "Solo quedan 100 cabezas", ` | Aporta un valor o parte de la instrucción iniciada en la línea 561. |
| 563 | ` str(respuesta["mensaje"]), ` | Invoca ` str ` con los argumentos indicados. |
| 564 | ` ) ` | Delimita la estructura de la instrucción de la línea 561. |
| 566 | ` # No debe crearse una venta. ` | Comentario que describe ` No debe crearse una venta. `. |
| 567 | ` self.assertIsNone(respuesta["ventaId"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 569 | ` # El inventario debe permanecer intacto. ` | Comentario que describe ` El inventario debe permanecer intacto. `. |
| 570 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 572 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 573 | ` resumen["cantidadInicial"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 572. |
| 574 | ` 100, ` | Aporta un valor o parte de la instrucción iniciada en la línea 572. |
| 575 | ` ) ` | Delimita la estructura de la instrucción de la línea 572. |
| 577 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 578 | ` resumen["ventasPendientes"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 577. |
| 579 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 577. |
| 580 | ` ) ` | Delimita la estructura de la instrucción de la línea 577. |
| 582 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 583 | ` resumen["ventasConfirmadas"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 584 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 585 | ` ) ` | Delimita la estructura de la instrucción de la línea 582. |
| 587 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 588 | ` resumen["cabezasActuales"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 589 | ` 100, ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 590 | ` ) ` | Delimita la estructura de la instrucción de la línea 587. |
| 592 | ` def test_10_no_confirmar_venta_dos_veces(self): ` | Define la función ` test_10_no_confirmar_venta_dos_veces ` con los parámetros ` self `. |
| 593 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 594 | ` Una venta confirmada no puede descontar ` | Aporta un valor o parte de la instrucción iniciada en la línea 593. |
| 595 | ` dos veces las mismas cabezas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 593. |
| 596 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 593. |
| 598 | ` venta_id = self.registrar_venta_prueba(10) ` | Asigna ` self.registrar_venta_prueba(10) ` a ` venta_id `. |
| 600 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 601 | ` mutation ConfirmarVenta($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ConfirmarVenta `. |
| 602 | ` confirmarVentaCabezasLoteV2( ` | Invoca ` confirmarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 603 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 604 | ` ) { ` | Delimita la estructura de la instrucción de la línea 600. |
| 605 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 606 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 607 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 608 | ` } ` | Delimita la estructura de la instrucción de la línea 600. |
| 609 | ` } ` | Delimita la estructura de la instrucción de la línea 600. |
| 610 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 600. |
| 612 | ` primera = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` primera `. |
| 613 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 612. |
| 614 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 615 | ` variables={"ventaId": str(venta_id)}, ` | Asigna o pasa ` {"ventaId": str(venta_id)} ` al nombre ` variables `. |
| 616 | ` ) ` | Delimita la estructura de la instrucción de la línea 612. |
| 618 | ` self.assertFalse(primera.errors, primera.errors) ` | Verifica que la condición sea falsa. |
| 619 | ` assert primera.data is not None ` | Exige que ` primera.data is not None ` sea verdadero. |
| 621 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 622 | ` primera.data[ ` | Aporta un valor o parte de la instrucción iniciada en la línea 621. |
| 623 | ` "confirmarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 621. |
| 624 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 621. |
| 625 | ` ) ` | Delimita la estructura de la instrucción de la línea 621. |
| 627 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 628 | ` self.assertEqual(resumen["cabezasActuales"], 90) ` | Verifica que ambos valores sean iguales. |
| 630 | ` segunda = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` segunda `. |
| 631 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 630. |
| 632 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 633 | ` variables={"ventaId": str(venta_id)}, ` | Asigna o pasa ` {"ventaId": str(venta_id)} ` al nombre ` variables `. |
| 634 | ` ) ` | Delimita la estructura de la instrucción de la línea 630. |
| 636 | ` if segunda.errors: ` | Ejecuta esta rama si se cumple ` segunda.errors `. |
| 637 | ` self.assertTrue(segunda.errors) ` | Verifica que la condición sea verdadera. |
| 638 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 639 | ` assert segunda.data is not None ` | Exige que ` segunda.data is not None ` sea verdadero. |
| 640 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 641 | ` segunda.data[ ` | Aporta un valor o parte de la instrucción iniciada en la línea 640. |
| 642 | ` "confirmarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 640. |
| 643 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 640. |
| 644 | ` ) ` | Delimita la estructura de la instrucción de la línea 640. |
| 646 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 648 | ` self.assertEqual(resumen["ventasConfirmadas"], 10) ` | Verifica que ambos valores sean iguales. |
| 649 | ` self.assertEqual(resumen["cabezasActuales"], 90) ` | Verifica que ambos valores sean iguales. |
| 651 | ` def test_11_usuario_no_autorizado_no_registra_baja(self): ` | Define la función ` test_11_usuario_no_autorizado_no_registra_baja ` con los parámetros ` self `. |
| 652 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 653 | ` Un usuario sin permisos administrativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 652. |
| 654 | ` no puede registrar bajas de ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 652. |
| 655 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 652. |
| 657 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 658 | ` mutation RegistrarBaja( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarBaja `. |
| 659 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 660 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 661 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 662 | ` $causa: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $causa: String! `. |
| 663 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 664 | ` ) { ` | Delimita la estructura de la instrucción de la línea 657. |
| 665 | ` registrarBajaCabezasLoteV2( ` | Invoca ` registrarBajaCabezasLoteV2 ` con los argumentos indicados. |
| 666 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 667 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 668 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 669 | ` causa: $causa ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` causa: $causa `. |
| 670 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 671 | ` ) { ` | Delimita la estructura de la instrucción de la línea 657. |
| 672 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 673 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 674 | ` } ` | Delimita la estructura de la instrucción de la línea 657. |
| 675 | ` } ` | Delimita la estructura de la instrucción de la línea 657. |
| 676 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 657. |
| 678 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 679 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 678. |
| 680 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 681 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 682 | ` "loteId": str(self.lote.pk), ` | Especifica el valor o tipo de ` loteId ` mediante ` str(self.lote.pk) `. |
| 683 | ` "cantidad": 5, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 5 `. |
| 684 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 685 | ` "causa": "MORTALIDAD", ` | Especifica el valor o tipo de ` causa ` mediante ` "MORTALIDAD" `. |
| 686 | ` "observacion": "Prueba sin autorizacion", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Prueba sin autorizacion" `. |
| 687 | ` }, ` | Delimita la estructura de la instrucción de la línea 678. |
| 688 | ` ) ` | Delimita la estructura de la instrucción de la línea 678. |
| 690 | ` self.assertTrue(resultado.errors) ` | Verifica que la condición sea verdadera. |
| 691 | ` assert resultado.errors is not None ` | Exige que ` resultado.errors is not None ` sea verdadero. |
| 693 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 694 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 693. |
| 695 | ` str(resultado.errors[0]), ` | Invoca ` str ` con los argumentos indicados. |
| 696 | ` ) ` | Delimita la estructura de la instrucción de la línea 693. |
| 698 | ` resumen = self.consultar_resumen() ` | Asigna ` self.consultar_resumen() ` a ` resumen `. |
| 700 | ` self.assertEqual(resumen["bajas"], 0) ` | Verifica que ambos valores sean iguales. |
| 701 | ` self.assertEqual(resumen["cabezasActuales"], 100) ` | Verifica que ambos valores sean iguales. |
| 703 | ` def confirmar_venta_para_movimientos(self): ` | Define la función ` confirmar_venta_para_movimientos ` con los parámetros ` self `. |
| 704 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 705 | ` Registra y confirma una venta de prueba. ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 707 | ` Cantidad: 10 cabezas. ` | Especifica el valor o tipo de ` Cantidad ` mediante ` 10 cabezas. `. |
| 708 | ` Importe: Bs 15000.00. ` | Especifica el valor o tipo de ` Importe ` mediante ` Bs 15000.00. `. |
| 709 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 711 | ` self.enterContext(patch( ` | Invoca ` self.enterContext ` con los argumentos indicados. |
| 712 | ` "django.utils.timezone.now", ` | Aporta un valor o parte de la instrucción iniciada en la línea 711. |
| 713 | ` return_value=datetime(2026, 11, 24, 14, tzinfo=UTC), ` | Asigna o pasa ` datetime(2026, 11, 24, 14, tzinfo=UTC) ` al nombre ` return_value `. |
| 714 | ` )) ` | Delimita la estructura de la instrucción de la línea 711. |
| 715 | ` venta_id = self.registrar_venta_prueba(10) ` | Asigna ` self.registrar_venta_prueba(10) ` a ` venta_id `. |
| 717 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 718 | ` mutation ConfirmarVenta($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ConfirmarVenta `. |
| 719 | ` confirmarVentaCabezasLoteV2( ` | Invoca ` confirmarVentaCabezasLoteV2 ` con los argumentos indicados. |
| 720 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 721 | ` ) { ` | Delimita la estructura de la instrucción de la línea 717. |
| 722 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 723 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 724 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 725 | ` } ` | Delimita la estructura de la instrucción de la línea 717. |
| 726 | ` } ` | Delimita la estructura de la instrucción de la línea 717. |
| 727 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 717. |
| 729 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 730 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 729. |
| 731 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 732 | ` variables={"ventaId": str(venta_id)}, ` | Asigna o pasa ` {"ventaId": str(venta_id)} ` al nombre ` variables `. |
| 733 | ` ) ` | Delimita la estructura de la instrucción de la línea 729. |
| 735 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 736 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 738 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['confirmarVentaCabezasLoteV2'] ` a ` respuesta `. |
| 739 | ` "confirmarVentaCabezasLoteV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 738. |
| 740 | ` ] ` | Delimita la estructura de la instrucción de la línea 738. |
| 742 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 743 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 742. |
| 744 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 742. |
| 745 | ` ) ` | Delimita la estructura de la instrucción de la línea 742. |
| 747 | ` return str(venta_id) ` | Devuelve ` str(venta_id) ` al llamador. |
| 749 | ` def consultar_historial_venta(self, venta_id): ` | Define la función ` consultar_historial_venta ` con los parámetros ` self, venta_id `. |
| 750 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 751 | ` Consulta el historial administrativo de venta. ` | Aporta un valor o parte de la instrucción iniciada en la línea 750. |
| 752 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 750. |
| 754 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 755 | ` query HistorialVenta($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` HistorialVenta `. |
| 756 | ` historialVentaCabezasV2( ` | Invoca ` historialVentaCabezasV2 ` con los argumentos indicados. |
| 757 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 758 | ` ) { ` | Delimita la estructura de la instrucción de la línea 754. |
| 759 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 760 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 761 | ` cantidadVendida ` | Solicita los campos GraphQL ` cantidadVendida ` para esta respuesta. |
| 762 | ` totalVenta ` | Solicita los campos GraphQL ` totalVenta ` para esta respuesta. |
| 763 | ` cobrado ` | Solicita los campos GraphQL ` cobrado ` para esta respuesta. |
| 764 | ` pendienteCobro ` | Solicita los campos GraphQL ` pendienteCobro ` para esta respuesta. |
| 765 | ` cantidadEntregada ` | Solicita los campos GraphQL ` cantidadEntregada ` para esta respuesta. |
| 766 | ` cantidadPendienteEntrega ` | Solicita los campos GraphQL ` cantidadPendienteEntrega ` para esta respuesta. |
| 767 | ` cobros { ` | Solicita el campo GraphQL ` cobros ` y abre su selección de campos internos. |
| 768 | ` __typename ` | Solicita los campos GraphQL ` __typename ` para esta respuesta. |
| 769 | ` } ` | Delimita la estructura de la instrucción de la línea 754. |
| 770 | ` entregas { ` | Solicita el campo GraphQL ` entregas ` y abre su selección de campos internos. |
| 771 | ` __typename ` | Solicita los campos GraphQL ` __typename ` para esta respuesta. |
| 772 | ` } ` | Delimita la estructura de la instrucción de la línea 754. |
| 773 | ` } ` | Delimita la estructura de la instrucción de la línea 754. |
| 774 | ` } ` | Delimita la estructura de la instrucción de la línea 754. |
| 775 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 754. |
| 777 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 778 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 777. |
| 779 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 780 | ` variables={"ventaId": str(venta_id)}, ` | Asigna o pasa ` {"ventaId": str(venta_id)} ` al nombre ` variables `. |
| 781 | ` ) ` | Delimita la estructura de la instrucción de la línea 777. |
| 783 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 784 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 786 | ` historial = resultado.data[ ` | Asigna ` resultado.data['historialVentaCabezasV2'] ` a ` historial `. |
| 787 | ` "historialVentaCabezasV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 786. |
| 788 | ` ] ` | Delimita la estructura de la instrucción de la línea 786. |
| 790 | ` self.assertIsNotNone(historial) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 792 | ` return historial ` | Devuelve ` historial ` al llamador. |
| 794 | ` def test_12_registrar_cobro_parcial(self): ` | Define la función ` test_12_registrar_cobro_parcial ` con los parámetros ` self `. |
| 795 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 796 | ` Registra un cobro parcial de Bs 5000.00 ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 797 | ` sobre una venta de Bs 15000.00. ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 798 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 795. |
| 800 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 802 | ` venta_id = self.confirmar_venta_para_movimientos() ` | Asigna ` self.confirmar_venta_para_movimientos() ` a ` venta_id `. |
| 804 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 805 | ` mutation RegistrarCobro( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarCobro `. |
| 806 | ` $ventaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ventaId: ID! `. |
| 807 | ` $monto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $monto: String! `. |
| 808 | ` $medio: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medio: String! `. |
| 809 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 810 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 811 | ` ) { ` | Delimita la estructura de la instrucción de la línea 804. |
| 812 | ` registrarCobroVentaCabezasV2( ` | Invoca ` registrarCobroVentaCabezasV2 ` con los argumentos indicados. |
| 813 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 814 | ` monto: $monto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` monto: $monto `. |
| 815 | ` medio: $medio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medio: $medio `. |
| 816 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 817 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 818 | ` ) { ` | Delimita la estructura de la instrucción de la línea 804. |
| 819 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 820 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 821 | ` registroId ` | Solicita los campos GraphQL ` registroId ` para esta respuesta. |
| 822 | ` } ` | Delimita la estructura de la instrucción de la línea 804. |
| 823 | ` } ` | Delimita la estructura de la instrucción de la línea 804. |
| 824 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 804. |
| 826 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 827 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 826. |
| 828 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 829 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 830 | ` "ventaId": venta_id, ` | Especifica el valor o tipo de ` ventaId ` mediante ` venta_id `. |
| 831 | ` "monto": "5000.00", ` | Especifica el valor o tipo de ` monto ` mediante ` "5000.00" `. |
| 832 | ` "medio": "EFECTIVO", ` | Especifica el valor o tipo de ` medio ` mediante ` "EFECTIVO" `. |
| 833 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 834 | ` "observacion": "Cobro parcial de prueba", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Cobro parcial de prueba" `. |
| 835 | ` }, ` | Delimita la estructura de la instrucción de la línea 826. |
| 836 | ` ) ` | Delimita la estructura de la instrucción de la línea 826. |
| 838 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 839 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 841 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarCobroVentaCabezasV2'] ` a ` respuesta `. |
| 842 | ` "registrarCobroVentaCabezasV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 841. |
| 843 | ` ] ` | Delimita la estructura de la instrucción de la línea 841. |
| 845 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 846 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 845. |
| 847 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 845. |
| 848 | ` ) ` | Delimita la estructura de la instrucción de la línea 845. |
| 850 | ` self.assertIsNotNone(respuesta["registroId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 852 | ` historial = self.consultar_historial_venta(venta_id) ` | Asigna ` self.consultar_historial_venta(venta_id) ` a ` historial `. |
| 854 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 855 | ` Decimal(historial["cobrado"]), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 856 | ` Decimal("5000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 857 | ` ) ` | Delimita la estructura de la instrucción de la línea 854. |
| 859 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 860 | ` Decimal(historial["pendienteCobro"]), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 861 | ` Decimal("10000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 862 | ` ) ` | Delimita la estructura de la instrucción de la línea 859. |
| 864 | ` self.assertEqual(len(historial["cobros"]), 1) ` | Verifica que ambos valores sean iguales. |
| 866 | ` def test_13_registrar_entrega_parcial(self): ` | Define la función ` test_13_registrar_entrega_parcial ` con los parámetros ` self `. |
| 867 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 868 | ` Registra la entrega de 4 cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 867. |
| 869 | ` correspondientes a una venta de 10. ` | Aporta un valor o parte de la instrucción iniciada en la línea 867. |
| 870 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 867. |
| 872 | ` venta_id = self.confirmar_venta_para_movimientos() ` | Asigna ` self.confirmar_venta_para_movimientos() ` a ` venta_id `. |
| 874 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 875 | ` mutation RegistrarEntrega( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarEntrega `. |
| 876 | ` $ventaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ventaId: ID! `. |
| 877 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 878 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 879 | ` $lugar: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $lugar: String! `. |
| 880 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 881 | ` ) { ` | Delimita la estructura de la instrucción de la línea 874. |
| 882 | ` registrarEntregaVentaCabezasV2( ` | Invoca ` registrarEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 883 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 884 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 885 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 886 | ` lugar: $lugar ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` lugar: $lugar `. |
| 887 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 888 | ` ) { ` | Delimita la estructura de la instrucción de la línea 874. |
| 889 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 890 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 891 | ` registroId ` | Solicita los campos GraphQL ` registroId ` para esta respuesta. |
| 892 | ` } ` | Delimita la estructura de la instrucción de la línea 874. |
| 893 | ` } ` | Delimita la estructura de la instrucción de la línea 874. |
| 894 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 874. |
| 896 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 897 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 896. |
| 898 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 899 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 900 | ` "ventaId": venta_id, ` | Especifica el valor o tipo de ` ventaId ` mediante ` venta_id `. |
| 901 | ` "cantidad": 4, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 4 `. |
| 902 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 903 | ` "lugar": "Establecimiento de prueba", ` | Especifica el valor o tipo de ` lugar ` mediante ` "Establecimiento de prueba" `. |
| 904 | ` "observacion": "Entrega parcial de prueba", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Entrega parcial de prueba" `. |
| 905 | ` }, ` | Delimita la estructura de la instrucción de la línea 896. |
| 906 | ` ) ` | Delimita la estructura de la instrucción de la línea 896. |
| 908 | ` self.assertFalse(resultado.errors, resultado.errors) ` | Verifica que la condición sea falsa. |
| 909 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 911 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarEntregaVentaCabezasV2'] ` a ` respuesta `. |
| 912 | ` "registrarEntregaVentaCabezasV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 911. |
| 913 | ` ] ` | Delimita la estructura de la instrucción de la línea 911. |
| 915 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 916 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 915. |
| 917 | ` respuesta["mensaje"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 915. |
| 918 | ` ) ` | Delimita la estructura de la instrucción de la línea 915. |
| 920 | ` self.assertIsNotNone(respuesta["registroId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 922 | ` historial = self.consultar_historial_venta(venta_id) ` | Asigna ` self.consultar_historial_venta(venta_id) ` a ` historial `. |
| 924 | ` self.assertEqual(historial["cantidadVendida"], 10) ` | Verifica que ambos valores sean iguales. |
| 925 | ` self.assertEqual(historial["cantidadEntregada"], 4) ` | Verifica que ambos valores sean iguales. |
| 926 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 927 | ` historial["cantidadPendienteEntrega"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 926. |
| 928 | ` 6, ` | Aporta un valor o parte de la instrucción iniciada en la línea 926. |
| 929 | ` ) ` | Delimita la estructura de la instrucción de la línea 926. |
| 931 | ` self.assertEqual(len(historial["entregas"]), 1) ` | Verifica que ambos valores sean iguales. |
| 933 | ` def test_14_no_cobrar_mas_del_total_venta(self): ` | Define la función ` test_14_no_cobrar_mas_del_total_venta ` con los parámetros ` self `. |
| 934 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 935 | ` Rechaza cobrar Bs 15001 sobre una venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 934. |
| 936 | ` confirmada de Bs 15000. ` | Aporta un valor o parte de la instrucción iniciada en la línea 934. |
| 937 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 934. |
| 938 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 940 | ` venta_id = self.confirmar_venta_para_movimientos() ` | Asigna ` self.confirmar_venta_para_movimientos() ` a ` venta_id `. |
| 942 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 943 | ` mutation RegistrarCobro( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarCobro `. |
| 944 | ` $ventaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ventaId: ID! `. |
| 945 | ` $monto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $monto: String! `. |
| 946 | ` $medio: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medio: String! `. |
| 947 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 948 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 949 | ` ) { ` | Delimita la estructura de la instrucción de la línea 942. |
| 950 | ` registrarCobroVentaCabezasV2( ` | Invoca ` registrarCobroVentaCabezasV2 ` con los argumentos indicados. |
| 951 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 952 | ` monto: $monto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` monto: $monto `. |
| 953 | ` medio: $medio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medio: $medio `. |
| 954 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 955 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 956 | ` ) { ` | Delimita la estructura de la instrucción de la línea 942. |
| 957 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 958 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 959 | ` registroId ` | Solicita los campos GraphQL ` registroId ` para esta respuesta. |
| 960 | ` } ` | Delimita la estructura de la instrucción de la línea 942. |
| 961 | ` } ` | Delimita la estructura de la instrucción de la línea 942. |
| 962 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 942. |
| 964 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 965 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 964. |
| 966 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 967 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 968 | ` "ventaId": venta_id, ` | Especifica el valor o tipo de ` ventaId ` mediante ` venta_id `. |
| 969 | ` "monto": "15001.00", ` | Especifica el valor o tipo de ` monto ` mediante ` "15001.00" `. |
| 970 | ` "medio": "EFECTIVO", ` | Especifica el valor o tipo de ` medio ` mediante ` "EFECTIVO" `. |
| 971 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 972 | ` "observacion": "Prueba de cobro excesivo", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Prueba de cobro excesivo" `. |
| 973 | ` }, ` | Delimita la estructura de la instrucción de la línea 964. |
| 974 | ` ) ` | Delimita la estructura de la instrucción de la línea 964. |
| 976 | ` if resultado.errors: ` | Ejecuta esta rama si se cumple ` resultado.errors `. |
| 977 | ` self.assertTrue(resultado.errors) ` | Verifica que la condición sea verdadera. |
| 978 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 979 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 980 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarCobroVentaCabezasV2'] ` a ` respuesta `. |
| 981 | ` "registrarCobroVentaCabezasV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 980. |
| 982 | ` ] ` | Delimita la estructura de la instrucción de la línea 980. |
| 983 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 984 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 983. |
| 985 | ` "El sistema permitió cobrar más de lo vendido.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 983. |
| 986 | ` ) ` | Delimita la estructura de la instrucción de la línea 983. |
| 988 | ` historial = self.consultar_historial_venta(venta_id) ` | Asigna ` self.consultar_historial_venta(venta_id) ` a ` historial `. |
| 990 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 991 | ` Decimal(historial["cobrado"]), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 992 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 993 | ` ) ` | Delimita la estructura de la instrucción de la línea 990. |
| 994 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 995 | ` Decimal(historial["pendienteCobro"]), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 996 | ` Decimal("15000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 997 | ` ) ` | Delimita la estructura de la instrucción de la línea 994. |
| 998 | ` self.assertEqual(len(historial["cobros"]), 0) ` | Verifica que ambos valores sean iguales. |
| 1000 | ` def test_15_no_entregar_mas_de_lo_vendido(self): ` | Define la función ` test_15_no_entregar_mas_de_lo_vendido ` con los parámetros ` self `. |
| 1001 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 1002 | ` Rechaza entregar 11 cabezas cuando ` | Aporta un valor o parte de la instrucción iniciada en la línea 1001. |
| 1003 | ` la venta confirmada es de 10. ` | Aporta un valor o parte de la instrucción iniciada en la línea 1001. |
| 1004 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1001. |
| 1006 | ` venta_id = self.confirmar_venta_para_movimientos() ` | Asigna ` self.confirmar_venta_para_movimientos() ` a ` venta_id `. |
| 1008 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 1009 | ` mutation RegistrarEntrega( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarEntrega `. |
| 1010 | ` $ventaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ventaId: ID! `. |
| 1011 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 1012 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 1013 | ` $lugar: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $lugar: String! `. |
| 1014 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 1015 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1008. |
| 1016 | ` registrarEntregaVentaCabezasV2( ` | Invoca ` registrarEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 1017 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 1018 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 1019 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 1020 | ` lugar: $lugar ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` lugar: $lugar `. |
| 1021 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 1022 | ` ) { ` | Delimita la estructura de la instrucción de la línea 1008. |
| 1023 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 1024 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 1025 | ` registroId ` | Solicita los campos GraphQL ` registroId ` para esta respuesta. |
| 1026 | ` } ` | Delimita la estructura de la instrucción de la línea 1008. |
| 1027 | ` } ` | Delimita la estructura de la instrucción de la línea 1008. |
| 1028 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 1008. |
| 1030 | ` resultado = self.ejecutar( ` | Asigna el resultado de ` self.ejecutar ` a ` resultado `. |
| 1031 | ` consulta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1030. |
| 1032 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 1033 | ` variables={ ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 1034 | ` "ventaId": venta_id, ` | Especifica el valor o tipo de ` ventaId ` mediante ` venta_id `. |
| 1035 | ` "cantidad": 11, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 11 `. |
| 1036 | ` "fecha": "2026-11-24", ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-24" `. |
| 1037 | ` "lugar": "Establecimiento de prueba", ` | Especifica el valor o tipo de ` lugar ` mediante ` "Establecimiento de prueba" `. |
| 1038 | ` "observacion": "Prueba de entrega excesiva", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Prueba de entrega excesiva" `. |
| 1039 | ` }, ` | Delimita la estructura de la instrucción de la línea 1030. |
| 1040 | ` ) ` | Delimita la estructura de la instrucción de la línea 1030. |
| 1042 | ` if resultado.errors: ` | Ejecuta esta rama si se cumple ` resultado.errors `. |
| 1043 | ` self.assertTrue(resultado.errors) ` | Verifica que la condición sea verdadera. |
| 1044 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1045 | ` assert resultado.data is not None ` | Exige que ` resultado.data is not None ` sea verdadero. |
| 1046 | ` respuesta = resultado.data[ ` | Asigna ` resultado.data['registrarEntregaVentaCabezasV2'] ` a ` respuesta `. |
| 1047 | ` "registrarEntregaVentaCabezasV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 1046. |
| 1048 | ` ] ` | Delimita la estructura de la instrucción de la línea 1046. |
| 1049 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 1050 | ` respuesta["exito"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1049. |
| 1051 | ` "El sistema permitió entregar más cabezas.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 1049. |
| 1052 | ` ) ` | Delimita la estructura de la instrucción de la línea 1049. |
| 1054 | ` historial = self.consultar_historial_venta(venta_id) ` | Asigna ` self.consultar_historial_venta(venta_id) ` a ` historial `. |
| 1056 | ` self.assertEqual(historial["cantidadVendida"], 10) ` | Verifica que ambos valores sean iguales. |
| 1057 | ` self.assertEqual(historial["cantidadEntregada"], 0) ` | Verifica que ambos valores sean iguales. |
| 1058 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 1059 | ` historial["cantidadPendienteEntrega"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 1058. |
| 1060 | ` 10, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1058. |
| 1061 | ` ) ` | Delimita la estructura de la instrucción de la línea 1058. |
| 1062 | ` self.assertEqual(len(historial["entregas"]), 0) ` | Verifica que ambos valores sean iguales. |
