# backend/comercial/cobros_lote_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/comercial/cobros_lote_graphql_v2.py)

417 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from collections import defaultdict ` | Importa ` defaultdict ` desde ` collections `. |
| 3 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 4 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 6 | ` import strawberry ` | Importa ` strawberry `. |
| 8 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 9 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 10 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 11 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 12 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 13 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 15 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 16 | ` from comercial.cobros_entregas_cabezas_graphql_v2 import ZONA_HORARIA_BOLIVIA ` | Importa ` ZONA_HORARIA_BOLIVIA ` desde ` comercial.cobros_entregas_cabezas_graphql_v2 `. |
| 17 | ` from comercial.models import ( ` | Importa ` Venta, DetalleVenta, CobroDetalleVenta, CobroVentaCabezas ` desde ` comercial.models `. |
| 18 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` DetalleVenta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` CobroDetalleVenta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` CobroVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 23 | ` from ganado.models import Lote, MovimientoCabezasLote, MovimientoLote ` | Importa ` Lote, MovimientoCabezasLote, MovimientoLote ` desde ` ganado.models `. |
| 26 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` VentaCobroLoteV2 `. |
| 27 | ` class VentaCobroLoteV2: ` | Define la clase ` VentaCobroLoteV2 `. |
| 28 | ` detalle_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` detalle_id `. |
| 29 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 30 | ` fecha_venta: date ` | Declara el tipo ` date ` para ` fecha_venta `. |
| 31 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 32 | ` ganado_nombre: str ` | Declara el tipo ` str ` para ` ganado_nombre `. |
| 33 | ` precio_venta: str ` | Declara el tipo ` str ` para ` precio_venta `. |
| 34 | ` cobrado: str ` | Declara el tipo ` str ` para ` cobrado `. |
| 35 | ` pendiente: str ` | Declara el tipo ` str ` para ` pendiente `. |
| 38 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CobroRegistradoLoteV2 `. |
| 39 | ` class CobroRegistradoLoteV2: ` | Define la clase ` CobroRegistradoLoteV2 `. |
| 40 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 41 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 42 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 43 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 44 | ` monto: str ` | Declara el tipo ` str ` para ` monto `. |
| 45 | ` medio: str ` | Declara el tipo ` str ` para ` medio `. |
| 46 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 49 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` VentaColectivaCobroLoteV2 `. |
| 50 | ` class VentaColectivaCobroLoteV2: ` | Define la clase ` VentaColectivaCobroLoteV2 `. |
| 51 | ` venta_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` venta_id `. |
| 52 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 53 | ` fecha_venta: date ` | Declara el tipo ` date ` para ` fecha_venta `. |
| 54 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 55 | ` pendiente: str ` | Declara el tipo ` str ` para ` pendiente `. |
| 58 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenIngresosLoteV2 `. |
| 59 | ` class ResumenIngresosLoteV2: ` | Define la clase ` ResumenIngresosLoteV2 `. |
| 60 | ` total_vendido: str ` | Declara el tipo ` str ` para ` total_vendido `. |
| 61 | ` vendido_periodo: str ` | Declara el tipo ` str ` para ` vendido_periodo `. |
| 62 | ` cobrado_acumulado: str ` | Declara el tipo ` str ` para ` cobrado_acumulado `. |
| 63 | ` pendiente_actual: str ` | Declara el tipo ` str ` para ` pendiente_actual `. |
| 64 | ` cobrado_periodo: str ` | Declara el tipo ` str ` para ` cobrado_periodo `. |
| 65 | ` ventas: list[VentaCobroLoteV2] ` | Declara el tipo ` list[VentaCobroLoteV2] ` para ` ventas `. |
| 66 | ` cobros: list[CobroRegistradoLoteV2] ` | Declara el tipo ` list[CobroRegistradoLoteV2] ` para ` cobros `. |
| 67 | ` ventas_colectivas: list[VentaColectivaCobroLoteV2] ` | Declara el tipo ` list[VentaColectivaCobroLoteV2] ` para ` ventas_colectivas `. |
| 68 | ` cobros_colectivos: list[CobroRegistradoLoteV2] ` | Declara el tipo ` list[CobroRegistradoLoteV2] ` para ` cobros_colectivos `. |
| 71 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoCobroLoteV2 `. |
| 72 | ` class ResultadoCobroLoteV2: ` | Define la clase ` ResultadoCobroLoteV2 `. |
| 73 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 74 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 77 | ` def validar_id(valor): ` | Define la función ` validar_id ` con los parámetros ` valor `. |
| 78 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 79 | ` pk = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` pk `. |
| 80 | ` except (ValueError, TypeError): ` | Atiende ` (ValueError, TypeError) `. |
| 81 | ` raise ValueError("Identificador no válido.") ` | Lanza la excepción ` ValueError('Identificador no válido.') `. |
| 83 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 84 | ` raise ValueError("Identificador no válido.") ` | Lanza la excepción ` ValueError('Identificador no válido.') `. |
| 86 | ` return pk ` | Devuelve ` pk ` al llamador. |
| 89 | ` def fallo(mensaje): ` | Define la función ` fallo ` con los parámetros ` mensaje `. |
| 90 | ` return ResultadoCobroLoteV2( ` | Devuelve el resultado de ` ResultadoCobroLoteV2 ` al llamador. |
| 91 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 92 | ` mensaje=str(mensaje), ` | Asigna o pasa ` str(mensaje) ` al nombre ` mensaje `. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 96 | ` def detalles_confirmados_del_lote(lote_id): ` | Define la función ` detalles_confirmados_del_lote ` con los parámetros ` lote_id `. |
| 97 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 98 | ` Determina el lote de origen usando la salida ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` histórica asociada a cada venta confirmada. ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 101 | ` No utiliza ganado.lote_actual porque los animales ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 102 | ` vendidos ya fueron retirados del lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 103 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 104 | ` detalles = list( ` | Asigna el resultado de ` list ` a ` detalles `. |
| 105 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` .filter(venta__estado="CONFIRMADA") ` | Filtra los resultados con los criterios indicados. |
| 107 | ` .select_related("venta", "ganado") ` | Incluye relaciones en la misma consulta. |
| 108 | ` .order_by("-venta__fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 111 | ` if not detalles: ` | Ejecuta esta rama si se cumple ` not detalles `. |
| 112 | ` return [] ` | Devuelve ` [] ` al llamador. |
| 114 | ` ids_animales = { ` | Asigna ` {detalle.ganado_id for detalle in detalles} ` a ` ids_animales `. |
| 115 | ` detalle.ganado_id for detalle in detalles ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` } ` | Delimita la estructura de la instrucción de la línea 114. |
| 118 | ` motivos = { ` | Asigna ` {f'Salida por venta {detalle.venta.numero_venta}' for detalle in detalles} ` a ` motivos `. |
| 119 | ` f"Salida por venta {detalle.venta.numero_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 121 | ` } ` | Delimita la estructura de la instrucción de la línea 118. |
| 123 | ` salidas = ( ` | Asigna el resultado de ` MovimientoLote.objects.filter(ganado_id__in=ids_animales, tipo_movimiento='SALIDA', motivo__in=motivos).values ` a ` salidas `. |
| 124 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 125 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 126 | ` ganado_id__in=ids_animales, ` | Asigna o pasa ` ids_animales ` al nombre ` ganado_id__in `. |
| 127 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 128 | ` motivo__in=motivos, ` | Asigna o pasa ` motivos ` al nombre ` motivo__in `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 130 | ` .values( ` | Invoca ` .values ` con los argumentos indicados. |
| 131 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 132 | ` "motivo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 133 | ` "lote_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 137 | ` historial = defaultdict(list) ` | Asigna ` defaultdict(list) ` a ` historial `. |
| 139 | ` for salida in salidas: ` | Recorre ` salidas ` y asigna cada elemento a ` salida `. |
| 140 | ` clave = ( ` | Asigna ` (salida['ganado_id'], salida['motivo']) ` a ` clave `. |
| 141 | ` salida["ganado_id"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 142 | ` salida["motivo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 145 | ` historial[clave].append( ` | Añade el elemento indicado al final de la colección. |
| 146 | ` salida["lote_origen_id"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 145. |
| 149 | ` resultado = [] ` | Asigna ` [] ` a ` resultado `. |
| 151 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 152 | ` clave = ( ` | Asigna ` (detalle.ganado_id, f'Salida por venta {detalle.venta.numero_venta}') ` a ` clave `. |
| 153 | ` detalle.ganado_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` f"Salida por venta {detalle.venta.numero_venta}", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` origenes = historial.get(clave, []) ` | Asigna ` historial.get(clave, []) ` a ` origenes `. |
| 159 | ` # No atribuir importes cuando hay movimientos ` | Comentario que describe ` No atribuir importes cuando hay movimientos `. |
| 160 | ` # faltantes o ambiguos. ` | Comentario que describe ` faltantes o ambiguos. `. |
| 161 | ` if ( ` | Ejecuta esta rama si se cumple ` len(origenes) == 1 and origenes[0] == lote_id `. |
| 162 | ` len(origenes) == 1 ` | Invoca ` len ` con los argumentos indicados. |
| 163 | ` and origenes[0] == lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 164 | ` ): ` | Delimita la estructura de la instrucción de la línea 161. |
| 165 | ` resultado.append(detalle) ` | Añade el elemento indicado al final de la colección. |
| 167 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
| 170 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasCobrosLoteV2 `. |
| 171 | ` class ConsultasCobrosLoteV2: ` | Define la clase ` ConsultasCobrosLoteV2 `. |
| 173 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` resumen_ingresos_lote_v2 `. |
| 174 | ` def resumen_ingresos_lote_v2( ` | Define la función ` resumen_ingresos_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 175 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 177 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 178 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 179 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 180 | ` ) -> ResumenIngresosLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 182 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 184 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 185 | ` pk_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` pk_lote `. |
| 186 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 187 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 189 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 190 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 191 | ` "El intervalo de fechas es inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 194 | ` if fecha_fin > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha_fin > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) `. |
| 195 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 196 | ` "No se permiten fechas futuras." ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 199 | ` if not Lote.objects.filter(pk=pk_lote).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 200 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 202 | ` detalles = detalles_confirmados_del_lote(pk_lote) ` | Asigna ` detalles_confirmados_del_lote(pk_lote) ` a ` detalles `. |
| 204 | ` ids = [detalle.pk for detalle in detalles] ` | Asigna ` [detalle.pk for detalle in detalles] ` a ` ids `. |
| 206 | ` totales = dict( ` | Asigna el resultado de ` dict ` a ` totales `. |
| 207 | ` CobroDetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 208 | ` .filter(detalle_venta_id__in=ids) ` | Filtra los resultados con los criterios indicados. |
| 209 | ` .values("detalle_venta_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 210 | ` .annotate(total=Sum("monto")) ` | Añade un cálculo a cada resultado. |
| 211 | ` .values_list("detalle_venta_id", "total") ` | Invoca ` .values_list ` con los argumentos indicados. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 214 | ` vendido = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` vendido `. |
| 215 | ` vendido_periodo = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` vendido_periodo `. |
| 216 | ` cobrado = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` cobrado `. |
| 217 | ` ventas = [] ` | Asigna ` [] ` a ` ventas `. |
| 219 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 220 | ` recibido = ( ` | Asigna ` totales.get(detalle.pk) or Decimal('0.00') ` a ` recibido `. |
| 221 | ` totales.get(detalle.pk) ` | Invoca ` totales.get ` con los argumentos indicados. |
| 222 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 225 | ` saldo = detalle.precio_venta - recibido ` | Asigna ` detalle.precio_venta - recibido ` a ` saldo `. |
| 226 | ` fecha_venta = timezone.localdate(detalle.venta.fecha, ZONA_HORARIA_BOLIVIA) ` | Asigna ` timezone.localdate(detalle.venta.fecha, ZONA_HORARIA_BOLIVIA) ` a ` fecha_venta `. |
| 228 | ` vendido += detalle.precio_venta ` | Actualiza ` vendido ` usando su valor anterior y ` detalle.precio_venta `. |
| 229 | ` if fecha_inicio <= fecha_venta <= fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio <= fecha_venta <= fecha_fin `. |
| 230 | ` vendido_periodo += detalle.precio_venta ` | Actualiza ` vendido_periodo ` usando su valor anterior y ` detalle.precio_venta `. |
| 231 | ` cobrado += recibido ` | Actualiza ` cobrado ` usando su valor anterior y ` recibido `. |
| 233 | ` ventas.append( ` | Añade el elemento indicado al final de la colección. |
| 234 | ` VentaCobroLoteV2( ` | Invoca ` VentaCobroLoteV2 ` con los argumentos indicados. |
| 235 | ` detalle_id=str(detalle.pk), ` | Asigna o pasa ` str(detalle.pk) ` al nombre ` detalle_id `. |
| 236 | ` numero_venta=detalle.venta.numero_venta, ` | Asigna o pasa ` detalle.venta.numero_venta ` al nombre ` numero_venta `. |
| 237 | ` fecha_venta=fecha_venta, ` | Asigna o pasa ` fecha_venta ` al nombre ` fecha_venta `. |
| 238 | ` ganado_codigo=detalle.ganado.codigo, ` | Asigna o pasa ` detalle.ganado.codigo ` al nombre ` ganado_codigo `. |
| 239 | ` ganado_nombre=( ` | Asigna o pasa ` ( ` al nombre ` ganado_nombre `. |
| 240 | ` detalle.ganado.nombre_identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 241 | ` ), ` | Delimita la estructura de la instrucción de la línea 233. |
| 242 | ` precio_venta=( ` | Asigna o pasa ` ( ` al nombre ` precio_venta `. |
| 243 | ` f"{detalle.precio_venta:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 244 | ` ), ` | Delimita la estructura de la instrucción de la línea 233. |
| 245 | ` cobrado=f"{recibido:.2f}", ` | Asigna o pasa ` f"{recibido:.2f}" ` al nombre ` cobrado `. |
| 246 | ` pendiente=f"{saldo:.2f}", ` | Asigna o pasa ` f"{saldo:.2f}" ` al nombre ` pendiente `. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 233. |
| 248 | ` ) ` | Delimita la estructura de la instrucción de la línea 233. |
| 250 | ` pagos = list( ` | Asigna el resultado de ` list ` a ` pagos `. |
| 251 | ` CobroDetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 252 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 253 | ` detalle_venta_id__in=ids, ` | Asigna o pasa ` ids ` al nombre ` detalle_venta_id__in `. |
| 254 | ` fecha_cobro__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha_cobro__range `. |
| 255 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 256 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 257 | ` ), ` | Delimita la estructura de la instrucción de la línea 250. |
| 258 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 259 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 260 | ` "detalle_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 261 | ` "detalle_venta__venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 262 | ` "detalle_venta__ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 264 | ` .order_by("-fecha_cobro", "-id") ` | Ordena la consulta por los campos indicados. |
| 265 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 267 | ` cobrado_periodo = sum( ` | Asigna el resultado de ` sum ` a ` cobrado_periodo `. |
| 268 | ` (pago.monto for pago in pagos), ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 269 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 267. |
| 272 | ` historial_cobros = [ ` | Asigna ` [CobroRegistradoLoteV2(id=str(pago.pk), fecha=pago.fecha_cobro, numero_venta=pago.detalle_venta.venta.numero_venta, ganado_codigo=pago… ` a ` historial_cobros `. |
| 273 | ` CobroRegistradoLoteV2( ` | Invoca ` CobroRegistradoLoteV2 ` con los argumentos indicados. |
| 274 | ` id=str(pago.pk), ` | Asigna o pasa ` str(pago.pk) ` al nombre ` id `. |
| 275 | ` fecha=pago.fecha_cobro, ` | Asigna o pasa ` pago.fecha_cobro ` al nombre ` fecha `. |
| 276 | ` numero_venta=( ` | Asigna o pasa ` ( ` al nombre ` numero_venta `. |
| 277 | ` pago.detalle_venta.venta.numero_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 278 | ` ), ` | Delimita la estructura de la instrucción de la línea 272. |
| 279 | ` ganado_codigo=( ` | Asigna o pasa ` ( ` al nombre ` ganado_codigo `. |
| 280 | ` pago.detalle_venta.ganado.codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 281 | ` ), ` | Delimita la estructura de la instrucción de la línea 272. |
| 282 | ` monto=f"{pago.monto:.2f}", ` | Asigna o pasa ` f"{pago.monto:.2f}" ` al nombre ` monto `. |
| 283 | ` medio=pago.medio, ` | Asigna o pasa ` pago.medio ` al nombre ` medio `. |
| 284 | ` observacion=pago.observacion or "", ` | Asigna o pasa ` pago.observacion or "" ` al nombre ` observacion `. |
| 285 | ` ) ` | Delimita la estructura de la instrucción de la línea 272. |
| 286 | ` for pago in pagos ` | Recorre los elementos según ` pago in pagos `. |
| 287 | ` ] ` | Delimita la estructura de la instrucción de la línea 272. |
| 289 | ` movimientos = list(MovimientoCabezasLote.objects.filter( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 290 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 291 | ` tipo=MovimientoCabezasLote.Tipo.VENTA, ` | Asigna o pasa ` MovimientoCabezasLote.Tipo.VENTA ` al nombre ` tipo `. |
| 292 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 293 | ` ).select_related("venta").order_by("-venta__fecha", "-pk")) ` | Incluye relaciones en la misma consulta. |
| 294 | ` pagos_colectivos = CobroVentaCabezas.objects.filter( ` | Asigna el resultado de ` CobroVentaCabezas.objects.filter ` a ` pagos_colectivos `. |
| 295 | ` venta_id__in=[movimiento.venta_id for movimiento in movimientos], ` | Asigna o pasa ` [movimiento.venta_id for movimiento in movimientos] ` al nombre ` venta_id__in `. |
| 296 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 297 | ` totales_colectivos = dict( ` | Asigna el resultado de ` dict ` a ` totales_colectivos `. |
| 298 | ` pagos_colectivos.values("venta_id") ` | Invoca ` pagos_colectivos.values ` con los argumentos indicados. |
| 299 | ` .annotate(total=Sum("monto")) ` | Añade un cálculo a cada resultado. |
| 300 | ` .values_list("venta_id", "total") ` | Invoca ` .values_list ` con los argumentos indicados. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 297. |
| 303 | ` ventas_colectivas = [] ` | Asigna ` [] ` a ` ventas_colectivas `. |
| 304 | ` for movimiento in movimientos: ` | Recorre ` movimientos ` y asigna cada elemento a ` movimiento `. |
| 305 | ` venta = movimiento.venta ` | Asigna ` movimiento.venta ` a ` venta `. |
| 306 | ` fecha_venta = timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA) ` | Asigna ` timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA) ` a ` fecha_venta `. |
| 307 | ` recibido = totales_colectivos.get(venta.pk, Decimal("0.00")) ` | Asigna ` totales_colectivos.get(venta.pk, Decimal('0.00')) ` a ` recibido `. |
| 308 | ` vendido += venta.total ` | Actualiza ` vendido ` usando su valor anterior y ` venta.total `. |
| 309 | ` if fecha_inicio <= fecha_venta <= fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio <= fecha_venta <= fecha_fin `. |
| 310 | ` vendido_periodo += venta.total ` | Actualiza ` vendido_periodo ` usando su valor anterior y ` venta.total `. |
| 311 | ` cobrado += recibido ` | Actualiza ` cobrado ` usando su valor anterior y ` recibido `. |
| 312 | ` ventas_colectivas.append(VentaColectivaCobroLoteV2( ` | Añade el elemento indicado al final de la colección. |
| 313 | ` venta_id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` venta_id `. |
| 314 | ` numero_venta=venta.numero_venta, ` | Asigna o pasa ` venta.numero_venta ` al nombre ` numero_venta `. |
| 315 | ` fecha_venta=fecha_venta, ` | Asigna o pasa ` fecha_venta ` al nombre ` fecha_venta `. |
| 316 | ` cantidad=movimiento.cantidad, ` | Asigna o pasa ` movimiento.cantidad ` al nombre ` cantidad `. |
| 317 | ` pendiente=f"{venta.total - recibido:.2f}", ` | Asigna o pasa ` f"{venta.total - recibido:.2f}" ` al nombre ` pendiente `. |
| 318 | ` )) ` | Delimita la estructura de la instrucción de la línea 312. |
| 320 | ` historial_colectivo = [] ` | Asigna ` [] ` a ` historial_colectivo `. |
| 321 | ` for pago in pagos_colectivos.filter( ` | Recorre el resultado de ` pagos_colectivos.filter(fecha__range=(fecha_inicio, fecha_fin)).select_related ` y asigna cada elemento a ` pago `. |
| 322 | ` fecha__range=(fecha_inicio, fecha_fin), ` | Asigna o pasa ` (fecha_inicio, fecha_fin) ` al nombre ` fecha__range `. |
| 323 | ` ).select_related("venta"): ` | Incluye relaciones en la misma consulta. |
| 324 | ` cobrado_periodo += pago.monto ` | Actualiza ` cobrado_periodo ` usando su valor anterior y ` pago.monto `. |
| 325 | ` historial_colectivo.append(CobroRegistradoLoteV2( ` | Añade el elemento indicado al final de la colección. |
| 326 | ` id=str(pago.pk), ` | Asigna o pasa ` str(pago.pk) ` al nombre ` id `. |
| 327 | ` fecha=pago.fecha, ` | Asigna o pasa ` pago.fecha ` al nombre ` fecha `. |
| 328 | ` numero_venta=pago.venta.numero_venta, ` | Asigna o pasa ` pago.venta.numero_venta ` al nombre ` numero_venta `. |
| 329 | ` ganado_codigo="", ` | Asigna o pasa ` "" ` al nombre ` ganado_codigo `. |
| 330 | ` monto=f"{pago.monto:.2f}", ` | Asigna o pasa ` f"{pago.monto:.2f}" ` al nombre ` monto `. |
| 331 | ` medio=pago.medio, ` | Asigna o pasa ` pago.medio ` al nombre ` medio `. |
| 332 | ` observacion=pago.observacion, ` | Asigna o pasa ` pago.observacion ` al nombre ` observacion `. |
| 333 | ` )) ` | Delimita la estructura de la instrucción de la línea 325. |
| 335 | ` return ResumenIngresosLoteV2( ` | Devuelve el resultado de ` ResumenIngresosLoteV2 ` al llamador. |
| 336 | ` total_vendido=f"{vendido:.2f}", ` | Asigna o pasa ` f"{vendido:.2f}" ` al nombre ` total_vendido `. |
| 337 | ` vendido_periodo=f"{vendido_periodo:.2f}", ` | Asigna o pasa ` f"{vendido_periodo:.2f}" ` al nombre ` vendido_periodo `. |
| 338 | ` cobrado_acumulado=f"{cobrado:.2f}", ` | Asigna o pasa ` f"{cobrado:.2f}" ` al nombre ` cobrado_acumulado `. |
| 339 | ` pendiente_actual=f"{vendido - cobrado:.2f}", ` | Asigna o pasa ` f"{vendido - cobrado:.2f}" ` al nombre ` pendiente_actual `. |
| 340 | ` cobrado_periodo=f"{cobrado_periodo:.2f}", ` | Asigna o pasa ` f"{cobrado_periodo:.2f}" ` al nombre ` cobrado_periodo `. |
| 341 | ` ventas=ventas, ` | Asigna o pasa ` ventas ` al nombre ` ventas `. |
| 342 | ` cobros=historial_cobros, ` | Asigna o pasa ` historial_cobros ` al nombre ` cobros `. |
| 343 | ` ventas_colectivas=ventas_colectivas, ` | Asigna o pasa ` ventas_colectivas ` al nombre ` ventas_colectivas `. |
| 344 | ` cobros_colectivos=historial_colectivo, ` | Asigna o pasa ` historial_colectivo ` al nombre ` cobros_colectivos `. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 335. |
| 348 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesCobrosLoteV2 `. |
| 349 | ` class MutacionesCobrosLoteV2: ` | Define la clase ` MutacionesCobrosLoteV2 `. |
| 351 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_cobro_detalle_v2 `. |
| 352 | ` def registrar_cobro_detalle_v2( ` | Define la función ` registrar_cobro_detalle_v2 ` con los parámetros ` self, info, lote_id, detalle_id, fecha, monto, medio, observacion `. |
| 353 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 352. |
| 354 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 355 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 356 | ` detalle_id: strawberry.ID, ` | Especifica el valor o tipo de ` detalle_id ` mediante ` strawberry.ID `. |
| 357 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 358 | ` monto: str, ` | Especifica el valor o tipo de ` monto ` mediante ` str `. |
| 359 | ` medio: str, ` | Especifica el valor o tipo de ` medio ` mediante ` str `. |
| 360 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 361 | ` ) -> ResultadoCobroLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 352. |
| 363 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 365 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 366 | ` pk_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` pk_lote `. |
| 367 | ` pk_detalle = validar_id(detalle_id) ` | Asigna ` validar_id(detalle_id) ` a ` pk_detalle `. |
| 368 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 369 | ` return fallo(error) ` | Devuelve ` fallo(error) ` al llamador. |
| 371 | ` medio = medio.strip().upper() ` | Asigna ` medio.strip().upper() ` a ` medio `. |
| 372 | ` observacion = observacion.strip() ` | Asigna ` observacion.strip() ` a ` observacion `. |
| 374 | ` if medio not in CobroDetalleVenta.Medio.values: ` | Ejecuta esta rama si se cumple ` medio not in CobroDetalleVenta.Medio.values `. |
| 375 | ` return fallo("El medio de pago no es válido.") ` | Devuelve ` fallo('El medio de pago no es válido.') ` al llamador. |
| 377 | ` if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) `. |
| 378 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 379 | ` "La fecha de cobro no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 378. |
| 380 | ` ) ` | Delimita la estructura de la instrucción de la línea 378. |
| 382 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 383 | ` importe = Decimal(monto) ` | Asigna ` Decimal(monto) ` a ` importe `. |
| 384 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 385 | ` return fallo("El monto no es válido.") ` | Devuelve ` fallo('El monto no es válido.') ` al llamador. |
| 387 | ` if ( ` | Ejecuta esta rama si se cumple ` not importe.is_finite() or importe <= 0 or importe.as_tuple().exponent < -2 or (importe >= Decimal('1000000000000')) `. |
| 388 | ` not importe.is_finite() ` | Invoca ` importe.is_finite ` con los argumentos indicados. |
| 389 | ` or importe <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 387. |
| 390 | ` or importe.as_tuple().exponent < -2 ` | Invoca ` importe.as_tuple ` con los argumentos indicados. |
| 391 | ` or importe >= Decimal("1000000000000") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 392 | ` ): ` | Delimita la estructura de la instrucción de la línea 387. |
| 393 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 394 | ` "Introduce un monto positivo " ` | Aporta un valor o parte de la instrucción iniciada en la línea 393. |
| 395 | ` "con máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 393. |
| 396 | ` ) ` | Delimita la estructura de la instrucción de la línea 393. |
| 398 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 399 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 401 | ` if not Lote.objects.filter( ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 402 | ` pk=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` pk `. |
| 403 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 404 | ` return fallo("El lote no existe.") ` | Devuelve ` fallo('El lote no existe.') ` al llamador. |
| 406 | ` detalle = ( ` | Asigna el resultado de ` DetalleVenta.objects.filter(pk=pk_detalle).first ` a ` detalle `. |
| 407 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 406. |
| 408 | ` .filter(pk=pk_detalle) ` | Filtra los resultados con los criterios indicados. |
| 409 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 410 | ` ) ` | Delimita la estructura de la instrucción de la línea 406. |
| 412 | ` if detalle is None: ` | Ejecuta esta rama si se cumple ` detalle is None `. |
| 413 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 414 | ` "El detalle de venta no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 413. |
| 415 | ` ) ` | Delimita la estructura de la instrucción de la línea 413. |
| 417 | ` # Bloquear la venta para evitar que dos ` | Comentario que describe ` Bloquear la venta para evitar que dos `. |
| 418 | ` # cobros concurrentes excedan su saldo. ` | Comentario que describe ` cobros concurrentes excedan su saldo. `. |
| 420 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_for_update().filter(pk=detalle.venta_id).first ` a ` venta `. |
| 421 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 420. |
| 422 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 423 | ` .filter(pk=detalle.venta_id) ` | Filtra los resultados con los criterios indicados. |
| 424 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 425 | ` ) ` | Delimita la estructura de la instrucción de la línea 420. |
| 427 | ` if ( ` | Ejecuta esta rama si se cumple ` venta is None or venta.estado != 'CONFIRMADA' `. |
| 428 | ` venta is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 427. |
| 429 | ` or venta.estado != "CONFIRMADA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 427. |
| 430 | ` ): ` | Delimita la estructura de la instrucción de la línea 427. |
| 431 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 432 | ` "Solo pueden cobrarse ventas confirmadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 431. |
| 435 | ` if fecha < timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha < timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA) `. |
| 436 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 437 | ` "El cobro no puede ser anterior " ` | Aporta un valor o parte de la instrucción iniciada en la línea 436. |
| 438 | ` "a la venta registrada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 436. |
| 439 | ` ) ` | Delimita la estructura de la instrucción de la línea 436. |
| 441 | ` # Verificar lote de origen de esta venta. ` | Comentario que describe ` Verificar lote de origen de esta venta. `. |
| 443 | ` motivo = ( ` | Asigna ` f'Salida por venta {venta.numero_venta}' ` a ` motivo `. |
| 444 | ` f"Salida por venta {venta.numero_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 445 | ` ) ` | Delimita la estructura de la instrucción de la línea 443. |
| 447 | ` salidas = list( ` | Asigna el resultado de ` list ` a ` salidas `. |
| 448 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 450 | ` ganado_id=detalle.ganado_id, ` | Asigna o pasa ` detalle.ganado_id ` al nombre ` ganado_id `. |
| 451 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 452 | ` motivo=motivo, ` | Asigna o pasa ` motivo ` al nombre ` motivo `. |
| 453 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 454 | ` .values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 455 | ` "lote_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 456 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 457 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 458 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 460 | ` if ( ` | Ejecuta esta rama si se cumple ` len(salidas) != 1 or salidas[0] != pk_lote `. |
| 461 | ` len(salidas) != 1 ` | Invoca ` len ` con los argumentos indicados. |
| 462 | ` or salidas[0] != pk_lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 460. |
| 463 | ` ): ` | Delimita la estructura de la instrucción de la línea 460. |
| 464 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 465 | ` "No se pudo verificar el lote " ` | Aporta un valor o parte de la instrucción iniciada en la línea 464. |
| 466 | ` "de origen de esta venta." ` | Aporta un valor o parte de la instrucción iniciada en la línea 464. |
| 467 | ` ) ` | Delimita la estructura de la instrucción de la línea 464. |
| 469 | ` pagado = ( ` | Asigna ` CobroDetalleVenta.objects.filter(detalle_venta_id=pk_detalle).aggregate(total=Sum('monto'))['total'] or Decimal('0.00') ` a ` pagado `. |
| 470 | ` CobroDetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 471 | ` .filter(detalle_venta_id=pk_detalle) ` | Filtra los resultados con los criterios indicados. |
| 472 | ` .aggregate(total=Sum("monto"))["total"] ` | Calcula un resumen agregado de los registros. |
| 473 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 474 | ` ) ` | Delimita la estructura de la instrucción de la línea 469. |
| 476 | ` saldo = detalle.precio_venta - pagado ` | Asigna ` detalle.precio_venta - pagado ` a ` saldo `. |
| 478 | ` if importe > saldo: ` | Ejecuta esta rama si se cumple ` importe > saldo `. |
| 479 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 480 | ` f"El cobro supera el saldo de " ` | Aporta un valor o parte de la instrucción iniciada en la línea 479. |
| 481 | ` f"Bs {saldo:.2f}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 479. |
| 482 | ` ) ` | Delimita la estructura de la instrucción de la línea 479. |
| 484 | ` cobro = CobroDetalleVenta( ` | Asigna el resultado de ` CobroDetalleVenta ` a ` cobro `. |
| 485 | ` detalle_venta=detalle, ` | Asigna o pasa ` detalle ` al nombre ` detalle_venta `. |
| 486 | ` fecha_cobro=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha_cobro `. |
| 487 | ` monto=importe, ` | Asigna o pasa ` importe ` al nombre ` monto `. |
| 488 | ` medio=medio, ` | Asigna o pasa ` medio ` al nombre ` medio `. |
| 489 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 490 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 491 | ` ) ` | Delimita la estructura de la instrucción de la línea 484. |
| 493 | ` cobro.full_clean() ` | Ejecuta la validación del modelo. |
| 494 | ` cobro.save() ` | Guarda los cambios de la instancia. |
| 496 | ` except (ValidationError, IntegrityError) as error: ` | Atiende ` (ValidationError, IntegrityError) ` y la guarda como ` error `. |
| 497 | ` return fallo( ` | Devuelve el resultado de ` fallo ` al llamador. |
| 498 | ` f"No se pudo registrar el cobro: {error}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 497. |
| 499 | ` ) ` | Delimita la estructura de la instrucción de la línea 497. |
| 501 | ` return ResultadoCobroLoteV2( ` | Devuelve el resultado de ` ResultadoCobroLoteV2 ` al llamador. |
| 502 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 503 | ` mensaje="Cobro registrado correctamente.", ` | Asigna o pasa ` "Cobro registrado correctamente." ` al nombre ` mensaje `. |
| 504 | ` ) ` | Delimita la estructura de la instrucción de la línea 501. |
