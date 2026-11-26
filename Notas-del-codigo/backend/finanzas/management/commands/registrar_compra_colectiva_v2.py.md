# backend/finanzas/management/commands/registrar_compra_colectiva_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/registrar_compra_colectiva_v2.py)

232 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.core.management.base import ( ` | Importa ` BaseCommand, CommandError ` desde ` django.core.management.base `. |
| 6 | ` BaseCommand, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 7 | ` CommandError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 8 | ` ) ` | Delimita la estructura de la instrucción de la línea 5. |
| 9 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 11 | ` from finanzas.models import ( ` | Importa ` DistribucionGasto, GastoOperativo, CompraCabezasLote ` desde ` finanzas.models `. |
| 12 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 16 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 19 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 20 | ` help = ( ` | Asigna ` 'Registra de manera segura la compra colectiva inicial de WADALAJARA.' ` a ` help `. |
| 21 | ` "Registra de manera segura la compra " ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` "colectiva inicial de WADALAJARA." ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 25 | ` LOTE_ID = 6 ` | Asigna ` 6 ` a ` LOTE_ID `. |
| 26 | ` GASTO_ID = 1 ` | Asigna ` 1 ` a ` GASTO_ID `. |
| 28 | ` FECHA = date(2026, 11, 18) ` | Asigna ` date(2026, 11, 18) ` a ` FECHA `. |
| 29 | ` CANTIDAD = 100 ` | Asigna ` 100 ` a ` CANTIDAD `. |
| 30 | ` PRECIO = Decimal("4000.00") ` | Asigna ` Decimal('4000.00') ` a ` PRECIO `. |
| 31 | ` TOTAL = Decimal("400000.00") ` | Asigna ` Decimal('400000.00') ` a ` TOTAL `. |
| 33 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 34 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 35 | ` "--confirmar", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` action="store_true", ` | Asigna o pasa ` "store_true" ` al nombre ` action `. |
| 37 | ` help="Guardar la compra después de verificar.", ` | Asigna o pasa ` "Guardar la compra después de verificar." ` al nombre ` help `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 40 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` handle `. |
| 41 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 43 | ` # ===================================== ` | Comentario o separador visual del código. |
| 44 | ` # 1. VERIFICAR LOTE ` | Comentario que describe ` 1. VERIFICAR LOTE `. |
| 45 | ` # ===================================== ` | Comentario o separador visual del código. |
| 47 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=self.LOTE_ID).first ` a ` lote `. |
| 48 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 50 | ` .filter(pk=self.LOTE_ID) ` | Filtra los resultados con los criterios indicados. |
| 51 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 54 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 55 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 56 | ` "No existe el lote WADALAJARA (ID 6)." ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 59 | ` if lote.cantidad_inicial != self.CANTIDAD: ` | Ejecuta esta rama si se cumple ` lote.cantidad_inicial != self.CANTIDAD `. |
| 60 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 61 | ` "La cantidad inicial del lote " ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 62 | ` "no coincide con 100 cabezas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 65 | ` # ===================================== ` | Comentario o separador visual del código. |
| 66 | ` # 2. VERIFICAR GASTO HISTÓRICO ` | Comentario que describe ` 2. VERIFICAR GASTO HISTÓRICO `. |
| 67 | ` # ===================================== ` | Comentario o separador visual del código. |
| 69 | ` gasto = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_for_update().filter(pk=self.GASTO_ID).first ` a ` gasto `. |
| 70 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 72 | ` .filter(pk=self.GASTO_ID) ` | Filtra los resultados con los criterios indicados. |
| 73 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 74 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 76 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 77 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 78 | ` "No existe el gasto ID 1." ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 81 | ` if gasto.monto != self.TOTAL: ` | Ejecuta esta rama si se cumple ` gasto.monto != self.TOTAL `. |
| 82 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 83 | ` "El gasto original no es de Bs 400000." ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 86 | ` if gasto.fecha_gasto != self.FECHA: ` | Ejecuta esta rama si se cumple ` gasto.fecha_gasto != self.FECHA `. |
| 87 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 88 | ` "La fecha del gasto original cambió." ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 91 | ` # ===================================== ` | Comentario o separador visual del código. |
| 92 | ` # 3. REVISAR LAS DISTRIBUCIONES ` | Comentario que describe ` 3. REVISAR LAS DISTRIBUCIONES `. |
| 93 | ` # ===================================== ` | Comentario o separador visual del código. |
| 95 | ` distribuciones = list( ` | Asigna el resultado de ` list ` a ` distribuciones `. |
| 96 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 98 | ` .filter(gasto_id=self.GASTO_ID) ` | Filtra los resultados con los criterios indicados. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 101 | ` if len(distribuciones) != 1: ` | Ejecuta esta rama si se cumple ` len(distribuciones) != 1 `. |
| 102 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 103 | ` "El gasto debe tener exactamente " ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` "una distribución. Revisá los datos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 107 | ` asignacion = distribuciones[0] ` | Asigna ` distribuciones[0] ` a ` asignacion `. |
| 109 | ` if asignacion.lote_id != self.LOTE_ID: ` | Ejecuta esta rama si se cumple ` asignacion.lote_id != self.LOTE_ID `. |
| 110 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 111 | ` "El gasto no está asignado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` "al lote WADALAJARA." ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 115 | ` if asignacion.ganado_id is not None: ` | Ejecuta esta rama si se cumple ` asignacion.ganado_id is not None `. |
| 116 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 117 | ` "El gasto tiene asignación " ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 118 | ` "a un animal individual." ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 121 | ` if asignacion.monto_asignado != self.TOTAL: ` | Ejecuta esta rama si se cumple ` asignacion.monto_asignado != self.TOTAL `. |
| 122 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 123 | ` "El gasto asignado no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` "con Bs 400000." ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 125 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 127 | ` # ===================================== ` | Comentario o separador visual del código. |
| 128 | ` # 4. IMPEDIR COMPRAS DUPLICADAS ` | Comentario que describe ` 4. IMPEDIR COMPRAS DUPLICADAS `. |
| 129 | ` # ===================================== ` | Comentario o separador visual del código. |
| 131 | ` existente = ( ` | Asigna el resultado de ` CompraCabezasLote.objects.select_for_update().filter(gasto_origen_id=self.GASTO_ID).first ` a ` existente `. |
| 132 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 134 | ` .filter(gasto_origen_id=self.GASTO_ID) ` | Filtra los resultados con los criterios indicados. |
| 135 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 136 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 138 | ` if existente is not None: ` | Ejecuta esta rama si se cumple ` existente is not None `. |
| 140 | ` if ( ` | Ejecuta esta rama si se cumple ` existente.lote_id != self.LOTE_ID or existente.fecha_compra != self.FECHA or existente.cantidad != self.CANTIDAD or (existente.precio_… `. |
| 141 | ` existente.lote_id != self.LOTE_ID ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 142 | ` or existente.fecha_compra != self.FECHA ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 143 | ` or existente.cantidad != self.CANTIDAD ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 144 | ` or existente.precio_unitario != self.PRECIO ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 145 | ` ): ` | Delimita la estructura de la instrucción de la línea 140. |
| 146 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 147 | ` "Ya existe una compra vinculada " ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 148 | ` "al gasto ID 1, pero sus datos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 149 | ` "son diferentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 146. |
| 152 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 153 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 154 | ` "La compra ya estaba registrada. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 155 | ` "No se duplicó ningún registro." ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 159 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 160 | ` f"Compra ID: {existente.pk}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 159. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 163 | ` return ` | Termina la función sin devolver un valor explícito. |
| 165 | ` duplicada = ( ` | Asigna el resultado de ` CompraCabezasLote.objects.filter(lote_id=self.LOTE_ID, fecha_compra=self.FECHA, cantidad=self.CANTIDAD, precio_unitario=self.PRECIO).e… ` a ` duplicada `. |
| 166 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 168 | ` lote_id=self.LOTE_ID, ` | Asigna o pasa ` self.LOTE_ID ` al nombre ` lote_id `. |
| 169 | ` fecha_compra=self.FECHA, ` | Asigna o pasa ` self.FECHA ` al nombre ` fecha_compra `. |
| 170 | ` cantidad=self.CANTIDAD, ` | Asigna o pasa ` self.CANTIDAD ` al nombre ` cantidad `. |
| 171 | ` precio_unitario=self.PRECIO, ` | Asigna o pasa ` self.PRECIO ` al nombre ` precio_unitario `. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 173 | ` .exists() ` | Comprueba si existe alguna coincidencia. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 176 | ` if duplicada: ` | Ejecuta esta rama si se cumple ` duplicada `. |
| 177 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 178 | ` "Existe una compra colectiva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 179 | ` "con los mismos datos. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 180 | ` "No se creó otra compra." ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 183 | ` # ===================================== ` | Comentario o separador visual del código. |
| 184 | ` # 5. MOSTRAR LA OPERACIÓN ` | Comentario que describe ` 5. MOSTRAR LA OPERACIÓN `. |
| 185 | ` # ===================================== ` | Comentario o separador visual del código. |
| 187 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 188 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 189 | ` "===== COMPRA COLECTIVA =====" ` | Aporta un valor o parte de la instrucción iniciada en la línea 188. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 192 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 193 | ` f"Lote: {lote.nombre} (ID {lote.pk})" ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 197 | ` f"Gasto original: ID {gasto.pk}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 200 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 201 | ` f"Fecha: {self.FECHA}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 204 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 205 | ` f"Cantidad: {self.CANTIDAD} bovinos" ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 208 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 209 | ` f"Precio unitario: Bs {self.PRECIO}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 208. |
| 212 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 213 | ` f"Total compra: Bs {self.TOTAL}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 214 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 216 | ` # ===================================== ` | Comentario o separador visual del código. |
| 217 | ` # 6. MODO PREVISUALIZACIÓN ` | Comentario que describe ` 6. MODO PREVISUALIZACIÓN `. |
| 218 | ` # ===================================== ` | Comentario o separador visual del código. |
| 220 | ` if not options["confirmar"]: ` | Ejecuta esta rama si se cumple ` not options['confirmar'] `. |
| 222 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 223 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 224 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 225 | ` "PREVISUALIZACIÓN: " ` | Especifica el valor o tipo de ` PREVISUALIZACIÓN ` mediante ` " `. |
| 226 | ` "No se guardó ningún cambio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 230 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 231 | ` "Para registrar ejecutá:" ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 234 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 235 | ` "python manage.py " ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` "registrar_compra_colectiva_v2 " ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 237 | ` "--confirmar" ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 238 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 240 | ` return ` | Termina la función sin devolver un valor explícito. |
| 242 | ` # ===================================== ` | Comentario o separador visual del código. |
| 243 | ` # 7. REGISTRAR LA COMPRA ` | Comentario que describe ` 7. REGISTRAR LA COMPRA `. |
| 244 | ` # ===================================== ` | Comentario o separador visual del código. |
| 246 | ` compra = CompraCabezasLote( ` | Asigna el resultado de ` CompraCabezasLote ` a ` compra `. |
| 247 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 248 | ` gasto_origen=gasto, ` | Asigna o pasa ` gasto ` al nombre ` gasto_origen `. |
| 249 | ` proveedor=None, ` | Asigna o pasa ` None ` al nombre ` proveedor `. |
| 250 | ` fecha_compra=self.FECHA, ` | Asigna o pasa ` self.FECHA ` al nombre ` fecha_compra `. |
| 251 | ` cantidad=self.CANTIDAD, ` | Asigna o pasa ` self.CANTIDAD ` al nombre ` cantidad `. |
| 252 | ` precio_unitario=self.PRECIO, ` | Asigna o pasa ` self.PRECIO ` al nombre ` precio_unitario `. |
| 253 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 254 | ` "Compra inicial de 100 torillos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 246. |
| 255 | ` "a Bs 4000 por cabeza. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 246. |
| 256 | ` "Origen: gasto histórico ID 1." ` | Especifica el valor o tipo de ` Origen ` mediante ` gasto histórico ID 1." `. |
| 257 | ` ), ` | Delimita la estructura de la instrucción de la línea 246. |
| 258 | ` ) ` | Delimita la estructura de la instrucción de la línea 246. |
| 260 | ` # Validar antes de guardar. ` | Comentario que describe ` Validar antes de guardar. `. |
| 261 | ` compra.full_clean() ` | Ejecuta la validación del modelo. |
| 263 | ` compra.save() ` | Guarda los cambios de la instancia. |
| 265 | ` # ===================================== ` | Comentario o separador visual del código. |
| 266 | ` # 8. CONFIRMAR RESULTADO ` | Comentario que describe ` 8. CONFIRMAR RESULTADO `. |
| 267 | ` # ===================================== ` | Comentario o separador visual del código. |
| 269 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 270 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 271 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 272 | ` "COMPRA REGISTRADA CORRECTAMENTE." ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 273 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 276 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 277 | ` f"Compra ID: {compra.pk}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 278 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 280 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 281 | ` f"Total: Bs {compra.total}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 282 | ` ) ` | Delimita la estructura de la instrucción de la línea 280. |
| 284 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 285 | ` "El gasto original se conservó." ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 288 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 289 | ` "No se crearon fichas individuales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 288. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 288. |
