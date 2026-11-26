# backend/finanzas/compras_cabezas_mensuales_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/compras_cabezas_mensuales_graphql_v2.py)

234 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import calendar ` | Importa ` calendar `. |
| 3 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 4 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 6 | ` import strawberry ` | Importa ` strawberry `. |
| 8 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto ` desde ` finanzas.models `. |
| 14 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 17 | ` from finanzas.costos_lote_v2 import calcular_costos_lote ` | Importa ` calcular_costos_lote ` desde ` finanzas.costos_lote_v2 `. |
| 18 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 21 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 24 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ComprasCabezasMesV2Tipo `. |
| 25 | ` class ComprasCabezasMesV2Tipo: ` | Define la clase ` ComprasCabezasMesV2Tipo `. |
| 26 | ` mes: str ` | Declara el tipo ` str ` para ` mes `. |
| 27 | ` operaciones: int ` | Declara el tipo ` int ` para ` operaciones `. |
| 28 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 29 | ` total: str ` | Declara el tipo ` str ` para ` total `. |
| 32 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenCostosMensualV2Tipo `. |
| 33 | ` class ResumenCostosMensualV2Tipo: ` | Define la clase ` ResumenCostosMensualV2Tipo `. |
| 34 | ` mes: str ` | Declara el tipo ` str ` para ` mes `. |
| 35 | ` compras_colectivas: str ` | Declara el tipo ` str ` para ` compras_colectivas `. |
| 36 | ` gastos_operativos: str ` | Declara el tipo ` str ` para ` gastos_operativos `. |
| 37 | ` gastos_directos: str ` | Declara el tipo ` str ` para ` gastos_directos `. |
| 38 | ` gastos_animales: str ` | Declara el tipo ` str ` para ` gastos_animales `. |
| 39 | ` gastos_reclasificados: str ` | Declara el tipo ` str ` para ` gastos_reclasificados `. |
| 42 | ` def validar_consulta( ` | Define la función ` validar_consulta ` con los parámetros ` lote_id, fecha_inicio, fecha_fin `. |
| 43 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 44 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 45 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 46 | ` ) -> int: ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 47 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 48 | ` pk = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk `. |
| 49 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 50 | ` raise ValueError ` | Lanza la excepción ` ValueError `. |
| 51 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 52 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 53 | ` "ID de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 56 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 57 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 58 | ` "El rango de fechas es inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 61 | ` if (fecha_fin - fecha_inicio).days > 400: ` | Ejecuta esta rama si se cumple ` (fecha_fin - fecha_inicio).days > 400 `. |
| 62 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 63 | ` "El período no puede superar 400 días." ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 66 | ` if not Lote.objects.filter(pk=pk).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk).exists() `. |
| 67 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 68 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` return pk ` | Devuelve ` pk ` al llamador. |
| 74 | ` def formato(valor: Decimal) -> str: ` | Define la función ` formato ` con los parámetros ` valor `. |
| 75 | ` return f"{valor:.2f}" ` | Devuelve ` f'{valor:.2f}' ` al llamador. |
| 78 | ` def recorrer_meses(inicio: date, fin: date): ` | Define la función ` recorrer_meses ` con los parámetros ` inicio, fin `. |
| 79 | ` anio = inicio.year ` | Asigna ` inicio.year ` a ` anio `. |
| 80 | ` mes = inicio.month ` | Asigna ` inicio.month ` a ` mes `. |
| 82 | ` while (anio, mes) <= (fin.year, fin.month): ` | Repite el bloque mientras se cumpla ` (anio, mes) <= (fin.year, fin.month) `. |
| 83 | ` ultimo_dia = calendar.monthrange(anio, mes)[1] ` | Asigna ` calendar.monthrange(anio, mes)[1] ` a ` ultimo_dia `. |
| 85 | ` primer_dia = max( ` | Asigna el resultado de ` max ` a ` primer_dia `. |
| 86 | ` inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` date(anio, mes, 1), ` | Invoca ` date ` con los argumentos indicados. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 90 | ` fecha_final = min( ` | Asigna el resultado de ` min ` a ` fecha_final `. |
| 91 | ` fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` date(anio, mes, ultimo_dia), ` | Invoca ` date ` con los argumentos indicados. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 95 | ` yield ( ` | Completa la declaración o expresión en ` recorrer_meses ` con el fragmento indicado. |
| 96 | ` f"{anio}-{mes:02d}", ` | Incluye ` f"{anio}-{mes:02d}" ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` primer_dia, ` | Incluye ` primer_dia ` en la lista de elementos, argumentos o campos actual. |
| 98 | ` fecha_final, ` | Incluye ` fecha_final ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` if mes == 12: ` | Ejecuta esta rama si se cumple ` mes == 12 `. |
| 102 | ` anio += 1 ` | Actualiza ` anio ` usando su valor anterior y ` 1 `. |
| 103 | ` mes = 1 ` | Asigna ` 1 ` a ` mes `. |
| 104 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 105 | ` mes += 1 ` | Actualiza ` mes ` usando su valor anterior y ` 1 `. |
| 108 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasComprasCabezasMensualesV2 `. |
| 109 | ` class ConsultasComprasCabezasMensualesV2: ` | Define la clase ` ConsultasComprasCabezasMensualesV2 `. |
| 111 | ` # Consulta original conservada. ` | Comentario que describe ` Consulta original conservada. `. |
| 112 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` compras_cabezas_resumen_mensual_v2 `. |
| 113 | ` def compras_cabezas_resumen_mensual_v2( ` | Define la función ` compras_cabezas_resumen_mensual_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 114 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 113. |
| 115 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 116 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 117 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 118 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 119 | ` ) -> list[ComprasCabezasMesV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 113. |
| 121 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 123 | ` pk = validar_consulta( ` | Asigna el resultado de ` validar_consulta ` a ` pk `. |
| 124 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 125 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 126 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 129 | ` compras = ( ` | Asigna el resultado de ` CompraCabezasLote.objects.filter(lote_id=pk, fecha_compra__range=(fecha_inicio, fecha_fin)).values_list ` a ` compras `. |
| 130 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 132 | ` lote_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_id `. |
| 133 | ` fecha_compra__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha_compra__range `. |
| 134 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 135 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 136 | ` ), ` | Delimita la estructura de la instrucción de la línea 129. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 138 | ` .values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 139 | ` "fecha_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 140 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 141 | ` "precio_unitario", ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 142 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 145 | ` acumulados = {} ` | Asigna ` {} ` a ` acumulados `. |
| 147 | ` for fecha, cantidad, precio in compras: ` | Recorre ` compras ` y asigna cada elemento a ` (fecha, cantidad, precio) `. |
| 148 | ` mes = fecha.strftime("%Y-%m") ` | Asigna ` fecha.strftime('%Y-%m') ` a ` mes `. |
| 150 | ` fila = acumulados.setdefault( ` | Asigna el resultado de ` acumulados.setdefault ` a ` fila `. |
| 151 | ` mes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` { ` | Delimita la estructura de la instrucción de la línea 150. |
| 153 | ` "operaciones": 0, ` | Especifica el valor o tipo de ` operaciones ` mediante ` 0 `. |
| 154 | ` "cantidad": 0, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 0 `. |
| 155 | ` "total": CERO, ` | Especifica el valor o tipo de ` total ` mediante ` CERO `. |
| 156 | ` }, ` | Delimita la estructura de la instrucción de la línea 150. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 159 | ` fila["operaciones"] += 1 ` | Actualiza ` fila['operaciones'] ` usando su valor anterior y ` 1 `. |
| 160 | ` fila["cantidad"] += cantidad ` | Actualiza ` fila['cantidad'] ` usando su valor anterior y ` cantidad `. |
| 161 | ` fila["total"] += cantidad * precio ` | Actualiza ` fila['total'] ` usando su valor anterior y ` cantidad * precio `. |
| 163 | ` return [ ` | Devuelve ` [ComprasCabezasMesV2Tipo(mes=mes, operaciones=registro['operaciones'], cantidad=registro['cantidad'], total=str(registro['total'])) fo… ` al llamador. |
| 164 | ` ComprasCabezasMesV2Tipo( ` | Invoca ` ComprasCabezasMesV2Tipo ` con los argumentos indicados. |
| 165 | ` mes=mes, ` | Asigna o pasa ` mes ` al nombre ` mes `. |
| 166 | ` operaciones=registro["operaciones"], ` | Asigna o pasa ` registro["operaciones"] ` al nombre ` operaciones `. |
| 167 | ` cantidad=registro["cantidad"], ` | Asigna o pasa ` registro["cantidad"] ` al nombre ` cantidad `. |
| 168 | ` total=str(registro["total"]), ` | Asigna o pasa ` str(registro["total"]) ` al nombre ` total `. |
| 169 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 170 | ` for mes, registro in sorted( ` | Recorre los elementos según ` mes, registro in sorted( `. |
| 171 | ` acumulados.items() ` | Invoca ` acumulados.items ` con los argumentos indicados. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 173 | ` ] ` | Delimita la estructura de la instrucción de la línea 163. |
| 175 | ` # Nueva consulta mensual. ` | Comentario que describe ` Nueva consulta mensual. `. |
| 176 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` resumen_costos_mensual_v2 `. |
| 177 | ` def resumen_costos_mensual_v2( ` | Define la función ` resumen_costos_mensual_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 178 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 179 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 180 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 181 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 182 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 183 | ` ) -> list[ResumenCostosMensualV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 185 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 187 | ` pk = validar_consulta( ` | Asigna el resultado de ` validar_consulta ` a ` pk `. |
| 188 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 190 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 191 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 193 | ` # Una compra reclasificada conserva ` | Comentario que describe ` Una compra reclasificada conserva `. |
| 194 | ` # su gasto original como referencia. ` | Comentario que describe ` su gasto original como referencia. `. |
| 195 | ` # Nunca debe sumarse nuevamente ` | Comentario que describe ` Nunca debe sumarse nuevamente `. |
| 196 | ` # como gasto operativo. ` | Comentario que describe ` como gasto operativo. `. |
| 197 | ` ids_reclasificados = list( ` | Asigna el resultado de ` list ` a ` ids_reclasificados `. |
| 198 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 200 | ` gasto_origen_id__isnull=False, ` | Asigna o pasa ` False ` al nombre ` gasto_origen_id__isnull `. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 202 | ` .values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 203 | ` "gasto_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 204 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 208 | ` resultado = [] ` | Asigna ` [] ` a ` resultado `. |
| 210 | ` for mes, inicio, fin in recorrer_meses( ` | Recorre el resultado de ` recorrer_meses ` y asigna cada elemento a ` (mes, inicio, fin) `. |
| 211 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 212 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 213 | ` ): ` | Delimita la estructura de la instrucción de la línea 210. |
| 214 | ` compras = CompraCabezasLote.objects.filter( ` | Asigna el resultado de ` CompraCabezasLote.objects.filter ` a ` compras `. |
| 215 | ` lote_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_id `. |
| 216 | ` fecha_compra__range=(inicio, fin), ` | Asigna o pasa ` (inicio, fin) ` al nombre ` fecha_compra__range `. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
| 219 | ` total_compras = sum( ` | Asigna el resultado de ` sum ` a ` total_compras `. |
| 220 | ` (compra.total for compra in compras), ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` costos = calcular_costos_lote( ` | Asigna el resultado de ` calcular_costos_lote ` a ` costos `. |
| 225 | ` lote_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_id `. |
| 226 | ` fecha_inicio=inicio, ` | Asigna o pasa ` inicio ` al nombre ` fecha_inicio `. |
| 227 | ` fecha_fin=fin, ` | Asigna o pasa ` fin ` al nombre ` fecha_fin `. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 230 | ` distribuciones = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones `. |
| 231 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 233 | ` lote_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_id `. |
| 234 | ` gasto_id__in=ids_reclasificados, ` | Asigna o pasa ` ids_reclasificados ` al nombre ` gasto_id__in `. |
| 235 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 236 | ` inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 237 | ` fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 238 | ` ), ` | Delimita la estructura de la instrucción de la línea 230. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 242 | ` reclasificado = ( ` | Asigna ` distribuciones.aggregate(total=Sum('monto_asignado'))['total'] or CERO ` a ` reclasificado `. |
| 243 | ` distribuciones.aggregate( ` | Calcula un resumen agregado de los registros. |
| 244 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 245 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 242. |
| 246 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 242. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 242. |
| 249 | ` # La distribución reclasificada ` | Comentario que describe ` La distribución reclasificada `. |
| 250 | ` # tiene como destino el lote. ` | Comentario que describe ` tiene como destino el lote. `. |
| 251 | ` directos = ( ` | Asigna ` costos.directos - reclasificado ` a ` directos `. |
| 252 | ` costos.directos - reclasificado ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 255 | ` animales = costos.por_animal ` | Asigna ` costos.por_animal ` a ` animales `. |
| 257 | ` if directos < CERO or animales < CERO: ` | Ejecuta esta rama si se cumple ` directos < CERO or animales < CERO `. |
| 258 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 259 | ` "Inconsistencia en los gastos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 258. |
| 260 | ` f"del lote para el mes {mes}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 258. |
| 261 | ` ) ` | Delimita la estructura de la instrucción de la línea 258. |
| 263 | ` operativos = directos + animales ` | Asigna ` directos + animales ` a ` operativos `. |
| 265 | ` resultado.append( ` | Añade el elemento indicado al final de la colección. |
| 266 | ` ResumenCostosMensualV2Tipo( ` | Invoca ` ResumenCostosMensualV2Tipo ` con los argumentos indicados. |
| 267 | ` mes=mes, ` | Asigna o pasa ` mes ` al nombre ` mes `. |
| 268 | ` compras_colectivas=formato( ` | Asigna o pasa ` formato( ` al nombre ` compras_colectivas `. |
| 269 | ` total_compras ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 270 | ` ), ` | Delimita la estructura de la instrucción de la línea 265. |
| 271 | ` gastos_operativos=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_operativos `. |
| 272 | ` operativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 273 | ` ), ` | Delimita la estructura de la instrucción de la línea 265. |
| 274 | ` gastos_directos=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_directos `. |
| 275 | ` directos ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 276 | ` ), ` | Delimita la estructura de la instrucción de la línea 265. |
| 277 | ` gastos_animales=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_animales `. |
| 278 | ` animales ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 279 | ` ), ` | Delimita la estructura de la instrucción de la línea 265. |
| 280 | ` gastos_reclasificados=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_reclasificados `. |
| 281 | ` reclasificado ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 282 | ` ), ` | Delimita la estructura de la instrucción de la línea 265. |
| 283 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 284 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 286 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
