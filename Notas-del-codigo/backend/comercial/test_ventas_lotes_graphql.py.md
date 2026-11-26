# backend/comercial/test_ventas_lotes_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas_lotes_graphql.py)

333 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado, Raza, Lote, MovimientoLote ` | Importa ` Ganado, Raza, Lote, MovimientoLote ` desde ` ganado.models `. |
| 10 | ` from comercial.models import Venta, DetalleVenta ` | Importa ` Venta, DetalleVenta ` desde ` comercial.models `. |
| 13 | ` # ========================================== ` | Comentario o separador visual del código. |
| 14 | ` # BOVIMEC - PRUEBAS GRAPHQL VENTAS POR LOTES ` | Comentario que describe ` BOVIMEC - PRUEBAS GRAPHQL VENTAS POR LOTES `. |
| 15 | ` # ========================================== ` | Comentario o separador visual del código. |
| 18 | ` class VentasLotesGraphQLTests(TestCase): ` | Define la clase ` VentasLotesGraphQLTests ` que hereda de ` TestCase `. |
| 20 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 21 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 23 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 24 | ` username="admin_lotes_graphql", ` | Asigna o pasa ` "admin_lotes_graphql" ` al nombre ` username `. |
| 25 | ` email="lotesgraphql@example.com", ` | Asigna o pasa ` "lotesgraphql@example.com" ` al nombre ` email `. |
| 26 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 30 | ` username="usuario_lotes_graphql", ` | Asigna o pasa ` "usuario_lotes_graphql" ` al nombre ` username `. |
| 31 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 34 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 35 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 36 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 37 | ` telefono="70000001", ` | Asigna o pasa ` "70000001" ` al nombre ` telefono `. |
| 38 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 41 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 42 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 46 | ` codigo="LGT-001", ` | Asigna o pasa ` "LGT-001" ` al nombre ` codigo `. |
| 47 | ` nombre="Lote GraphQL de prueba", ` | Asigna o pasa ` "Lote GraphQL de prueba" ` al nombre ` nombre `. |
| 48 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 51 | ` self.animal1 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal1 `. |
| 52 | ` codigo="LGT-A01", ` | Asigna o pasa ` "LGT-A01" ` al nombre ` codigo `. |
| 53 | ` nombre_identificador="Toro uno", ` | Asigna o pasa ` "Toro uno" ` al nombre ` nombre_identificador `. |
| 54 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 55 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 56 | ` precio=Decimal("8000.00"), ` | Asigna o pasa ` Decimal("8000.00") ` al nombre ` precio `. |
| 57 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 58 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 59 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 62 | ` self.animal2 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal2 `. |
| 63 | ` codigo="LGT-A02", ` | Asigna o pasa ` "LGT-A02" ` al nombre ` codigo `. |
| 64 | ` nombre_identificador="Toro dos", ` | Asigna o pasa ` "Toro dos" ` al nombre ` nombre_identificador `. |
| 65 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 66 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 67 | ` precio=Decimal("7000.00"), ` | Asigna o pasa ` Decimal("7000.00") ` al nombre ` precio `. |
| 68 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 69 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 70 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 73 | ` self.animal3 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal3 `. |
| 74 | ` codigo="LGT-A03", ` | Asigna o pasa ` "LGT-A03" ` al nombre ` codigo `. |
| 75 | ` nombre_identificador="Toro tres", ` | Asigna o pasa ` "Toro tres" ` al nombre ` nombre_identificador `. |
| 76 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 77 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 78 | ` precio=Decimal("5000.00"), ` | Asigna o pasa ` Decimal("5000.00") ` al nombre ` precio `. |
| 79 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 80 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 81 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 84 | ` # ====================================== ` | Comentario o separador visual del código. |
| 85 | ` # EJECUTAR GRAPHQL ` | Comentario que describe ` EJECUTAR GRAPHQL `. |
| 86 | ` # ====================================== ` | Comentario o separador visual del código. |
| 88 | ` def graphql(self, consulta, variables=None): ` | Define la función ` graphql ` con los parámetros ` self, consulta, variables `. |
| 89 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 90 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 92 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 93 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 94 | ` }), ` | Delimita la estructura de la instrucción de la línea 89. |
| 95 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 98 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 100 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 102 | ` # ====================================== ` | Comentario o separador visual del código. |
| 103 | ` # REGISTRAR VENTA POR LOTE ` | Comentario que describe ` REGISTRAR VENTA POR LOTE `. |
| 104 | ` # ====================================== ` | Comentario o separador visual del código. |
| 106 | ` def registrar(self, **opciones): ` | Define la función ` registrar ` con los parámetros ` self `. |
| 107 | ` datos = { ` | Asigna ` {'loteId': self.lote.pk, 'compradorId': self.comprador.pk, 'observacion': 'Venta de lote GraphQL'} ` a ` datos `. |
| 108 | ` "loteId": self.lote.pk, ` | Especifica el valor o tipo de ` loteId ` mediante ` self.lote.pk `. |
| 109 | ` "compradorId": self.comprador.pk, ` | Especifica el valor o tipo de ` compradorId ` mediante ` self.comprador.pk `. |
| 110 | ` "observacion": "Venta de lote GraphQL", ` | Especifica el valor o tipo de ` observacion ` mediante ` "Venta de lote GraphQL" `. |
| 111 | ` } ` | Delimita la estructura de la instrucción de la línea 107. |
| 113 | ` datos.update(opciones) ` | Actualiza los campos indicados. |
| 115 | ` return self.graphql( ` | Devuelve el resultado de ` self.graphql ` al llamador. |
| 116 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` mutation Registrar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Registrar `. |
| 118 | ` $datos: RegistrarVentaLoteInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistrarVentaLoteInput! `. |
| 119 | ` ) { ` | Delimita la estructura de la instrucción de la línea 115. |
| 120 | ` registrarVentaLotePendiente( ` | Invoca ` registrarVentaLotePendiente ` con los argumentos indicados. |
| 121 | ` datos: $datos ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: $datos `. |
| 122 | ` ) { ` | Delimita la estructura de la instrucción de la línea 115. |
| 123 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 124 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 125 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 126 | ` } ` | Delimita la estructura de la instrucción de la línea 115. |
| 127 | ` } ` | Delimita la estructura de la instrucción de la línea 115. |
| 128 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 129 | ` {"datos": datos}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"datos": datos}, `. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 132 | ` # ====================================== ` | Comentario o separador visual del código. |
| 133 | ` # 1. VENDER LOTE COMPLETO ` | Comentario que describe ` 1. VENDER LOTE COMPLETO `. |
| 134 | ` # ====================================== ` | Comentario o separador visual del código. |
| 136 | ` def test_registrar_lote_completo(self): ` | Define la función ` test_registrar_lote_completo ` con los parámetros ` self `. |
| 137 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 139 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 141 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 143 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 144 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` ] ` | Delimita la estructura de la instrucción de la línea 143. |
| 147 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 149 | ` venta = Venta.objects.get( ` | Asigna el resultado de ` Venta.objects.get ` a ` venta `. |
| 150 | ` pk=datos["ventaId"] ` | Asigna o pasa ` datos["ventaId"] ` al nombre ` pk `. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 149. |
| 153 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 154 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 155 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 156 | ` Decimal("20000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 158 | ` self.assertEqual(venta.detalles.count(), 3) ` | Verifica que ambos valores sean iguales. |
| 160 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 161 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 162 | ` self.animal1.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 163 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 161. |
| 166 | ` # ====================================== ` | Comentario o separador visual del código. |
| 167 | ` # 2. VENDER ANIMALES SELECCIONADOS ` | Comentario que describe ` 2. VENDER ANIMALES SELECCIONADOS `. |
| 168 | ` # ====================================== ` | Comentario o separador visual del código. |
| 170 | ` def test_registrar_animales_seleccionados(self): ` | Define la función ` test_registrar_animales_seleccionados ` con los parámetros ` self `. |
| 171 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 173 | ` resultado = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` resultado `. |
| 174 | ` ganadoIds=[ ` | Asigna o pasa ` [ ` al nombre ` ganadoIds `. |
| 175 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 176 | ` self.animal3.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 177 | ` ], ` | Delimita la estructura de la instrucción de la línea 173. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 180 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 182 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 183 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ] ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 188 | ` venta = Venta.objects.get( ` | Asigna el resultado de ` Venta.objects.get ` a ` venta `. |
| 189 | ` pk=datos["ventaId"] ` | Asigna o pasa ` datos["ventaId"] ` al nombre ` pk `. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 192 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 193 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` Decimal("13000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` self.assertEqual(venta.detalles.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 198 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 199 | ` venta.detalles.filter( ` | Filtra los resultados con los criterios indicados. |
| 200 | ` ganado=self.animal2 ` | Asigna o pasa ` self.animal2 ` al nombre ` ganado `. |
| 201 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 204 | ` # ====================================== ` | Comentario o separador visual del código. |
| 205 | ` # 3. PRECIO TOTAL NEGOCIADO ` | Comentario que describe ` 3. PRECIO TOTAL NEGOCIADO `. |
| 206 | ` # ====================================== ` | Comentario o separador visual del código. |
| 208 | ` def test_precio_negociado(self): ` | Define la función ` test_precio_negociado ` con los parámetros ` self `. |
| 209 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 211 | ` resultado = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` resultado `. |
| 212 | ` precioTotalNegociado="18000.00", ` | Asigna o pasa ` "18000.00" ` al nombre ` precioTotalNegociado `. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 215 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 217 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 218 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 217. |
| 219 | ` ] ` | Delimita la estructura de la instrucción de la línea 217. |
| 221 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 223 | ` venta = Venta.objects.get( ` | Asigna el resultado de ` Venta.objects.get ` a ` venta `. |
| 224 | ` pk=datos["ventaId"] ` | Asigna o pasa ` datos["ventaId"] ` al nombre ` pk `. |
| 225 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 227 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 228 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 229 | ` Decimal("18000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 230 | ` ) ` | Delimita la estructura de la instrucción de la línea 227. |
| 232 | ` precios = dict( ` | Asigna el resultado de ` dict ` a ` precios `. |
| 233 | ` venta.detalles.values_list( ` | Invoca ` venta.detalles.values_list ` con los argumentos indicados. |
| 234 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 235 | ` "precio_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 239 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 240 | ` precios[self.animal1.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 241 | ` Decimal("7200.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 243 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 244 | ` precios[self.animal2.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 245 | ` Decimal("6300.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
| 247 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 248 | ` precios[self.animal3.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 247. |
| 249 | ` Decimal("4500.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 250 | ` ) ` | Delimita la estructura de la instrucción de la línea 247. |
| 252 | ` # ====================================== ` | Comentario o separador visual del código. |
| 253 | ` # 4. REDONDEO DE PRECIO NEGOCIADO ` | Comentario que describe ` 4. REDONDEO DE PRECIO NEGOCIADO `. |
| 254 | ` # ====================================== ` | Comentario o separador visual del código. |
| 256 | ` def test_redondeo_precio_negociado(self): ` | Define la función ` test_redondeo_precio_negociado ` con los parámetros ` self `. |
| 257 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 259 | ` resultado = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` resultado `. |
| 260 | ` precioTotalNegociado="0.01", ` | Asigna o pasa ` "0.01" ` al nombre ` precioTotalNegociado `. |
| 261 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 263 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 265 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 266 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 267 | ` ] ` | Delimita la estructura de la instrucción de la línea 265. |
| 269 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 271 | ` venta = Venta.objects.get( ` | Asigna el resultado de ` Venta.objects.get ` a ` venta `. |
| 272 | ` pk=datos["ventaId"] ` | Asigna o pasa ` datos["ventaId"] ` al nombre ` pk `. |
| 273 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 275 | ` suma = sum( ` | Asigna el resultado de ` sum ` a ` suma `. |
| 276 | ` venta.detalles.values_list( ` | Invoca ` venta.detalles.values_list ` con los argumentos indicados. |
| 277 | ` "precio_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 275. |
| 278 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 279 | ` ), ` | Delimita la estructura de la instrucción de la línea 275. |
| 280 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 281 | ` ) ` | Delimita la estructura de la instrucción de la línea 275. |
| 283 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 284 | ` suma, ` | Aporta un valor o parte de la instrucción iniciada en la línea 283. |
| 285 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 283. |
| 288 | ` # ====================================== ` | Comentario o separador visual del código. |
| 289 | ` # 5. RECHAZAR ANIMAL RESERVADO ` | Comentario que describe ` 5. RECHAZAR ANIMAL RESERVADO `. |
| 290 | ` # ====================================== ` | Comentario o separador visual del código. |
| 292 | ` def test_rechazar_animal_reservado(self): ` | Define la función ` test_rechazar_animal_reservado ` con los parámetros ` self `. |
| 293 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 295 | ` self.animal1.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal1.estado `. |
| 296 | ` self.animal1.save( ` | Guarda los cambios de la instancia. |
| 297 | ` update_fields=["estado"] ` | Asigna o pasa ` ["estado"] ` al nombre ` update_fields `. |
| 298 | ` ) ` | Delimita la estructura de la instrucción de la línea 296. |
| 300 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 302 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 304 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 305 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 304. |
| 306 | ` ] ` | Delimita la estructura de la instrucción de la línea 304. |
| 308 | ` self.assertFalse(datos["exito"]) ` | Verifica que la condición sea falsa. |
| 309 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 311 | ` # ====================================== ` | Comentario o separador visual del código. |
| 312 | ` # 6. RECHAZAR PRECIO NEGATIVO ` | Comentario que describe ` 6. RECHAZAR PRECIO NEGATIVO `. |
| 313 | ` # ====================================== ` | Comentario o separador visual del código. |
| 315 | ` def test_rechazar_precio_negativo(self): ` | Define la función ` test_rechazar_precio_negativo ` con los parámetros ` self `. |
| 316 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 318 | ` resultado = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` resultado `. |
| 319 | ` precioTotalNegociado="-500.00", ` | Asigna o pasa ` "-500.00" ` al nombre ` precioTotalNegociado `. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 318. |
| 322 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 324 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 325 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 324. |
| 326 | ` ] ` | Delimita la estructura de la instrucción de la línea 324. |
| 328 | ` self.assertFalse(datos["exito"]) ` | Verifica que la condición sea falsa. |
| 329 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 331 | ` # ====================================== ` | Comentario o separador visual del código. |
| 332 | ` # 7. VISITANTE SIN AUTORIZACION ` | Comentario que describe ` 7. VISITANTE SIN AUTORIZACION `. |
| 333 | ` # ====================================== ` | Comentario o separador visual del código. |
| 335 | ` def test_visitante_no_puede_vender(self): ` | Define la función ` test_visitante_no_puede_vender ` con los parámetros ` self `. |
| 336 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 338 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 339 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 341 | ` # ====================================== ` | Comentario o separador visual del código. |
| 342 | ` # 8. USUARIO NORMAL SIN AUTORIZACION ` | Comentario que describe ` 8. USUARIO NORMAL SIN AUTORIZACION `. |
| 343 | ` # ====================================== ` | Comentario o separador visual del código. |
| 345 | ` def test_usuario_normal_no_puede_vender(self): ` | Define la función ` test_usuario_normal_no_puede_vender ` con los parámetros ` self `. |
| 346 | ` self.client.force_login( ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 347 | ` self.usuario_normal ` | Aporta un valor o parte de la instrucción iniciada en la línea 346. |
| 348 | ` ) ` | Delimita la estructura de la instrucción de la línea 346. |
| 350 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 352 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 353 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 355 | ` # ====================================== ` | Comentario o separador visual del código. |
| 356 | ` # 9. CONFIRMAR VENTA POR GRAPHQL ` | Comentario que describe ` 9. CONFIRMAR VENTA POR GRAPHQL `. |
| 357 | ` # ====================================== ` | Comentario o separador visual del código. |
| 359 | ` def test_confirmar_venta_por_lote(self): ` | Define la función ` test_confirmar_venta_por_lote ` con los parámetros ` self `. |
| 360 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 362 | ` registro = self.registrar() ` | Asigna ` self.registrar() ` a ` registro `. |
| 364 | ` self.assertNotIn("errors", registro) ` | Verifica que el elemento esté ausente. |
| 366 | ` datos = registro["data"][ ` | Asigna ` registro['data']['registrarVentaLotePendiente'] ` a ` datos `. |
| 367 | ` "registrarVentaLotePendiente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 366. |
| 368 | ` ] ` | Delimita la estructura de la instrucción de la línea 366. |
| 370 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 372 | ` venta_id = datos["ventaId"] ` | Asigna ` datos['ventaId'] ` a ` venta_id `. |
| 374 | ` confirmacion = self.graphql( ` | Asigna el resultado de ` self.graphql ` a ` confirmacion `. |
| 375 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 376 | ` mutation Confirmar($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Confirmar `. |
| 377 | ` confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados. |
| 378 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 379 | ` ) { ` | Delimita la estructura de la instrucción de la línea 374. |
| 380 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 381 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 382 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 383 | ` } ` | Delimita la estructura de la instrucción de la línea 374. |
| 384 | ` } ` | Delimita la estructura de la instrucción de la línea 374. |
| 385 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 386 | ` {"ventaId": venta_id}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"ventaId": venta_id}, `. |
| 387 | ` ) ` | Delimita la estructura de la instrucción de la línea 374. |
| 389 | ` self.assertNotIn( ` | Verifica que el elemento esté ausente. |
| 390 | ` "errors", ` | Aporta un valor o parte de la instrucción iniciada en la línea 389. |
| 391 | ` confirmacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 389. |
| 392 | ` ) ` | Delimita la estructura de la instrucción de la línea 389. |
| 394 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 395 | ` confirmacion["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 394. |
| 396 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 394. |
| 397 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 394. |
| 398 | ` ) ` | Delimita la estructura de la instrucción de la línea 394. |
| 400 | ` venta = Venta.objects.get(pk=venta_id) ` | Asigna ` Venta.objects.get(pk=venta_id) ` a ` venta `. |
| 402 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 403 | ` venta.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 404 | ` "CONFIRMADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 405 | ` ) ` | Delimita la estructura de la instrucción de la línea 402. |
| 407 | ` for animal in [ ` | Recorre ` [self.animal1, self.animal2, self.animal3] ` y asigna cada elemento a ` animal `. |
| 408 | ` self.animal1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 407. |
| 409 | ` self.animal2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 407. |
| 410 | ` self.animal3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 407. |
| 411 | ` ]: ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ]: `. |
| 412 | ` animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 414 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 415 | ` animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 414. |
| 416 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 414. |
| 417 | ` ) ` | Delimita la estructura de la instrucción de la línea 414. |
| 419 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 420 | ` animal.lote_actual_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 419. |
| 421 | ` ) ` | Delimita la estructura de la instrucción de la línea 419. |
| 423 | ` self.assertFalse(animal.publicado) ` | Verifica que la condición sea falsa. |
| 425 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 426 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 427 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 428 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 429 | ` lote_origen=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_origen `. |
| 430 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 431 | ` ) ` | Delimita la estructura de la instrucción de la línea 425. |
