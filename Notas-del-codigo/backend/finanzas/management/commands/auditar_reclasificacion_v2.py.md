# backend/finanzas/management/commands/auditar_reclasificacion_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/auditar_reclasificacion_v2.py)

178 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from collections import defaultdict ` | Importa ` defaultdict ` desde ` collections `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.core.management.base import BaseCommand ` | Importa ` BaseCommand ` desde ` django.core.management.base `. |
| 6 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 8 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto ` desde ` finanzas.models `. |
| 9 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 14 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 17 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 18 | ` help = ( ` | Asigna ` 'Audita compras colectivas reclasificadas y evita confundirlas con gastos operativos.' ` a ` help `. |
| 19 | ` "Audita compras colectivas reclasificadas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` "y evita confundirlas con gastos operativos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 23 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 24 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 25 | ` "--lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` type=int, ` | Asigna o pasa ` int ` al nombre ` type `. |
| 27 | ` default=None, ` | Asigna o pasa ` None ` al nombre ` default `. |
| 28 | ` help="ID del lote a revisar.", ` | Asigna o pasa ` "ID del lote a revisar." ` al nombre ` help `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 31 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 32 | ` lote_id = options["lote"] ` | Asigna ` options['lote'] ` a ` lote_id `. |
| 34 | ` if lote_id is not None and lote_id <= 0: ` | Ejecuta esta rama si se cumple ` lote_id is not None and lote_id <= 0 `. |
| 35 | ` self.stderr.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 36 | ` self.style.ERROR("ID de lote no válido.") ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 38 | ` return ` | Termina la función sin devolver un valor explícito. |
| 40 | ` compras = CompraCabezasLote.objects.select_related( ` | Asigna el resultado de ` CompraCabezasLote.objects.select_related('lote').order_by ` a ` compras `. |
| 41 | ` "lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` ).order_by("lote_id", "id") ` | Ordena la consulta por los campos indicados. |
| 44 | ` distribuciones = DistribucionGasto.objects.filter( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones `. |
| 45 | ` lote_id__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote_id__isnull `. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 48 | ` if lote_id is not None: ` | Ejecuta esta rama si se cumple ` lote_id is not None `. |
| 49 | ` compras = compras.filter(lote_id=lote_id) ` | Asigna ` compras.filter(lote_id=lote_id) ` a ` compras `. |
| 50 | ` distribuciones = distribuciones.filter( ` | Asigna el resultado de ` distribuciones.filter ` a ` distribuciones `. |
| 51 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 54 | ` # Gastos que fueron reclasificados ` | Comentario que describe ` Gastos que fueron reclasificados `. |
| 55 | ` # como compras colectivas. ` | Comentario que describe ` como compras colectivas. `. |
| 56 | ` ids_reclasificados = set( ` | Asigna el resultado de ` set ` a ` ids_reclasificados `. |
| 57 | ` CompraCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 58 | ` gasto_origen_id__isnull=False, ` | Asigna o pasa ` False ` al nombre ` gasto_origen_id__isnull `. |
| 59 | ` ).values_list("gasto_origen_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 62 | ` # Gastos operativos reales: ` | Comentario que describe ` Gastos operativos reales: `. |
| 63 | ` # excluimos aquellos reclasificados. ` | Comentario que describe ` excluimos aquellos reclasificados. `. |
| 64 | ` gastos_operativos = ( ` | Asigna el resultado de ` distribuciones.exclude(gasto_id__in=ids_reclasificados).values('lote_id').annotate ` a ` gastos_operativos `. |
| 65 | ` distribuciones.exclude( ` | Excluye los resultados que coinciden con los criterios indicados. |
| 66 | ` gasto_id__in=ids_reclasificados, ` | Asigna o pasa ` ids_reclasificados ` al nombre ` gasto_id__in `. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` .values("lote_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 69 | ` .annotate(total=Sum("monto_asignado")) ` | Añade un cálculo a cada resultado. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 72 | ` gastos_por_lote = { ` | Asigna ` {fila['lote_id']: fila['total'] or CERO for fila in gastos_operativos} ` a ` gastos_por_lote `. |
| 73 | ` fila["lote_id"]: fila["total"] or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 74 | ` for fila in gastos_operativos ` | Recorre los elementos según ` fila in gastos_operativos `. |
| 75 | ` } ` | Delimita la estructura de la instrucción de la línea 72. |
| 77 | ` compras_por_lote = defaultdict( ` | Asigna el resultado de ` defaultdict ` a ` compras_por_lote `. |
| 78 | ` lambda: CERO ` | Especifica el valor o tipo de ` lambda ` mediante ` CERO `. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 81 | ` errores = 0 ` | Asigna ` 0 ` a ` errores `. |
| 82 | ` total_excluido = CERO ` | Asigna ` CERO ` a ` total_excluido `. |
| 84 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 85 | ` self.stdout.write("=" * 65) ` | Escribe el contenido indicado en el documento o flujo. |
| 86 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 87 | ` "BOVIMEC-V2 \| RECLASIFICACIÓN CONTABLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 89 | ` self.stdout.write("=" * 65) ` | Escribe el contenido indicado en el documento o flujo. |
| 91 | ` for compra in compras: ` | Recorre ` compras ` y asigna cada elemento a ` compra `. |
| 92 | ` total_compra = compra.total ` | Asigna ` compra.total ` a ` total_compra `. |
| 94 | ` compras_por_lote[ ` | Actualiza ` compras_por_lote[compra.lote_id] ` usando su valor anterior y ` total_compra `. |
| 95 | ` compra.lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 96 | ` ] += total_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 98 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 99 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 100 | ` f"Lote: {compra.lote.nombre} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` f"(ID {compra.lote_id})" ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 102 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 103 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 104 | ` f"Compra colectiva #{compra.id}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 106 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 107 | ` f"Cantidad: {compra.cantidad} bovinos" ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 109 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 110 | ` f"Valor de adquisición: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` f"Bs {total_compra:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` if compra.gasto_origen_id is None: ` | Ejecuta esta rama si se cumple ` compra.gasto_origen_id is None `. |
| 115 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 116 | ` "Gasto histórico: no vinculado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 118 | ` continue ` | Salta a la siguiente iteración. |
| 120 | ` asignaciones = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` asignaciones `. |
| 121 | ` DistribucionGasto.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 122 | ` gasto_id=compra.gasto_origen_id, ` | Asigna o pasa ` compra.gasto_origen_id ` al nombre ` gasto_id `. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 126 | ` total_historico = ( ` | Asigna ` asignaciones.aggregate(total=Sum('monto_asignado'))['total'] or CERO ` a ` total_historico `. |
| 127 | ` asignaciones.aggregate( ` | Calcula un resumen agregado de los registros. |
| 128 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 129 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 130 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 133 | ` asignado_al_lote = ( ` | Asigna ` asignaciones.filter(lote_id=compra.lote_id).aggregate(total=Sum('monto_asignado'))['total'] or CERO ` a ` asignado_al_lote `. |
| 134 | ` asignaciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 135 | ` lote_id=compra.lote_id, ` | Asigna o pasa ` compra.lote_id ` al nombre ` lote_id `. |
| 136 | ` ).aggregate( ` | Calcula un resumen agregado de los registros. |
| 137 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 138 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 139 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 142 | ` total_excluido += total_historico ` | Actualiza ` total_excluido ` usando su valor anterior y ` total_historico `. |
| 144 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 145 | ` f"Gasto histórico: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` f"#{compra.gasto_origen_id}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 149 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 150 | ` f"Histórico distribuido: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 149. |
| 151 | ` f"Bs {total_historico:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 149. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 149. |
| 154 | ` if ( ` | Ejecuta esta rama si se cumple ` total_historico != total_compra or asignado_al_lote != total_compra `. |
| 155 | ` total_historico != total_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 156 | ` or asignado_al_lote != total_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 157 | ` ): ` | Delimita la estructura de la instrucción de la línea 154. |
| 158 | ` errores += 1 ` | Actualiza ` errores ` usando su valor anterior y ` 1 `. |
| 159 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 160 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 161 | ` "INCONSISTENCIA: revisar " ` | Especifica el valor o tipo de ` INCONSISTENCIA ` mediante ` revisar " `. |
| 162 | ` "compra y distribuciones." ` | Aporta un valor o parte de la instrucción iniciada en la línea 159. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 165 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 166 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 167 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 168 | ` "Reclasificación consistente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 169 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 172 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 173 | ` self.stdout.write("-" * 65) ` | Escribe el contenido indicado en el documento o flujo. |
| 174 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 175 | ` "RESUMEN DE COMPRAS Y GASTOS POR LOTE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 177 | ` self.stdout.write("-" * 65) ` | Escribe el contenido indicado en el documento o flujo. |
| 179 | ` lotes = sorted( ` | Asigna el resultado de ` sorted ` a ` lotes `. |
| 180 | ` set(compras_por_lote) ` | Invoca ` set ` con los argumentos indicados. |
| 181 | ` \| set(gastos_por_lote) ` | Invoca ` set ` con los argumentos indicados. |
| 182 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` for pk in lotes: ` | Recorre ` lotes ` y asigna cada elemento a ` pk `. |
| 185 | ` adquisiciones = compras_por_lote[pk] ` | Asigna ` compras_por_lote[pk] ` a ` adquisiciones `. |
| 186 | ` operativos = gastos_por_lote.get( ` | Asigna el resultado de ` gastos_por_lote.get ` a ` operativos `. |
| 187 | ` pk, CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
| 190 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 191 | ` f"Lote #{pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 192 | ` f"Compras Bs {adquisiciones:.2f} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 193 | ` f"Gastos operativos Bs {operativos:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 196 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 197 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 198 | ` f"Importe histórico reclasificado: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` f"Bs {total_excluido:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 202 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 203 | ` f"Compras con inconsistencias: {errores}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 202. |
| 204 | ` ) ` | Delimita la estructura de la instrucción de la línea 202. |
| 206 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 207 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 208 | ` "NOTA: Este resumen no es la utilidad neta. " ` | Especifica el valor o tipo de ` NOTA ` mediante ` Este resumen no es la utilidad neta. " `. |
| 209 | ` "No incluye compras individuales, gastos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 210 | ` "asignados directamente a animales, ventas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 211 | ` "ni ingresos adicionales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 214 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 215 | ` "No se modificó ningún registro." ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
