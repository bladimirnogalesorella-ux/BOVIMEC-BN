# backend/finanzas/management/commands/auditar_integracion_ganadera_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/auditar_integracion_ganadera_v2.py)

264 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.management.base import BaseCommand ` | Importa ` BaseCommand ` desde ` django.core.management.base `. |
| 5 | ` from django.db.models import Q, Sum ` | Importa ` Q, Sum ` desde ` django.db.models `. |
| 7 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto, GastoOperativo ` desde ` finanzas.models `. |
| 8 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 12 | ` from ganado.models import Lote, MovimientoCabezasLote ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 15 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 18 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 19 | ` help = ( ` | Asigna ` 'Audita conexiones entre gastos, compras colectivas, lotes e inventario. No modifica la base de datos.' ` a ` help `. |
| 20 | ` "Audita conexiones entre gastos, compras " ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` "colectivas, lotes e inventario. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 22 | ` "No modifica la base de datos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 25 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 26 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 27 | ` "--lote-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 28 | ` type=int, ` | Asigna o pasa ` int ` al nombre ` type `. |
| 29 | ` default=None, ` | Asigna o pasa ` None ` al nombre ` default `. |
| 30 | ` help="Opcional: auditar un solo lote.", ` | Asigna o pasa ` "Opcional: auditar un solo lote." ` al nombre ` help `. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 33 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 34 | ` lotes = Lote.objects.order_by("id") ` | Asigna ` Lote.objects.order_by('id') ` a ` lotes `. |
| 36 | ` if options["lote_id"] is not None: ` | Ejecuta esta rama si se cumple ` options['lote_id'] is not None `. |
| 37 | ` lotes = lotes.filter( ` | Asigna el resultado de ` lotes.filter ` a ` lotes `. |
| 38 | ` pk=options["lote_id"] ` | Asigna o pasa ` options["lote_id"] ` al nombre ` pk `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 41 | ` if not lotes.exists(): ` | Ejecuta esta rama si se cumple ` not lotes.exists() `. |
| 42 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 43 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 44 | ` "No se encontraron lotes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 47 | ` return ` | Termina la función sin devolver un valor explícito. |
| 49 | ` errores = 0 ` | Asigna ` 0 ` a ` errores `. |
| 50 | ` advertencias = 0 ` | Asigna ` 0 ` a ` advertencias `. |
| 51 | ` compras_total = CERO ` | Asigna ` CERO ` a ` compras_total `. |
| 52 | ` lotes_auditados = 0 ` | Asigna ` 0 ` a ` lotes_auditados `. |
| 54 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 55 | ` "\nBOVIMEC-V2 \| AUDITORIA DE INTEGRACION" ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 57 | ` self.stdout.write("=" * 55) ` | Escribe el contenido indicado en el documento o flujo. |
| 59 | ` for lote in lotes: ` | Recorre ` lotes ` y asigna cada elemento a ` lote `. |
| 60 | ` lotes_auditados += 1 ` | Actualiza ` lotes_auditados ` usando su valor anterior y ` 1 `. |
| 62 | ` compras = list( ` | Asigna el resultado de ` list ` a ` compras `. |
| 63 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` .filter(lote_id=lote.pk) ` | Filtra los resultados con los criterios indicados. |
| 65 | ` .select_related("gasto_origen") ` | Incluye relaciones en la misma consulta. |
| 66 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 69 | ` iniciales = sum( ` | Asigna el resultado de ` sum ` a ` iniciales `. |
| 70 | ` c.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 72 | ` if c.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` c.tipo == "INICIAL" `. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 75 | ` adicionales = sum( ` | Asigna el resultado de ` sum ` a ` adicionales `. |
| 76 | ` c.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 78 | ` if c.tipo == "ADICIONAL" ` | Decide si ejecuta la rama según ` c.tipo == "ADICIONAL" `. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 81 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter ` a ` movimientos `. |
| 82 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 81. |
| 83 | ` .filter(lote_id=lote.pk) ` | Filtra los resultados con los criterios indicados. |
| 84 | ` ) ` | Delimita la estructura de la instrucción de la línea 81. |
| 86 | ` vendidos = ( ` | Asigna ` movimientos.filter(tipo='VENTA', venta__estado='CONFIRMADA').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` vendidos `. |
| 87 | ` movimientos.filter( ` | Filtra los resultados con los criterios indicados. |
| 88 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 89 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 91 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 92 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 95 | ` bajas = ( ` | Asigna ` movimientos.filter(tipo='BAJA').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` bajas `. |
| 96 | ` movimientos.filter(tipo="BAJA") ` | Filtra los resultados con los criterios indicados. |
| 97 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 98 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 101 | ` pendientes = ( ` | Asigna ` movimientos.filter(tipo='VENTA', venta__estado='PENDIENTE').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` pendientes `. |
| 102 | ` movimientos.filter( ` | Filtra los resultados con los criterios indicados. |
| 103 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 104 | ` venta__estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` venta__estado `. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 106 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 107 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 110 | ` existencia = ( ` | Asigna ` lote.cantidad_inicial + adicionales - vendidos - bajas ` a ` existencia `. |
| 111 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` + adicionales ` | Continúa la expresión con ` + adicionales `. |
| 113 | ` - vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 114 | ` - bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 117 | ` total_lote = sum( ` | Asigna el resultado de ` sum ` a ` total_lote `. |
| 118 | ` (c.total for c in compras), ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 121 | ` compras_total += total_lote ` | Actualiza ` compras_total ` usando su valor anterior y ` total_lote `. |
| 123 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 124 | ` f"\nLOTE #{lote.pk}: {lote.nombre}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 125 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 126 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 127 | ` f"Iniciales: {lote.cantidad_inicial}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 129 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 130 | ` f"Compras iniciales: {iniciales}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 132 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 133 | ` f"Compras adicionales: {adicionales}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 135 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 136 | ` f"Ventas confirmadas: {vendidos}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 138 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 139 | ` f"Bajas: {bajas}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 141 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 142 | ` f"Ventas pendientes: {pendientes}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 144 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 145 | ` f"Existencia calculada: {existencia}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 147 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 148 | ` f"Importe adquirido: Bs {total_lote:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 151 | ` if existencia < 0: ` | Ejecuta esta rama si se cumple ` existencia < 0 `. |
| 152 | ` errores += 1 ` | Actualiza ` errores ` usando su valor anterior y ` 1 `. |
| 153 | ` self.stderr.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 154 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 155 | ` "ERROR: Inventario negativo." ` | Especifica el valor o tipo de ` ERROR ` mediante ` Inventario negativo." `. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 159 | ` if iniciales > lote.cantidad_inicial: ` | Ejecuta esta rama si se cumple ` iniciales > lote.cantidad_inicial `. |
| 160 | ` errores += 1 ` | Actualiza ` errores ` usando su valor anterior y ` 1 `. |
| 161 | ` self.stderr.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 162 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 163 | ` "ERROR: Compras iniciales " ` | Especifica el valor o tipo de ` ERROR ` mediante ` Compras iniciales " `. |
| 164 | ` "superan la cantidad inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 161. |
| 166 | ` ) ` | Delimita la estructura de la instrucción de la línea 161. |
| 168 | ` elif iniciales != lote.cantidad_inicial: ` | Ejecuta esta rama si se cumple ` iniciales != lote.cantidad_inicial `. |
| 169 | ` advertencias += 1 ` | Actualiza ` advertencias ` usando su valor anterior y ` 1 `. |
| 170 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 171 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 172 | ` "PENDIENTE: No hay respaldo " ` | Especifica el valor o tipo de ` PENDIENTE ` mediante ` No hay respaldo " `. |
| 173 | ` "completo del costo inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 177 | ` for compra in compras: ` | Recorre ` compras ` y asigna cada elemento a ` compra `. |
| 178 | ` if compra.tipo not in ( ` | Ejecuta esta rama si se cumple ` compra.tipo not in ('INICIAL', 'ADICIONAL') `. |
| 179 | ` "INICIAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 180 | ` "ADICIONAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 181 | ` ): ` | Delimita la estructura de la instrucción de la línea 178. |
| 182 | ` errores += 1 ` | Actualiza ` errores ` usando su valor anterior y ` 1 `. |
| 183 | ` self.stderr.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 184 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 185 | ` f"ERROR: Compra #{compra.pk} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 186 | ` "tiene un tipo desconocido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 187 | ` ) ` | Delimita la estructura de la instrucción de la línea 183. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 183. |
| 190 | ` gasto = compra.gasto_origen ` | Asigna ` compra.gasto_origen ` a ` gasto `. |
| 192 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 193 | ` advertencias += 1 ` | Actualiza ` advertencias ` usando su valor anterior y ` 1 `. |
| 194 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 195 | ` f"Compra #{compra.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 196 | ` "sin gasto historico vinculado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 197 | ` ) ` | Delimita la estructura de la instrucción de la línea 194. |
| 198 | ` continue ` | Salta a la siguiente iteración. |
| 200 | ` distribuciones = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones `. |
| 201 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 202 | ` .filter(gasto_id=gasto.pk) ` | Filtra los resultados con los criterios indicados. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 205 | ` total_distribuido = ( ` | Asigna ` distribuciones.filter(lote_id=lote.pk, ganado__isnull=True).aggregate(s=Sum('monto_asignado'))['s'] or CERO ` a ` total_distribuido `. |
| 206 | ` distribuciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 207 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 208 | ` ganado__isnull=True, ` | Asigna o pasa ` True ` al nombre ` ganado__isnull `. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 210 | ` .aggregate( ` | Calcula un resumen agregado de los registros. |
| 211 | ` s=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` s `. |
| 212 | ` )["s"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 213 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 214 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 216 | ` total_todas = ( ` | Asigna ` distribuciones.aggregate(s=Sum('monto_asignado'))['s'] or CERO ` a ` total_todas `. |
| 217 | ` distribuciones.aggregate( ` | Calcula un resumen agregado de los registros. |
| 218 | ` s=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` s `. |
| 219 | ` )["s"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 220 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 221 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 223 | ` correcto = ( ` | Asigna ` gasto.monto == compra.total and total_distribuido == compra.total and (total_todas == compra.total) and (gasto.fecha_gasto == compra.f… ` a ` correcto `. |
| 224 | ` gasto.monto == compra.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 225 | ` and total_distribuido == compra.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 226 | ` and total_todas == compra.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 227 | ` and gasto.fecha_gasto ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 228 | ` == compra.fecha_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 229 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 231 | ` if correcto: ` | Ejecuta esta rama si se cumple ` correcto `. |
| 232 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 233 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 234 | ` f"[OK] Compra #{compra.pk} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 235 | ` f"<-> Gasto #{gasto.pk}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 238 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 239 | ` errores += 1 ` | Actualiza ` errores ` usando su valor anterior y ` 1 `. |
| 240 | ` self.stderr.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 241 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 242 | ` f"ERROR: Compra #{compra.pk} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 243 | ` f"y gasto #{gasto.pk} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 244 | ` "no estan conciliados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 245 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 248 | ` # Buscar gastos que podrían representar ` | Comentario que describe ` Buscar gastos que podrían representar `. |
| 249 | ` # adquisiciones sin compra vinculada. ` | Comentario que describe ` adquisiciones sin compra vinculada. `. |
| 250 | ` # Solo se informa; no se reclasifican. ` | Comentario que describe ` Solo se informa; no se reclasifican. `. |
| 251 | ` gastos_posibles = ( ` | Asigna el resultado de ` GastoOperativo.objects.filter(Q(descripcion__icontains='compra') \| Q(descripcion__icontains='terneros') \| Q(descripcion__icontains='… ` a ` gastos_posibles `. |
| 252 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 254 | ` Q(descripcion__icontains="compra") ` | Invoca ` Q ` con los argumentos indicados. |
| 255 | ` \| Q(descripcion__icontains="terneros") ` | Invoca ` Q ` con los argumentos indicados. |
| 256 | ` \| Q(descripcion__icontains="adquisicion") ` | Invoca ` Q ` con los argumentos indicados. |
| 257 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 258 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 259 | ` compra_colectiva_reclasificada__isnull=True ` | Asigna o pasa ` True ` al nombre ` compra_colectiva_reclasificada__isnull `. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 261 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 262 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 264 | ` if options["lote_id"] is not None: ` | Ejecuta esta rama si se cumple ` options['lote_id'] is not None `. |
| 265 | ` ids_gastos = DistribucionGasto.objects.filter( ` | Asigna el resultado de ` DistribucionGasto.objects.filter(lote_id=options['lote_id']).values ` a ` ids_gastos `. |
| 266 | ` lote_id=options["lote_id"] ` | Asigna o pasa ` options["lote_id"] ` al nombre ` lote_id `. |
| 267 | ` ).values("gasto_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 269 | ` gastos_posibles = gastos_posibles.filter( ` | Asigna el resultado de ` gastos_posibles.filter ` a ` gastos_posibles `. |
| 270 | ` pk__in=ids_gastos ` | Asigna o pasa ` ids_gastos ` al nombre ` pk__in `. |
| 271 | ` ) ` | Delimita la estructura de la instrucción de la línea 269. |
| 273 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 274 | ` "\nPOSIBLES ADQUISICIONES SIN VINCULO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 275 | ` ) ` | Delimita la estructura de la instrucción de la línea 273. |
| 277 | ` encontrados = 0 ` | Asigna ` 0 ` a ` encontrados `. |
| 279 | ` for gasto in gastos_posibles: ` | Recorre ` gastos_posibles ` y asigna cada elemento a ` gasto `. |
| 280 | ` encontrados += 1 ` | Actualiza ` encontrados ` usando su valor anterior y ` 1 `. |
| 281 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 282 | ` f"Revisar gasto #{gasto.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 283 | ` f"{gasto.concepto}, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 284 | ` f"Bs {gasto.monto:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 281. |
| 285 | ` ) ` | Delimita la estructura de la instrucción de la línea 281. |
| 287 | ` if not encontrados: ` | Ejecuta esta rama si se cumple ` not encontrados `. |
| 288 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 289 | ` "No se encontraron candidatos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 288. |
| 290 | ` "por descripcion." ` | Aporta un valor o parte de la instrucción iniciada en la línea 288. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 288. |
| 293 | ` self.stdout.write("\n" + "=" * 55) ` | Escribe el contenido indicado en el documento o flujo. |
| 294 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 295 | ` f"Lotes auditados: {lotes_auditados}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 296 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 297 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 298 | ` f"Compras registradas: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 299 | ` f"Bs {compras_total:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 300 | ` ) ` | Delimita la estructura de la instrucción de la línea 297. |
| 301 | ` self.stdout.write(f"Errores: {errores}") ` | Escribe el contenido indicado en el documento o flujo. |
| 302 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 303 | ` f"Advertencias: {advertencias}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 304 | ` ) ` | Delimita la estructura de la instrucción de la línea 302. |
| 305 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 306 | ` "AUDITORIA TERMINADA. SOLO LECTURA." ` | Aporta un valor o parte de la instrucción iniciada en la línea 305. |
| 307 | ` ) ` | Delimita la estructura de la instrucción de la línea 305. |
