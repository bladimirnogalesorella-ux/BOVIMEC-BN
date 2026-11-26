# backend/finanzas/management/commands/resumen_costos_mensuales_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/resumen_costos_mensuales_v2.py)

153 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import calendar ` | Importa ` calendar `. |
| 3 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 4 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 6 | ` from django.core.management.base import BaseCommand, CommandError ` | Importa ` BaseCommand, CommandError ` desde ` django.core.management.base `. |
| 7 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 9 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto ` desde ` finanzas.models `. |
| 10 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 13 | ` from finanzas.costos_lote_v2 import calcular_costos_lote ` | Importa ` calcular_costos_lote ` desde ` finanzas.costos_lote_v2 `. |
| 14 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 17 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 20 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 21 | ` help = ( ` | Asigna ` 'Reporte mensual de compras colectivas y gastos operativos por lote, sin duplicar gastos reclasificados.' ` a ` help `. |
| 22 | ` "Reporte mensual de compras colectivas y gastos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` "operativos por lote, sin duplicar gastos reclasificados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 26 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 27 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 28 | ` "--lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` type=int, ` | Asigna o pasa ` int ` al nombre ` type `. |
| 30 | ` required=True, ` | Asigna o pasa ` True ` al nombre ` required `. |
| 31 | ` help="ID del lote.", ` | Asigna o pasa ` "ID del lote." ` al nombre ` help `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 34 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 35 | ` "--anio", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` type=int, ` | Asigna o pasa ` int ` al nombre ` type `. |
| 37 | ` required=True, ` | Asigna o pasa ` True ` al nombre ` required `. |
| 38 | ` help="Año del reporte.", ` | Asigna o pasa ` "Año del reporte." ` al nombre ` help `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 41 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 42 | ` lote_id = options["lote"] ` | Asigna ` options['lote'] ` a ` lote_id `. |
| 43 | ` anio = options["anio"] ` | Asigna ` options['anio'] ` a ` anio `. |
| 45 | ` if lote_id <= 0: ` | Ejecuta esta rama si se cumple ` lote_id <= 0 `. |
| 46 | ` raise CommandError("El ID del lote debe ser positivo.") ` | Lanza la excepción ` CommandError('El ID del lote debe ser positivo.') `. |
| 48 | ` if not 2000 <= anio <= 2100: ` | Ejecuta esta rama si se cumple ` not 2000 <= anio <= 2100 `. |
| 49 | ` raise CommandError("El año está fuera del rango permitido.") ` | Lanza la excepción ` CommandError('El año está fuera del rango permitido.') `. |
| 51 | ` lote = Lote.objects.filter(pk=lote_id).first() ` | Asigna ` Lote.objects.filter(pk=lote_id).first() ` a ` lote `. |
| 53 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 54 | ` raise CommandError("El lote seleccionado no existe.") ` | Lanza la excepción ` CommandError('El lote seleccionado no existe.') `. |
| 56 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 57 | ` self.stdout.write("=" * 70) ` | Escribe el contenido indicado en el documento o flujo. |
| 58 | ` self.stdout.write("BOVIMEC-V2 \| RESUMEN MENSUAL DE COSTOS") ` | Escribe el contenido indicado en el documento o flujo. |
| 59 | ` self.stdout.write("=" * 70) ` | Escribe el contenido indicado en el documento o flujo. |
| 60 | ` self.stdout.write(f"Lote: {lote.nombre} (ID {lote.id})") ` | Escribe el contenido indicado en el documento o flujo. |
| 61 | ` self.stdout.write(f"Año: {anio}") ` | Escribe el contenido indicado en el documento o flujo. |
| 62 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 64 | ` ids_reclasificados = list( ` | Asigna el resultado de ` list ` a ` ids_reclasificados `. |
| 65 | ` CompraCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 66 | ` gasto_origen_id__isnull=False, ` | Asigna o pasa ` False ` al nombre ` gasto_origen_id__isnull `. |
| 67 | ` ).values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 68 | ` "gasto_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 69 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 73 | ` compras_anuales = CERO ` | Asigna ` CERO ` a ` compras_anuales `. |
| 74 | ` gastos_anuales = CERO ` | Asigna ` CERO ` a ` gastos_anuales `. |
| 75 | ` excluidos_anuales = CERO ` | Asigna ` CERO ` a ` excluidos_anuales `. |
| 77 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 78 | ` f"{'MES':<10}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` f"{'COMPRAS':>19}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 80 | ` f"{'GASTOS OPERATIVOS':>22}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 81 | ` f"{'RECLASIFICADO':>19}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 84 | ` self.stdout.write("-" * 70) ` | Escribe el contenido indicado en el documento o flujo. |
| 86 | ` for mes in range(1, 13): ` | Recorre ` range(1, 13) ` y asigna cada elemento a ` mes `. |
| 87 | ` inicio = date(anio, mes, 1) ` | Asigna ` date(anio, mes, 1) ` a ` inicio `. |
| 89 | ` ultimo_dia = calendar.monthrange( ` | Asigna ` calendar.monthrange(anio, mes)[1] ` a ` ultimo_dia `. |
| 90 | ` anio, mes ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` )[1] ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 93 | ` fin = date(anio, mes, ultimo_dia) ` | Asigna ` date(anio, mes, ultimo_dia) ` a ` fin `. |
| 95 | ` compras_mes = CompraCabezasLote.objects.filter( ` | Asigna el resultado de ` CompraCabezasLote.objects.filter ` a ` compras_mes `. |
| 96 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 97 | ` fecha_compra__range=(inicio, fin), ` | Asigna o pasa ` (inicio, fin) ` al nombre ` fecha_compra__range `. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` total_compras = sum( ` | Asigna el resultado de ` sum ` a ` total_compras `. |
| 101 | ` (compra.total for compra in compras_mes), ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 102 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 105 | ` costos = calcular_costos_lote( ` | Asigna el resultado de ` calcular_costos_lote ` a ` costos `. |
| 106 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 107 | ` fecha_inicio=inicio, ` | Asigna o pasa ` inicio ` al nombre ` fecha_inicio `. |
| 108 | ` fecha_fin=fin, ` | Asigna o pasa ` fin ` al nombre ` fecha_fin `. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 111 | ` distribuciones_reclasificadas = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones_reclasificadas `. |
| 112 | ` DistribucionGasto.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 113 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 114 | ` gasto_id__in=ids_reclasificados, ` | Asigna o pasa ` ids_reclasificados ` al nombre ` gasto_id__in `. |
| 115 | ` gasto__fecha_gasto__range=(inicio, fin), ` | Asigna o pasa ` (inicio, fin) ` al nombre ` gasto__fecha_gasto__range `. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 117 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 119 | ` excluido = ( ` | Asigna ` distribuciones_reclasificadas.aggregate(total=Sum('monto_asignado'))['total'] or CERO ` a ` excluido `. |
| 120 | ` distribuciones_reclasificadas.aggregate( ` | Calcula un resumen agregado de los registros. |
| 121 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 122 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 123 | ` or CERO ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 126 | ` gastos_operativos = ( ` | Asigna ` costos.total - excluido ` a ` gastos_operativos `. |
| 127 | ` costos.total - excluido ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 130 | ` if gastos_operativos < CERO: ` | Ejecuta esta rama si se cumple ` gastos_operativos < CERO `. |
| 131 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 132 | ` f"Costos inconsistentes en {anio}-{mes:02d}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` "las reclasificaciones exceden los costos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 134 | ` "calculados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 137 | ` compras_anuales += total_compras ` | Actualiza ` compras_anuales ` usando su valor anterior y ` total_compras `. |
| 138 | ` gastos_anuales += gastos_operativos ` | Actualiza ` gastos_anuales ` usando su valor anterior y ` gastos_operativos `. |
| 139 | ` excluidos_anuales += excluido ` | Actualiza ` excluidos_anuales ` usando su valor anterior y ` excluido `. |
| 141 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 142 | ` f"{anio}-{mes:02d} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` f"{total_compras:>17,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 144 | ` f"{gastos_operativos:>22,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 145 | ` f"{excluido:>19,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 148 | ` self.stdout.write("-" * 70) ` | Escribe el contenido indicado en el documento o flujo. |
| 150 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 151 | ` f"{'TOTAL':<10}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` f"{compras_anuales:>19,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 153 | ` f"{gastos_anuales:>22,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 154 | ` f"{excluidos_anuales:>19,.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 157 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 158 | ` self.stdout.write("RESUMEN ANUAL") ` | Escribe el contenido indicado en el documento o flujo. |
| 159 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 160 | ` f"Adquisiciones colectivas: Bs {compras_anuales:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 159. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 162 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 163 | ` f"Gastos operativos: Bs {gastos_anuales:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 165 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 166 | ` f"Distribuciones reclasificadas: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` f"Bs {excluidos_anuales:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 170 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 171 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 172 | ` "Las reclasificaciones se muestran para control " ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 173 | ` "y no se suman a los gastos operativos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 175 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 176 | ` "Este reporte no incluye compras individuales, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 177 | ` "ventas, cobros, ingresos adicionales ni pagos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 178 | ` "de adquisiciones." ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 180 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 181 | ` "No representa utilidad neta ni flujo de caja." ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 182 | ` ) ` | Delimita la estructura de la instrucción de la línea 180. |
| 184 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 185 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 186 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 187 | ` "Reporte generado sin modificar PostgreSQL." ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
