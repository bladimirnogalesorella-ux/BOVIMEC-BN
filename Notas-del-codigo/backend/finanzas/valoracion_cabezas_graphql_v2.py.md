# backend/finanzas/valoracion_cabezas_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/valoracion_cabezas_graphql_v2.py)

253 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` import strawberry ` | Importa ` strawberry `. |
| 5 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 6 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 8 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 9 | ` from finanzas.models import CompraCabezasLote ` | Importa ` CompraCabezasLote ` desde ` finanzas.models `. |
| 10 | ` from ganado.models import Lote, MovimientoCabezasLote ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 13 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ValoracionCabezasLoteV2Tipo `. |
| 14 | ` class ValoracionCabezasLoteV2Tipo: ` | Define la clase ` ValoracionCabezasLoteV2Tipo `. |
| 15 | ` compras_registradas: int ` | Declara el tipo ` int ` para ` compras_registradas `. |
| 16 | ` cabezas_compradas: int ` | Declara el tipo ` int ` para ` cabezas_compradas `. |
| 17 | ` compra_total: str ` | Declara el tipo ` str ` para ` compra_total `. |
| 19 | ` cabezas_iniciales: int ` | Declara el tipo ` int ` para ` cabezas_iniciales `. |
| 20 | ` cabezas_vendidas: int ` | Declara el tipo ` int ` para ` cabezas_vendidas `. |
| 21 | ` cabezas_baja: int ` | Declara el tipo ` int ` para ` cabezas_baja `. |
| 22 | ` cabezas_restantes: int ` | Declara el tipo ` int ` para ` cabezas_restantes `. |
| 24 | ` precio_unitario_uniforme: str \| None ` | Declara el tipo ` str \| None ` para ` precio_unitario_uniforme `. |
| 25 | ` costo_vendidos_estimado: str \| None ` | Declara el tipo ` str \| None ` para ` costo_vendidos_estimado `. |
| 26 | ` costo_bajas_estimado: str \| None ` | Declara el tipo ` str \| None ` para ` costo_bajas_estimado `. |
| 27 | ` valor_inventario_estimado: str \| None ` | Declara el tipo ` str \| None ` para ` valor_inventario_estimado `. |
| 29 | ` conciliado: bool ` | Declara el tipo ` bool ` para ` conciliado `. |
| 30 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 33 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasValoracionCabezasV2 `. |
| 34 | ` class ConsultasValoracionCabezasV2: ` | Define la clase ` ConsultasValoracionCabezasV2 `. |
| 36 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` valoracion_cabezas_lote_v2 `. |
| 37 | ` def valoracion_cabezas_lote_v2( ` | Define la función ` valoracion_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 38 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 40 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 41 | ` ) -> ValoracionCabezasLoteV2Tipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 43 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 45 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 46 | ` pk = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk `. |
| 48 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 49 | ` raise ValueError ` | Lanza la excepción ` ValueError `. |
| 51 | ` except (ValueError, TypeError): ` | Atiende ` (ValueError, TypeError) `. |
| 52 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 53 | ` "Identificador de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 56 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=pk).first ` a ` lote `. |
| 57 | ` pk=pk ` | Asigna o pasa ` pk ` al nombre ` pk `. |
| 58 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 60 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 61 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 62 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 65 | ` compras = list( ` | Asigna el resultado de ` list ` a ` compras `. |
| 66 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 67 | ` .filter(lote_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 68 | ` .order_by("fecha_compra", "id") ` | Ordena la consulta por los campos indicados. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 65. |
| 71 | ` movimientos = list( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 72 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 73 | ` .filter(lote_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 74 | ` .select_related("venta") ` | Incluye relaciones en la misma consulta. |
| 75 | ` .order_by("fecha", "id") ` | Ordena la consulta por los campos indicados. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 78 | ` cantidad_comprada = sum( ` | Asigna el resultado de ` sum ` a ` cantidad_comprada `. |
| 79 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 80 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 78. |
| 83 | ` total_compra = sum( ` | Asigna el resultado de ` sum ` a ` total_compra `. |
| 84 | ` ( ` | Delimita la estructura de la instrucción de la línea 83. |
| 85 | ` compra.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 86 | ` * compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 87 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 88 | ` ), ` | Delimita la estructura de la instrucción de la línea 83. |
| 89 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 92 | ` ventas_validas = [ ` | Asigna ` [movimiento for movimiento in movimientos if movimiento.tipo == 'VENTA' and movimiento.venta_id is not None and (movimiento.venta.esta… ` a ` ventas_validas `. |
| 93 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 94 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 95 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 96 | ` movimiento.tipo == "VENTA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 97 | ` and movimiento.venta_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 98 | ` and movimiento.venta.estado == "CONFIRMADA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 100 | ` ] ` | Delimita la estructura de la instrucción de la línea 92. |
| 102 | ` ventas_invalidas = any( ` | Asigna el resultado de ` any ` a ` ventas_invalidas `. |
| 103 | ` movimiento.tipo == "VENTA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` and ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 105 | ` movimiento.venta_id is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 106 | ` or movimiento.venta.estado != "CONFIRMADA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 108 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 111 | ` bajas = [ ` | Asigna ` [movimiento for movimiento in movimientos if movimiento.tipo == 'BAJA'] ` a ` bajas `. |
| 112 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 114 | ` if movimiento.tipo == "BAJA" ` | Decide si ejecuta la rama según ` movimiento.tipo == "BAJA" `. |
| 115 | ` ] ` | Delimita la estructura de la instrucción de la línea 111. |
| 117 | ` otros_movimientos = any( ` | Asigna el resultado de ` any ` a ` otros_movimientos `. |
| 118 | ` movimiento.tipo not in ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` "VENTA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` "BAJA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 125 | ` vendidos = sum( ` | Asigna el resultado de ` sum ` a ` vendidos `. |
| 126 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` for movimiento in ventas_validas ` | Recorre los elementos según ` movimiento in ventas_validas `. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 130 | ` dados_baja = sum( ` | Asigna el resultado de ` sum ` a ` dados_baja `. |
| 131 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` for movimiento in bajas ` | Recorre los elementos según ` movimiento in bajas `. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` # Las compras INICIALES respaldan ` | Comentario que describe ` Las compras INICIALES respaldan `. |
| 136 | ` # las cabezas con las que comenzó el lote. ` | Comentario que describe ` las cabezas con las que comenzó el lote. `. |
| 137 | ` # Las ADICIONALES aumentan las existencias. ` | Comentario que describe ` Las ADICIONALES aumentan las existencias. `. |
| 138 | ` compras_iniciales = sum( ` | Asigna el resultado de ` sum ` a ` compras_iniciales `. |
| 139 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 141 | ` if compra.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` compra.tipo == "INICIAL" `. |
| 142 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 144 | ` compras_adicionales = sum( ` | Asigna el resultado de ` sum ` a ` compras_adicionales `. |
| 145 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 147 | ` if compra.tipo == "ADICIONAL" ` | Decide si ejecuta la rama según ` compra.tipo == "ADICIONAL" `. |
| 148 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 150 | ` restantes = ( ` | Asigna ` lote.cantidad_inicial + compras_adicionales - vendidos - dados_baja ` a ` restantes `. |
| 151 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` + compras_adicionales ` | Continúa la expresión con ` + compras_adicionales `. |
| 153 | ` - vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 154 | ` - dados_baja ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 157 | ` precios = { ` | Asigna ` {compra.precio_unitario for compra in compras} ` a ` precios `. |
| 158 | ` compra.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 160 | ` } ` | Delimita la estructura de la instrucción de la línea 157. |
| 162 | ` # La totalidad del costo inicial debe ` | Comentario que describe ` La totalidad del costo inicial debe `. |
| 163 | ` # estar respaldada por compras INICIALES. ` | Comentario que describe ` estar respaldada por compras INICIALES. `. |
| 164 | ` # Las compras ADICIONALES se verifican ` | Comentario que describe ` Las compras ADICIONALES se verifican `. |
| 165 | ` # por separado para no duplicar cabezas. ` | Comentario que describe ` por separado para no duplicar cabezas. `. |
| 166 | ` cantidades_coinciden = ( ` | Asigna ` bool(compras) and compras_iniciales == lote.cantidad_inicial and (cantidad_comprada == compras_iniciales + compras_adicionales) and al… ` a ` cantidades_coinciden `. |
| 167 | ` bool(compras) ` | Invoca ` bool ` con los argumentos indicados. |
| 168 | ` and compras_iniciales == lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 169 | ` and cantidad_comprada == ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 170 | ` compras_iniciales ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 171 | ` + compras_adicionales ` | Continúa la expresión con ` + compras_adicionales `. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 173 | ` and all( ` | Invoca ` all ` con los argumentos indicados. |
| 174 | ` compra.cantidad > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 175 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 177 | ` and restantes >= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 178 | ` and not ventas_invalidas ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 179 | ` and not otros_movimientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 182 | ` # La valoracion requiere que las cabezas ` | Comentario que describe ` La valoracion requiere que las cabezas `. |
| 183 | ` # iniciales tengan su costo respaldado. ` | Comentario que describe ` iniciales tengan su costo respaldado. `. |
| 184 | ` # ` | Comentario o separador visual del código. |
| 185 | ` # Los precios diferentes no impiden ` | Comentario que describe ` Los precios diferentes no impiden `. |
| 186 | ` # calcular un costo promedio ponderado. ` | Comentario que describe ` calcular un costo promedio ponderado. `. |
| 187 | ` costo_uniforme = ( ` | Asigna ` cantidades_coinciden and len(precios) == 1 ` a ` costo_uniforme `. |
| 188 | ` cantidades_coinciden ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` and len(precios) == 1 ` | Invoca ` len ` con los argumentos indicados. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 192 | ` costo_calculable = ( ` | Asigna ` cantidades_coinciden and cantidad_comprada > 0 ` a ` costo_calculable `. |
| 193 | ` cantidades_coinciden ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` and cantidad_comprada > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 197 | ` unitario = ( ` | Asigna ` total_compra / Decimal(cantidad_comprada) if costo_calculable else None ` a ` unitario `. |
| 198 | ` total_compra / Decimal(cantidad_comprada) ` | Invoca ` Decimal ` con los argumentos indicados. |
| 199 | ` if costo_calculable ` | Decide si ejecuta la rama según ` costo_calculable `. |
| 200 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 203 | ` costo_vendidos = ( ` | Asigna ` unitario * vendidos if unitario is not None else None ` a ` costo_vendidos `. |
| 204 | ` unitario * vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` if unitario is not None ` | Decide si ejecuta la rama según ` unitario is not None `. |
| 206 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 209 | ` costo_bajas = ( ` | Asigna ` unitario * dados_baja if unitario is not None else None ` a ` costo_bajas `. |
| 210 | ` unitario * dados_baja ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` if unitario is not None ` | Decide si ejecuta la rama según ` unitario is not None `. |
| 212 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 215 | ` inventario = ( ` | Asigna ` unitario * restantes if unitario is not None else None ` a ` inventario `. |
| 216 | ` unitario * restantes ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 217 | ` if unitario is not None ` | Decide si ejecuta la rama según ` unitario is not None `. |
| 218 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 219 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 221 | ` conciliado = ( ` | Asigna ` unitario is not None and costo_vendidos + costo_bajas + inventario - total_compra <= Decimal('0.01') and (costo_vendidos + costo_bajas… ` a ` conciliado `. |
| 222 | ` unitario is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 223 | ` and ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 224 | ` costo_vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 225 | ` + costo_bajas ` | Continúa la expresión con ` + costo_bajas `. |
| 226 | ` + inventario ` | Continúa la expresión con ` + inventario `. |
| 227 | ` ) - total_compra <= Decimal("0.01") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 228 | ` and ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 229 | ` costo_vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 230 | ` + costo_bajas ` | Continúa la expresión con ` + costo_bajas `. |
| 231 | ` + inventario ` | Continúa la expresión con ` + inventario `. |
| 232 | ` - total_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 233 | ` ) >= Decimal("-0.01") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 236 | ` if not compras: ` | Ejecuta esta rama si se cumple ` not compras `. |
| 237 | ` observacion = ( ` | Asigna ` 'No existen compras colectivas registradas para este lote.' ` a ` observacion `. |
| 238 | ` "No existen compras colectivas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 239 | ` "registradas para este lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 242 | ` elif not cantidades_coinciden: ` | Ejecuta esta rama si se cumple ` not cantidades_coinciden `. |
| 243 | ` observacion = ( ` | Asigna ` 'Las compras y movimientos no están conciliados. No se calcula el inventario.' ` a ` observacion `. |
| 244 | ` "Las compras y movimientos no están " ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 245 | ` "conciliados. No se calcula el inventario." ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
| 248 | ` elif not conciliado: ` | Ejecuta esta rama si se cumple ` not conciliado `. |
| 249 | ` observacion = ( ` | Asigna ` 'El costo de compra no coincide con su distribución.' ` a ` observacion `. |
| 250 | ` "El costo de compra no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 251 | ` "con su distribución." ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 249. |
| 254 | ` elif not costo_uniforme: ` | Ejecuta esta rama si se cumple ` not costo_uniforme `. |
| 255 | ` observacion = ( ` | Asigna ` 'Valoración estimada al costo promedio ponderado de las adquisiciones. No representa precio de mercado.' ` a ` observacion `. |
| 256 | ` "Valoración estimada al costo promedio " ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 257 | ` "ponderado de las adquisiciones. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 258 | ` "No representa precio de mercado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 259 | ` ) ` | Delimita la estructura de la instrucción de la línea 255. |
| 261 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 262 | ` observacion = ( ` | Asigna ` 'Valoración estimada al costo histórico uniforme. No representa precio de mercado ni utilidad neta.' ` a ` observacion `. |
| 263 | ` "Valoración estimada al costo histórico " ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 264 | ` "uniforme. No representa precio de " ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 265 | ` "mercado ni utilidad neta." ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 266 | ` ) ` | Delimita la estructura de la instrucción de la línea 262. |
| 268 | ` return ValoracionCabezasLoteV2Tipo( ` | Devuelve el resultado de ` ValoracionCabezasLoteV2Tipo ` al llamador. |
| 269 | ` compras_registradas=len(compras), ` | Asigna o pasa ` len(compras) ` al nombre ` compras_registradas `. |
| 270 | ` cabezas_compradas=cantidad_comprada, ` | Asigna o pasa ` cantidad_comprada ` al nombre ` cabezas_compradas `. |
| 271 | ` compra_total=str(total_compra), ` | Asigna o pasa ` str(total_compra) ` al nombre ` compra_total `. |
| 273 | ` cabezas_iniciales=lote.cantidad_inicial, ` | Asigna o pasa ` lote.cantidad_inicial ` al nombre ` cabezas_iniciales `. |
| 274 | ` cabezas_vendidas=vendidos, ` | Asigna o pasa ` vendidos ` al nombre ` cabezas_vendidas `. |
| 275 | ` cabezas_baja=dados_baja, ` | Asigna o pasa ` dados_baja ` al nombre ` cabezas_baja `. |
| 276 | ` cabezas_restantes=restantes, ` | Asigna o pasa ` restantes ` al nombre ` cabezas_restantes `. |
| 278 | ` precio_unitario_uniforme=( ` | Asigna o pasa ` ( ` al nombre ` precio_unitario_uniforme `. |
| 279 | ` str(next(iter(precios))) ` | Invoca ` str ` con los argumentos indicados. |
| 280 | ` if costo_uniforme ` | Decide si ejecuta la rama según ` costo_uniforme `. |
| 281 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 282 | ` ), ` | Delimita la estructura de la instrucción de la línea 268. |
| 283 | ` costo_vendidos_estimado=( ` | Asigna o pasa ` ( ` al nombre ` costo_vendidos_estimado `. |
| 284 | ` str(costo_vendidos) ` | Invoca ` str ` con los argumentos indicados. |
| 285 | ` if costo_vendidos is not None ` | Decide si ejecuta la rama según ` costo_vendidos is not None `. |
| 286 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 287 | ` ), ` | Delimita la estructura de la instrucción de la línea 268. |
| 288 | ` costo_bajas_estimado=( ` | Asigna o pasa ` ( ` al nombre ` costo_bajas_estimado `. |
| 289 | ` str(costo_bajas) ` | Invoca ` str ` con los argumentos indicados. |
| 290 | ` if costo_bajas is not None ` | Decide si ejecuta la rama según ` costo_bajas is not None `. |
| 291 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 292 | ` ), ` | Delimita la estructura de la instrucción de la línea 268. |
| 293 | ` valor_inventario_estimado=( ` | Asigna o pasa ` ( ` al nombre ` valor_inventario_estimado `. |
| 294 | ` str(inventario) ` | Invoca ` str ` con los argumentos indicados. |
| 295 | ` if inventario is not None ` | Decide si ejecuta la rama según ` inventario is not None `. |
| 296 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 297 | ` ), ` | Delimita la estructura de la instrucción de la línea 268. |
| 299 | ` conciliado=conciliado, ` | Asigna o pasa ` conciliado ` al nombre ` conciliado `. |
| 300 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 268. |
