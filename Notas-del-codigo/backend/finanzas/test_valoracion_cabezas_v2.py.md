# backend/finanzas/test_valoracion_cabezas_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_valoracion_cabezas_v2.py)

216 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 3 | ` from types import SimpleNamespace ` | Importa ` SimpleNamespace ` desde ` types `. |
| 4 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 6 | ` from django.test import SimpleTestCase ` | Importa ` SimpleTestCase ` desde ` django.test `. |
| 8 | ` from finanzas.valoracion_cabezas_graphql_v2 import ( ` | Importa ` ConsultasValoracionCabezasV2 ` desde ` finanzas.valoracion_cabezas_graphql_v2 `. |
| 9 | ` ConsultasValoracionCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 13 | ` class PruebasValoracionCabezasV2(SimpleTestCase): ` | Define la clase ` PruebasValoracionCabezasV2 ` que hereda de ` SimpleTestCase `. |
| 15 | ` def compra(self, tipo, cantidad, precio): ` | Define la función ` compra ` con los parámetros ` self, tipo, cantidad, precio `. |
| 16 | ` return SimpleNamespace( ` | Devuelve el resultado de ` SimpleNamespace ` al llamador. |
| 17 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 18 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 19 | ` precio_unitario=Decimal(precio), ` | Asigna o pasa ` Decimal(precio) ` al nombre ` precio_unitario `. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 22 | ` def movimiento(self, tipo, cantidad): ` | Define la función ` movimiento ` con los parámetros ` self, tipo, cantidad `. |
| 23 | ` venta = ( ` | Asigna ` SimpleNamespace(estado='CONFIRMADA') if tipo == 'VENTA' else None ` a ` venta `. |
| 24 | ` SimpleNamespace(estado="CONFIRMADA") ` | Invoca ` SimpleNamespace ` con los argumentos indicados. |
| 25 | ` if tipo == "VENTA" ` | Decide si ejecuta la rama según ` tipo == "VENTA" `. |
| 26 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` return SimpleNamespace( ` | Devuelve el resultado de ` SimpleNamespace ` al llamador. |
| 30 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 31 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 32 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 33 | ` venta_id=1 if venta else None, ` | Asigna o pasa ` 1 if venta else None ` al nombre ` venta_id `. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 36 | ` def valorar( ` | Define la función ` valorar ` con los parámetros ` self, iniciales, compras, movimientos `. |
| 37 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` iniciales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 39 | ` compras, ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 40 | ` movimientos=None, ` | Asigna o pasa ` None ` al nombre ` movimientos `. |
| 41 | ` ): ` | Delimita la estructura de la instrucción de la línea 36. |
| 42 | ` if movimientos is None: ` | Ejecuta esta rama si se cumple ` movimientos is None `. |
| 43 | ` movimientos = [] ` | Asigna ` [] ` a ` movimientos `. |
| 45 | ` ruta = ( ` | Asigna ` 'finanzas.valoracion_cabezas_graphql_v2' ` a ` ruta `. |
| 46 | ` "finanzas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` "valoracion_cabezas_graphql_v2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 50 | ` with ( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `, ` patch(f'{ruta}.Lote') `, el resultado de ` patch `, el resultado de ` patch `. |
| 51 | ` patch( ` | Invoca ` patch ` con los argumentos indicados. |
| 52 | ` f"{ruta}.verificar_administrador" ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 53 | ` ), ` | Delimita la estructura de la instrucción de la línea 50. |
| 54 | ` patch(f"{ruta}.Lote") as modelo_lote, ` | Invoca ` patch ` con los argumentos indicados. |
| 55 | ` patch( ` | Invoca ` patch ` con los argumentos indicados. |
| 56 | ` f"{ruta}.CompraCabezasLote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 57 | ` ) as modelo_compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 58 | ` patch( ` | Invoca ` patch ` con los argumentos indicados. |
| 59 | ` f"{ruta}.MovimientoCabezasLote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 60 | ` ) as modelo_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 61 | ` ): ` | Delimita la estructura de la instrucción de la línea 50. |
| 62 | ` modelo_lote.objects.filter.return_value.first.return_value = ( ` | Asigna el resultado de ` SimpleNamespace ` a ` modelo_lote.objects.filter.return_value.first.return_value `. |
| 63 | ` SimpleNamespace( ` | Invoca ` SimpleNamespace ` con los argumentos indicados. |
| 64 | ` pk=1, ` | Asigna o pasa ` 1 ` al nombre ` pk `. |
| 65 | ` cantidad_inicial=iniciales, ` | Asigna o pasa ` iniciales ` al nombre ` cantidad_inicial `. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 69 | ` modelo_compra.objects.filter.return_value.order_by.return_value = ( ` | Asigna ` compras ` a ` modelo_compra.objects.filter.return_value.order_by.return_value `. |
| 70 | ` compras ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 73 | ` modelo_movimiento.objects.filter.return_value.select_related.return_value.order_by.return_value = ( ` | Asigna ` movimientos ` a ` modelo_movimiento.objects.filter.return_value.select_related.return_value.order_by.return_value `. |
| 74 | ` movimientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 77 | ` return ( ` | Devuelve el resultado de ` ConsultasValoracionCabezasV2().valoracion_cabezas_lote_v2 ` al llamador. |
| 78 | ` ConsultasValoracionCabezasV2() ` | Invoca ` ConsultasValoracionCabezasV2 ` con los argumentos indicados. |
| 79 | ` .valoracion_cabezas_lote_v2( ` | Invoca ` .valoracion_cabezas_lote_v2 ` con los argumentos indicados. |
| 80 | ` info=None, ` | Asigna o pasa ` None ` al nombre ` info `. |
| 81 | ` lote_id="1", ` | Asigna o pasa ` "1" ` al nombre ` lote_id `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 85 | ` def test_compras_iniciales_y_adicionales(self): ` | Define la función ` test_compras_iniciales_y_adicionales ` con los parámetros ` self `. |
| 86 | ` resultado = self.valorar( ` | Asigna el resultado de ` self.valorar ` a ` resultado `. |
| 87 | ` iniciales=3, ` | Asigna o pasa ` 3 ` al nombre ` iniciales `. |
| 88 | ` compras=[ ` | Asigna o pasa ` [ ` al nombre ` compras `. |
| 89 | ` self.compra("INICIAL", 3, "1000.00"), ` | Invoca ` self.compra ` con los argumentos indicados. |
| 90 | ` self.compra("ADICIONAL", 2, "1000.00"), ` | Invoca ` self.compra ` con los argumentos indicados. |
| 91 | ` ], ` | Delimita la estructura de la instrucción de la línea 86. |
| 92 | ` movimientos=[ ` | Asigna o pasa ` [ ` al nombre ` movimientos `. |
| 93 | ` self.movimiento("VENTA", 1), ` | Invoca ` self.movimiento ` con los argumentos indicados. |
| 94 | ` self.movimiento("BAJA", 1), ` | Invoca ` self.movimiento ` con los argumentos indicados. |
| 95 | ` ], ` | Delimita la estructura de la instrucción de la línea 86. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 98 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 99 | ` resultado.cabezas_compradas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` 5, ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 104 | ` resultado.cabezas_restantes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` 3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 108 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 109 | ` Decimal(resultado.compra_total), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 110 | ` Decimal("5000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 113 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 114 | ` Decimal(resultado.costo_vendidos_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 115 | ` Decimal("1000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 118 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 119 | ` Decimal(resultado.costo_bajas_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 120 | ` Decimal("1000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 123 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 124 | ` Decimal(resultado.valor_inventario_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 125 | ` Decimal("3000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 128 | ` self.assertTrue(resultado.conciliado) ` | Verifica que la condición sea verdadera. |
| 130 | ` def test_sin_costo_inicial_completo(self): ` | Define la función ` test_sin_costo_inicial_completo ` con los parámetros ` self `. |
| 131 | ` resultado = self.valorar( ` | Asigna el resultado de ` self.valorar ` a ` resultado `. |
| 132 | ` iniciales=3, ` | Asigna o pasa ` 3 ` al nombre ` iniciales `. |
| 133 | ` compras=[ ` | Asigna o pasa ` [ ` al nombre ` compras `. |
| 134 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 135 | ` "ADICIONAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 136 | ` 2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 137 | ` "1500.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 138 | ` ), ` | Delimita la estructura de la instrucción de la línea 131. |
| 139 | ` ], ` | Delimita la estructura de la instrucción de la línea 131. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 142 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 143 | ` resultado.cabezas_restantes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 144 | ` 5, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 148 | ` resultado.precio_unitario_uniforme ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 151 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 152 | ` resultado.valor_inventario_estimado ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 151. |
| 155 | ` self.assertFalse(resultado.conciliado) ` | Verifica que la condición sea falsa. |
| 157 | ` def test_precios_diferentes(self): ` | Define la función ` test_precios_diferentes ` con los parámetros ` self `. |
| 158 | ` resultado = self.valorar( ` | Asigna el resultado de ` self.valorar ` a ` resultado `. |
| 159 | ` iniciales=3, ` | Asigna o pasa ` 3 ` al nombre ` iniciales `. |
| 160 | ` compras=[ ` | Asigna o pasa ` [ ` al nombre ` compras `. |
| 161 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 162 | ` "INICIAL", 3, "1000.00" ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 163 | ` ), ` | Delimita la estructura de la instrucción de la línea 158. |
| 164 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 165 | ` "ADICIONAL", 2, "1500.00" ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 166 | ` ), ` | Delimita la estructura de la instrucción de la línea 158. |
| 167 | ` ], ` | Delimita la estructura de la instrucción de la línea 158. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 170 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 171 | ` resultado.cabezas_restantes, 5 ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 174 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 175 | ` Decimal(resultado.valor_inventario_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 176 | ` Decimal("6000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 179 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 180 | ` resultado.precio_unitario_uniforme ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 183 | ` self.assertTrue(resultado.conciliado) ` | Verifica que la condición sea verdadera. |
| 185 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 186 | ` "promedio ponderado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 187 | ` resultado.observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` def test_promedio_con_venta_y_baja(self): ` | Define la función ` test_promedio_con_venta_y_baja ` con los parámetros ` self `. |
| 191 | ` resultado = self.valorar( ` | Asigna el resultado de ` self.valorar ` a ` resultado `. |
| 192 | ` iniciales=3, ` | Asigna o pasa ` 3 ` al nombre ` iniciales `. |
| 193 | ` compras=[ ` | Asigna o pasa ` [ ` al nombre ` compras `. |
| 194 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 195 | ` "INICIAL", 3, "1000.00" ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 196 | ` ), ` | Delimita la estructura de la instrucción de la línea 191. |
| 197 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 198 | ` "ADICIONAL", 2, "1500.00" ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 199 | ` ), ` | Delimita la estructura de la instrucción de la línea 191. |
| 200 | ` ], ` | Delimita la estructura de la instrucción de la línea 191. |
| 201 | ` movimientos=[ ` | Asigna o pasa ` [ ` al nombre ` movimientos `. |
| 202 | ` self.movimiento("VENTA", 1), ` | Invoca ` self.movimiento ` con los argumentos indicados. |
| 203 | ` self.movimiento("BAJA", 1), ` | Invoca ` self.movimiento ` con los argumentos indicados. |
| 204 | ` ], ` | Delimita la estructura de la instrucción de la línea 191. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 207 | ` # 5 cabezas a costo promedio de Bs 1200. ` | Comentario que describe ` 5 cabezas a costo promedio de Bs 1200. `. |
| 208 | ` # Se vende una y se da de baja otra. ` | Comentario que describe ` Se vende una y se da de baja otra. `. |
| 209 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 210 | ` resultado.cabezas_restantes, 3 ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 213 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 214 | ` Decimal(resultado.costo_vendidos_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 215 | ` Decimal("1200.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 218 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 219 | ` Decimal(resultado.costo_bajas_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 220 | ` Decimal("1200.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 221 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 223 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 224 | ` Decimal(resultado.valor_inventario_estimado), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 225 | ` Decimal("3600.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 228 | ` self.assertTrue(resultado.conciliado) ` | Verifica que la condición sea verdadera. |
| 231 | ` def test_ventas_superan_existencias(self): ` | Define la función ` test_ventas_superan_existencias ` con los parámetros ` self `. |
| 232 | ` resultado = self.valorar( ` | Asigna el resultado de ` self.valorar ` a ` resultado `. |
| 233 | ` iniciales=2, ` | Asigna o pasa ` 2 ` al nombre ` iniciales `. |
| 234 | ` compras=[ ` | Asigna o pasa ` [ ` al nombre ` compras `. |
| 235 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 236 | ` "INICIAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 237 | ` 2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 238 | ` "1000.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 239 | ` ), ` | Delimita la estructura de la instrucción de la línea 232. |
| 240 | ` self.compra( ` | Invoca ` self.compra ` con los argumentos indicados. |
| 241 | ` "ADICIONAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 242 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 243 | ` "1000.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 244 | ` ), ` | Delimita la estructura de la instrucción de la línea 232. |
| 245 | ` ], ` | Delimita la estructura de la instrucción de la línea 232. |
| 246 | ` movimientos=[ ` | Asigna o pasa ` [ ` al nombre ` movimientos `. |
| 247 | ` self.movimiento("VENTA", 4), ` | Invoca ` self.movimiento ` con los argumentos indicados. |
| 248 | ` ], ` | Delimita la estructura de la instrucción de la línea 232. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 251 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 252 | ` resultado.cabezas_restantes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` -1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 254 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 256 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 257 | ` resultado.valor_inventario_estimado ` | Aporta un valor o parte de la instrucción iniciada en la línea 256. |
| 258 | ` ) ` | Delimita la estructura de la instrucción de la línea 256. |
| 260 | ` self.assertFalse(resultado.conciliado) ` | Verifica que la condición sea falsa. |
