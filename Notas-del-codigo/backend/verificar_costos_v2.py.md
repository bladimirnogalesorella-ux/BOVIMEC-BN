# backend/verificar_costos_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/verificar_costos_v2.py)

317 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.apps import apps ` | Importa ` apps ` desde ` django.apps `. |
| 6 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` HOY = timezone.localdate() ` | Asigna ` timezone.localdate() ` a ` HOY `. |
| 11 | ` INICIO = date(HOY.year, HOY.month, 1) ` | Asigna ` date(HOY.year, HOY.month, 1) ` a ` INICIO `. |
| 12 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 15 | ` def modelo(app, nombre): ` | Define la función ` modelo ` con los parámetros ` app, nombre `. |
| 16 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 17 | ` return apps.get_model(app, nombre) ` | Devuelve ` apps.get_model(app, nombre) ` al llamador. |
| 18 | ` except LookupError: ` | Atiende ` LookupError `. |
| 19 | ` return None ` | Devuelve ` None ` al llamador. |
| 22 | ` def campos(modelo_django): ` | Define la función ` campos ` con los parámetros ` modelo_django `. |
| 23 | ` return { ` | Devuelve ` {campo.name for campo in modelo_django._meta.fields} ` al llamador. |
| 24 | ` campo.name ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` for campo in modelo_django._meta.fields ` | Recorre los elementos según ` campo in modelo_django._meta.fields `. |
| 26 | ` } ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` def total(consulta, campo): ` | Define la función ` total ` con los parámetros ` consulta, campo `. |
| 30 | ` resultado = consulta.aggregate( ` | Asigna ` consulta.aggregate(total=Sum(campo))['total'] ` a ` resultado `. |
| 31 | ` total=Sum(campo) ` | Asigna o pasa ` Sum(campo) ` al nombre ` total `. |
| 32 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 34 | ` return resultado or CERO ` | Devuelve ` resultado or CERO ` al llamador. |
| 37 | ` def mostrar_modelo(app, nombre): ` | Define la función ` mostrar_modelo ` con los parámetros ` app, nombre `. |
| 38 | ` clase = modelo(app, nombre) ` | Asigna ` modelo(app, nombre) ` a ` clase `. |
| 40 | ` print(f"\nMODELO: {app}.{nombre}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 42 | ` if clase is None: ` | Ejecuta esta rama si se cumple ` clase is None `. |
| 43 | ` print("NO EXISTE") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 44 | ` return None ` | Devuelve ` None ` al llamador. |
| 46 | ` print("TABLA:", clase._meta.db_table) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 47 | ` print("CAMPOS:") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 49 | ` for campo in clase._meta.fields: ` | Recorre ` clase._meta.fields ` y asigna cada elemento a ` campo `. |
| 50 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 51 | ` f" {campo.name}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 52 | ` f"{campo.get_internal_type()}" ` | Invoca ` campo.get_internal_type ` con los argumentos indicados. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 55 | ` print("REGISTROS:", clase.objects.count()) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 57 | ` return clase ` | Devuelve ` clase ` al llamador. |
| 60 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 61 | ` print("BOVIMEC-V2 - CONCILIACION DE COSTOS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 62 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 64 | ` print("PERIODO:", INICIO, "hasta", HOY) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 66 | ` # ================================================== ` | Comentario o separador visual del código. |
| 67 | ` # 1. ALIMENTACION ` | Comentario que describe ` 1. ALIMENTACION `. |
| 68 | ` # ================================================== ` | Comentario o separador visual del código. |
| 70 | ` print("\n" + "=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 71 | ` print("1. ALIMENTACION") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 72 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 74 | ` alimento = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` alimento `. |
| 75 | ` "alimentacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` "Alimento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 79 | ` entrada = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` entrada `. |
| 80 | ` "alimentacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` "EntradaAlimento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 84 | ` consumo = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` consumo `. |
| 85 | ` "alimentacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` "ConsumoAlimento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 89 | ` if consumo is not None: ` | Ejecuta esta rama si se cumple ` consumo is not None `. |
| 91 | ` disponibles = campos(consumo) ` | Asigna ` campos(consumo) ` a ` disponibles `. |
| 93 | ` if { ` | Ejecuta esta rama si se cumple el resultado de ` {'lote', 'cantidad_kg'}.issubset `. |
| 94 | ` "lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` "cantidad_kg", ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 96 | ` }.issubset(disponibles): ` | Invoca ` .issubset ` con los argumentos indicados. |
| 98 | ` consumos = consumo.objects.all() ` | Asigna ` consumo.objects.all() ` a ` consumos `. |
| 100 | ` if "fecha" in disponibles: ` | Ejecuta esta rama si se cumple ` 'fecha' in disponibles `. |
| 101 | ` consumos = consumos.filter( ` | Asigna el resultado de ` consumos.filter ` a ` consumos `. |
| 102 | ` fecha__range=(INICIO, HOY) ` | Asigna o pasa ` (INICIO, HOY) ` al nombre ` fecha__range `. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 105 | ` filas = ( ` | Asigna el resultado de ` consumos.values('lote_id').annotate(cantidad=Sum('cantidad_kg')).order_by ` a ` filas `. |
| 106 | ` consumos ` | Aporta un valor o parte de la instrucción iniciada en la línea 105. |
| 107 | ` .values("lote_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 108 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 109 | ` cantidad=Sum("cantidad_kg") ` | Asigna o pasa ` Sum("cantidad_kg") ` al nombre ` cantidad `. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 111 | ` .order_by("lote_id") ` | Ordena la consulta por los campos indicados. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 114 | ` print("\nCONSUMO POR LOTE (KG):") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 116 | ` for fila in filas: ` | Recorre ` filas ` y asigna cada elemento a ` fila `. |
| 117 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 118 | ` "LOTE:", ` | Especifica el valor o tipo de ` LOTE ` mediante ` " `. |
| 119 | ` fila["lote_id"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` "\| KG:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 121 | ` fila["cantidad"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 124 | ` monetarios = [ ` | Asigna ` [campo for campo in disponibles if 'precio' in campo.lower() or 'costo' in campo.lower() or 'monto' in campo.lower()] ` a ` monetarios `. |
| 125 | ` campo ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` for campo in disponibles ` | Recorre los elementos según ` campo in disponibles `. |
| 127 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 128 | ` "precio" in campo.lower() ` | Invoca ` campo.lower ` con los argumentos indicados. |
| 129 | ` or "costo" in campo.lower() ` | Invoca ` campo.lower ` con los argumentos indicados. |
| 130 | ` or "monto" in campo.lower() ` | Invoca ` campo.lower ` con los argumentos indicados. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 132 | ` ] ` | Delimita la estructura de la instrucción de la línea 124. |
| 134 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 135 | ` "\nCAMPOS MONETARIOS EN CONSUMO:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 134. |
| 136 | ` monetarios or "NINGUNO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 134. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 134. |
| 139 | ` # ================================================== ` | Comentario o separador visual del código. |
| 140 | ` # 2. TRANSPORTE ` | Comentario que describe ` 2. TRANSPORTE `. |
| 141 | ` # ================================================== ` | Comentario o separador visual del código. |
| 143 | ` print("\n" + "=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 144 | ` print("2. TRANSPORTE") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 145 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 147 | ` transporte = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` transporte `. |
| 148 | ` "logistica", ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` "Transporte", ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 152 | ` asignacion = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` asignacion `. |
| 153 | ` "logistica", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` "TransporteGanado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` costo_transporte = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` costo_transporte `. |
| 158 | ` "logistica", ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` "CostoTransporte", ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 162 | ` if ( ` | Ejecuta esta rama si se cumple ` transporte is not None and costo_transporte is not None and ('monto' in campos(costo_transporte)) `. |
| 163 | ` transporte is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` and costo_transporte is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 165 | ` and "monto" in campos(costo_transporte) ` | Invoca ` campos ` con los argumentos indicados. |
| 166 | ` ): ` | Delimita la estructura de la instrucción de la línea 162. |
| 168 | ` gastos_transporte = ( ` | Asigna ` costo_transporte.objects.all() ` a ` gastos_transporte `. |
| 169 | ` costo_transporte.objects.all() ` | Invoca ` costo_transporte.objects.all ` con los argumentos indicados. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 172 | ` if "fecha" in campos(transporte): ` | Ejecuta esta rama si se cumple ` 'fecha' in campos(transporte) `. |
| 174 | ` campo_fecha = transporte._meta.get_field( ` | Asigna el resultado de ` transporte._meta.get_field ` a ` campo_fecha `. |
| 175 | ` "fecha" ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 178 | ` if ( ` | Ejecuta esta rama si se cumple ` campo_fecha.get_internal_type() == 'DateTimeField' `. |
| 179 | ` campo_fecha.get_internal_type() ` | Invoca ` campo_fecha.get_internal_type ` con los argumentos indicados. |
| 180 | ` == "DateTimeField" ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 181 | ` ): ` | Delimita la estructura de la instrucción de la línea 178. |
| 182 | ` filtro = ( ` | Asigna ` 'transporte__fecha__date__range' ` a ` filtro `. |
| 183 | ` "transporte__fecha__date__range" ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 185 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 186 | ` filtro = "transporte__fecha__range" ` | Asigna ` 'transporte__fecha__range' ` a ` filtro `. |
| 188 | ` gastos_transporte = ( ` | Asigna el resultado de ` gastos_transporte.filter ` a ` gastos_transporte `. |
| 189 | ` gastos_transporte.filter( ` | Filtra los resultados con los criterios indicados. |
| 190 | ` **{ ` | Aporta un valor o parte de la instrucción iniciada en la línea 188. |
| 191 | ` filtro: (INICIO, HOY) ` | Especifica el valor o tipo de ` filtro ` mediante ` (INICIO, HOY) `. |
| 192 | ` } ` | Delimita la estructura de la instrucción de la línea 188. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 196 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 197 | ` "\nCOSTO TOTAL DE TRANSPORTE:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 198 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 199 | ` total(gastos_transporte, "monto"), ` | Invoca ` total ` con los argumentos indicados. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 202 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 203 | ` "NOTA: Es un total de transporte, " ` | Especifica el valor o tipo de ` NOTA ` mediante ` Es un total de transporte, " `. |
| 204 | ` "no una distribucion entre lotes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 202. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 202. |
| 207 | ` # ================================================== ` | Comentario o separador visual del código. |
| 208 | ` # 3. GASTOS OPERATIVOS ` | Comentario que describe ` 3. GASTOS OPERATIVOS `. |
| 209 | ` # ================================================== ` | Comentario o separador visual del código. |
| 211 | ` print("\n" + "=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 212 | ` print("3. GASTOS OPERATIVOS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 213 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 215 | ` Gasto = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` Gasto `. |
| 216 | ` "finanzas", ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 217 | ` "GastoOperativo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 220 | ` Distribucion = mostrar_modelo( ` | Asigna el resultado de ` mostrar_modelo ` a ` Distribucion `. |
| 221 | ` "finanzas", ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` "DistribucionGasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 225 | ` if ( ` | Ejecuta esta rama si se cumple ` Gasto is not None and Distribucion is not None `. |
| 226 | ` Gasto is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 227 | ` and Distribucion is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 228 | ` ): ` | Delimita la estructura de la instrucción de la línea 225. |
| 230 | ` gastos_periodo = Gasto.objects.filter( ` | Asigna el resultado de ` Gasto.objects.filter ` a ` gastos_periodo `. |
| 231 | ` fecha_gasto__range=(INICIO, HOY) ` | Asigna o pasa ` (INICIO, HOY) ` al nombre ` fecha_gasto__range `. |
| 232 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 234 | ` distribuciones = ( ` | Asigna el resultado de ` Distribucion.objects.filter ` a ` distribuciones `. |
| 235 | ` Distribucion.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 237 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 238 | ` INICIO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 239 | ` HOY, ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 244 | ` asignados_lote = distribuciones.filter( ` | Asigna el resultado de ` distribuciones.filter ` a ` asignados_lote `. |
| 245 | ` lote__isnull=False ` | Asigna o pasa ` False ` al nombre ` lote__isnull `. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 248 | ` asignados_animal = distribuciones.filter( ` | Asigna el resultado de ` distribuciones.filter ` a ` asignados_animal `. |
| 249 | ` lote__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote__isnull `. |
| 250 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 248. |
| 253 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 254 | ` "\nTOTAL GASTOS REGISTRADOS:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 253. |
| 255 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 253. |
| 256 | ` total(gastos_periodo, "monto"), ` | Invoca ` total ` con los argumentos indicados. |
| 257 | ` ) ` | Delimita la estructura de la instrucción de la línea 253. |
| 259 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 260 | ` "ASIGNADO EXPLICITAMENTE A LOTES:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 262 | ` total( ` | Invoca ` total ` con los argumentos indicados. |
| 263 | ` asignados_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 264 | ` "monto_asignado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 265 | ` ), ` | Delimita la estructura de la instrucción de la línea 259. |
| 266 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 268 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 269 | ` "ASIGNADO SOLO A ANIMALES:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 270 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 271 | ` total( ` | Invoca ` total ` con los argumentos indicados. |
| 272 | ` asignados_animal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 273 | ` "monto_asignado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 274 | ` ), ` | Delimita la estructura de la instrucción de la línea 268. |
| 275 | ` ) ` | Delimita la estructura de la instrucción de la línea 268. |
| 277 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 278 | ` "SIN DESTINO:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 279 | ` distribuciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 280 | ` lote__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote__isnull `. |
| 281 | ` ganado__isnull=True, ` | Asigna o pasa ` True ` al nombre ` ganado__isnull `. |
| 282 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 283 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 285 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 286 | ` "AMBOS DESTINOS:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 285. |
| 287 | ` distribuciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 288 | ` lote__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote__isnull `. |
| 289 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 290 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 285. |
| 293 | ` # Revisar las distribuciones por gasto. ` | Comentario que describe ` Revisar las distribuciones por gasto. `. |
| 294 | ` asignaciones = { ` | Asigna ` {fila['gasto_id']: fila['total'] for fila in distribuciones.values('gasto_id').annotate(total=Sum('monto_asignado'))} ` a ` asignaciones `. |
| 295 | ` fila["gasto_id"]: fila["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 296 | ` for fila in ( ` | Recorre los elementos según ` fila in ( `. |
| 297 | ` distribuciones ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 298 | ` .values("gasto_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 299 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 300 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 302 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 303 | ` } ` | Delimita la estructura de la instrucción de la línea 294. |
| 305 | ` sin_asignar = 0 ` | Asigna ` 0 ` a ` sin_asignar `. |
| 306 | ` sobreasignados = 0 ` | Asigna ` 0 ` a ` sobreasignados `. |
| 307 | ` diferencia_pendiente = CERO ` | Asigna ` CERO ` a ` diferencia_pendiente `. |
| 309 | ` for gasto in gastos_periodo: ` | Recorre ` gastos_periodo ` y asigna cada elemento a ` gasto `. |
| 311 | ` asignado = asignaciones.get( ` | Asigna el resultado de ` asignaciones.get ` a ` asignado `. |
| 312 | ` gasto.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 313 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 314 | ` ) ` | Delimita la estructura de la instrucción de la línea 311. |
| 316 | ` if asignado < gasto.monto: ` | Ejecuta esta rama si se cumple ` asignado < gasto.monto `. |
| 317 | ` sin_asignar += 1 ` | Actualiza ` sin_asignar ` usando su valor anterior y ` 1 `. |
| 318 | ` diferencia_pendiente += ( ` | Actualiza ` diferencia_pendiente ` usando su valor anterior y ` gasto.monto - asignado `. |
| 319 | ` gasto.monto - asignado ` | Aporta un valor o parte de la instrucción iniciada en la línea 318. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 318. |
| 322 | ` elif asignado > gasto.monto: ` | Ejecuta esta rama si se cumple ` asignado > gasto.monto `. |
| 323 | ` sobreasignados += 1 ` | Actualiza ` sobreasignados ` usando su valor anterior y ` 1 `. |
| 325 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 326 | ` "\nGASTOS CON ASIGNACION INCOMPLETA:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 325. |
| 327 | ` sin_asignar, ` | Aporta un valor o parte de la instrucción iniciada en la línea 325. |
| 328 | ` ) ` | Delimita la estructura de la instrucción de la línea 325. |
| 330 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 331 | ` "MONTO PENDIENTE DE ASIGNAR:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 330. |
| 332 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 330. |
| 333 | ` diferencia_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 330. |
| 334 | ` ) ` | Delimita la estructura de la instrucción de la línea 330. |
| 336 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 337 | ` "GASTOS SOBREASIGNADOS:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 336. |
| 338 | ` sobreasignados, ` | Aporta un valor o parte de la instrucción iniciada en la línea 336. |
| 339 | ` ) ` | Delimita la estructura de la instrucción de la línea 336. |
| 341 | ` # ================================================== ` | Comentario o separador visual del código. |
| 342 | ` # 4. COSTOS CALCULADOS POR LOTE ` | Comentario que describe ` 4. COSTOS CALCULADOS POR LOTE `. |
| 343 | ` # ================================================== ` | Comentario o separador visual del código. |
| 345 | ` print("\n" + "=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 346 | ` print("4. CONCILIACION POR LOTE") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 347 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 349 | ` Lote = modelo("ganado", "Lote") ` | Asigna ` modelo('ganado', 'Lote') ` a ` Lote `. |
| 351 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 352 | ` from finanzas.costos_lote_v2 import ( ` | Importa ` calcular_costos_lote ` desde ` finanzas.costos_lote_v2 `. |
| 353 | ` calcular_costos_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 352. |
| 354 | ` ) ` | Delimita la estructura de la instrucción de la línea 352. |
| 355 | ` except ImportError as error: ` | Atiende ` ImportError ` y la guarda como ` error `. |
| 356 | ` calcular_costos_lote = None ` | Asigna ` None ` a ` calcular_costos_lote `. |
| 357 | ` print("ERROR IMPORTACION:", error) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 359 | ` if Lote is not None and calcular_costos_lote: ` | Ejecuta esta rama si se cumple ` Lote is not None and calcular_costos_lote `. |
| 361 | ` for lote in Lote.objects.order_by("id"): ` | Recorre ` Lote.objects.order_by('id') ` y asigna cada elemento a ` lote `. |
| 363 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 364 | ` "\nLOTE:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 365 | ` lote.codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 366 | ` "-", ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 367 | ` lote.nombre, ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 368 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
| 370 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 371 | ` costos = calcular_costos_lote( ` | Asigna el resultado de ` calcular_costos_lote ` a ` costos `. |
| 372 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 373 | ` fecha_inicio=INICIO, ` | Asigna o pasa ` INICIO ` al nombre ` fecha_inicio `. |
| 374 | ` fecha_fin=HOY, ` | Asigna o pasa ` HOY ` al nombre ` fecha_fin `. |
| 375 | ` ) ` | Delimita la estructura de la instrucción de la línea 371. |
| 377 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 378 | ` "DIRECTOS:", ` | Especifica el valor o tipo de ` DIRECTOS ` mediante ` " `. |
| 379 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 377. |
| 380 | ` costos.directos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 377. |
| 381 | ` ) ` | Delimita la estructura de la instrucción de la línea 377. |
| 383 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 384 | ` "POR ANIMAL:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 383. |
| 385 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 383. |
| 386 | ` costos.por_animal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 383. |
| 387 | ` ) ` | Delimita la estructura de la instrucción de la línea 383. |
| 389 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 390 | ` "TOTAL CONCILIADO:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 389. |
| 391 | ` "Bs", ` | Aporta un valor o parte de la instrucción iniciada en la línea 389. |
| 392 | ` costos.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 389. |
| 393 | ` ) ` | Delimita la estructura de la instrucción de la línea 389. |
| 395 | ` except Exception as error: ` | Atiende ` Exception ` y la guarda como ` error `. |
| 396 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 397 | ` "ERROR CALCULANDO:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 396. |
| 398 | ` error, ` | Aporta un valor o parte de la instrucción iniciada en la línea 396. |
| 399 | ` ) ` | Delimita la estructura de la instrucción de la línea 396. |
| 401 | ` print("\n" + "=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 402 | ` print("VERIFICACION TERMINADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 403 | ` print("=" * 65) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
