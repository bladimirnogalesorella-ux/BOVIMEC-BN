# backend/comercial/ventas_lote_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/comercial/ventas_lote_graphql_v2.py)

203 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from collections import defaultdict ` | Importa ` defaultdict ` desde ` collections `. |
| 6 | ` import strawberry ` | Importa ` strawberry `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from comercial.models import DetalleVenta ` | Importa ` DetalleVenta ` desde ` comercial.models `. |
| 14 | ` from ganado.models import Lote, MovimientoLote ` | Importa ` Lote, MovimientoLote ` desde ` ganado.models `. |
| 17 | ` # ========================================== ` | Comentario o separador visual del código. |
| 18 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 19 | ` # VENTAS CONFIRMADAS POR LOTE ` | Comentario que describe ` VENTAS CONFIRMADAS POR LOTE `. |
| 20 | ` # ========================================== ` | Comentario o separador visual del código. |
| 23 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` VentaAnimalLoteV2 `. |
| 24 | ` class VentaAnimalLoteV2: ` | Define la clase ` VentaAnimalLoteV2 `. |
| 25 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 26 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 27 | ` fecha_registro: date ` | Declara el tipo ` date ` para ` fecha_registro `. |
| 28 | ` comprador: str ` | Declara el tipo ` str ` para ` comprador `. |
| 29 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 30 | ` ganado_nombre: str ` | Declara el tipo ` str ` para ` ganado_nombre `. |
| 31 | ` precio_venta: str ` | Declara el tipo ` str ` para ` precio_venta `. |
| 34 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenVentasLoteV2 `. |
| 35 | ` class ResumenVentasLoteV2: ` | Define la clase ` ResumenVentasLoteV2 `. |
| 36 | ` total_ventas: int ` | Declara el tipo ` int ` para ` total_ventas `. |
| 37 | ` animales_vendidos: int ` | Declara el tipo ` int ` para ` animales_vendidos `. |
| 38 | ` importe_vendido: str ` | Declara el tipo ` str ` para ` importe_vendido `. |
| 39 | ` registros: list[VentaAnimalLoteV2] ` | Declara el tipo ` list[VentaAnimalLoteV2] ` para ` registros `. |
| 42 | ` def nombre_comprador(venta): ` | Define la función ` nombre_comprador ` con los parámetros ` venta `. |
| 43 | ` comprador = getattr( ` | Asigna el resultado de ` getattr ` a ` comprador `. |
| 44 | ` venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` "comprador_efectivo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 49 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 50 | ` comprador = venta.comprador ` | Asigna ` venta.comprador ` a ` comprador `. |
| 52 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 53 | ` return "Sin comprador identificado" ` | Devuelve ` 'Sin comprador identificado' ` al llamador. |
| 55 | ` nombres = getattr(comprador, "nombres", "") ` | Asigna ` getattr(comprador, 'nombres', '') ` a ` nombres `. |
| 56 | ` apellidos = getattr(comprador, "apellidos", "") ` | Asigna ` getattr(comprador, 'apellidos', '') ` a ` apellidos `. |
| 58 | ` nombre = f"{nombres or ''} {apellidos or ''}".strip() ` | Asigna ` f"{nombres or ''} {apellidos or ''}".strip() ` a ` nombre `. |
| 60 | ` return nombre or str(comprador) ` | Devuelve ` nombre or str(comprador) ` al llamador. |
| 63 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasVentasLoteV2 `. |
| 64 | ` class ConsultasVentasLoteV2: ` | Define la clase ` ConsultasVentasLoteV2 `. |
| 66 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ventas_confirmadas_lote_v2 `. |
| 67 | ` def ventas_confirmadas_lote_v2( ` | Define la función ` ventas_confirmadas_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 68 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 70 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 71 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 72 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 73 | ` ) -> ResumenVentasLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 75 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 77 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 78 | ` pk_lote = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk_lote `. |
| 79 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 80 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 81 | ` "El identificador del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 84 | ` if pk_lote <= 0: ` | Ejecuta esta rama si se cumple ` pk_lote <= 0 `. |
| 85 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 86 | ` "El identificador del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 90 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 91 | ` "La fecha inicial no puede superar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` "la fecha final." ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 95 | ` if fecha_fin > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha_fin > timezone.localdate() `. |
| 96 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 97 | ` "La fecha final no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 100 | ` if not Lote.objects.filter( ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 101 | ` pk=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` pk `. |
| 102 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 103 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 104 | ` "El lote seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 107 | ` # Consultar exclusivamente ventas confirmadas. ` | Comentario que describe ` Consultar exclusivamente ventas confirmadas. `. |
| 108 | ` # No utilizar Venta.Estado porque no está ` | Comentario que describe ` No utilizar Venta.Estado porque no está `. |
| 109 | ` # definido en el modelo actual. ` | Comentario que describe ` definido en el modelo actual. `. |
| 111 | ` detalles = list( ` | Asigna el resultado de ` list ` a ` detalles `. |
| 112 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 114 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 115 | ` venta__fecha__date__range=( ` | Asigna o pasa ` ( ` al nombre ` venta__fecha__date__range `. |
| 116 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 117 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 118 | ` ), ` | Delimita la estructura de la instrucción de la línea 111. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 120 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 121 | ` "venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 122 | ` "venta__comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 123 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 125 | ` .order_by( ` | Ordena la consulta por los campos indicados. |
| 126 | ` "-venta__fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 127 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 131 | ` if not detalles: ` | Ejecuta esta rama si se cumple ` not detalles `. |
| 132 | ` return ResumenVentasLoteV2( ` | Devuelve el resultado de ` ResumenVentasLoteV2 ` al llamador. |
| 133 | ` total_ventas=0, ` | Asigna o pasa ` 0 ` al nombre ` total_ventas `. |
| 134 | ` animales_vendidos=0, ` | Asigna o pasa ` 0 ` al nombre ` animales_vendidos `. |
| 135 | ` importe_vendido="0.00", ` | Asigna o pasa ` "0.00" ` al nombre ` importe_vendido `. |
| 136 | ` registros=[], ` | Asigna o pasa ` [] ` al nombre ` registros `. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 139 | ` # Los animales vendidos salen del lote. ` | Comentario que describe ` Los animales vendidos salen del lote. `. |
| 140 | ` # Por eso se busca el lote de origen ` | Comentario que describe ` Por eso se busca el lote de origen `. |
| 141 | ` # en los movimientos históricos. ` | Comentario que describe ` en los movimientos históricos. `. |
| 143 | ` ids_animales = { ` | Asigna ` {detalle.ganado_id for detalle in detalles} ` a ` ids_animales `. |
| 144 | ` detalle.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 146 | ` } ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` motivos = { ` | Asigna ` {f'Salida por venta {detalle.venta.numero_venta}' for detalle in detalles} ` a ` motivos `. |
| 149 | ` f"Salida por venta {detalle.venta.numero_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 150 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 151 | ` } ` | Delimita la estructura de la instrucción de la línea 148. |
| 153 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoLote.objects.filter(ganado_id__in=ids_animales, tipo_movimiento='SALIDA', motivo__in=motivos).values ` a ` movimientos `. |
| 154 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 155 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 156 | ` ganado_id__in=ids_animales, ` | Asigna o pasa ` ids_animales ` al nombre ` ganado_id__in `. |
| 157 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 158 | ` motivo__in=motivos, ` | Asigna o pasa ` motivos ` al nombre ` motivo__in `. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 160 | ` .values( ` | Invoca ` .values ` con los argumentos indicados. |
| 161 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 162 | ` "motivo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 163 | ` "lote_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 167 | ` historial = defaultdict(list) ` | Asigna ` defaultdict(list) ` a ` historial `. |
| 169 | ` for movimiento in movimientos: ` | Recorre ` movimientos ` y asigna cada elemento a ` movimiento `. |
| 170 | ` clave = ( ` | Asigna ` (movimiento['ganado_id'], movimiento['motivo']) ` a ` clave `. |
| 171 | ` movimiento["ganado_id"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 172 | ` movimiento["motivo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 175 | ` historial[clave].append( ` | Añade el elemento indicado al final de la colección. |
| 176 | ` movimiento["lote_origen_id"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 179 | ` registros = [] ` | Asigna ` [] ` a ` registros `. |
| 180 | ` ventas_identificadas = set() ` | Asigna ` set() ` a ` ventas_identificadas `. |
| 181 | ` total = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total `. |
| 183 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 184 | ` venta = detalle.venta ` | Asigna ` detalle.venta ` a ` venta `. |
| 186 | ` motivo = ( ` | Asigna ` f'Salida por venta {venta.numero_venta}' ` a ` motivo `. |
| 187 | ` f"Salida por venta {venta.numero_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
| 190 | ` clave = ( ` | Asigna ` (detalle.ganado_id, motivo) ` a ` clave `. |
| 191 | ` detalle.ganado_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 192 | ` motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 195 | ` lotes_origen = historial.get( ` | Asigna el resultado de ` historial.get ` a ` lotes_origen `. |
| 196 | ` clave, ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` [], ` | Delimita la estructura de la instrucción de la línea 195. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 200 | ` # No atribuir ventas a un lote ` | Comentario que describe ` No atribuir ventas a un lote `. |
| 201 | ` # cuando falta información histórica ` | Comentario que describe ` cuando falta información histórica `. |
| 202 | ` # o existen múltiples coincidencias. ` | Comentario que describe ` o existen múltiples coincidencias. `. |
| 204 | ` if len(lotes_origen) != 1: ` | Ejecuta esta rama si se cumple ` len(lotes_origen) != 1 `. |
| 205 | ` continue ` | Salta a la siguiente iteración. |
| 207 | ` if lotes_origen[0] != pk_lote: ` | Ejecuta esta rama si se cumple ` lotes_origen[0] != pk_lote `. |
| 208 | ` continue ` | Salta a la siguiente iteración. |
| 210 | ` animal = detalle.ganado ` | Asigna ` detalle.ganado ` a ` animal `. |
| 212 | ` registros.append( ` | Añade el elemento indicado al final de la colección. |
| 213 | ` VentaAnimalLoteV2( ` | Invoca ` VentaAnimalLoteV2 ` con los argumentos indicados. |
| 214 | ` id=str(detalle.pk), ` | Asigna o pasa ` str(detalle.pk) ` al nombre ` id `. |
| 215 | ` numero_venta=str( ` | Asigna o pasa ` str( ` al nombre ` numero_venta `. |
| 216 | ` venta.numero_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 217 | ` ), ` | Delimita la estructura de la instrucción de la línea 212. |
| 218 | ` fecha_registro=( ` | Asigna o pasa ` ( ` al nombre ` fecha_registro `. |
| 219 | ` timezone.localtime( ` | Invoca ` timezone.localtime ` con los argumentos indicados. |
| 220 | ` venta.fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 221 | ` ).date() ` | Invoca ` .date ` con los argumentos indicados. |
| 222 | ` ), ` | Delimita la estructura de la instrucción de la línea 212. |
| 223 | ` comprador=nombre_comprador( ` | Asigna o pasa ` nombre_comprador( ` al nombre ` comprador `. |
| 224 | ` venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 225 | ` ), ` | Delimita la estructura de la instrucción de la línea 212. |
| 226 | ` ganado_codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` ganado_codigo `. |
| 227 | ` ganado_nombre=( ` | Asigna o pasa ` ( ` al nombre ` ganado_nombre `. |
| 228 | ` animal.nombre_identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 229 | ` or "" ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 230 | ` ), ` | Delimita la estructura de la instrucción de la línea 212. |
| 231 | ` precio_venta=( ` | Asigna o pasa ` ( ` al nombre ` precio_venta `. |
| 232 | ` f"{detalle.precio_venta:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 233 | ` ), ` | Delimita la estructura de la instrucción de la línea 212. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 237 | ` ventas_identificadas.add( ` | Invoca ` ventas_identificadas.add ` con los argumentos indicados. |
| 238 | ` venta.pk ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 241 | ` total += detalle.precio_venta ` | Actualiza ` total ` usando su valor anterior y ` detalle.precio_venta `. |
| 243 | ` return ResumenVentasLoteV2( ` | Devuelve el resultado de ` ResumenVentasLoteV2 ` al llamador. |
| 244 | ` total_ventas=len( ` | Asigna o pasa ` len( ` al nombre ` total_ventas `. |
| 245 | ` ventas_identificadas ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 246 | ` ), ` | Delimita la estructura de la instrucción de la línea 243. |
| 247 | ` animales_vendidos=len( ` | Asigna o pasa ` len( ` al nombre ` animales_vendidos `. |
| 248 | ` registros ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 249 | ` ), ` | Delimita la estructura de la instrucción de la línea 243. |
| 250 | ` importe_vendido=f"{total:.2f}", ` | Asigna o pasa ` f"{total:.2f}" ` al nombre ` importe_vendido `. |
| 251 | ` registros=registros, ` | Asigna o pasa ` registros ` al nombre ` registros `. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
