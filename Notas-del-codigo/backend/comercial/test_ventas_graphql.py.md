# backend/comercial/test_ventas_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas_graphql.py)

268 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 10 | ` from comercial.models import Venta, DetalleVenta ` | Importa ` Venta, DetalleVenta ` desde ` comercial.models `. |
| 13 | ` class VentasGraphQLTests(TestCase): ` | Define la clase ` VentasGraphQLTests ` que hereda de ` TestCase `. |
| 15 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 16 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 18 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 19 | ` username="admin_ventas_graphql", ` | Asigna o pasa ` "admin_ventas_graphql" ` al nombre ` username `. |
| 20 | ` email="ventas_graphql@example.com", ` | Asigna o pasa ` "ventas_graphql@example.com" ` al nombre ` email `. |
| 21 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 24 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 25 | ` username="usuario_ventas_graphql", ` | Asigna o pasa ` "usuario_ventas_graphql" ` al nombre ` username `. |
| 26 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 29 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 30 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 31 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 32 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 33 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 36 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 37 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 40 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 41 | ` codigo="VG-001", ` | Asigna o pasa ` "VG-001" ` al nombre ` codigo `. |
| 42 | ` nombre_identificador="Toro GraphQL", ` | Asigna o pasa ` "Toro GraphQL" ` al nombre ` nombre_identificador `. |
| 43 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 44 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 45 | ` precio=Decimal("8500.00"), ` | Asigna o pasa ` Decimal("8500.00") ` al nombre ` precio `. |
| 46 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 47 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 50 | ` def ejecutar_graphql(self, consulta, variables=None): ` | Define la función ` ejecutar_graphql ` con los parámetros ` self, consulta, variables `. |
| 51 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 52 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 54 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 55 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 56 | ` }), ` | Delimita la estructura de la instrucción de la línea 51. |
| 57 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 60 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 61 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 63 | ` def registrar(self): ` | Define la función ` registrar ` con los parámetros ` self `. |
| 64 | ` return self.ejecutar_graphql( ` | Devuelve el resultado de ` self.ejecutar_graphql ` al llamador. |
| 65 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` mutation Registrar($datos: RegistrarVentaInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Registrar `. |
| 67 | ` registrarVentaPendiente(datos: $datos) { ` | Solicita el campo GraphQL ` registrarVentaPendiente ` y abre su selección de campos internos. |
| 68 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 69 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 70 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 71 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 72 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 73 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 74 | ` { ` | Delimita la estructura de la instrucción de la línea 64. |
| 75 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 76 | ` "compradorId": self.comprador.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "compradorId": self.comprador.pk, `. |
| 77 | ` "detalles": [ ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "detalles": [ `. |
| 78 | ` { ` | Delimita la estructura de la instrucción de la línea 64. |
| 79 | ` "ganadoId": self.animal.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ganadoId": self.animal.pk, `. |
| 80 | ` "precioVenta": "8500.00", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "precioVenta": "8500.00", `. |
| 81 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 82 | ` ], ` | Delimita la estructura de la instrucción de la línea 64. |
| 83 | ` "observacion": "Venta GraphQL de prueba", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "observacion": "Venta GraphQL de prueba", `. |
| 84 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 85 | ` }, ` | Delimita la estructura de la instrucción de la línea 64. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 88 | ` def test_administrador_registra_venta(self): ` | Define la función ` test_administrador_registra_venta ` con los parámetros ` self `. |
| 89 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 91 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 93 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 94 | ` datos = resultado["data"]["registrarVentaPendiente"] ` | Asigna ` resultado['data']['registrarVentaPendiente'] ` a ` datos `. |
| 96 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 97 | ` self.assertIsNotNone(datos["ventaId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 99 | ` venta = Venta.objects.get(pk=datos["ventaId"]) ` | Asigna ` Venta.objects.get(pk=datos['ventaId']) ` a ` venta `. |
| 101 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 102 | ` self.assertEqual(venta.total, Decimal("8500.00")) ` | Verifica que ambos valores sean iguales. |
| 103 | ` self.assertEqual(DetalleVenta.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 105 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 106 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 108 | ` def test_administrador_lista_ventas(self): ` | Define la función ` test_administrador_lista_ventas ` con los parámetros ` self `. |
| 109 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 110 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 112 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 113 | ` query { ` | Solicita el campo GraphQL ` query ` y abre su selección de campos internos. |
| 114 | ` ventasAdministrativas { ` | Solicita el campo GraphQL ` ventasAdministrativas ` y abre su selección de campos internos. |
| 115 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 116 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 117 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 118 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 119 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 120 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 121 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 122 | ` } ` | Delimita la estructura de la instrucción de la línea 112. |
| 123 | ` } ` | Delimita la estructura de la instrucción de la línea 112. |
| 124 | ` } ` | Delimita la estructura de la instrucción de la línea 112. |
| 125 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 127 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 129 | ` ventas = resultado["data"]["ventasAdministrativas"] ` | Asigna ` resultado['data']['ventasAdministrativas'] ` a ` ventas `. |
| 131 | ` self.assertEqual(len(ventas), 1) ` | Verifica que ambos valores sean iguales. |
| 132 | ` self.assertEqual(ventas[0]["estado"], "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 133 | ` self.assertEqual(ventas[0]["totalAnimales"], 1) ` | Verifica que ambos valores sean iguales. |
| 135 | ` def test_administrador_consulta_detalle(self): ` | Define la función ` test_administrador_consulta_detalle ` con los parámetros ` self `. |
| 136 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 138 | ` creacion = self.registrar() ` | Asigna ` self.registrar() ` a ` creacion `. |
| 139 | ` venta_id = creacion["data"][ ` | Asigna ` creacion['data']['registrarVentaPendiente']['ventaId'] ` a ` venta_id `. |
| 140 | ` "registrarVentaPendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 141 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 143 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 144 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` query Detalle($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Detalle `. |
| 146 | ` detalleVentaAdministrativa(ventaId: $ventaId) { ` | Solicita el campo GraphQL ` detalleVentaAdministrativa ` y abre su selección de campos internos. |
| 147 | ` venta { ` | Solicita el campo GraphQL ` venta ` y abre su selección de campos internos. |
| 148 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 149 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 150 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 151 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 152 | ` } ` | Delimita la estructura de la instrucción de la línea 143. |
| 153 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 154 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 155 | ` precioVenta ` | Solicita los campos GraphQL ` precioVenta ` para esta respuesta. |
| 156 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 157 | ` } ` | Delimita la estructura de la instrucción de la línea 143. |
| 158 | ` } ` | Delimita la estructura de la instrucción de la línea 143. |
| 159 | ` } ` | Delimita la estructura de la instrucción de la línea 143. |
| 160 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 161 | ` {"ventaId": venta_id}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"ventaId": venta_id}, `. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 164 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 166 | ` detalle = resultado["data"][ ` | Asigna ` resultado['data']['detalleVentaAdministrativa'] ` a ` detalle `. |
| 167 | ` "detalleVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 168 | ` ] ` | Delimita la estructura de la instrucción de la línea 166. |
| 170 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 171 | ` detalle["animales"][0]["codigo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 172 | ` "VG-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 174 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 175 | ` detalle["animales"][0]["precioVenta"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` "8500.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 179 | ` def test_administrador_confirma_venta(self): ` | Define la función ` test_administrador_confirma_venta ` con los parámetros ` self `. |
| 180 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 182 | ` creacion = self.registrar() ` | Asigna ` self.registrar() ` a ` creacion `. |
| 183 | ` venta_id = creacion["data"][ ` | Asigna ` creacion['data']['registrarVentaPendiente']['ventaId'] ` a ` venta_id `. |
| 184 | ` "registrarVentaPendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 185 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 187 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 188 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` mutation Confirmar($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Confirmar `. |
| 190 | ` confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados. |
| 191 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 192 | ` ) { ` | Delimita la estructura de la instrucción de la línea 187. |
| 193 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 194 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 195 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 196 | ` } ` | Delimita la estructura de la instrucción de la línea 187. |
| 197 | ` } ` | Delimita la estructura de la instrucción de la línea 187. |
| 198 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 199 | ` {"ventaId": venta_id}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"ventaId": venta_id}, `. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 202 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 203 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 204 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 206 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 209 | ` venta = Venta.objects.get(pk=venta_id) ` | Asigna ` Venta.objects.get(pk=venta_id) ` a ` venta `. |
| 210 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 212 | ` self.assertEqual(venta.estado, "CONFIRMADA") ` | Verifica que ambos valores sean iguales. |
| 213 | ` self.assertEqual(self.animal.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 214 | ` self.assertFalse(self.animal.publicado) ` | Verifica que la condición sea falsa. |
| 216 | ` def test_administrador_cancela_venta(self): ` | Define la función ` test_administrador_cancela_venta ` con los parámetros ` self `. |
| 217 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 219 | ` creacion = self.registrar() ` | Asigna ` self.registrar() ` a ` creacion `. |
| 220 | ` venta_id = creacion["data"][ ` | Asigna ` creacion['data']['registrarVentaPendiente']['ventaId'] ` a ` venta_id `. |
| 221 | ` "registrarVentaPendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 224 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 225 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` mutation Cancelar($datos: CancelarVentaInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cancelar `. |
| 227 | ` cancelarVentaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` cancelarVentaAdministrativa ` y abre su selección de campos internos. |
| 228 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 229 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 230 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 231 | ` } ` | Delimita la estructura de la instrucción de la línea 224. |
| 232 | ` } ` | Delimita la estructura de la instrucción de la línea 224. |
| 233 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 234 | ` { ` | Delimita la estructura de la instrucción de la línea 224. |
| 235 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 236 | ` "ventaId": venta_id, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ventaId": venta_id, `. |
| 237 | ` "motivo": "Comprador desistió", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "motivo": "Comprador desistió", `. |
| 238 | ` } ` | Delimita la estructura de la instrucción de la línea 224. |
| 239 | ` }, ` | Delimita la estructura de la instrucción de la línea 224. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 242 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 243 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 244 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 245 | ` "cancelarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 246 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
| 249 | ` venta = Venta.objects.get(pk=venta_id) ` | Asigna ` Venta.objects.get(pk=venta_id) ` a ` venta `. |
| 250 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 252 | ` self.assertEqual(venta.estado, "CANCELADA") ` | Verifica que ambos valores sean iguales. |
| 253 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 255 | ` def test_no_confirma_venta_dos_veces(self): ` | Define la función ` test_no_confirma_venta_dos_veces ` con los parámetros ` self `. |
| 256 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 258 | ` creacion = self.registrar() ` | Asigna ` self.registrar() ` a ` creacion `. |
| 259 | ` venta_id = creacion["data"][ ` | Asigna ` creacion['data']['registrarVentaPendiente']['ventaId'] ` a ` venta_id `. |
| 260 | ` "registrarVentaPendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 263 | ` mutacion = """ ` | Asigna un texto de varias líneas a ` mutacion `. |
| 264 | ` mutation Confirmar($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Confirmar `. |
| 265 | ` confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados. |
| 266 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 267 | ` ) { ` | Delimita la estructura de la instrucción de la línea 263. |
| 268 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 269 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 270 | ` } ` | Delimita la estructura de la instrucción de la línea 263. |
| 271 | ` } ` | Delimita la estructura de la instrucción de la línea 263. |
| 272 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 263. |
| 274 | ` primera = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` primera `. |
| 275 | ` mutacion, {"ventaId": venta_id} ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 276 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 277 | ` segunda = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` segunda `. |
| 278 | ` mutacion, {"ventaId": venta_id} ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 281 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 282 | ` primera["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 283 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 284 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 285 | ` ) ` | Delimita la estructura de la instrucción de la línea 281. |
| 286 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 287 | ` segunda["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 288 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 289 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 292 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 293 | ` Venta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 294 | ` estado="CONFIRMADA" ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 295 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 296 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 292. |
| 297 | ` ) ` | Delimita la estructura de la instrucción de la línea 292. |
| 299 | ` def test_visitante_no_puede_listar(self): ` | Define la función ` test_visitante_no_puede_listar ` con los parámetros ` self `. |
| 300 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 301 | ` query { ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 302 | ` ventasAdministrativas { ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 303 | ` id ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 304 | ` estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 305 | ` } ` | Delimita la estructura de la instrucción de la línea 300. |
| 306 | ` } ` | Delimita la estructura de la instrucción de la línea 300. |
| 307 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 309 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 310 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 311 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 312 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 310. |
| 315 | ` def test_usuario_normal_no_puede_registrar(self): ` | Define la función ` test_usuario_normal_no_puede_registrar ` con los parámetros ` self `. |
| 316 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 318 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 320 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 321 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 323 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 324 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
