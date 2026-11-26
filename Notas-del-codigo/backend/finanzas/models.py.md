# backend/finanzas/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/finanzas/models.py)

212 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.validators import MinValueValidator ` | Importa ` MinValueValidator ` desde ` django.core.validators `. |
| 5 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 8 | ` # ========================================== ` | Comentario o separador visual del código. |
| 9 | ` # PROVEEDORES DE GANADO ` | Comentario que describe ` PROVEEDORES DE GANADO `. |
| 10 | ` # ========================================== ` | Comentario o separador visual del código. |
| 12 | ` class ProveedorGanado(models.Model): ` | Define la clase ` ProveedorGanado ` que hereda de ` models.Model `. |
| 14 | ` nombre = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombre `. |
| 15 | ` max_length=160 ` | Asigna o pasa ` 160 ` al nombre ` max_length `. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 18 | ` numero_documento = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` numero_documento `. |
| 19 | ` max_length=40, ` | Asigna o pasa ` 40 ` al nombre ` max_length `. |
| 20 | ` unique=True, ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 21 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 22 | ` null=True ` | Asigna o pasa ` True ` al nombre ` null `. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 25 | ` telefono = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` telefono `. |
| 26 | ` max_length=30, ` | Asigna o pasa ` 30 ` al nombre ` max_length `. |
| 27 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` direccion = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` direccion `. |
| 31 | ` max_length=250, ` | Asigna o pasa ` 250 ` al nombre ` max_length `. |
| 32 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 35 | ` activo = models.BooleanField( ` | Asigna el resultado de ` models.BooleanField ` a ` activo `. |
| 36 | ` default=True ` | Asigna o pasa ` True ` al nombre ` default `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` class Meta: ` | Define la clase ` Meta `. |
| 40 | ` db_table = "proveedores_ganado" ` | Asigna ` 'proveedores_ganado' ` a ` db_table `. |
| 41 | ` ordering = ["nombre"] ` | Asigna ` ['nombre'] ` a ` ordering `. |
| 42 | ` verbose_name = "Proveedor de ganado" ` | Asigna ` 'Proveedor de ganado' ` a ` verbose_name `. |
| 43 | ` verbose_name_plural = "Proveedores de ganado" ` | Asigna ` 'Proveedores de ganado' ` a ` verbose_name_plural `. |
| 45 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 46 | ` return self.nombre ` | Devuelve ` self.nombre ` al llamador. |
| 49 | ` # ========================================== ` | Comentario o separador visual del código. |
| 50 | ` # COMPRAS DE GANADO ` | Comentario que describe ` COMPRAS DE GANADO `. |
| 51 | ` # ========================================== ` | Comentario o separador visual del código. |
| 53 | ` class CompraGanado(models.Model): ` | Define la clase ` CompraGanado ` que hereda de ` models.Model `. |
| 55 | ` proveedor = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` proveedor `. |
| 56 | ` ProveedorGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 58 | ` related_name="compras" ` | Asigna o pasa ` "compras" ` al nombre ` related_name `. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 61 | ` fecha_compra = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_compra `. |
| 63 | ` observaciones = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observaciones `. |
| 64 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` fecha_registro = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_registro `. |
| 68 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` class Meta: ` | Define la clase ` Meta `. |
| 72 | ` db_table = "compras_ganado" ` | Asigna ` 'compras_ganado' ` a ` db_table `. |
| 73 | ` ordering = ["-fecha_compra", "-id"] ` | Asigna ` ['-fecha_compra', '-id'] ` a ` ordering `. |
| 74 | ` verbose_name = "Compra de ganado" ` | Asigna ` 'Compra de ganado' ` a ` verbose_name `. |
| 75 | ` verbose_name_plural = "Compras de ganado" ` | Asigna ` 'Compras de ganado' ` a ` verbose_name_plural `. |
| 77 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 78 | ` return f"Compra #{self.pk}" ` | Devuelve ` f'Compra #{self.pk}' ` al llamador. |
| 81 | ` # ========================================== ` | Comentario o separador visual del código. |
| 82 | ` # DETALLES DE COMPRA ` | Comentario que describe ` DETALLES DE COMPRA `. |
| 83 | ` # ========================================== ` | Comentario o separador visual del código. |
| 85 | ` class DetalleCompraGanado(models.Model): ` | Define la clase ` DetalleCompraGanado ` que hereda de ` models.Model `. |
| 87 | ` compra = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` compra `. |
| 88 | ` CompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 90 | ` related_name="detalles" ` | Asigna o pasa ` "detalles" ` al nombre ` related_name `. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 93 | ` # Un animal tiene una sola adquisición ` | Comentario que describe ` Un animal tiene una sola adquisición `. |
| 94 | ` # registrada en esta primera versión. ` | Comentario que describe ` registrada en esta primera versión. `. |
| 95 | ` ganado = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` ganado `. |
| 96 | ` "ganado.Ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 98 | ` related_name="detalle_adquisicion" ` | Asigna o pasa ` "detalle_adquisicion" ` al nombre ` related_name `. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 101 | ` precio_compra = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` precio_compra `. |
| 102 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 103 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 104 | ` validators=[ ` | Asigna o pasa ` [ ` al nombre ` validators `. |
| 105 | ` MinValueValidator(Decimal("0.00")) ` | Invoca ` MinValueValidator ` con los argumentos indicados. |
| 106 | ` ] ` | Delimita la estructura de la instrucción de la línea 101. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 109 | ` class Meta: ` | Define la clase ` Meta `. |
| 110 | ` db_table = "detalles_compra_ganado" ` | Asigna ` 'detalles_compra_ganado' ` a ` db_table `. |
| 112 | ` verbose_name = "Detalle de compra" ` | Asigna ` 'Detalle de compra' ` a ` verbose_name `. |
| 113 | ` verbose_name_plural = "Detalles de compra" ` | Asigna ` 'Detalles de compra' ` a ` verbose_name_plural `. |
| 115 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(precio_compra__gte=0), name='precio_compra_ganado_no_negativo')] ` a ` constraints `. |
| 116 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 117 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 118 | ` precio_compra__gte=0 ` | Asigna o pasa ` 0 ` al nombre ` precio_compra__gte `. |
| 119 | ` ), ` | Delimita la estructura de la instrucción de la línea 115. |
| 120 | ` name="precio_compra_ganado_no_negativo" ` | Asigna o pasa ` "precio_compra_ganado_no_negativo" ` al nombre ` name `. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 122 | ` ] ` | Delimita la estructura de la instrucción de la línea 115. |
| 124 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 125 | ` return ( ` | Devuelve ` f'Animal #{self.ganado_id} - Bs {self.precio_compra}' ` al llamador. |
| 126 | ` f"Animal #{self.ganado_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` f"Bs {self.precio_compra}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 129 | ` # Modelos de gastos operativos ` | Comentario que describe ` Modelos de gastos operativos `. |
| 130 | ` from .modelos_gastos import ( ` | Importa ` CategoriaGasto, GastoOperativo, DistribucionGasto ` desde ` .modelos_gastos `. |
| 131 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 133 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 136 | ` # ================================================== ` | Comentario o separador visual del código. |
| 137 | ` # BOVIMEC-V2 \| INGRESOS ADICIONALES POR LOTE ` | Comentario que describe ` BOVIMEC-V2 \| INGRESOS ADICIONALES POR LOTE `. |
| 138 | ` # No incluye ventas de ganado ni sus cobros. ` | Comentario que describe ` No incluye ventas de ganado ni sus cobros. `. |
| 139 | ` # ================================================== ` | Comentario o separador visual del código. |
| 141 | ` from decimal import Decimal, ROUND_HALF_UP ` | Importa ` Decimal, ROUND_HALF_UP ` desde ` decimal `. |
| 142 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 143 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 146 | ` class IngresoAdicionalLote(models.Model): ` | Define la clase ` IngresoAdicionalLote ` que hereda de ` models.Model `. |
| 148 | ` class Categoria(models.TextChoices): ` | Define la clase ` Categoria ` que hereda de ` models.TextChoices `. |
| 149 | ` SUBPRODUCTOS = "SUBPRODUCTOS", "Subproductos" ` | Asigna ` ('SUBPRODUCTOS', 'Subproductos') ` a ` SUBPRODUCTOS `. |
| 150 | ` OTROS = "OTROS", "Otros ingresos" ` | Asigna ` ('OTROS', 'Otros ingresos') ` a ` OTROS `. |
| 152 | ` class Unidad(models.TextChoices): ` | Define la clase ` Unidad ` que hereda de ` models.TextChoices `. |
| 153 | ` KG = "KG", "Kilogramos" ` | Asigna ` ('KG', 'Kilogramos') ` a ` KG `. |
| 154 | ` LB = "LB", "Libras" ` | Asigna ` ('LB', 'Libras') ` a ` LB `. |
| 155 | ` UNIDAD = "UNIDAD", "Unidad" ` | Asigna ` ('UNIDAD', 'Unidad') ` a ` UNIDAD `. |
| 157 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 158 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 160 | ` related_name="ingresos_adicionales", ` | Asigna o pasa ` "ingresos_adicionales" ` al nombre ` related_name `. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 163 | ` categoria = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` categoria `. |
| 164 | ` max_length=16, ` | Asigna o pasa ` 16 ` al nombre ` max_length `. |
| 165 | ` choices=Categoria.choices, ` | Asigna o pasa ` Categoria.choices ` al nombre ` choices `. |
| 166 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 168 | ` concepto = models.CharField(max_length=160) ` | Asigna ` models.CharField(max_length=160) ` a ` concepto `. |
| 170 | ` cantidad = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` cantidad `. |
| 171 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 172 | ` decimal_places=3, ` | Asigna o pasa ` 3 ` al nombre ` decimal_places `. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 175 | ` unidad = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` unidad `. |
| 176 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 177 | ` choices=Unidad.choices, ` | Asigna o pasa ` Unidad.choices ` al nombre ` choices `. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 180 | ` precio_unitario = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` precio_unitario `. |
| 181 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 182 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 180. |
| 185 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 187 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 188 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 189 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 192 | ` fecha_registro = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_registro `. |
| 193 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` class Meta: ` | Define la clase ` Meta `. |
| 197 | ` db_table = "ingresos_adicionales_lote" ` | Asigna ` 'ingresos_adicionales_lote' ` a ` db_table `. |
| 199 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 201 | ` indexes = [ ` | Asigna ` [models.Index(fields=['lote', 'fecha'], name='idx_ing_extra_lote_fecha')] ` a ` indexes `. |
| 202 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 203 | ` fields=["lote", "fecha"], ` | Asigna o pasa ` ["lote", "fecha"] ` al nombre ` fields `. |
| 204 | ` name="idx_ing_extra_lote_fecha", ` | Asigna o pasa ` "idx_ing_extra_lote_fecha" ` al nombre ` name `. |
| 205 | ` ), ` | Delimita la estructura de la instrucción de la línea 201. |
| 206 | ` ] ` | Delimita la estructura de la instrucción de la línea 201. |
| 208 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad__gt=0), name='ing_extra_cantidad_positiva'), models.CheckConstraint(condition=mode… ` a ` constraints `. |
| 209 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 210 | ` condition=models.Q(cantidad__gt=0), ` | Asigna o pasa ` models.Q(cantidad__gt=0) ` al nombre ` condition `. |
| 211 | ` name="ing_extra_cantidad_positiva", ` | Asigna o pasa ` "ing_extra_cantidad_positiva" ` al nombre ` name `. |
| 212 | ` ), ` | Delimita la estructura de la instrucción de la línea 208. |
| 213 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 214 | ` condition=models.Q(precio_unitario__gt=0), ` | Asigna o pasa ` models.Q(precio_unitario__gt=0) ` al nombre ` condition `. |
| 215 | ` name="ing_extra_precio_positivo", ` | Asigna o pasa ` "ing_extra_precio_positivo" ` al nombre ` name `. |
| 216 | ` ), ` | Delimita la estructura de la instrucción de la línea 208. |
| 217 | ` ] ` | Delimita la estructura de la instrucción de la línea 208. |
| 219 | ` @property ` | Aplica ` property ` como decorador a ` total `. |
| 220 | ` def total(self): ` | Define la función ` total ` con los parámetros ` self `. |
| 221 | ` return ( ` | Devuelve el resultado de ` (self.cantidad * self.precio_unitario).quantize ` al llamador. |
| 222 | ` self.cantidad * self.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 223 | ` ).quantize( ` | Invoca ` .quantize ` con los argumentos indicados. |
| 224 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 225 | ` rounding=ROUND_HALF_UP, ` | Asigna o pasa ` ROUND_HALF_UP ` al nombre ` rounding `. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 228 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 229 | ` super().clean() ` | Invoca ` super().clean ` con los argumentos indicados. |
| 231 | ` if ( ` | Ejecuta esta rama si se cumple ` self.categoria == self.Categoria.SUBPRODUCTOS and self.unidad not in (self.Unidad.KG, self.Unidad.LB) `. |
| 232 | ` self.categoria == self.Categoria.SUBPRODUCTOS ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 233 | ` and self.unidad not in ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 234 | ` self.Unidad.KG, ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 235 | ` self.Unidad.LB, ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 231. |
| 237 | ` ): ` | Delimita la estructura de la instrucción de la línea 231. |
| 238 | ` raise ValidationError({ ` | Lanza la excepción el resultado de ` ValidationError `. |
| 239 | ` "unidad": ( ` | Especifica el valor o tipo de ` unidad ` mediante ` ( `. |
| 240 | ` "Los subproductos se registran " ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 241 | ` "en kilogramos o libras." ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 238. |
| 243 | ` }) ` | Delimita la estructura de la instrucción de la línea 238. |
| 245 | ` if self.categoria == self.Categoria.OTROS: ` | Ejecuta esta rama si se cumple ` self.categoria == self.Categoria.OTROS `. |
| 246 | ` if self.unidad != self.Unidad.UNIDAD: ` | Ejecuta esta rama si se cumple ` self.unidad != self.Unidad.UNIDAD `. |
| 247 | ` raise ValidationError({ ` | Lanza la excepción el resultado de ` ValidationError `. |
| 248 | ` "unidad": ( ` | Especifica el valor o tipo de ` unidad ` mediante ` ( `. |
| 249 | ` "Otros ingresos deben usar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 247. |
| 250 | ` "la unidad UNIDAD." ` | Aporta un valor o parte de la instrucción iniciada en la línea 247. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 247. |
| 252 | ` }) ` | Delimita la estructura de la instrucción de la línea 247. |
| 254 | ` if self.cantidad != Decimal("1"): ` | Ejecuta esta rama si se cumple ` self.cantidad != Decimal('1') `. |
| 255 | ` raise ValidationError({ ` | Lanza la excepción el resultado de ` ValidationError `. |
| 256 | ` "cantidad": ( ` | Especifica el valor o tipo de ` cantidad ` mediante ` ( `. |
| 257 | ` "Para Otros ingresos se guarda " ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 258 | ` "el importe total con cantidad 1." ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 259 | ` ) ` | Delimita la estructura de la instrucción de la línea 255. |
| 260 | ` }) ` | Delimita la estructura de la instrucción de la línea 255. |
| 262 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 263 | ` return ( ` | Devuelve ` f'{self.lote_id} - {self.concepto} - Bs {self.total}' ` al llamador. |
| 264 | ` f"{self.lote_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 263. |
| 265 | ` f"{self.concepto} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 263. |
| 266 | ` f"Bs {self.total}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 263. |
| 267 | ` ) ` | Delimita la estructura de la instrucción de la línea 263. |
| 268 | ` from finanzas.models_compra_cabezas_v2 import CompraCabezasLote ` | Importa ` CompraCabezasLote ` desde ` finanzas.models_compra_cabezas_v2 `. |
