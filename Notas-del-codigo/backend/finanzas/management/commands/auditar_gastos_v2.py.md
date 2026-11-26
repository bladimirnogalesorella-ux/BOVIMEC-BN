# backend/finanzas/management/commands/auditar_gastos_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/auditar_gastos_v2.py)

132 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.management.base import BaseCommand ` | Importa ` BaseCommand ` desde ` django.core.management.base `. |
| 5 | ` from django.db.models import Count, DecimalField, Sum ` | Importa ` Count, DecimalField, Sum ` desde ` django.db.models `. |
| 6 | ` from django.db.models.functions import Coalesce ` | Importa ` Coalesce ` desde ` django.db.models.functions `. |
| 8 | ` from finanzas.models import GastoOperativo, DistribucionGasto ` | Importa ` GastoOperativo, DistribucionGasto ` desde ` finanzas.models `. |
| 11 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 12 | ` help = "Audita los gastos operativos y sus distribuciones en BoviMec-V2." ` | Asigna ` 'Audita los gastos operativos y sus distribuciones en BoviMec-V2.' ` a ` help `. |
| 14 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 16 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 17 | ` self.stdout.write("=" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
| 18 | ` self.stdout.write("BOVIMEC-V2 \| AUDITORÍA DE GASTOS") ` | Escribe el contenido indicado en el documento o flujo. |
| 19 | ` self.stdout.write("=" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
| 21 | ` gastos = GastoOperativo.objects.annotate( ` | Asigna el resultado de ` GastoOperativo.objects.annotate(total_distribuido=Coalesce(Sum('distribuciones__monto_asignado'), Decimal('0.00'), output_field=Decima… ` a ` gastos `. |
| 22 | ` total_distribuido=Coalesce( ` | Asigna o pasa ` Coalesce( ` al nombre ` total_distribuido `. |
| 23 | ` Sum("distribuciones__monto_asignado"), ` | Invoca ` Sum ` con los argumentos indicados. |
| 24 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 25 | ` output_field=DecimalField( ` | Asigna o pasa ` DecimalField( ` al nombre ` output_field `. |
| 26 | ` max_digits=18, ` | Asigna o pasa ` 18 ` al nombre ` max_digits `. |
| 27 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 28 | ` ), ` | Delimita la estructura de la instrucción de la línea 21. |
| 29 | ` ), ` | Delimita la estructura de la instrucción de la línea 21. |
| 30 | ` cantidad_distribuciones=Count( ` | Asigna o pasa ` Count( ` al nombre ` cantidad_distribuciones `. |
| 31 | ` "distribuciones", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 32 | ` ), ` | Delimita la estructura de la instrucción de la línea 21. |
| 33 | ` ).order_by("id") ` | Ordena la consulta por los campos indicados. |
| 35 | ` total_gastos = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total_gastos `. |
| 36 | ` total_distribuido = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total_distribuido `. |
| 38 | ` correctos = 0 ` | Asigna ` 0 ` a ` correctos `. |
| 39 | ` inconsistentes = 0 ` | Asigna ` 0 ` a ` inconsistentes `. |
| 40 | ` sin_distribucion = 0 ` | Asigna ` 0 ` a ` sin_distribucion `. |
| 42 | ` for gasto in gastos.iterator(): ` | Recorre ` gastos.iterator() ` y asigna cada elemento a ` gasto `. |
| 44 | ` monto = gasto.monto ` | Asigna ` gasto.monto ` a ` monto `. |
| 45 | ` asignado = gasto.total_distribuido ` | Asigna ` gasto.total_distribuido ` a ` asignado `. |
| 47 | ` total_gastos += monto ` | Actualiza ` total_gastos ` usando su valor anterior y ` monto `. |
| 48 | ` total_distribuido += asignado ` | Actualiza ` total_distribuido ` usando su valor anterior y ` asignado `. |
| 50 | ` if gasto.cantidad_distribuciones == 0: ` | Ejecuta esta rama si se cumple ` gasto.cantidad_distribuciones == 0 `. |
| 52 | ` sin_distribucion += 1 ` | Actualiza ` sin_distribucion ` usando su valor anterior y ` 1 `. |
| 54 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 55 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 56 | ` f"[SIN DISTRIBUCIÓN] " ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 57 | ` f"Gasto #{gasto.id} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 58 | ` f"{gasto.concepto} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 59 | ` f"Bs {monto}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 63 | ` continue ` | Salta a la siguiente iteración. |
| 65 | ` if monto != asignado: ` | Ejecuta esta rama si se cumple ` monto != asignado `. |
| 67 | ` inconsistentes += 1 ` | Actualiza ` inconsistentes ` usando su valor anterior y ` 1 `. |
| 68 | ` diferencia = monto - asignado ` | Asigna ` monto - asignado ` a ` diferencia `. |
| 70 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 71 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 72 | ` f"[DIFERENCIA] " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 73 | ` f"Gasto #{gasto.id} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 74 | ` f"{gasto.concepto} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 75 | ` f"Original Bs {monto} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 76 | ` f"Distribuido Bs {asignado} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 77 | ` f"Diferencia Bs {diferencia}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 81 | ` continue ` | Salta a la siguiente iteración. |
| 83 | ` correctos += 1 ` | Actualiza ` correctos ` usando su valor anterior y ` 1 `. |
| 85 | ` destinos_invalidos = DistribucionGasto.objects.filter( ` | Asigna el resultado de ` DistribucionGasto.objects.filter(ganado__isnull=True, lote__isnull=True).count ` a ` destinos_invalidos `. |
| 86 | ` ganado__isnull=True, ` | Asigna o pasa ` True ` al nombre ` ganado__isnull `. |
| 87 | ` lote__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote__isnull `. |
| 88 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 90 | ` destinos_duplicados = DistribucionGasto.objects.filter( ` | Asigna el resultado de ` DistribucionGasto.objects.filter(ganado__isnull=False, lote__isnull=False).count ` a ` destinos_duplicados `. |
| 91 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 92 | ` lote__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote__isnull `. |
| 93 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 95 | ` importes_invalidos = DistribucionGasto.objects.filter( ` | Asigna el resultado de ` DistribucionGasto.objects.filter(monto_asignado__lte=0).count ` a ` importes_invalidos `. |
| 96 | ` monto_asignado__lte=0, ` | Asigna o pasa ` 0 ` al nombre ` monto_asignado__lte `. |
| 97 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 99 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 100 | ` self.stdout.write("-" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
| 101 | ` self.stdout.write("RESUMEN GENERAL") ` | Escribe el contenido indicado en el documento o flujo. |
| 102 | ` self.stdout.write("-" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
| 104 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 105 | ` f"Gastos registrados: {correctos + inconsistentes + sin_distribucion}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 108 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 109 | ` f"Gastos correctos: {correctos}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 112 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 113 | ` f"Gastos con diferencias: {inconsistentes}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 116 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 117 | ` f"Gastos sin distribución: {sin_distribucion}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 120 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 121 | ` f"Distribuciones sin destino: {destinos_invalidos}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 124 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 125 | ` f"Distribuciones con doble destino: {destinos_duplicados}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 128 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 129 | ` f"Distribuciones con importe inválido: {importes_invalidos}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 132 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 133 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 134 | ` f"Total gastos: Bs {total_gastos:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 137 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 138 | ` f"Total distribuido: Bs {total_distribuido:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 141 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 142 | ` f"Diferencia global: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` f"Bs {total_gastos - total_distribuido:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 144 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 146 | ` errores = ( ` | Asigna ` inconsistentes + sin_distribucion + destinos_invalidos + destinos_duplicados + importes_invalidos ` a ` errores `. |
| 147 | ` inconsistentes ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 148 | ` + sin_distribucion ` | Continúa la expresión con ` + sin_distribucion `. |
| 149 | ` + destinos_invalidos ` | Continúa la expresión con ` + destinos_invalidos `. |
| 150 | ` + destinos_duplicados ` | Continúa la expresión con ` + destinos_duplicados `. |
| 151 | ` + importes_invalidos ` | Continúa la expresión con ` + importes_invalidos `. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 146. |
| 154 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 155 | ` self.stdout.write("=" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
| 157 | ` if errores == 0: ` | Ejecuta esta rama si se cumple ` errores == 0 `. |
| 159 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 160 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 161 | ` "AUDITORÍA SATISFACTORIA: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 159. |
| 162 | ` "Los gastos y distribuciones son consistentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 159. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 166 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 168 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 169 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 170 | ` "AUDITORÍA CON OBSERVACIONES: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 171 | ` "Revisar las inconsistencias detectadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 175 | ` self.stdout.write("=" * 60) ` | Escribe el contenido indicado en el documento o flujo. |
