# backend/ganado/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/ganado/models.py)

721 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 2 | ` from django.conf import settings ` | Importa ` settings ` desde ` django.conf `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.conf import settings ` | Importa ` settings ` desde ` django.conf `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.core.validators import MinValueValidator ` | Importa ` MinValueValidator ` desde ` django.core.validators `. |
| 8 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 10 | ` # MODELO RAZA ` | Comentario que describe ` MODELO RAZA `. |
| 11 | ` class Raza(models.Model): ` | Define la clase ` Raza ` que hereda de ` models.Model `. |
| 13 | ` nombre = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombre `. |
| 14 | ` max_length=100, ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 15 | ` unique=True ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 18 | ` descripcion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` descripcion `. |
| 19 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 22 | ` activo = models.BooleanField( ` | Asigna el resultado de ` models.BooleanField ` a ` activo `. |
| 23 | ` default=True ` | Asigna o pasa ` True ` al nombre ` default `. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 26 | ` class Meta: ` | Define la clase ` Meta `. |
| 27 | ` db_table = 'razas' ` | Asigna ` 'razas' ` a ` db_table `. |
| 28 | ` verbose_name = 'Raza' ` | Asigna ` 'Raza' ` a ` verbose_name `. |
| 29 | ` verbose_name_plural = 'Razas' ` | Asigna ` 'Razas' ` a ` verbose_name_plural `. |
| 30 | ` ordering = ['nombre'] ` | Asigna ` ['nombre'] ` a ` ordering `. |
| 32 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 33 | ` return self.nombre ` | Devuelve ` self.nombre ` al llamador. |
| 36 | ` # MODELO LOTE ` | Comentario que describe ` MODELO LOTE `. |
| 37 | ` class Lote(models.Model): ` | Define la clase ` Lote ` que hereda de ` models.Model `. |
| 39 | ` ESTADOS = [ ` | Asigna ` [('ACTIVO', 'Activo'), ('INACTIVO', 'Inactivo')] ` a ` ESTADOS `. |
| 40 | ` ('ACTIVO', 'Activo'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` ('INACTIVO', 'Inactivo'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 42 | ` ] ` | Delimita la estructura de la instrucción de la línea 39. |
| 44 | ` codigo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` codigo `. |
| 45 | ` max_length=30, ` | Asigna o pasa ` 30 ` al nombre ` max_length `. |
| 46 | ` unique=True ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 49 | ` nombre = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombre `. |
| 50 | ` max_length=100 ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 53 | ` descripcion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` descripcion `. |
| 54 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 57 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 58 | ` max_length=15, ` | Asigna o pasa ` 15 ` al nombre ` max_length `. |
| 59 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 60 | ` default='ACTIVO' ` | Asigna o pasa ` 'ACTIVO' ` al nombre ` default `. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 63 | ` fecha_creacion = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_creacion `. |
| 64 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 66 | ` archivado_en = models.DateTimeField(null=True, blank=True) ` | Asigna ` models.DateTimeField(null=True, blank=True) ` a ` archivado_en `. |
| 68 | ` # Cantidad física declarada al iniciar el lote. ` | Comentario que describe ` Cantidad física declarada al iniciar el lote. `. |
| 69 | ` # No representa fichas individuales de Ganado. ` | Comentario que describe ` No representa fichas individuales de Ganado. `. |
| 70 | ` cantidad_inicial = models.PositiveIntegerField( ` | Asigna el resultado de ` models.PositiveIntegerField ` a ` cantidad_inicial `. |
| 71 | ` default=0, ` | Asigna o pasa ` 0 ` al nombre ` default `. |
| 72 | ` verbose_name="Cantidad inicial de bovinos", ` | Asigna o pasa ` "Cantidad inicial de bovinos" ` al nombre ` verbose_name `. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 74 | ` machos_iniciales = models.PositiveIntegerField(default=0) ` | Asigna ` models.PositiveIntegerField(default=0) ` a ` machos_iniciales `. |
| 75 | ` hembras_iniciales = models.PositiveIntegerField(default=0) ` | Asigna ` models.PositiveIntegerField(default=0) ` a ` hembras_iniciales `. |
| 77 | ` # Fecha declarada de inicio del lote. ` | Comentario que describe ` Fecha declarada de inicio del lote. `. |
| 78 | ` fecha_inicio = models.DateField( ` | Asigna el resultado de ` models.DateField ` a ` fecha_inicio `. |
| 79 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 80 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 81 | ` verbose_name="Fecha de inicio", ` | Asigna o pasa ` "Fecha de inicio" ` al nombre ` verbose_name `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 78. |
| 84 | ` class Meta: ` | Define la clase ` Meta `. |
| 85 | ` db_table = 'lotes' ` | Asigna ` 'lotes' ` a ` db_table `. |
| 86 | ` verbose_name = 'Lote' ` | Asigna ` 'Lote' ` a ` verbose_name `. |
| 87 | ` verbose_name_plural = 'Lotes' ` | Asigna ` 'Lotes' ` a ` verbose_name_plural `. |
| 88 | ` ordering = ['codigo'] ` | Asigna ` ['codigo'] ` a ` ordering `. |
| 89 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad_inicial__gte=models.F('machos_iniciales') + models.F('hembras_iniciales')), name='… ` a ` constraints `. |
| 90 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 91 | ` condition=models.Q(cantidad_inicial__gte=( ` | Asigna o pasa ` models.Q(cantidad_inicial__gte=( ` al nombre ` condition `. |
| 92 | ` models.F("machos_iniciales") + models.F("hembras_iniciales") ` | Invoca ` models.F ` con los argumentos indicados. |
| 93 | ` )), ` | Delimita la estructura de la instrucción de la línea 89. |
| 94 | ` name="lote_sexo_inicial_dentro_del_total", ` | Asigna o pasa ` "lote_sexo_inicial_dentro_del_total" ` al nombre ` name `. |
| 95 | ` violation_error_message=( ` | Asigna o pasa ` ( ` al nombre ` violation_error_message `. |
| 96 | ` "La suma de machos y hembras no puede superar la cantidad inicial del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 97 | ` ), ` | Delimita la estructura de la instrucción de la línea 89. |
| 98 | ` ), ` | Delimita la estructura de la instrucción de la línea 89. |
| 99 | ` ] ` | Delimita la estructura de la instrucción de la línea 89. |
| 101 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 102 | ` return f"{self.codigo} - {self.nombre}" ` | Devuelve ` f'{self.codigo} - {self.nombre}' ` al llamador. |
| 104 | ` def validar_disponible(self): ` | Define la función ` validar_disponible ` con los parámetros ` self `. |
| 105 | ` if self.archivado_en is not None: ` | Ejecuta esta rama si se cumple ` self.archivado_en is not None `. |
| 106 | ` raise ValidationError("El lote no está disponible para registrar operaciones.") ` | Lanza la excepción ` ValidationError('El lote no está disponible para registrar operaciones.') `. |
| 107 | ` # MODELO GANADO ` | Comentario que describe ` MODELO GANADO `. |
| 108 | ` class Ganado(models.Model): ` | Define la clase ` Ganado ` que hereda de ` models.Model `. |
| 110 | ` SEXOS = [ ` | Asigna ` [('MACHO', 'Macho'), ('HEMBRA', 'Hembra')] ` a ` SEXOS `. |
| 111 | ` ('MACHO', 'Macho'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` ('HEMBRA', 'Hembra'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 113 | ` ] ` | Delimita la estructura de la instrucción de la línea 110. |
| 115 | ` ESTADOS = [ ` | Asigna ` [('DISPONIBLE', 'Disponible'), ('RESERVADO', 'Reservado'), ('VENDIDO', 'Vendido'), ('NO_DISPONIBLE', 'No disponible')] ` a ` ESTADOS `. |
| 116 | ` ('DISPONIBLE', 'Disponible'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` ('RESERVADO', 'Reservado'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 118 | ` ('VENDIDO', 'Vendido'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 119 | ` ('NO_DISPONIBLE', 'No disponible'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 120 | ` ] ` | Delimita la estructura de la instrucción de la línea 115. |
| 122 | ` codigo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` codigo `. |
| 123 | ` max_length=30, ` | Asigna o pasa ` 30 ` al nombre ` max_length `. |
| 124 | ` unique=True ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 125 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 127 | ` nombre_identificador = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombre_identificador `. |
| 128 | ` max_length=100 ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 131 | ` raza = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` raza `. |
| 132 | ` Raza, ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 134 | ` related_name='animales' ` | Asigna o pasa ` 'animales' ` al nombre ` related_name `. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 137 | ` sexo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` sexo `. |
| 138 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 139 | ` choices=SEXOS ` | Asigna o pasa ` SEXOS ` al nombre ` choices `. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 142 | ` fecha_nacimiento = models.DateField( ` | Asigna el resultado de ` models.DateField ` a ` fecha_nacimiento `. |
| 143 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 144 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` precio = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` precio `. |
| 148 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 149 | ` decimal_places=2 ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 152 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 153 | ` max_length=20, ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 154 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 155 | ` default='DISPONIBLE' ` | Asigna o pasa ` 'DISPONIBLE' ` al nombre ` default `. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 158 | ` publicado = models.BooleanField( ` | Asigna el resultado de ` models.BooleanField ` a ` publicado `. |
| 159 | ` default=False ` | Asigna o pasa ` False ` al nombre ` default `. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 162 | ` lote_actual = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote_actual `. |
| 163 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 165 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 166 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 167 | ` related_name='animales' ` | Asigna o pasa ` 'animales' ` al nombre ` related_name `. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 170 | ` fecha_registro = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_registro `. |
| 171 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 174 | ` class Meta: ` | Define la clase ` Meta `. |
| 175 | ` db_table = 'ganado' ` | Asigna ` 'ganado' ` a ` db_table `. |
| 176 | ` verbose_name = 'Ganado' ` | Asigna ` 'Ganado' ` a ` verbose_name `. |
| 177 | ` verbose_name_plural = 'Ganado' ` | Asigna ` 'Ganado' ` a ` verbose_name_plural `. |
| 178 | ` ordering = ['codigo'] ` | Asigna ` ['codigo'] ` a ` ordering `. |
| 179 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(precio__gte=0), name='ganado_precio_no_negativo')] ` a ` constraints `. |
| 180 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 181 | ` condition=models.Q(precio__gte=0), ` | Asigna o pasa ` models.Q(precio__gte=0) ` al nombre ` condition `. |
| 182 | ` name='ganado_precio_no_negativo' ` | Asigna o pasa ` 'ganado_precio_no_negativo' ` al nombre ` name `. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` ] ` | Delimita la estructura de la instrucción de la línea 179. |
| 186 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 187 | ` return f"{self.codigo} - {self.nombre_identificador}" ` | Devuelve ` f'{self.codigo} - {self.nombre_identificador}' ` al llamador. |
| 188 | ` # MODELO PESAJE ` | Comentario que describe ` MODELO PESAJE `. |
| 189 | ` class Pesaje(models.Model): ` | Define la clase ` Pesaje ` que hereda de ` models.Model `. |
| 191 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 192 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 193 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 194 | ` related_name='pesajes' ` | Asigna o pasa ` 'pesajes' ` al nombre ` related_name `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 197 | ` peso = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` peso `. |
| 198 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 199 | ` decimal_places=2 ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 202 | ` fecha_pesaje = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_pesaje `. |
| 204 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 205 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 208 | ` class Meta: ` | Define la clase ` Meta `. |
| 209 | ` db_table = 'pesajes' ` | Asigna ` 'pesajes' ` a ` db_table `. |
| 210 | ` verbose_name = 'Pesaje' ` | Asigna ` 'Pesaje' ` a ` verbose_name `. |
| 211 | ` verbose_name_plural = 'Pesajes' ` | Asigna ` 'Pesajes' ` a ` verbose_name_plural `. |
| 212 | ` ordering = ['-fecha_pesaje', '-id'] ` | Asigna ` ['-fecha_pesaje', '-id'] ` a ` ordering `. |
| 213 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(peso__gt=0), name='pesaje_peso_positivo')] ` a ` constraints `. |
| 214 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 215 | ` condition=models.Q(peso__gt=0), ` | Asigna o pasa ` models.Q(peso__gt=0) ` al nombre ` condition `. |
| 216 | ` name='pesaje_peso_positivo' ` | Asigna o pasa ` 'pesaje_peso_positivo' ` al nombre ` name `. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 218 | ` ] ` | Delimita la estructura de la instrucción de la línea 213. |
| 220 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 221 | ` return f"{self.ganado.codigo} - {self.peso} kg" ` | Devuelve ` f'{self.ganado.codigo} - {self.peso} kg' ` al llamador. |
| 222 | ` # MODELO MOVIMIENTO DE LOTE ` | Comentario que describe ` MODELO MOVIMIENTO DE LOTE `. |
| 223 | ` class MovimientoLote(models.Model): ` | Define la clase ` MovimientoLote ` que hereda de ` models.Model `. |
| 225 | ` TIPOS_MOVIMIENTO = [ ` | Asigna ` [('INGRESO', 'Ingreso'), ('TRASLADO', 'Traslado'), ('SALIDA', 'Salida')] ` a ` TIPOS_MOVIMIENTO `. |
| 226 | ` ('INGRESO', 'Ingreso'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 227 | ` ('TRASLADO', 'Traslado'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 228 | ` ('SALIDA', 'Salida'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 229 | ` ] ` | Delimita la estructura de la instrucción de la línea 225. |
| 231 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 232 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 231. |
| 233 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 234 | ` related_name='movimientos_lote' ` | Asigna o pasa ` 'movimientos_lote' ` al nombre ` related_name `. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 231. |
| 237 | ` lote_origen = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote_origen `. |
| 238 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 239 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 240 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 241 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 242 | ` related_name='movimientos_salida' ` | Asigna o pasa ` 'movimientos_salida' ` al nombre ` related_name `. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 245 | ` lote_destino = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote_destino `. |
| 246 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 247 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 248 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 249 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 250 | ` related_name='movimientos_entrada' ` | Asigna o pasa ` 'movimientos_entrada' ` al nombre ` related_name `. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 253 | ` tipo_movimiento = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo_movimiento `. |
| 254 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 255 | ` choices=TIPOS_MOVIMIENTO ` | Asigna o pasa ` TIPOS_MOVIMIENTO ` al nombre ` choices `. |
| 256 | ` ) ` | Delimita la estructura de la instrucción de la línea 253. |
| 258 | ` fecha_movimiento = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_movimiento `. |
| 259 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 258. |
| 262 | ` motivo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` motivo `. |
| 263 | ` max_length=255, ` | Asigna o pasa ` 255 ` al nombre ` max_length `. |
| 264 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 265 | ` ) ` | Delimita la estructura de la instrucción de la línea 262. |
| 267 | ` usuario = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` usuario `. |
| 268 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 269 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 270 | ` related_name='movimientos_ganado' ` | Asigna o pasa ` 'movimientos_ganado' ` al nombre ` related_name `. |
| 271 | ` ) ` | Delimita la estructura de la instrucción de la línea 267. |
| 272 | ` class Meta: ` | Define la clase ` Meta `. |
| 273 | ` db_table = 'movimientos_lote' ` | Asigna ` 'movimientos_lote' ` a ` db_table `. |
| 274 | ` verbose_name = 'Movimiento de lote' ` | Asigna ` 'Movimiento de lote' ` a ` verbose_name `. |
| 275 | ` verbose_name_plural = 'Movimientos de lotes' ` | Asigna ` 'Movimientos de lotes' ` a ` verbose_name_plural `. |
| 276 | ` ordering = ['-fecha_movimiento', '-id'] ` | Asigna ` ['-fecha_movimiento', '-id'] ` a ` ordering `. |
| 277 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(tipo_movimiento='INGRESO', lote_origen__isnull=True, lote_destino__isnull=False) \| models.… ` a ` constraints `. |
| 278 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 279 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 280 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 281 | ` tipo_movimiento='INGRESO', ` | Asigna o pasa ` 'INGRESO' ` al nombre ` tipo_movimiento `. |
| 282 | ` lote_origen__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote_origen__isnull `. |
| 283 | ` lote_destino__isnull=False ` | Asigna o pasa ` False ` al nombre ` lote_destino__isnull `. |
| 284 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 285 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 286 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 287 | ` tipo_movimiento='TRASLADO', ` | Asigna o pasa ` 'TRASLADO' ` al nombre ` tipo_movimiento `. |
| 288 | ` lote_origen__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote_origen__isnull `. |
| 289 | ` lote_destino__isnull=False ` | Asigna o pasa ` False ` al nombre ` lote_destino__isnull `. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 291 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 292 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 293 | ` tipo_movimiento='SALIDA', ` | Asigna o pasa ` 'SALIDA' ` al nombre ` tipo_movimiento `. |
| 294 | ` lote_origen__isnull=False, ` | Asigna o pasa ` False ` al nombre ` lote_origen__isnull `. |
| 295 | ` lote_destino__isnull=True ` | Asigna o pasa ` True ` al nombre ` lote_destino__isnull `. |
| 296 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 297 | ` ), ` | Delimita la estructura de la instrucción de la línea 277. |
| 298 | ` name='movimiento_lote_tipo_valido' ` | Asigna o pasa ` 'movimiento_lote_tipo_valido' ` al nombre ` name `. |
| 299 | ` ), ` | Delimita la estructura de la instrucción de la línea 277. |
| 301 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 302 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 303 | ` models.Q(lote_origen__isnull=True) ` | Invoca ` models.Q ` con los argumentos indicados. |
| 304 | ` \| models.Q(lote_destino__isnull=True) ` | Invoca ` models.Q ` con los argumentos indicados. |
| 305 | ` \| ~models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 306 | ` lote_origen=models.F('lote_destino') ` | Asigna o pasa ` models.F('lote_destino') ` al nombre ` lote_origen `. |
| 307 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 308 | ` ), ` | Delimita la estructura de la instrucción de la línea 277. |
| 309 | ` name='movimiento_lotes_diferentes' ` | Asigna o pasa ` 'movimiento_lotes_diferentes' ` al nombre ` name `. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 277. |
| 311 | ` ] ` | Delimita la estructura de la instrucción de la línea 277. |
| 313 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 314 | ` return ( ` | Devuelve ` f'{self.ganado.codigo} - {self.tipo_movimiento} - {self.fecha_movimiento:%d/%m/%Y}' ` al llamador. |
| 315 | ` f"{self.ganado.codigo} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 314. |
| 316 | ` f"{self.tipo_movimiento} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 314. |
| 317 | ` f"{self.fecha_movimiento:%d/%m/%Y}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 314. |
| 318 | ` ) ` | Delimita la estructura de la instrucción de la línea 314. |
| 320 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 321 | ` # BOVIMEC V2 - REGISTRO DE MORTALIDAD ` | Comentario que describe ` BOVIMEC V2 - REGISTRO DE MORTALIDAD `. |
| 322 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 324 | ` class BajaGanado(models.Model): ` | Define la clase ` BajaGanado ` que hereda de ` models.Model `. |
| 325 | ` ganado = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` ganado `. |
| 326 | ` "ganado.Ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 325. |
| 327 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 328 | ` related_name="baja_mortalidad", ` | Asigna o pasa ` "baja_mortalidad" ` al nombre ` related_name `. |
| 329 | ` ) ` | Delimita la estructura de la instrucción de la línea 325. |
| 331 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 332 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 331. |
| 333 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 334 | ` related_name="bajas_mortalidad", ` | Asigna o pasa ` "bajas_mortalidad" ` al nombre ` related_name `. |
| 335 | ` ) ` | Delimita la estructura de la instrucción de la línea 331. |
| 337 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 339 | ` causa = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` causa `. |
| 340 | ` max_length=150, ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 341 | ` ) ` | Delimita la estructura de la instrucción de la línea 339. |
| 343 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 344 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 343. |
| 347 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 348 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 349 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 350 | ` related_name="bajas_ganado_registradas", ` | Asigna o pasa ` "bajas_ganado_registradas" ` al nombre ` related_name `. |
| 351 | ` ) ` | Delimita la estructura de la instrucción de la línea 347. |
| 353 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 354 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 355 | ` ) ` | Delimita la estructura de la instrucción de la línea 353. |
| 357 | ` class Meta: ` | Define la clase ` Meta `. |
| 358 | ` db_table = "bajas_ganado" ` | Asigna ` 'bajas_ganado' ` a ` db_table `. |
| 359 | ` verbose_name = "Baja de ganado" ` | Asigna ` 'Baja de ganado' ` a ` verbose_name `. |
| 360 | ` verbose_name_plural = "Bajas de ganado" ` | Asigna ` 'Bajas de ganado' ` a ` verbose_name_plural `. |
| 361 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 363 | ` indexes = [ ` | Asigna ` [models.Index(fields=['lote', '-fecha'], name='baja_lote_fecha_idx')] ` a ` indexes `. |
| 364 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 365 | ` fields=["lote", "-fecha"], ` | Asigna o pasa ` ["lote", "-fecha"] ` al nombre ` fields `. |
| 366 | ` name="baja_lote_fecha_idx", ` | Asigna o pasa ` "baja_lote_fecha_idx" ` al nombre ` name `. |
| 367 | ` ), ` | Delimita la estructura de la instrucción de la línea 363. |
| 368 | ` ] ` | Delimita la estructura de la instrucción de la línea 363. |
| 370 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 371 | ` return ( ` | Devuelve ` f'{self.ganado.codigo} - {self.fecha} - {self.causa}' ` al llamador. |
| 372 | ` f"{self.ganado.codigo} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 371. |
| 373 | ` f"{self.fecha} - {self.causa}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 371. |
| 374 | ` ) ` | Delimita la estructura de la instrucción de la línea 371. |
| 376 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 377 | ` # BOVIMEC V2 - TRATAMIENTOS DEL GANADO ` | Comentario que describe ` BOVIMEC V2 - TRATAMIENTOS DEL GANADO `. |
| 378 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 380 | ` class TratamientoGanado(models.Model): ` | Define la clase ` TratamientoGanado ` que hereda de ` models.Model `. |
| 382 | ` class Tipo(models.TextChoices): ` | Define la clase ` Tipo ` que hereda de ` models.TextChoices `. |
| 383 | ` VACUNA = "VACUNA", "Vacuna" ` | Asigna ` ('VACUNA', 'Vacuna') ` a ` VACUNA `. |
| 384 | ` DESPARASITACION = "DESPARASITACION", "Desparasitación" ` | Asigna ` ('DESPARASITACION', 'Desparasitación') ` a ` DESPARASITACION `. |
| 385 | ` MEDICACION = "MEDICACION", "Medicación" ` | Asigna ` ('MEDICACION', 'Medicación') ` a ` MEDICACION `. |
| 386 | ` OTRO = "OTRO", "Otro" ` | Asigna ` ('OTRO', 'Otro') ` a ` OTRO `. |
| 388 | ` class Unidad(models.TextChoices): ` | Define la clase ` Unidad ` que hereda de ` models.TextChoices `. |
| 389 | ` ML = "ML", "Mililitros" ` | Asigna ` ('ML', 'Mililitros') ` a ` ML `. |
| 390 | ` MG = "MG", "Miligramos" ` | Asigna ` ('MG', 'Miligramos') ` a ` MG `. |
| 391 | ` G = "G", "Gramos" ` | Asigna ` ('G', 'Gramos') ` a ` G `. |
| 392 | ` DOSIS = "DOSIS", "Dosis" ` | Asigna ` ('DOSIS', 'Dosis') ` a ` DOSIS `. |
| 393 | ` TABLETA = "TABLETA", "Tabletas" ` | Asigna ` ('TABLETA', 'Tabletas') ` a ` TABLETA `. |
| 395 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 396 | ` "ganado.Ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 395. |
| 397 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 398 | ` related_name="tratamientos", ` | Asigna o pasa ` "tratamientos" ` al nombre ` related_name `. |
| 399 | ` ) ` | Delimita la estructura de la instrucción de la línea 395. |
| 401 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 402 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 401. |
| 403 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 404 | ` related_name="tratamientos_ganado", ` | Asigna o pasa ` "tratamientos_ganado" ` al nombre ` related_name `. |
| 405 | ` ) ` | Delimita la estructura de la instrucción de la línea 401. |
| 407 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 409 | ` tipo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo `. |
| 410 | ` max_length=20, ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 411 | ` choices=Tipo.choices, ` | Asigna o pasa ` Tipo.choices ` al nombre ` choices `. |
| 412 | ` ) ` | Delimita la estructura de la instrucción de la línea 409. |
| 414 | ` producto = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` producto `. |
| 415 | ` max_length=120, ` | Asigna o pasa ` 120 ` al nombre ` max_length `. |
| 416 | ` ) ` | Delimita la estructura de la instrucción de la línea 414. |
| 418 | ` dosis = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` dosis `. |
| 419 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 420 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 421 | ` validators=[ ` | Asigna o pasa ` [ ` al nombre ` validators `. |
| 422 | ` MinValueValidator(Decimal("0.01")), ` | Invoca ` MinValueValidator ` con los argumentos indicados. |
| 423 | ` ], ` | Delimita la estructura de la instrucción de la línea 418. |
| 424 | ` ) ` | Delimita la estructura de la instrucción de la línea 418. |
| 426 | ` unidad = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` unidad `. |
| 427 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 428 | ` choices=Unidad.choices, ` | Asigna o pasa ` Unidad.choices ` al nombre ` choices `. |
| 429 | ` ) ` | Delimita la estructura de la instrucción de la línea 426. |
| 431 | ` proxima_aplicacion = models.DateField( ` | Asigna el resultado de ` models.DateField ` a ` proxima_aplicacion `. |
| 432 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 433 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 434 | ` ) ` | Delimita la estructura de la instrucción de la línea 431. |
| 436 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 437 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 438 | ` ) ` | Delimita la estructura de la instrucción de la línea 436. |
| 440 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 441 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 442 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 443 | ` related_name="tratamientos_registrados", ` | Asigna o pasa ` "tratamientos_registrados" ` al nombre ` related_name `. |
| 444 | ` ) ` | Delimita la estructura de la instrucción de la línea 440. |
| 446 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 447 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 448 | ` ) ` | Delimita la estructura de la instrucción de la línea 446. |
| 450 | ` class Meta: ` | Define la clase ` Meta `. |
| 451 | ` db_table = "tratamientos_ganado" ` | Asigna ` 'tratamientos_ganado' ` a ` db_table `. |
| 452 | ` verbose_name = "Tratamiento de ganado" ` | Asigna ` 'Tratamiento de ganado' ` a ` verbose_name `. |
| 453 | ` verbose_name_plural = "Tratamientos de ganado" ` | Asigna ` 'Tratamientos de ganado' ` a ` verbose_name_plural `. |
| 454 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 456 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(dosis__gt=0), name='tratamiento_dosis_positiva'), models.CheckConstraint(condition=models.Q… ` a ` constraints `. |
| 457 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 458 | ` condition=models.Q(dosis__gt=0), ` | Asigna o pasa ` models.Q(dosis__gt=0) ` al nombre ` condition `. |
| 459 | ` name="tratamiento_dosis_positiva", ` | Asigna o pasa ` "tratamiento_dosis_positiva" ` al nombre ` name `. |
| 460 | ` ), ` | Delimita la estructura de la instrucción de la línea 456. |
| 461 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 462 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 463 | ` models.Q(proxima_aplicacion__isnull=True) ` | Invoca ` models.Q ` con los argumentos indicados. |
| 464 | ` \| models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 465 | ` proxima_aplicacion__gte=models.F("fecha") ` | Asigna o pasa ` models.F("fecha") ` al nombre ` proxima_aplicacion__gte `. |
| 466 | ` ) ` | Delimita la estructura de la instrucción de la línea 456. |
| 467 | ` ), ` | Delimita la estructura de la instrucción de la línea 456. |
| 468 | ` name="tratamiento_proxima_fecha_valida", ` | Asigna o pasa ` "tratamiento_proxima_fecha_valida" ` al nombre ` name `. |
| 469 | ` ), ` | Delimita la estructura de la instrucción de la línea 456. |
| 470 | ` ] ` | Delimita la estructura de la instrucción de la línea 456. |
| 472 | ` indexes = [ ` | Asigna ` [models.Index(fields=['lote', '-fecha'], name='trat_lote_fecha_idx'), models.Index(fields=['ganado', '-fecha'], name='trat_ganado_fech… ` a ` indexes `. |
| 473 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 474 | ` fields=["lote", "-fecha"], ` | Asigna o pasa ` ["lote", "-fecha"] ` al nombre ` fields `. |
| 475 | ` name="trat_lote_fecha_idx", ` | Asigna o pasa ` "trat_lote_fecha_idx" ` al nombre ` name `. |
| 476 | ` ), ` | Delimita la estructura de la instrucción de la línea 472. |
| 477 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 478 | ` fields=["ganado", "-fecha"], ` | Asigna o pasa ` ["ganado", "-fecha"] ` al nombre ` fields `. |
| 479 | ` name="trat_ganado_fecha_idx", ` | Asigna o pasa ` "trat_ganado_fecha_idx" ` al nombre ` name `. |
| 480 | ` ), ` | Delimita la estructura de la instrucción de la línea 472. |
| 481 | ` ] ` | Delimita la estructura de la instrucción de la línea 472. |
| 483 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 484 | ` super().clean() ` | Invoca ` super().clean ` con los argumentos indicados. |
| 486 | ` if ( ` | Ejecuta esta rama si se cumple ` self.fecha and self.proxima_aplicacion and (self.proxima_aplicacion < self.fecha) `. |
| 487 | ` self.fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 486. |
| 488 | ` and self.proxima_aplicacion ` | Aporta un valor o parte de la instrucción iniciada en la línea 486. |
| 489 | ` and self.proxima_aplicacion < self.fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 486. |
| 490 | ` ): ` | Delimita la estructura de la instrucción de la línea 486. |
| 491 | ` raise ValidationError({ ` | Lanza la excepción el resultado de ` ValidationError `. |
| 492 | ` "proxima_aplicacion": ` | Especifica el valor o tipo de ` proxima_aplicacion ` con el contenido que sigue. |
| 493 | ` "La próxima aplicación no puede ser anterior." ` | Aporta un valor o parte de la instrucción iniciada en la línea 491. |
| 494 | ` }) ` | Delimita la estructura de la instrucción de la línea 491. |
| 496 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 497 | ` return ( ` | Devuelve ` f'{self.ganado.codigo} - {self.producto} - {self.fecha}' ` al llamador. |
| 498 | ` f"{self.ganado.codigo} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 497. |
| 499 | ` f"{self.producto} - {self.fecha}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 497. |
| 500 | ` ) ` | Delimita la estructura de la instrucción de la línea 497. |
| 502 | ` # ================================================== ` | Comentario o separador visual del código. |
| 503 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 504 | ` # PESAJE PROMEDIO DE UN GRUPO DE BOVINOS ` | Comentario que describe ` PESAJE PROMEDIO DE UN GRUPO DE BOVINOS `. |
| 505 | ` # ================================================== ` | Comentario o separador visual del código. |
| 507 | ` from decimal import Decimal as DecimalPesoGrupal ` | Importa ` Decimal como DecimalPesoGrupal ` desde ` decimal `. |
| 508 | ` from django.db import models as ModelosPesoGrupal ` | Importa ` models como ModelosPesoGrupal ` desde ` django.db `. |
| 509 | ` from django.core.validators import ( ` | Importa ` MinValueValidator como ValidarMinimoPesoGrupal ` desde ` django.core.validators `. |
| 510 | ` MinValueValidator as ValidarMinimoPesoGrupal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 509. |
| 511 | ` ) ` | Delimita la estructura de la instrucción de la línea 509. |
| 514 | ` class PesajeGrupalLote(ModelosPesoGrupal.Model): ` | Define la clase ` PesajeGrupalLote ` que hereda de ` ModelosPesoGrupal.Model `. |
| 515 | ` lote = ModelosPesoGrupal.ForeignKey( ` | Asigna el resultado de ` ModelosPesoGrupal.ForeignKey ` a ` lote `. |
| 516 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 515. |
| 517 | ` on_delete=ModelosPesoGrupal.PROTECT, ` | Asigna o pasa ` ModelosPesoGrupal.PROTECT ` al nombre ` on_delete `. |
| 518 | ` related_name="pesajes_grupales", ` | Asigna o pasa ` "pesajes_grupales" ` al nombre ` related_name `. |
| 519 | ` ) ` | Delimita la estructura de la instrucción de la línea 515. |
| 521 | ` cantidad_bovinos = ( ` | Asigna ` ModelosPesoGrupal.PositiveIntegerField() ` a ` cantidad_bovinos `. |
| 522 | ` ModelosPesoGrupal.PositiveIntegerField() ` | Invoca ` ModelosPesoGrupal.PositiveIntegerField ` con los argumentos indicados. |
| 523 | ` ) ` | Delimita la estructura de la instrucción de la línea 521. |
| 525 | ` peso_promedio_kg = ModelosPesoGrupal.DecimalField( ` | Asigna el resultado de ` ModelosPesoGrupal.DecimalField ` a ` peso_promedio_kg `. |
| 526 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 527 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 528 | ` validators=[ ` | Asigna o pasa ` [ ` al nombre ` validators `. |
| 529 | ` ValidarMinimoPesoGrupal( ` | Invoca ` ValidarMinimoPesoGrupal ` con los argumentos indicados. |
| 530 | ` DecimalPesoGrupal("0.01") ` | Invoca ` DecimalPesoGrupal ` con los argumentos indicados. |
| 531 | ` ) ` | Delimita la estructura de la instrucción de la línea 525. |
| 532 | ` ], ` | Delimita la estructura de la instrucción de la línea 525. |
| 533 | ` ) ` | Delimita la estructura de la instrucción de la línea 525. |
| 535 | ` fecha_pesaje = ModelosPesoGrupal.DateField() ` | Asigna ` ModelosPesoGrupal.DateField() ` a ` fecha_pesaje `. |
| 537 | ` observacion = ModelosPesoGrupal.TextField( ` | Asigna el resultado de ` ModelosPesoGrupal.TextField ` a ` observacion `. |
| 538 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 539 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 540 | ` ) ` | Delimita la estructura de la instrucción de la línea 537. |
| 542 | ` class Meta: ` | Define la clase ` Meta `. |
| 543 | ` db_table = "pesajes_grupales_lote" ` | Asigna ` 'pesajes_grupales_lote' ` a ` db_table `. |
| 545 | ` ordering = ["-fecha_pesaje", "-id"] ` | Asigna ` ['-fecha_pesaje', '-id'] ` a ` ordering `. |
| 547 | ` indexes = [ ` | Asigna ` [ModelosPesoGrupal.Index(fields=['lote', '-fecha_pesaje'], name='pes_grup_lote_fecha_idx')] ` a ` indexes `. |
| 548 | ` ModelosPesoGrupal.Index( ` | Invoca ` ModelosPesoGrupal.Index ` con los argumentos indicados. |
| 549 | ` fields=["lote", "-fecha_pesaje"], ` | Asigna o pasa ` ["lote", "-fecha_pesaje"] ` al nombre ` fields `. |
| 550 | ` name="pes_grup_lote_fecha_idx", ` | Asigna o pasa ` "pes_grup_lote_fecha_idx" ` al nombre ` name `. |
| 551 | ` ) ` | Delimita la estructura de la instrucción de la línea 547. |
| 552 | ` ] ` | Delimita la estructura de la instrucción de la línea 547. |
| 554 | ` constraints = [ ` | Asigna ` [ModelosPesoGrupal.CheckConstraint(condition=ModelosPesoGrupal.Q(cantidad_bovinos__gt=0), name='pes_grupal_cantidad_positiva'), Modelo… ` a ` constraints `. |
| 555 | ` ModelosPesoGrupal.CheckConstraint( ` | Invoca ` ModelosPesoGrupal.CheckConstraint ` con los argumentos indicados. |
| 556 | ` condition=ModelosPesoGrupal.Q( ` | Asigna o pasa ` ModelosPesoGrupal.Q( ` al nombre ` condition `. |
| 557 | ` cantidad_bovinos__gt=0 ` | Asigna o pasa ` 0 ` al nombre ` cantidad_bovinos__gt `. |
| 558 | ` ), ` | Delimita la estructura de la instrucción de la línea 554. |
| 559 | ` name="pes_grupal_cantidad_positiva", ` | Asigna o pasa ` "pes_grupal_cantidad_positiva" ` al nombre ` name `. |
| 560 | ` ), ` | Delimita la estructura de la instrucción de la línea 554. |
| 561 | ` ModelosPesoGrupal.CheckConstraint( ` | Invoca ` ModelosPesoGrupal.CheckConstraint ` con los argumentos indicados. |
| 562 | ` condition=ModelosPesoGrupal.Q( ` | Asigna o pasa ` ModelosPesoGrupal.Q( ` al nombre ` condition `. |
| 563 | ` peso_promedio_kg__gt=0 ` | Asigna o pasa ` 0 ` al nombre ` peso_promedio_kg__gt `. |
| 564 | ` ), ` | Delimita la estructura de la instrucción de la línea 554. |
| 565 | ` name="pes_grupal_peso_positivo", ` | Asigna o pasa ` "pes_grupal_peso_positivo" ` al nombre ` name `. |
| 566 | ` ), ` | Delimita la estructura de la instrucción de la línea 554. |
| 567 | ` ] ` | Delimita la estructura de la instrucción de la línea 554. |
| 569 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 570 | ` return ( ` | Devuelve ` f'Lote {self.lote_id} · {self.cantidad_bovinos} bovinos · {self.peso_promedio_kg} kg' ` al llamador. |
| 571 | ` f"Lote {self.lote_id} · " ` | Aporta un valor o parte de la instrucción iniciada en la línea 570. |
| 572 | ` f"{self.cantidad_bovinos} bovinos · " ` | Aporta un valor o parte de la instrucción iniciada en la línea 570. |
| 573 | ` f"{self.peso_promedio_kg} kg" ` | Aporta un valor o parte de la instrucción iniciada en la línea 570. |
| 574 | ` ) ` | Delimita la estructura de la instrucción de la línea 570. |
| 576 | ` # ============================================== ` | Comentario o separador visual del código. |
| 577 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 578 | ` # TRATAMIENTOS VETERINARIOS POR LOTE ` | Comentario que describe ` TRATAMIENTOS VETERINARIOS POR LOTE `. |
| 579 | ` # ============================================== ` | Comentario o separador visual del código. |
| 581 | ` class TratamientoLote(models.Model): ` | Define la clase ` TratamientoLote ` que hereda de ` models.Model `. |
| 582 | ` TIPOS = [ ` | Asigna ` [('VITAMINA', 'Vitamina'), ('ANTIBIOTICO', 'Antibiótico'), ('OTRO', 'Otro')] ` a ` TIPOS `. |
| 583 | ` ("VITAMINA", "Vitamina"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 584 | ` ("ANTIBIOTICO", "Antibiótico"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 585 | ` ("OTRO", "Otro"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 586 | ` ] ` | Delimita la estructura de la instrucción de la línea 582. |
| 588 | ` UNIDADES = [ ` | Asigna ` [('mL', 'mL'), ('mg', 'mg'), ('g', 'g'), ('L', 'L'), ('dosis', 'dosis')] ` a ` UNIDADES `. |
| 589 | ` ("mL", "mL"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 588. |
| 590 | ` ("mg", "mg"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 588. |
| 591 | ` ("g", "g"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 588. |
| 592 | ` ("L", "L"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 588. |
| 593 | ` ("dosis", "dosis"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 588. |
| 594 | ` ] ` | Delimita la estructura de la instrucción de la línea 588. |
| 596 | ` VIAS = [ ` | Asigna ` [('Sin especificar', 'Sin especificar'), ('Oral', 'Oral'), ('En agua', 'En agua'), ('Inyectable', 'Inyectable'), ('Tópica', 'Tópica'),… ` a ` VIAS `. |
| 597 | ` ("Sin especificar", "Sin especificar"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 598 | ` ("Oral", "Oral"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 599 | ` ("En agua", "En agua"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 600 | ` ("Inyectable", "Inyectable"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 601 | ` ("Tópica", "Tópica"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 602 | ` ("Otra", "Otra"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 596. |
| 603 | ` ] ` | Delimita la estructura de la instrucción de la línea 596. |
| 605 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 606 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 605. |
| 607 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 608 | ` related_name="tratamientos_v2", ` | Asigna o pasa ` "tratamientos_v2" ` al nombre ` related_name `. |
| 609 | ` ) ` | Delimita la estructura de la instrucción de la línea 605. |
| 611 | ` tipo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo `. |
| 612 | ` max_length=12, ` | Asigna o pasa ` 12 ` al nombre ` max_length `. |
| 613 | ` choices=TIPOS, ` | Asigna o pasa ` TIPOS ` al nombre ` choices `. |
| 614 | ` ) ` | Delimita la estructura de la instrucción de la línea 611. |
| 616 | ` medicamento = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` medicamento `. |
| 617 | ` max_length=150, ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 618 | ` ) ` | Delimita la estructura de la instrucción de la línea 616. |
| 620 | ` dosis = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` dosis `. |
| 621 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 622 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 623 | ` ) ` | Delimita la estructura de la instrucción de la línea 620. |
| 625 | ` unidad = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` unidad `. |
| 626 | ` max_length=12, ` | Asigna o pasa ` 12 ` al nombre ` max_length `. |
| 627 | ` choices=UNIDADES, ` | Asigna o pasa ` UNIDADES ` al nombre ` choices `. |
| 628 | ` ) ` | Delimita la estructura de la instrucción de la línea 625. |
| 630 | ` via = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` via `. |
| 631 | ` max_length=22, ` | Asigna o pasa ` 22 ` al nombre ` max_length `. |
| 632 | ` choices=VIAS, ` | Asigna o pasa ` VIAS ` al nombre ` choices `. |
| 633 | ` ) ` | Delimita la estructura de la instrucción de la línea 630. |
| 635 | ` duracion_dias = models.PositiveSmallIntegerField() ` | Asigna ` models.PositiveSmallIntegerField() ` a ` duracion_dias `. |
| 637 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 639 | ` hora = models.TimeField() ` | Asigna ` models.TimeField() ` a ` hora `. |
| 641 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 642 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 643 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 644 | ` ) ` | Delimita la estructura de la instrucción de la línea 641. |
| 646 | ` class Meta: ` | Define la clase ` Meta `. |
| 647 | ` db_table = "tratamientos_lote_v2" ` | Asigna ` 'tratamientos_lote_v2' ` a ` db_table `. |
| 649 | ` ordering = [ ` | Asigna ` ['-fecha', '-hora', '-id'] ` a ` ordering `. |
| 650 | ` "-fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 649. |
| 651 | ` "-hora", ` | Aporta un valor o parte de la instrucción iniciada en la línea 649. |
| 652 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 649. |
| 653 | ` ] ` | Delimita la estructura de la instrucción de la línea 649. |
| 655 | ` indexes = [ ` | Asigna ` [models.Index(fields=['lote', '-fecha'], name='trat_lote_v2_fecha_idx')] ` a ` indexes `. |
| 656 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 657 | ` fields=["lote", "-fecha"], ` | Asigna o pasa ` ["lote", "-fecha"] ` al nombre ` fields `. |
| 658 | ` name="trat_lote_v2_fecha_idx", ` | Asigna o pasa ` "trat_lote_v2_fecha_idx" ` al nombre ` name `. |
| 659 | ` ), ` | Delimita la estructura de la instrucción de la línea 655. |
| 660 | ` ] ` | Delimita la estructura de la instrucción de la línea 655. |
| 662 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(dosis__gt=0), name='trat_lote_v2_dosis_pos'), models.CheckConstraint(condition=models.Q(dur… ` a ` constraints `. |
| 663 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 664 | ` condition=models.Q(dosis__gt=0), ` | Asigna o pasa ` models.Q(dosis__gt=0) ` al nombre ` condition `. |
| 665 | ` name="trat_lote_v2_dosis_pos", ` | Asigna o pasa ` "trat_lote_v2_dosis_pos" ` al nombre ` name `. |
| 666 | ` ), ` | Delimita la estructura de la instrucción de la línea 662. |
| 667 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 668 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 669 | ` models.Q(duracion_dias__gte=1) ` | Invoca ` models.Q ` con los argumentos indicados. |
| 670 | ` & models.Q(duracion_dias__lte=365) ` | Invoca ` models.Q ` con los argumentos indicados. |
| 671 | ` ), ` | Delimita la estructura de la instrucción de la línea 662. |
| 672 | ` name="trat_lote_v2_dias_rango", ` | Asigna o pasa ` "trat_lote_v2_dias_rango" ` al nombre ` name `. |
| 673 | ` ), ` | Delimita la estructura de la instrucción de la línea 662. |
| 674 | ` ] ` | Delimita la estructura de la instrucción de la línea 662. |
| 676 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 677 | ` return ( ` | Devuelve ` f'Lote {self.lote_id}: {self.medicamento} ({self.fecha})' ` al llamador. |
| 678 | ` f"Lote {self.lote_id}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 677. |
| 679 | ` f"{self.medicamento} ({self.fecha})" ` | Aporta un valor o parte de la instrucción iniciada en la línea 677. |
| 680 | ` ) ` | Delimita la estructura de la instrucción de la línea 677. |
| 682 | ` # ============================================ ` | Comentario o separador visual del código. |
| 683 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 684 | ` # CONTROL DE CONVERSION ALIMENTICIA ` | Comentario que describe ` CONTROL DE CONVERSION ALIMENTICIA `. |
| 685 | ` # ============================================ ` | Comentario o separador visual del código. |
| 687 | ` class ConversionAlimenticiaLote(models.Model): ` | Define la clase ` ConversionAlimenticiaLote ` que hereda de ` models.Model `. |
| 688 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 689 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 688. |
| 690 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 691 | ` related_name="conversiones_alimenticias", ` | Asigna o pasa ` "conversiones_alimenticias" ` al nombre ` related_name `. |
| 692 | ` ) ` | Delimita la estructura de la instrucción de la línea 688. |
| 694 | ` fecha_inicio = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_inicio `. |
| 695 | ` fecha_fin = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_fin `. |
| 697 | ` cantidad_bovinos = models.PositiveIntegerField() ` | Asigna ` models.PositiveIntegerField() ` a ` cantidad_bovinos `. |
| 699 | ` peso_inicial_kg = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` peso_inicial_kg `. |
| 700 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 701 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 702 | ` ) ` | Delimita la estructura de la instrucción de la línea 699. |
| 704 | ` peso_final_kg = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` peso_final_kg `. |
| 705 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 706 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 707 | ` ) ` | Delimita la estructura de la instrucción de la línea 704. |
| 709 | ` alimento_consumido_kg = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` alimento_consumido_kg `. |
| 710 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 711 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 712 | ` ) ` | Delimita la estructura de la instrucción de la línea 709. |
| 714 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 715 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 716 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 717 | ` ) ` | Delimita la estructura de la instrucción de la línea 714. |
| 719 | ` class Meta: ` | Define la clase ` Meta `. |
| 720 | ` db_table = "conversiones_alimenticias_lote" ` | Asigna ` 'conversiones_alimenticias_lote' ` a ` db_table `. |
| 722 | ` ordering = [ ` | Asigna ` ['-fecha_fin', '-id'] ` a ` ordering `. |
| 723 | ` "-fecha_fin", ` | Aporta un valor o parte de la instrucción iniciada en la línea 722. |
| 724 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 722. |
| 725 | ` ] ` | Delimita la estructura de la instrucción de la línea 722. |
| 727 | ` indexes = [ ` | Asigna ` [models.Index(fields=['lote', '-fecha_fin'], name='conv_lote_fecha_idx')] ` a ` indexes `. |
| 728 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 729 | ` fields=["lote", "-fecha_fin"], ` | Asigna o pasa ` ["lote", "-fecha_fin"] ` al nombre ` fields `. |
| 730 | ` name="conv_lote_fecha_idx", ` | Asigna o pasa ` "conv_lote_fecha_idx" ` al nombre ` name `. |
| 731 | ` ), ` | Delimita la estructura de la instrucción de la línea 727. |
| 732 | ` ] ` | Delimita la estructura de la instrucción de la línea 727. |
| 734 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad_bovinos__gt=0), name='conv_cantidad_positiva'), models.CheckConstraint(condition=m… ` a ` constraints `. |
| 735 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 736 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 737 | ` cantidad_bovinos__gt=0 ` | Asigna o pasa ` 0 ` al nombre ` cantidad_bovinos__gt `. |
| 738 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 739 | ` name="conv_cantidad_positiva", ` | Asigna o pasa ` "conv_cantidad_positiva" ` al nombre ` name `. |
| 740 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 741 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 742 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 743 | ` peso_inicial_kg__gt=0 ` | Asigna o pasa ` 0 ` al nombre ` peso_inicial_kg__gt `. |
| 744 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 745 | ` name="conv_peso_inicial_pos", ` | Asigna o pasa ` "conv_peso_inicial_pos" ` al nombre ` name `. |
| 746 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 747 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 748 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 749 | ` peso_final_kg__gt=models.F( ` | Asigna o pasa ` models.F( ` al nombre ` peso_final_kg__gt `. |
| 750 | ` "peso_inicial_kg" ` | Aporta un valor o parte de la instrucción iniciada en la línea 734. |
| 751 | ` ) ` | Delimita la estructura de la instrucción de la línea 734. |
| 752 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 753 | ` name="conv_ganancia_positiva", ` | Asigna o pasa ` "conv_ganancia_positiva" ` al nombre ` name `. |
| 754 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 755 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 756 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 757 | ` alimento_consumido_kg__gt=0 ` | Asigna o pasa ` 0 ` al nombre ` alimento_consumido_kg__gt `. |
| 758 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 759 | ` name="conv_alimento_positivo", ` | Asigna o pasa ` "conv_alimento_positivo" ` al nombre ` name `. |
| 760 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 761 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 762 | ` condition=models.Q( ` | Asigna o pasa ` models.Q( ` al nombre ` condition `. |
| 763 | ` fecha_fin__gt=models.F( ` | Asigna o pasa ` models.F( ` al nombre ` fecha_fin__gt `. |
| 764 | ` "fecha_inicio" ` | Aporta un valor o parte de la instrucción iniciada en la línea 734. |
| 765 | ` ) ` | Delimita la estructura de la instrucción de la línea 734. |
| 766 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 767 | ` name="conv_periodo_valido", ` | Asigna o pasa ` "conv_periodo_valido" ` al nombre ` name `. |
| 768 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 769 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 770 | ` fields=[ ` | Asigna o pasa ` [ ` al nombre ` fields `. |
| 771 | ` "lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 734. |
| 772 | ` "fecha_inicio", ` | Aporta un valor o parte de la instrucción iniciada en la línea 734. |
| 773 | ` "fecha_fin", ` | Aporta un valor o parte de la instrucción iniciada en la línea 734. |
| 774 | ` ], ` | Delimita la estructura de la instrucción de la línea 734. |
| 775 | ` name="conv_lote_periodo_unico", ` | Asigna o pasa ` "conv_lote_periodo_unico" ` al nombre ` name `. |
| 776 | ` ), ` | Delimita la estructura de la instrucción de la línea 734. |
| 777 | ` ] ` | Delimita la estructura de la instrucción de la línea 734. |
| 779 | ` @property ` | Aplica ` property ` como decorador a ` indice_conversion `. |
| 780 | ` def indice_conversion(self): ` | Define la función ` indice_conversion ` con los parámetros ` self `. |
| 781 | ` ganancia_total = (self.peso_final_kg - self.peso_inicial_kg) * self.cantidad_bovinos ` | Asigna ` (self.peso_final_kg - self.peso_inicial_kg) * self.cantidad_bovinos ` a ` ganancia_total `. |
| 782 | ` return (self.alimento_consumido_kg / ganancia_total).quantize(Decimal("0.01")) ` | Devuelve ` (self.alimento_consumido_kg / ganancia_total).quantize(Decimal('0.01')) ` al llamador. |
| 784 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 785 | ` return ( ` | Devuelve ` f'Lote {self.lote_id} \| {self.fecha_inicio} - {self.fecha_fin}' ` al llamador. |
| 786 | ` f"Lote {self.lote_id} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 785. |
| 787 | ` f"{self.fecha_inicio} - {self.fecha_fin}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 785. |
| 788 | ` ) ` | Delimita la estructura de la instrucción de la línea 785. |
| 789 | ` # ================================================ ` | Comentario o separador visual del código. |
| 790 | ` # BOVIMEC-V2 \| MOVIMIENTOS POR CANTIDAD DE CABEZAS ` | Comentario que describe ` BOVIMEC-V2 \| MOVIMIENTOS POR CANTIDAD DE CABEZAS `. |
| 791 | ` # ================================================ ` | Comentario o separador visual del código. |
| 793 | ` class MovimientoCabezasLote(models.Model): ` | Define la clase ` MovimientoCabezasLote ` que hereda de ` models.Model `. |
| 795 | ` class Tipo(models.TextChoices): ` | Define la clase ` Tipo ` que hereda de ` models.TextChoices `. |
| 796 | ` BAJA = "BAJA", "Mortalidad por cantidad" ` | Asigna ` ('BAJA', 'Mortalidad por cantidad') ` a ` BAJA `. |
| 797 | ` VENTA = "VENTA", "Venta por cantidad" ` | Asigna ` ('VENTA', 'Venta por cantidad') ` a ` VENTA `. |
| 799 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 800 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 799. |
| 801 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 802 | ` related_name="movimientos_cabezas", ` | Asigna o pasa ` "movimientos_cabezas" ` al nombre ` related_name `. |
| 803 | ` ) ` | Delimita la estructura de la instrucción de la línea 799. |
| 805 | ` venta = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` venta `. |
| 806 | ` "comercial.Venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 805. |
| 807 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 808 | ` related_name="movimiento_cabezas_lote", ` | Asigna o pasa ` "movimiento_cabezas_lote" ` al nombre ` related_name `. |
| 809 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 810 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 811 | ` ) ` | Delimita la estructura de la instrucción de la línea 805. |
| 813 | ` tipo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo `. |
| 814 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 815 | ` choices=Tipo.choices, ` | Asigna o pasa ` Tipo.choices ` al nombre ` choices `. |
| 816 | ` ) ` | Delimita la estructura de la instrucción de la línea 813. |
| 818 | ` cantidad = models.PositiveIntegerField() ` | Asigna ` models.PositiveIntegerField() ` a ` cantidad `. |
| 819 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 821 | ` causa = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` causa `. |
| 822 | ` max_length=150, ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 823 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 824 | ` ) ` | Delimita la estructura de la instrucción de la línea 821. |
| 826 | ` observacion = models.TextField(blank=True) ` | Asigna ` models.TextField(blank=True) ` a ` observacion `. |
| 828 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 829 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 828. |
| 830 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 831 | ` related_name="movimientos_cabezas_registrados", ` | Asigna o pasa ` "movimientos_cabezas_registrados" ` al nombre ` related_name `. |
| 832 | ` ) ` | Delimita la estructura de la instrucción de la línea 828. |
| 834 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 835 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 836 | ` ) ` | Delimita la estructura de la instrucción de la línea 834. |
| 838 | ` class Meta: ` | Define la clase ` Meta `. |
| 839 | ` db_table = "movimientos_cabezas_lote" ` | Asigna ` 'movimientos_cabezas_lote' ` a ` db_table `. |
| 840 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 842 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad__gt=0), name='mov_cabezas_cantidad_positiva'), models.CheckConstraint(condition=mo… ` a ` constraints `. |
| 843 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 844 | ` condition=models.Q(cantidad__gt=0), ` | Asigna o pasa ` models.Q(cantidad__gt=0) ` al nombre ` condition `. |
| 845 | ` name="mov_cabezas_cantidad_positiva", ` | Asigna o pasa ` "mov_cabezas_cantidad_positiva" ` al nombre ` name `. |
| 846 | ` ), ` | Delimita la estructura de la instrucción de la línea 842. |
| 847 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 848 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 849 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 850 | ` tipo="BAJA", ` | Asigna o pasa ` "BAJA" ` al nombre ` tipo `. |
| 851 | ` venta__isnull=True, ` | Asigna o pasa ` True ` al nombre ` venta__isnull `. |
| 852 | ` ) ` | Delimita la estructura de la instrucción de la línea 842. |
| 853 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 842. |
| 854 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 855 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 856 | ` venta__isnull=False, ` | Asigna o pasa ` False ` al nombre ` venta__isnull `. |
| 857 | ` ) ` | Delimita la estructura de la instrucción de la línea 842. |
| 858 | ` ), ` | Delimita la estructura de la instrucción de la línea 842. |
| 859 | ` name="mov_cabezas_tipo_venta_valido", ` | Asigna o pasa ` "mov_cabezas_tipo_venta_valido" ` al nombre ` name `. |
| 860 | ` ), ` | Delimita la estructura de la instrucción de la línea 842. |
| 861 | ` ] ` | Delimita la estructura de la instrucción de la línea 842. |
