# backend/finanzas/models_compra_cabezas_v2.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/finanzas/models_compra_cabezas_v2.py)

101 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 6 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 9 | ` class CompraCabezasLote(models.Model): ` | Define la clase ` CompraCabezasLote ` que hereda de ` models.Model `. |
| 10 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 11 | ` Compra colectiva de ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 13 | ` No requiere crear una ficha individual ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 14 | ` para cada bovino. ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 16 | ` gasto_origen permite reclasificar un gasto ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 17 | ` histórico sin borrarlo ni duplicarlo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 18 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 20 | ` TIPO_INICIAL = "INICIAL" ` | Asigna ` 'INICIAL' ` a ` TIPO_INICIAL `. |
| 21 | ` TIPO_ADICIONAL = "ADICIONAL" ` | Asigna ` 'ADICIONAL' ` a ` TIPO_ADICIONAL `. |
| 23 | ` TIPO_CHOICES = [ ` | Asigna ` [(TIPO_INICIAL, 'Compra inicial'), (TIPO_ADICIONAL, 'Compra adicional')] ` a ` TIPO_CHOICES `. |
| 24 | ` (TIPO_INICIAL, "Compra inicial"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` (TIPO_ADICIONAL, "Compra adicional"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` ] ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` tipo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo `. |
| 29 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 30 | ` choices=TIPO_CHOICES, ` | Asigna o pasa ` TIPO_CHOICES ` al nombre ` choices `. |
| 31 | ` default=TIPO_INICIAL, ` | Asigna o pasa ` TIPO_INICIAL ` al nombre ` default `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 34 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 35 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 37 | ` related_name="compras_cabezas", ` | Asigna o pasa ` "compras_cabezas" ` al nombre ` related_name `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 40 | ` proveedor = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` proveedor `. |
| 41 | ` "finanzas.ProveedorGanado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 43 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 44 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 45 | ` related_name="compras_colectivas", ` | Asigna o pasa ` "compras_colectivas" ` al nombre ` related_name `. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 48 | ` gasto_origen = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` gasto_origen `. |
| 49 | ` "finanzas.GastoOperativo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 51 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 52 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 53 | ` related_name="compra_colectiva_reclasificada", ` | Asigna o pasa ` "compra_colectiva_reclasificada" ` al nombre ` related_name `. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 56 | ` fecha_compra = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_compra `. |
| 58 | ` cantidad = models.PositiveIntegerField() ` | Asigna ` models.PositiveIntegerField() ` a ` cantidad `. |
| 60 | ` precio_unitario = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` precio_unitario `. |
| 61 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 62 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 65 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 66 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 67 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 65. |
| 70 | ` class Meta: ` | Define la clase ` Meta `. |
| 71 | ` db_table = "compras_cabezas_lote" ` | Asigna ` 'compras_cabezas_lote' ` a ` db_table `. |
| 73 | ` ordering = [ ` | Asigna ` ['-fecha_compra', '-id'] ` a ` ordering `. |
| 74 | ` "-fecha_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 76 | ` ] ` | Delimita la estructura de la instrucción de la línea 73. |
| 78 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad__gt=0), name='compra_cabezas_cantidad_positiva'), models.CheckConstraint(condition… ` a ` constraints `. |
| 79 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 80 | ` condition=models.Q(cantidad__gt=0), ` | Asigna o pasa ` models.Q(cantidad__gt=0) ` al nombre ` condition `. |
| 81 | ` name="compra_cabezas_cantidad_positiva", ` | Asigna o pasa ` "compra_cabezas_cantidad_positiva" ` al nombre ` name `. |
| 82 | ` ), ` | Delimita la estructura de la instrucción de la línea 78. |
| 83 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 84 | ` condition=models.Q(precio_unitario__gt=0), ` | Asigna o pasa ` models.Q(precio_unitario__gt=0) ` al nombre ` condition `. |
| 85 | ` name="compra_cabezas_precio_positivo", ` | Asigna o pasa ` "compra_cabezas_precio_positivo" ` al nombre ` name `. |
| 86 | ` ), ` | Delimita la estructura de la instrucción de la línea 78. |
| 87 | ` ] ` | Delimita la estructura de la instrucción de la línea 78. |
| 89 | ` @property ` | Aplica ` property ` como decorador a ` total `. |
| 90 | ` def total(self): ` | Define la función ` total ` con los parámetros ` self `. |
| 91 | ` return self.cantidad * self.precio_unitario ` | Devuelve ` self.cantidad * self.precio_unitario ` al llamador. |
| 93 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 94 | ` super().clean() ` | Invoca ` super().clean ` con los argumentos indicados. |
| 96 | ` if not self.gasto_origen_id or not self.lote_id: ` | Ejecuta esta rama si se cumple ` not self.gasto_origen_id or not self.lote_id `. |
| 97 | ` return ` | Termina la función sin devolver un valor explícito. |
| 99 | ` from finanzas.models import DistribucionGasto ` | Importa ` DistribucionGasto ` desde ` finanzas.models `. |
| 101 | ` asignado = ( ` | Asigna ` DistribucionGasto.objects.filter(gasto_id=self.gasto_origen_id, lote_id=self.lote_id).aggregate(total=Sum('monto_asignado'))['total'] … ` a ` asignado `. |
| 102 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 104 | ` gasto_id=self.gasto_origen_id, ` | Asigna o pasa ` self.gasto_origen_id ` al nombre ` gasto_id `. |
| 105 | ` lote_id=self.lote_id, ` | Asigna o pasa ` self.lote_id ` al nombre ` lote_id `. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 107 | ` .aggregate( ` | Calcula un resumen agregado de los registros. |
| 108 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 109 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 110 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 113 | ` if asignado != self.total: ` | Ejecuta esta rama si se cumple ` asignado != self.total `. |
| 114 | ` raise ValidationError({ ` | Lanza la excepción el resultado de ` ValidationError `. |
| 115 | ` "gasto_origen": ( ` | Especifica el valor o tipo de ` gasto_origen ` mediante ` ( `. |
| 116 | ` "El gasto original debe estar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` "asignado a este lote por el " ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 118 | ` "mismo importe de la compra." ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 120 | ` }) ` | Delimita la estructura de la instrucción de la línea 114. |
| 122 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 123 | ` return ( ` | Devuelve ` f'Compra colectiva {self.pk} - Lote {self.lote_id}: {self.cantidad} cabezas' ` al llamador. |
| 124 | ` f"Compra colectiva {self.pk} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 125 | ` f"Lote {self.lote_id}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 126 | ` f"{self.cantidad} cabezas" ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
