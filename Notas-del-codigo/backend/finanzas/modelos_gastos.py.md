# backend/finanzas/modelos_gastos.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/finanzas/modelos_gastos.py)

141 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.validators import MinValueValidator ` | Importa ` MinValueValidator ` desde ` django.core.validators `. |
| 5 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 6 | ` from django.db.models import Q ` | Importa ` Q ` desde ` django.db.models `. |
| 9 | ` # ========================================== ` | Comentario o separador visual del código. |
| 10 | ` # CATEGORÍAS DE GASTOS ` | Comentario que describe ` CATEGORÍAS DE GASTOS `. |
| 11 | ` # ========================================== ` | Comentario o separador visual del código. |
| 13 | ` class CategoriaGasto(models.Model): ` | Define la clase ` CategoriaGasto ` que hereda de ` models.Model `. |
| 15 | ` nombre = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombre `. |
| 16 | ` max_length=100, ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 17 | ` unique=True, ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 20 | ` descripcion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` descripcion `. |
| 21 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` activo = models.BooleanField( ` | Asigna el resultado de ` models.BooleanField ` a ` activo `. |
| 25 | ` default=True, ` | Asigna o pasa ` True ` al nombre ` default `. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 28 | ` class Meta: ` | Define la clase ` Meta `. |
| 29 | ` db_table = "categorias_gasto" ` | Asigna ` 'categorias_gasto' ` a ` db_table `. |
| 30 | ` ordering = ["nombre"] ` | Asigna ` ['nombre'] ` a ` ordering `. |
| 31 | ` verbose_name = "Categoría de gasto" ` | Asigna ` 'Categoría de gasto' ` a ` verbose_name `. |
| 32 | ` verbose_name_plural = "Categorías de gastos" ` | Asigna ` 'Categorías de gastos' ` a ` verbose_name_plural `. |
| 34 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 35 | ` return self.nombre ` | Devuelve ` self.nombre ` al llamador. |
| 38 | ` # ========================================== ` | Comentario o separador visual del código. |
| 39 | ` # GASTOS OPERATIVOS ` | Comentario que describe ` GASTOS OPERATIVOS `. |
| 40 | ` # ========================================== ` | Comentario o separador visual del código. |
| 42 | ` class GastoOperativo(models.Model): ` | Define la clase ` GastoOperativo ` que hereda de ` models.Model `. |
| 44 | ` categoria = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` categoria `. |
| 45 | ` "finanzas.CategoriaGasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 47 | ` related_name="gastos", ` | Asigna o pasa ` "gastos" ` al nombre ` related_name `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 50 | ` fecha_gasto = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_gasto `. |
| 52 | ` concepto = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` concepto `. |
| 53 | ` max_length=200, ` | Asigna o pasa ` 200 ` al nombre ` max_length `. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 56 | ` descripcion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` descripcion `. |
| 57 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` monto = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` monto `. |
| 61 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 62 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 63 | ` validators=[ ` | Asigna o pasa ` [ ` al nombre ` validators `. |
| 64 | ` MinValueValidator(Decimal("0.01")) ` | Invoca ` MinValueValidator ` con los argumentos indicados. |
| 65 | ` ], ` | Delimita la estructura de la instrucción de la línea 60. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 68 | ` fecha_registro = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_registro `. |
| 69 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` class Meta: ` | Define la clase ` Meta `. |
| 73 | ` db_table = "gastos_operativos" ` | Asigna ` 'gastos_operativos' ` a ` db_table `. |
| 74 | ` ordering = ["-fecha_gasto", "-id"] ` | Asigna ` ['-fecha_gasto', '-id'] ` a ` ordering `. |
| 76 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=Q(monto__gt=0), name='gasto_operativo_monto_positivo')] ` a ` constraints `. |
| 77 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 78 | ` condition=Q(monto__gt=0), ` | Asigna o pasa ` Q(monto__gt=0) ` al nombre ` condition `. |
| 79 | ` name="gasto_operativo_monto_positivo", ` | Asigna o pasa ` "gasto_operativo_monto_positivo" ` al nombre ` name `. |
| 80 | ` ), ` | Delimita la estructura de la instrucción de la línea 76. |
| 81 | ` ] ` | Delimita la estructura de la instrucción de la línea 76. |
| 83 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 84 | ` return f"{self.concepto} - Bs {self.monto}" ` | Devuelve ` f'{self.concepto} - Bs {self.monto}' ` al llamador. |
| 87 | ` # ========================================== ` | Comentario o separador visual del código. |
| 88 | ` # DISTRIBUCIÓN DE GASTOS ` | Comentario que describe ` DISTRIBUCIÓN DE GASTOS `. |
| 89 | ` # ========================================== ` | Comentario o separador visual del código. |
| 91 | ` class DistribucionGasto(models.Model): ` | Define la clase ` DistribucionGasto ` que hereda de ` models.Model `. |
| 93 | ` gasto = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` gasto `. |
| 94 | ` "finanzas.GastoOperativo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 96 | ` related_name="distribuciones", ` | Asigna o pasa ` "distribuciones" ` al nombre ` related_name `. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 99 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 100 | ` "ganado.Ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 102 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 103 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 104 | ` related_name="gastos_asignados", ` | Asigna o pasa ` "gastos_asignados" ` al nombre ` related_name `. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 107 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 108 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 110 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 111 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 112 | ` related_name="gastos_asignados", ` | Asigna o pasa ` "gastos_asignados" ` al nombre ` related_name `. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 115 | ` monto_asignado = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` monto_asignado `. |
| 116 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 117 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 118 | ` validators=[ ` | Asigna o pasa ` [ ` al nombre ` validators `. |
| 119 | ` MinValueValidator(Decimal("0.01")) ` | Invoca ` MinValueValidator ` con los argumentos indicados. |
| 120 | ` ], ` | Delimita la estructura de la instrucción de la línea 115. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 123 | ` class Meta: ` | Define la clase ` Meta `. |
| 124 | ` db_table = "distribuciones_gasto" ` | Asigna ` 'distribuciones_gasto' ` a ` db_table `. |
| 126 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=Q(ganado__isnull=False, lote__isnull=True) \| Q(ganado__isnull=True, lote__isnull=False), name='dist… ` a ` constraints `. |
| 127 | ` # Cada distribución pertenece a un ` | Comentario que describe ` Cada distribución pertenece a un `. |
| 128 | ` # animal O a un lote, nunca a ambos. ` | Comentario que describe ` animal O a un lote, nunca a ambos. `. |
| 129 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 130 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 131 | ` Q( ` | Invoca ` Q ` con los argumentos indicados. |
| 132 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 133 | ` lote__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote__isnull `. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 135 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 136 | ` Q( ` | Invoca ` Q ` con los argumentos indicados. |
| 137 | ` ganado__isnull=True, ` | Asigna o pasa ` True ` al nombre ` ganado__isnull `. |
| 138 | ` lote__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote__isnull `. |
| 139 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 140 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 141 | ` name="distribucion_gasto_destino_valido", ` | Asigna o pasa ` "distribucion_gasto_destino_valido" ` al nombre ` name `. |
| 142 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 144 | ` # No se permite un importe negativo o cero. ` | Comentario que describe ` No se permite un importe negativo o cero. `. |
| 145 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 146 | ` condition=Q(monto_asignado__gt=0), ` | Asigna o pasa ` Q(monto_asignado__gt=0) ` al nombre ` condition `. |
| 147 | ` name="distribucion_gasto_monto_positivo", ` | Asigna o pasa ` "distribucion_gasto_monto_positivo" ` al nombre ` name `. |
| 148 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 150 | ` # Evitar duplicar el mismo animal ` | Comentario que describe ` Evitar duplicar el mismo animal `. |
| 151 | ` # dentro de una distribución. ` | Comentario que describe ` dentro de una distribución. `. |
| 152 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 153 | ` fields=["gasto", "ganado"], ` | Asigna o pasa ` ["gasto", "ganado"] ` al nombre ` fields `. |
| 154 | ` condition=Q(ganado__isnull=False), ` | Asigna o pasa ` Q(ganado__isnull=False) ` al nombre ` condition `. |
| 155 | ` name="unique_gasto_por_animal", ` | Asigna o pasa ` "unique_gasto_por_animal" ` al nombre ` name `. |
| 156 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 158 | ` # Evitar duplicar el mismo lote ` | Comentario que describe ` Evitar duplicar el mismo lote `. |
| 159 | ` # dentro de una distribución. ` | Comentario que describe ` dentro de una distribución. `. |
| 160 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 161 | ` fields=["gasto", "lote"], ` | Asigna o pasa ` ["gasto", "lote"] ` al nombre ` fields `. |
| 162 | ` condition=Q(lote__isnull=False), ` | Asigna o pasa ` Q(lote__isnull=False) ` al nombre ` condition `. |
| 163 | ` name="unique_gasto_por_lote", ` | Asigna o pasa ` "unique_gasto_por_lote" ` al nombre ` name `. |
| 164 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 165 | ` ] ` | Delimita la estructura de la instrucción de la línea 126. |
| 167 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 168 | ` destino = ( ` | Asigna ` f'Animal #{self.ganado_id}' if self.ganado_id is not None else f'Lote #{self.lote_id}' ` a ` destino `. |
| 169 | ` f"Animal #{self.ganado_id}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 170 | ` if self.ganado_id is not None ` | Decide si ejecuta la rama según ` self.ganado_id is not None `. |
| 171 | ` else f"Lote #{self.lote_id}" ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 174 | ` return ( ` | Devuelve ` f'Gasto #{self.gasto_id} - {destino} - Bs {self.monto_asignado}' ` al llamador. |
| 175 | ` f"Gasto #{self.gasto_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` f"{destino} - Bs {self.monto_asignado}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
