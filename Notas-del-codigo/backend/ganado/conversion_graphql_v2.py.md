# backend/ganado/conversion_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/conversion_graphql_v2.py)

217 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.db.models import Q, Sum ` | Importa ` Q, Sum ` desde ` django.db.models `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 14 | ` from ganado.models import ( ` | Importa ` Ganado, Lote, Pesaje, MovimientoLote ` desde ` ganado.models `. |
| 15 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` Pesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 20 | ` from alimentacion.models import ConsumoAlimento ` | Importa ` ConsumoAlimento ` desde ` alimentacion.models `. |
| 23 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConversionLoteV2Type `. |
| 24 | ` class ConversionLoteV2Type: ` | Define la clase ` ConversionLoteV2Type `. |
| 25 | ` consumo_kg: str ` | Declara el tipo ` str ` para ` consumo_kg `. |
| 26 | ` ganancia_kg: str \| None ` | Declara el tipo ` str \| None ` para ` ganancia_kg `. |
| 27 | ` indice_conversion: str \| None ` | Declara el tipo ` str \| None ` para ` indice_conversion `. |
| 28 | ` animales_lote: int ` | Declara el tipo ` int ` para ` animales_lote `. |
| 29 | ` animales_con_pesajes: int ` | Declara el tipo ` int ` para ` animales_con_pesajes `. |
| 30 | ` movimientos_detectados: int ` | Declara el tipo ` int ` para ` movimientos_detectados `. |
| 31 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 34 | ` def crear_resultado( ` | Define la función ` crear_resultado ` con los parámetros ` consumo, animales, completos, movimientos, ganancia, indice, mensaje `. |
| 35 | ` consumo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 37 | ` completos=0, ` | Asigna o pasa ` 0 ` al nombre ` completos `. |
| 38 | ` movimientos=0, ` | Asigna o pasa ` 0 ` al nombre ` movimientos `. |
| 39 | ` ganancia=None, ` | Asigna o pasa ` None ` al nombre ` ganancia `. |
| 40 | ` indice=None, ` | Asigna o pasa ` None ` al nombre ` indice `. |
| 41 | ` mensaje="", ` | Asigna o pasa ` "" ` al nombre ` mensaje `. |
| 42 | ` ): ` | Delimita la estructura de la instrucción de la línea 34. |
| 43 | ` return ConversionLoteV2Type( ` | Devuelve el resultado de ` ConversionLoteV2Type ` al llamador. |
| 44 | ` consumo_kg=f"{consumo:.2f}", ` | Asigna o pasa ` f"{consumo:.2f}" ` al nombre ` consumo_kg `. |
| 45 | ` ganancia_kg=( ` | Asigna o pasa ` ( ` al nombre ` ganancia_kg `. |
| 46 | ` f"{ganancia:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 47 | ` if ganancia is not None ` | Decide si ejecuta la rama según ` ganancia is not None `. |
| 48 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 49 | ` ), ` | Delimita la estructura de la instrucción de la línea 43. |
| 50 | ` indice_conversion=( ` | Asigna o pasa ` ( ` al nombre ` indice_conversion `. |
| 51 | ` f"{indice:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 52 | ` if indice is not None ` | Decide si ejecuta la rama según ` indice is not None `. |
| 53 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 54 | ` ), ` | Delimita la estructura de la instrucción de la línea 43. |
| 55 | ` animales_lote=animales, ` | Asigna o pasa ` animales ` al nombre ` animales_lote `. |
| 56 | ` animales_con_pesajes=completos, ` | Asigna o pasa ` completos ` al nombre ` animales_con_pesajes `. |
| 57 | ` movimientos_detectados=movimientos, ` | Asigna o pasa ` movimientos ` al nombre ` movimientos_detectados `. |
| 58 | ` mensaje=mensaje, ` | Asigna o pasa ` mensaje ` al nombre ` mensaje `. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 62 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasConversionV2 `. |
| 63 | ` class ConsultasConversionV2: ` | Define la clase ` ConsultasConversionV2 `. |
| 65 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` conversion_lote_v2 `. |
| 66 | ` def conversion_lote_v2( ` | Define la función ` conversion_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 67 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 69 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 70 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 71 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 72 | ` ) -> ConversionLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 74 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 76 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 77 | ` pk_lote = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk_lote `. |
| 78 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 79 | ` raise GraphQLError("ID de lote no válido.") ` | Lanza la excepción ` GraphQLError('ID de lote no válido.') `. |
| 81 | ` if pk_lote <= 0: ` | Ejecuta esta rama si se cumple ` pk_lote <= 0 `. |
| 82 | ` raise GraphQLError("ID de lote no válido.") ` | Lanza la excepción ` GraphQLError('ID de lote no válido.') `. |
| 84 | ` if fecha_inicio >= fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio >= fecha_fin `. |
| 85 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 86 | ` "La fecha inicial debe ser anterior a la final." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` if fecha_fin > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha_fin > timezone.localdate() `. |
| 90 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 91 | ` "La fecha final no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 94 | ` if not Lote.objects.filter(pk=pk_lote).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 95 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 97 | ` # CONSUMO EN EL INTERVALO DE PESAJE: ` | Comentario que describe ` CONSUMO EN EL INTERVALO DE PESAJE: `. |
| 98 | ` # > inicio y <= fin. ` | Comentario que describe ` > inicio y <= fin. `. |
| 99 | ` # Solo se suman consumos efectivamente registrados. ` | Comentario que describe ` Solo se suman consumos efectivamente registrados. `. |
| 101 | ` consumo = ( ` | Asigna ` ConsumoAlimento.objects.filter(lote_id=pk_lote, fecha__gt=fecha_inicio, fecha__lte=fecha_fin).aggregate(total=Sum('cantidad_kg'))['tot… ` a ` consumo `. |
| 102 | ` ConsumoAlimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 104 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 105 | ` fecha__gt=fecha_inicio, ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha__gt `. |
| 106 | ` fecha__lte=fecha_fin, ` | Asigna o pasa ` fecha_fin ` al nombre ` fecha__lte `. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 108 | ` .aggregate(total=Sum("cantidad_kg"))["total"] ` | Calcula un resumen agregado de los registros. |
| 109 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 112 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 113 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` .filter(lote_actual_id=pk_lote) ` | Filtra los resultados con los criterios indicados. |
| 115 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 118 | ` cantidad_animales = len(animales) ` | Asigna ` len(animales) ` a ` cantidad_animales `. |
| 120 | ` # Si hubo movimientos de entrada/salida desde el ` | Comentario que describe ` Si hubo movimientos de entrada/salida desde el `. |
| 121 | ` # inicio del período, no podemos asegurar que el ` | Comentario que describe ` inicio del período, no podemos asegurar que el `. |
| 122 | ` # grupo actual sea el mismo grupo histórico. ` | Comentario que describe ` grupo actual sea el mismo grupo histórico. `. |
| 123 | ` # ` | Comentario o separador visual del código. |
| 124 | ` # Se incluyen movimientos posteriores a fecha_fin ` | Comentario que describe ` Se incluyen movimientos posteriores a fecha_fin `. |
| 125 | ` # para evitar reconstruir erróneamente el pasado. ` | Comentario que describe ` para evitar reconstruir erróneamente el pasado. `. |
| 127 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoLote.objects.filter(fecha_movimiento__date__gte=fecha_inicio).filter(Q(lote_origen_id=pk_lote) \| Q(lote_destino_id=pk_lote)… ` a ` movimientos `. |
| 128 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 129 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 130 | ` fecha_movimiento__date__gte=fecha_inicio ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha_movimiento__date__gte `. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 132 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 133 | ` Q(lote_origen_id=pk_lote) ` | Invoca ` Q ` con los argumentos indicados. |
| 134 | ` \| Q(lote_destino_id=pk_lote) ` | Invoca ` Q ` con los argumentos indicados. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 136 | ` .count() ` | Cuenta los elementos que coinciden. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 139 | ` if movimientos: ` | Ejecuta esta rama si se cumple ` movimientos `. |
| 140 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 141 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 142 | ` animales=cantidad_animales, ` | Asigna o pasa ` cantidad_animales ` al nombre ` animales `. |
| 143 | ` movimientos=movimientos, ` | Asigna o pasa ` movimientos ` al nombre ` movimientos `. |
| 144 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 145 | ` "Hay entradas o salidas de ganado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 146 | ` "desde la fecha inicial. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 147 | ` "No es posible asegurar que los " ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 148 | ` "pesajes correspondan al mismo grupo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 149 | ` ), ` | Delimita la estructura de la instrucción de la línea 140. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 152 | ` if not animales: ` | Ejecuta esta rama si se cumple ` not animales `. |
| 153 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 154 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 155 | ` animales=0, ` | Asigna o pasa ` 0 ` al nombre ` animales `. |
| 156 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 157 | ` "El lote no tiene animales actuales " ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 158 | ` "para calcular la conversión." ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 159 | ` ), ` | Delimita la estructura de la instrucción de la línea 153. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 162 | ` ids = [animal.pk for animal in animales] ` | Asigna ` [animal.pk for animal in animales] ` a ` ids `. |
| 164 | ` # Para comparar períodos equivalentes se requieren ` | Comentario que describe ` Para comparar períodos equivalentes se requieren `. |
| 165 | ` # pesajes al inicio y al final de todos los animales. ` | Comentario que describe ` pesajes al inicio y al final de todos los animales. `. |
| 167 | ` registros = ( ` | Asigna el resultado de ` Pesaje.objects.filter(ganado_id__in=ids, fecha_pesaje__in=[fecha_inicio, fecha_fin]).order_by ` a ` registros `. |
| 168 | ` Pesaje.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 170 | ` ganado_id__in=ids, ` | Asigna o pasa ` ids ` al nombre ` ganado_id__in `. |
| 171 | ` fecha_pesaje__in=[ ` | Asigna o pasa ` [ ` al nombre ` fecha_pesaje__in `. |
| 172 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 173 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 174 | ` ], ` | Delimita la estructura de la instrucción de la línea 167. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 176 | ` .order_by("fecha_pesaje", "id") ` | Ordena la consulta por los campos indicados. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 179 | ` pesos = {} ` | Asigna ` {} ` a ` pesos `. |
| 181 | ` for registro in registros: ` | Recorre ` registros ` y asigna cada elemento a ` registro `. |
| 182 | ` # Si hay varios pesajes del mismo animal ` | Comentario que describe ` Si hay varios pesajes del mismo animal `. |
| 183 | ` # el mismo día, se utiliza el último ID. ` | Comentario que describe ` el mismo día, se utiliza el último ID. `. |
| 184 | ` pesos[ ` | Asigna ` registro.peso ` a ` pesos[registro.ganado_id, registro.fecha_pesaje] `. |
| 185 | ` (registro.ganado_id, registro.fecha_pesaje) ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 186 | ` ] = registro.peso ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 188 | ` ganancia_total = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` ganancia_total `. |
| 189 | ` completos = 0 ` | Asigna ` 0 ` a ` completos `. |
| 191 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 192 | ` inicial = pesos.get( ` | Asigna el resultado de ` pesos.get ` a ` inicial `. |
| 193 | ` (animal.pk, fecha_inicio) ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 195 | ` final = pesos.get( ` | Asigna el resultado de ` pesos.get ` a ` final `. |
| 196 | ` (animal.pk, fecha_fin) ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 199 | ` if inicial is None or final is None: ` | Ejecuta esta rama si se cumple ` inicial is None or final is None `. |
| 200 | ` continue ` | Salta a la siguiente iteración. |
| 202 | ` completos += 1 ` | Actualiza ` completos ` usando su valor anterior y ` 1 `. |
| 203 | ` ganancia_total += final - inicial ` | Actualiza ` ganancia_total ` usando su valor anterior y ` final - inicial `. |
| 205 | ` if completos != cantidad_animales: ` | Ejecuta esta rama si se cumple ` completos != cantidad_animales `. |
| 206 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 207 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 208 | ` animales=cantidad_animales, ` | Asigna o pasa ` cantidad_animales ` al nombre ` animales `. |
| 209 | ` completos=completos, ` | Asigna o pasa ` completos ` al nombre ` completos `. |
| 210 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 211 | ` "Faltan pesajes iniciales o finales. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 212 | ` "Todos los animales deben tener peso " ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 213 | ` "registrado en ambas fechas para " ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 214 | ` "calcular el indicador del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 215 | ` ), ` | Delimita la estructura de la instrucción de la línea 206. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 218 | ` if ganancia_total <= 0: ` | Ejecuta esta rama si se cumple ` ganancia_total <= 0 `. |
| 219 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 220 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 221 | ` animales=cantidad_animales, ` | Asigna o pasa ` cantidad_animales ` al nombre ` animales `. |
| 222 | ` completos=completos, ` | Asigna o pasa ` completos ` al nombre ` completos `. |
| 223 | ` ganancia=ganancia_total, ` | Asigna o pasa ` ganancia_total ` al nombre ` ganancia `. |
| 224 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 225 | ` "No se registró una ganancia positiva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 226 | ` "de peso durante el período." ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 227 | ` ), ` | Delimita la estructura de la instrucción de la línea 219. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 230 | ` if consumo <= 0: ` | Ejecuta esta rama si se cumple ` consumo <= 0 `. |
| 231 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 232 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 233 | ` animales=cantidad_animales, ` | Asigna o pasa ` cantidad_animales ` al nombre ` animales `. |
| 234 | ` completos=completos, ` | Asigna o pasa ` completos ` al nombre ` completos `. |
| 235 | ` ganancia=ganancia_total, ` | Asigna o pasa ` ganancia_total ` al nombre ` ganancia `. |
| 236 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 237 | ` "Hay ganancia de peso, pero no hay " ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 238 | ` "consumos de alimento registrados " ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 239 | ` "en el intervalo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 240 | ` ), ` | Delimita la estructura de la instrucción de la línea 231. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 231. |
| 243 | ` indice = consumo / ganancia_total ` | Asigna ` consumo / ganancia_total ` a ` indice `. |
| 245 | ` return crear_resultado( ` | Devuelve el resultado de ` crear_resultado ` al llamador. |
| 246 | ` consumo=consumo, ` | Asigna o pasa ` consumo ` al nombre ` consumo `. |
| 247 | ` animales=cantidad_animales, ` | Asigna o pasa ` cantidad_animales ` al nombre ` animales `. |
| 248 | ` completos=completos, ` | Asigna o pasa ` completos ` al nombre ` completos `. |
| 249 | ` ganancia=ganancia_total, ` | Asigna o pasa ` ganancia_total ` al nombre ` ganancia `. |
| 250 | ` indice=indice, ` | Asigna o pasa ` indice ` al nombre ` indice `. |
| 251 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 252 | ` "Índice calculado con los consumos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 253 | ` "registrados y pesajes comparables. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 254 | ` "No incluye alimentos que no hayan " ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 255 | ` "sido registrados en el sistema." ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 256 | ` ), ` | Delimita la estructura de la instrucción de la línea 245. |
| 257 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
