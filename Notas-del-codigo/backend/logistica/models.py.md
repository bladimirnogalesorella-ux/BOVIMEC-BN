# backend/logistica/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/logistica/models.py)

140 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 4 | ` # MODELO RUTA ` | Comentario que describe ` MODELO RUTA `. |
| 5 | ` class Ruta(models.Model): ` | Define la clase ` Ruta ` que hereda de ` models.Model `. |
| 7 | ` ESTADOS = [ ` | Asigna ` [('ACTIVA', 'Activa'), ('INACTIVA', 'Inactiva')] ` a ` ESTADOS `. |
| 8 | ` ('ACTIVA', 'Activa'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` ('INACTIVA', 'Inactiva'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` ] ` | Delimita la estructura de la instrucción de la línea 7. |
| 12 | ` origen = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` origen `. |
| 13 | ` max_length=150 ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 16 | ` destino = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` destino `. |
| 17 | ` max_length=150 ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 20 | ` distancia_km = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` distancia_km `. |
| 21 | ` max_digits=10, ` | Asigna o pasa ` 10 ` al nombre ` max_digits `. |
| 22 | ` decimal_places=2 ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 25 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 26 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 27 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 28 | ` default='ACTIVA' ` | Asigna o pasa ` 'ACTIVA' ` al nombre ` default `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 31 | ` class Meta: ` | Define la clase ` Meta `. |
| 32 | ` db_table = 'rutas' ` | Asigna ` 'rutas' ` a ` db_table `. |
| 33 | ` verbose_name = 'Ruta' ` | Asigna ` 'Ruta' ` a ` verbose_name `. |
| 34 | ` verbose_name_plural = 'Rutas' ` | Asigna ` 'Rutas' ` a ` verbose_name_plural `. |
| 35 | ` ordering = ['origen', 'destino'] ` | Asigna ` ['origen', 'destino'] ` a ` ordering `. |
| 37 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(distancia_km__gt=0), name='ruta_distancia_positiva'), models.CheckConstraint(condition=~mod… ` a ` constraints `. |
| 38 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 39 | ` condition=models.Q(distancia_km__gt=0), ` | Asigna o pasa ` models.Q(distancia_km__gt=0) ` al nombre ` condition `. |
| 40 | ` name='ruta_distancia_positiva' ` | Asigna o pasa ` 'ruta_distancia_positiva' ` al nombre ` name `. |
| 41 | ` ), ` | Delimita la estructura de la instrucción de la línea 37. |
| 42 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 43 | ` condition=~models.Q(origen=models.F('destino')), ` | Asigna o pasa ` ~models.Q(origen=models.F('destino')) ` al nombre ` condition `. |
| 44 | ` name='ruta_origen_destino_diferentes' ` | Asigna o pasa ` 'ruta_origen_destino_diferentes' ` al nombre ` name `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 46 | ` ] ` | Delimita la estructura de la instrucción de la línea 37. |
| 48 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 49 | ` return f"{self.origen} - {self.destino}" ` | Devuelve ` f'{self.origen} - {self.destino}' ` al llamador. |
| 50 | ` # MODELO TRANSPORTE ` | Comentario que describe ` MODELO TRANSPORTE `. |
| 51 | ` class Transporte(models.Model): ` | Define la clase ` Transporte ` que hereda de ` models.Model `. |
| 53 | ` ESTADOS = [ ` | Asigna ` [('PROGRAMADO', 'Programado'), ('EN_RUTA', 'En ruta'), ('FINALIZADO', 'Finalizado'), ('CANCELADO', 'Cancelado')] ` a ` ESTADOS `. |
| 54 | ` ('PROGRAMADO', 'Programado'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` ('EN_RUTA', 'En ruta'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 56 | ` ('FINALIZADO', 'Finalizado'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 57 | ` ('CANCELADO', 'Cancelado'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 58 | ` ] ` | Delimita la estructura de la instrucción de la línea 53. |
| 60 | ` ruta = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ruta `. |
| 61 | ` Ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 62 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 63 | ` related_name='transportes' ` | Asigna o pasa ` 'transportes' ` al nombre ` related_name `. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 66 | ` fecha = models.DateTimeField() ` | Asigna ` models.DateTimeField() ` a ` fecha `. |
| 68 | ` conductor = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` conductor `. |
| 69 | ` max_length=150 ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` transportista = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` transportista `. |
| 73 | ` max_length=150 ` | Asigna o pasa ` 150 ` al nombre ` max_length `. |
| 74 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 76 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 77 | ` max_length=15, ` | Asigna o pasa ` 15 ` al nombre ` max_length `. |
| 78 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 79 | ` default='PROGRAMADO' ` | Asigna o pasa ` 'PROGRAMADO' ` al nombre ` default `. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 82 | ` class Meta: ` | Define la clase ` Meta `. |
| 83 | ` db_table = 'transportes' ` | Asigna ` 'transportes' ` a ` db_table `. |
| 84 | ` verbose_name = 'Transporte' ` | Asigna ` 'Transporte' ` a ` verbose_name `. |
| 85 | ` verbose_name_plural = 'Transportes' ` | Asigna ` 'Transportes' ` a ` verbose_name_plural `. |
| 86 | ` ordering = ['-fecha', '-id'] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 88 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 89 | ` return f"Transporte {self.id} - {self.ruta}" ` | Devuelve ` f'Transporte {self.id} - {self.ruta}' ` al llamador. |
| 90 | ` # MODELO TRANSPORTE GANADO ` | Comentario que describe ` MODELO TRANSPORTE GANADO `. |
| 91 | ` class TransporteGanado(models.Model): ` | Define la clase ` TransporteGanado ` que hereda de ` models.Model `. |
| 93 | ` transporte = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` transporte `. |
| 94 | ` Transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 96 | ` related_name='animales_transportados' ` | Asigna o pasa ` 'animales_transportados' ` al nombre ` related_name `. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 99 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 100 | ` 'ganado.Ganado', ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 102 | ` related_name='historial_transportes' ` | Asigna o pasa ` 'historial_transportes' ` al nombre ` related_name `. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 105 | ` class Meta: ` | Define la clase ` Meta `. |
| 106 | ` db_table = 'transporte_ganado' ` | Asigna ` 'transporte_ganado' ` a ` db_table `. |
| 107 | ` verbose_name = 'Animal transportado' ` | Asigna ` 'Animal transportado' ` a ` verbose_name `. |
| 108 | ` verbose_name_plural = 'Animales transportados' ` | Asigna ` 'Animales transportados' ` a ` verbose_name_plural `. |
| 110 | ` constraints = [ ` | Asigna ` [models.UniqueConstraint(fields=['transporte', 'ganado'], name='unique_ganado_por_transporte')] ` a ` constraints `. |
| 111 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 112 | ` fields=['transporte', 'ganado'], ` | Asigna o pasa ` ['transporte', 'ganado'] ` al nombre ` fields `. |
| 113 | ` name='unique_ganado_por_transporte' ` | Asigna o pasa ` 'unique_ganado_por_transporte' ` al nombre ` name `. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 115 | ` ] ` | Delimita la estructura de la instrucción de la línea 110. |
| 117 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 118 | ` return ( ` | Devuelve ` f'Transporte {self.transporte_id} - Ganado {self.ganado.codigo}' ` al llamador. |
| 119 | ` f"Transporte {self.transporte_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` f"Ganado {self.ganado.codigo}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 122 | ` # MODELO COSTO DE TRANSPORTE ` | Comentario que describe ` MODELO COSTO DE TRANSPORTE `. |
| 123 | ` class CostoTransporte(models.Model): ` | Define la clase ` CostoTransporte ` que hereda de ` models.Model `. |
| 125 | ` TIPOS_COSTO = [ ` | Asigna ` [('COMBUSTIBLE', 'Combustible'), ('PEAJE', 'Peaje'), ('VIATICO', 'Viático'), ('OTRO', 'Otro')] ` a ` TIPOS_COSTO `. |
| 126 | ` ('COMBUSTIBLE', 'Combustible'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` ('PEAJE', 'Peaje'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 128 | ` ('VIATICO', 'Viático'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 129 | ` ('OTRO', 'Otro'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 130 | ` ] ` | Delimita la estructura de la instrucción de la línea 125. |
| 132 | ` transporte = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` transporte `. |
| 133 | ` Transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 134 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 135 | ` related_name='costos' ` | Asigna o pasa ` 'costos' ` al nombre ` related_name `. |
| 136 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 138 | ` tipo_costo = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` tipo_costo `. |
| 139 | ` max_length=20, ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 140 | ` choices=TIPOS_COSTO ` | Asigna o pasa ` TIPOS_COSTO ` al nombre ` choices `. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 143 | ` descripcion = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` descripcion `. |
| 144 | ` max_length=255, ` | Asigna o pasa ` 255 ` al nombre ` max_length `. |
| 145 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` monto = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` monto `. |
| 149 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 150 | ` decimal_places=2 ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 153 | ` class Meta: ` | Define la clase ` Meta `. |
| 154 | ` db_table = 'costos_transporte' ` | Asigna ` 'costos_transporte' ` a ` db_table `. |
| 155 | ` verbose_name = 'Costo de transporte' ` | Asigna ` 'Costo de transporte' ` a ` verbose_name `. |
| 156 | ` verbose_name_plural = 'Costos de transporte' ` | Asigna ` 'Costos de transporte' ` a ` verbose_name_plural `. |
| 157 | ` ordering = ['id'] ` | Asigna ` ['id'] ` a ` ordering `. |
| 159 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(monto__gte=0), name='costo_transporte_monto_no_negativo')] ` a ` constraints `. |
| 160 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 161 | ` condition=models.Q(monto__gte=0), ` | Asigna o pasa ` models.Q(monto__gte=0) ` al nombre ` condition `. |
| 162 | ` name='costo_transporte_monto_no_negativo' ` | Asigna o pasa ` 'costo_transporte_monto_no_negativo' ` al nombre ` name `. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 164 | ` ] ` | Delimita la estructura de la instrucción de la línea 159. |
| 166 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 167 | ` return ( ` | Devuelve ` f'Transporte {self.transporte_id} - {self.get_tipo_costo_display()} - Bs {self.monto}' ` al llamador. |
| 168 | ` f"Transporte {self.transporte_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` f"{self.get_tipo_costo_display()} - " ` | Invoca ` self.get_tipo_costo_display ` con los argumentos indicados. |
| 170 | ` f"Bs {self.monto}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
