# backend/comercial/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/comercial/models.py)

411 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 2 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 3 | ` from django.conf import settings ` | Importa ` settings ` desde ` django.conf `. |
| 5 | ` # MODELO SOLICITUD DE COMPRA ` | Comentario que describe ` MODELO SOLICITUD DE COMPRA `. |
| 6 | ` class SolicitudCompra(models.Model): ` | Define la clase ` SolicitudCompra ` que hereda de ` models.Model `. |
| 8 | ` ESTADOS = [ ` | Asigna ` [('PENDIENTE', 'Pendiente'), ('REVISADA', 'Revisada'), ('ACEPTADA', 'Aceptada'), ('RECHAZADA', 'Rechazada'), ('CANCELADA', 'Cancelada'… ` a ` ESTADOS `. |
| 9 | ` ('PENDIENTE', 'Pendiente'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` ('REVISADA', 'Revisada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` ('ACEPTADA', 'Aceptada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 12 | ` ('RECHAZADA', 'Rechazada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 13 | ` ('CANCELADA', 'Cancelada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 14 | ` ] ` | Delimita la estructura de la instrucción de la línea 8. |
| 16 | ` comprador = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` comprador `. |
| 17 | ` Comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 19 | ` related_name='solicitudes' ` | Asigna o pasa ` 'solicitudes' ` al nombre ` related_name `. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 22 | ` fecha = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha `. |
| 23 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 26 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 27 | ` max_length=15, ` | Asigna o pasa ` 15 ` al nombre ` max_length `. |
| 28 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 29 | ` default='PENDIENTE' ` | Asigna o pasa ` 'PENDIENTE' ` al nombre ` default `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 32 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 33 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 36 | ` class Meta: ` | Define la clase ` Meta `. |
| 37 | ` db_table = 'solicitudes_compra' ` | Asigna ` 'solicitudes_compra' ` a ` db_table `. |
| 38 | ` verbose_name = 'Solicitud de compra' ` | Asigna ` 'Solicitud de compra' ` a ` verbose_name `. |
| 39 | ` verbose_name_plural = 'Solicitudes de compra' ` | Asigna ` 'Solicitudes de compra' ` a ` verbose_name_plural `. |
| 40 | ` ordering = ['-fecha', '-id'] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 42 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 43 | ` return f"Solicitud {self.id} - {self.comprador}" ` | Devuelve ` f'Solicitud {self.id} - {self.comprador}' ` al llamador. |
| 44 | ` # MODELO DETALLE DE SOLICITUD ` | Comentario que describe ` MODELO DETALLE DE SOLICITUD `. |
| 45 | ` class DetalleSolicitud(models.Model): ` | Define la clase ` DetalleSolicitud ` que hereda de ` models.Model `. |
| 47 | ` solicitud = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` solicitud `. |
| 48 | ` SolicitudCompra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 50 | ` related_name='detalles' ` | Asigna o pasa ` 'detalles' ` al nombre ` related_name `. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 53 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 54 | ` 'ganado.Ganado', ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 56 | ` related_name='detalles_solicitud' ` | Asigna o pasa ` 'detalles_solicitud' ` al nombre ` related_name `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 59 | ` class Meta: ` | Define la clase ` Meta `. |
| 60 | ` db_table = 'detalles_solicitud' ` | Asigna ` 'detalles_solicitud' ` a ` db_table `. |
| 61 | ` verbose_name = 'Detalle de solicitud' ` | Asigna ` 'Detalle de solicitud' ` a ` verbose_name `. |
| 62 | ` verbose_name_plural = 'Detalles de solicitud' ` | Asigna ` 'Detalles de solicitud' ` a ` verbose_name_plural `. |
| 64 | ` constraints = [ ` | Asigna ` [models.UniqueConstraint(fields=['solicitud', 'ganado'], name='unique_ganado_por_solicitud')] ` a ` constraints `. |
| 65 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 66 | ` fields=['solicitud', 'ganado'], ` | Asigna o pasa ` ['solicitud', 'ganado'] ` al nombre ` fields `. |
| 67 | ` name='unique_ganado_por_solicitud' ` | Asigna o pasa ` 'unique_ganado_por_solicitud' ` al nombre ` name `. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 69 | ` ] ` | Delimita la estructura de la instrucción de la línea 64. |
| 71 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 72 | ` return ( ` | Devuelve ` f'Solicitud {self.solicitud_id} - Ganado {self.ganado.codigo}' ` al llamador. |
| 73 | ` f"Solicitud {self.solicitud_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 74 | ` f"Ganado {self.ganado.codigo}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 76 | ` # MODELO RESERVA ` | Comentario que describe ` MODELO RESERVA `. |
| 77 | ` class Reserva(models.Model): ` | Define la clase ` Reserva ` que hereda de ` models.Model `. |
| 78 | ` solicitud = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` solicitud `. |
| 79 | ` "comercial.SolicitudCompra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 80 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 81 | ` related_name="reserva", ` | Asigna o pasa ` "reserva" ` al nombre ` related_name `. |
| 82 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 83 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 84 | ` verbose_name="Solicitud de compra", ` | Asigna o pasa ` "Solicitud de compra" ` al nombre ` verbose_name `. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 78. |
| 86 | ` ESTADOS = [ ` | Asigna ` [('ACTIVA', 'Activa'), ('VENCIDA', 'Vencida'), ('CANCELADA', 'Cancelada'), ('CONCRETADA', 'Concretada')] ` a ` ESTADOS `. |
| 87 | ` ('ACTIVA', 'Activa'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` ('VENCIDA', 'Vencida'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 89 | ` ('CANCELADA', 'Cancelada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 90 | ` ('CONCRETADA', 'Concretada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 91 | ` ] ` | Delimita la estructura de la instrucción de la línea 86. |
| 93 | ` comprador = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` comprador `. |
| 94 | ` 'compradores.Comprador', ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 96 | ` related_name='reservas', ` | Asigna o pasa ` 'reservas' ` al nombre ` related_name `. |
| 97 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 98 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 101 | ` fecha_reserva = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_reserva `. |
| 102 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 105 | ` fecha_vencimiento = models.DateTimeField() ` | Asigna ` models.DateTimeField() ` a ` fecha_vencimiento `. |
| 107 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 108 | ` max_length=15, ` | Asigna o pasa ` 15 ` al nombre ` max_length `. |
| 109 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 110 | ` default='ACTIVA' ` | Asigna o pasa ` 'ACTIVA' ` al nombre ` default `. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 113 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 114 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 117 | ` class Meta: ` | Define la clase ` Meta `. |
| 118 | ` db_table = 'reservas' ` | Asigna ` 'reservas' ` a ` db_table `. |
| 119 | ` verbose_name = 'Reserva' ` | Asigna ` 'Reserva' ` a ` verbose_name `. |
| 120 | ` verbose_name_plural = 'Reservas' ` | Asigna ` 'Reservas' ` a ` verbose_name_plural `. |
| 121 | ` ordering = ['-fecha_reserva', '-id'] ` | Asigna ` ['-fecha_reserva', '-id'] ` a ` ordering `. |
| 123 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(comprador__isnull=False, solicitud__isnull=True) \| models.Q(comprador__isnull=True, solici… ` a ` constraints `. |
| 124 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 125 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 126 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 127 | ` comprador__isnull=False, ` | Asigna o pasa ` False ` al nombre ` comprador__isnull `. |
| 128 | ` solicitud__isnull=True, ` | Asigna o pasa ` True ` al nombre ` solicitud__isnull `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 130 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 131 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 132 | ` comprador__isnull=True, ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 133 | ` solicitud__isnull=False, ` | Asigna o pasa ` False ` al nombre ` solicitud__isnull `. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 135 | ` ), ` | Delimita la estructura de la instrucción de la línea 123. |
| 136 | ` name='reserva_comprador_o_solicitud', ` | Asigna o pasa ` 'reserva_comprador_o_solicitud' ` al nombre ` name `. |
| 137 | ` ), ` | Delimita la estructura de la instrucción de la línea 123. |
| 138 | ` ] ` | Delimita la estructura de la instrucción de la línea 123. |
| 140 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 141 | ` return f"Reserva {self.id} - {self.comprador}" ` | Devuelve ` f'Reserva {self.id} - {self.comprador}' ` al llamador. |
| 142 | ` @property ` | Aplica ` property ` como decorador a ` comprador_efectivo `. |
| 143 | ` def comprador_efectivo(self): ` | Define la función ` comprador_efectivo ` con los parámetros ` self `. |
| 144 | ` if self.solicitud_id is not None: ` | Ejecuta esta rama si se cumple ` self.solicitud_id is not None `. |
| 145 | ` return self.solicitud.comprador ` | Devuelve ` self.solicitud.comprador ` al llamador. |
| 147 | ` return self.comprador ` | Devuelve ` self.comprador ` al llamador. |
| 148 | ` # MODELO DETALLE DE RESERVA ` | Comentario que describe ` MODELO DETALLE DE RESERVA `. |
| 149 | ` class DetalleReserva(models.Model): ` | Define la clase ` DetalleReserva ` que hereda de ` models.Model `. |
| 151 | ` reserva = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` reserva `. |
| 152 | ` Reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 154 | ` related_name='detalles' ` | Asigna o pasa ` 'detalles' ` al nombre ` related_name `. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 151. |
| 157 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 158 | ` 'ganado.Ganado', ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 160 | ` related_name='detalles_reserva' ` | Asigna o pasa ` 'detalles_reserva' ` al nombre ` related_name `. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 163 | ` class Meta: ` | Define la clase ` Meta `. |
| 164 | ` db_table = 'detalles_reserva' ` | Asigna ` 'detalles_reserva' ` a ` db_table `. |
| 165 | ` verbose_name = 'Detalle de reserva' ` | Asigna ` 'Detalle de reserva' ` a ` verbose_name `. |
| 166 | ` verbose_name_plural = 'Detalles de reserva' ` | Asigna ` 'Detalles de reserva' ` a ` verbose_name_plural `. |
| 168 | ` constraints = [ ` | Asigna ` [models.UniqueConstraint(fields=['reserva', 'ganado'], name='unique_ganado_por_reserva')] ` a ` constraints `. |
| 169 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 170 | ` fields=['reserva', 'ganado'], ` | Asigna o pasa ` ['reserva', 'ganado'] ` al nombre ` fields `. |
| 171 | ` name='unique_ganado_por_reserva' ` | Asigna o pasa ` 'unique_ganado_por_reserva' ` al nombre ` name `. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 173 | ` ] ` | Delimita la estructura de la instrucción de la línea 168. |
| 175 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 176 | ` return ( ` | Devuelve ` f'Reserva {self.reserva_id} - Ganado {self.ganado.codigo}' ` al llamador. |
| 177 | ` f"Reserva {self.reserva_id} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` f"Ganado {self.ganado.codigo}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 180 | ` # MODELO VENTA ` | Comentario que describe ` MODELO VENTA `. |
| 181 | ` class Venta(models.Model): ` | Define la clase ` Venta ` que hereda de ` models.Model `. |
| 183 | ` ESTADOS = [ ` | Asigna ` [('PENDIENTE', 'Pendiente'), ('CONFIRMADA', 'Confirmada'), ('CANCELADA', 'Cancelada')] ` a ` ESTADOS `. |
| 184 | ` ('PENDIENTE', 'Pendiente'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 185 | ` ('CONFIRMADA', 'Confirmada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 186 | ` ('CANCELADA', 'Cancelada'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 187 | ` ] ` | Delimita la estructura de la instrucción de la línea 183. |
| 189 | ` numero_venta = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` numero_venta `. |
| 190 | ` max_length=30, ` | Asigna o pasa ` 30 ` al nombre ` max_length `. |
| 191 | ` unique=True ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 189. |
| 194 | ` comprador = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` comprador `. |
| 195 | ` 'compradores.Comprador', ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 196 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 197 | ` related_name='ventas', ` | Asigna o pasa ` 'ventas' ` al nombre ` related_name `. |
| 198 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 199 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 194. |
| 201 | ` reserva = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` reserva `. |
| 202 | ` "Reserva", ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 204 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 205 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 206 | ` related_name="ventas", ` | Asigna o pasa ` "ventas" ` al nombre ` related_name `. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 209 | ` fecha = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha `. |
| 210 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 213 | ` total = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` total `. |
| 214 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 215 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 216 | ` default=0 ` | Asigna o pasa ` 0 ` al nombre ` default `. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 219 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 220 | ` max_length=15, ` | Asigna o pasa ` 15 ` al nombre ` max_length `. |
| 221 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 222 | ` default='PENDIENTE' ` | Asigna o pasa ` 'PENDIENTE' ` al nombre ` default `. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 225 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 226 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 225. |
| 229 | ` class Meta: ` | Define la clase ` Meta `. |
| 230 | ` db_table = 'ventas' ` | Asigna ` 'ventas' ` a ` db_table `. |
| 231 | ` verbose_name = 'Venta' ` | Asigna ` 'Venta' ` a ` verbose_name `. |
| 232 | ` verbose_name_plural = 'Ventas' ` | Asigna ` 'Ventas' ` a ` verbose_name_plural `. |
| 233 | ` ordering = ['-fecha', '-id'] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 234 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(total__gte=0), name='venta_total_no_negativo'), models.CheckConstraint(condition=models.Q(c… ` a ` constraints `. |
| 235 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 236 | ` condition=models.Q(total__gte=0), ` | Asigna o pasa ` models.Q(total__gte=0) ` al nombre ` condition `. |
| 237 | ` name='venta_total_no_negativo', ` | Asigna o pasa ` 'venta_total_no_negativo' ` al nombre ` name `. |
| 238 | ` ), ` | Delimita la estructura de la instrucción de la línea 234. |
| 240 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 241 | ` condition=( ` | Asigna o pasa ` ( ` al nombre ` condition `. |
| 242 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 243 | ` comprador__isnull=False, ` | Asigna o pasa ` False ` al nombre ` comprador__isnull `. |
| 244 | ` reserva__isnull=True, ` | Asigna o pasa ` True ` al nombre ` reserva__isnull `. |
| 245 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 246 | ` \| ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 247 | ` models.Q( ` | Invoca ` models.Q ` con los argumentos indicados. |
| 248 | ` comprador__isnull=True, ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 249 | ` reserva__isnull=False, ` | Asigna o pasa ` False ` al nombre ` reserva__isnull `. |
| 250 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 251 | ` ), ` | Delimita la estructura de la instrucción de la línea 234. |
| 252 | ` name='venta_comprador_o_reserva', ` | Asigna o pasa ` 'venta_comprador_o_reserva' ` al nombre ` name `. |
| 253 | ` ), ` | Delimita la estructura de la instrucción de la línea 234. |
| 254 | ` ] ` | Delimita la estructura de la instrucción de la línea 234. |
| 255 | ` @property ` | Aplica ` property ` como decorador a ` comprador_efectivo `. |
| 256 | ` def comprador_efectivo(self): ` | Define la función ` comprador_efectivo ` con los parámetros ` self `. |
| 257 | ` if self.reserva_id is not None: ` | Ejecuta esta rama si se cumple ` self.reserva_id is not None `. |
| 258 | ` return self.reserva.comprador_efectivo ` | Devuelve ` self.reserva.comprador_efectivo ` al llamador. |
| 260 | ` return self.comprador ` | Devuelve ` self.comprador ` al llamador. |
| 261 | ` # MODELO DETALLE DE VENTA ` | Comentario que describe ` MODELO DETALLE DE VENTA `. |
| 262 | ` class DetalleVenta(models.Model): ` | Define la clase ` DetalleVenta ` que hereda de ` models.Model `. |
| 264 | ` venta = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` venta `. |
| 265 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 264. |
| 266 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 267 | ` related_name='detalles' ` | Asigna o pasa ` 'detalles' ` al nombre ` related_name `. |
| 268 | ` ) ` | Delimita la estructura de la instrucción de la línea 264. |
| 270 | ` ganado = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` ganado `. |
| 271 | ` 'ganado.Ganado', ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 272 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 273 | ` related_name='detalles_venta' ` | Asigna o pasa ` 'detalles_venta' ` al nombre ` related_name `. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 276 | ` precio_venta = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` precio_venta `. |
| 277 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 278 | ` decimal_places=2 ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 281 | ` class Meta: ` | Define la clase ` Meta `. |
| 282 | ` db_table = 'detalles_venta' ` | Asigna ` 'detalles_venta' ` a ` db_table `. |
| 283 | ` verbose_name = 'Detalle de venta' ` | Asigna ` 'Detalle de venta' ` a ` verbose_name `. |
| 284 | ` verbose_name_plural = 'Detalles de venta' ` | Asigna ` 'Detalles de venta' ` a ` verbose_name_plural `. |
| 286 | ` constraints = [ ` | Asigna ` [models.UniqueConstraint(fields=['venta', 'ganado'], name='unique_ganado_por_venta'), models.CheckConstraint(condition=models.Q(precio… ` a ` constraints `. |
| 287 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 288 | ` fields=['venta', 'ganado'], ` | Asigna o pasa ` ['venta', 'ganado'] ` al nombre ` fields `. |
| 289 | ` name='unique_ganado_por_venta' ` | Asigna o pasa ` 'unique_ganado_por_venta' ` al nombre ` name `. |
| 290 | ` ), ` | Delimita la estructura de la instrucción de la línea 286. |
| 291 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 292 | ` condition=models.Q(precio_venta__gte=0), ` | Asigna o pasa ` models.Q(precio_venta__gte=0) ` al nombre ` condition `. |
| 293 | ` name='detalle_venta_precio_no_negativo' ` | Asigna o pasa ` 'detalle_venta_precio_no_negativo' ` al nombre ` name `. |
| 294 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 295 | ` ] ` | Delimita la estructura de la instrucción de la línea 286. |
| 296 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 297 | ` return ( ` | Devuelve ` f'{self.venta.numero_venta} - {self.ganado.codigo} - Bs {self.precio_venta}' ` al llamador. |
| 298 | ` f"{self.venta.numero_venta} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 299 | ` f"{self.ganado.codigo} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 300 | ` f"Bs {self.precio_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 297. |
| 303 | ` # ========================================== ` | Comentario o separador visual del código. |
| 304 | ` # BOVIMEC - COBROS REALES DE VENTAS ` | Comentario que describe ` BOVIMEC - COBROS REALES DE VENTAS `. |
| 305 | ` # ========================================== ` | Comentario o separador visual del código. |
| 307 | ` class CobroDetalleVenta(models.Model): ` | Define la clase ` CobroDetalleVenta ` que hereda de ` models.Model `. |
| 309 | ` class Medio(models.TextChoices): ` | Define la clase ` Medio ` que hereda de ` models.TextChoices `. |
| 310 | ` EFECTIVO = "EFECTIVO", "Efectivo" ` | Asigna ` ('EFECTIVO', 'Efectivo') ` a ` EFECTIVO `. |
| 311 | ` QR = "QR", "QR" ` | Asigna ` ('QR', 'QR') ` a ` QR `. |
| 312 | ` TRANSFERENCIA = "TRANSFERENCIA", "Transferencia" ` | Asigna ` ('TRANSFERENCIA', 'Transferencia') ` a ` TRANSFERENCIA `. |
| 313 | ` OTRO = "OTRO", "Otro" ` | Asigna ` ('OTRO', 'Otro') ` a ` OTRO `. |
| 315 | ` detalle_venta = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` detalle_venta `. |
| 316 | ` "comercial.DetalleVenta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 315. |
| 317 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 318 | ` related_name="cobros", ` | Asigna o pasa ` "cobros" ` al nombre ` related_name `. |
| 319 | ` ) ` | Delimita la estructura de la instrucción de la línea 315. |
| 321 | ` fecha_cobro = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha_cobro `. |
| 323 | ` monto = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` monto `. |
| 324 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 325 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 326 | ` ) ` | Delimita la estructura de la instrucción de la línea 323. |
| 328 | ` medio = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` medio `. |
| 329 | ` max_length=20, ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 330 | ` choices=Medio.choices, ` | Asigna o pasa ` Medio.choices ` al nombre ` choices `. |
| 331 | ` ) ` | Delimita la estructura de la instrucción de la línea 328. |
| 333 | ` observacion = models.TextField(blank=True) ` | Asigna ` models.TextField(blank=True) ` a ` observacion `. |
| 335 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 336 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 335. |
| 337 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 338 | ` related_name="cobros_ventas_registrados", ` | Asigna o pasa ` "cobros_ventas_registrados" ` al nombre ` related_name `. |
| 339 | ` ) ` | Delimita la estructura de la instrucción de la línea 335. |
| 341 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 342 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 343 | ` ) ` | Delimita la estructura de la instrucción de la línea 341. |
| 345 | ` class Meta: ` | Define la clase ` Meta `. |
| 346 | ` db_table = "cobros_detalle_venta" ` | Asigna ` 'cobros_detalle_venta' ` a ` db_table `. |
| 347 | ` ordering = ["-fecha_cobro", "-id"] ` | Asigna ` ['-fecha_cobro', '-id'] ` a ` ordering `. |
| 349 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(monto__gt=0), name='cobro_detalle_monto_positivo')] ` a ` constraints `. |
| 350 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 351 | ` condition=models.Q(monto__gt=0), ` | Asigna o pasa ` models.Q(monto__gt=0) ` al nombre ` condition `. |
| 352 | ` name="cobro_detalle_monto_positivo", ` | Asigna o pasa ` "cobro_detalle_monto_positivo" ` al nombre ` name `. |
| 353 | ` ), ` | Delimita la estructura de la instrucción de la línea 349. |
| 354 | ` ] ` | Delimita la estructura de la instrucción de la línea 349. |
| 356 | ` indexes = [ ` | Asigna ` [models.Index(fields=['detalle_venta', '-fecha_cobro'], name='cobro_detalle_fecha_idx')] ` a ` indexes `. |
| 357 | ` models.Index( ` | Invoca ` models.Index ` con los argumentos indicados. |
| 358 | ` fields=["detalle_venta", "-fecha_cobro"], ` | Asigna o pasa ` ["detalle_venta", "-fecha_cobro"] ` al nombre ` fields `. |
| 359 | ` name="cobro_detalle_fecha_idx", ` | Asigna o pasa ` "cobro_detalle_fecha_idx" ` al nombre ` name `. |
| 360 | ` ), ` | Delimita la estructura de la instrucción de la línea 356. |
| 361 | ` ] ` | Delimita la estructura de la instrucción de la línea 356. |
| 363 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 364 | ` return ( ` | Devuelve ` f'Cobro {self.pk} - Detalle de venta {self.detalle_venta_id}' ` al llamador. |
| 365 | ` f"Cobro {self.pk} - " ` | Aporta un valor o parte de la instrucción iniciada en la línea 364. |
| 366 | ` f"Detalle de venta {self.detalle_venta_id}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 364. |
| 367 | ` ) ` | Delimita la estructura de la instrucción de la línea 364. |
| 368 | ` # ====================================================== ` | Comentario o separador visual del código. |
| 369 | ` # BOVIMEC-V2 \| COBROS Y ENTREGAS DE VENTAS POR CABEZAS ` | Comentario que describe ` BOVIMEC-V2 \| COBROS Y ENTREGAS DE VENTAS POR CABEZAS `. |
| 370 | ` # ====================================================== ` | Comentario o separador visual del código. |
| 372 | ` class CobroVentaCabezas(models.Model): ` | Define la clase ` CobroVentaCabezas ` que hereda de ` models.Model `. |
| 373 | ` class Medio(models.TextChoices): ` | Define la clase ` Medio ` que hereda de ` models.TextChoices `. |
| 374 | ` EFECTIVO = "EFECTIVO", "Efectivo" ` | Asigna ` ('EFECTIVO', 'Efectivo') ` a ` EFECTIVO `. |
| 375 | ` QR = "QR", "QR" ` | Asigna ` ('QR', 'QR') ` a ` QR `. |
| 376 | ` TRANSFERENCIA = "TRANSFERENCIA", "Transferencia" ` | Asigna ` ('TRANSFERENCIA', 'Transferencia') ` a ` TRANSFERENCIA `. |
| 377 | ` OTRO = "OTRO", "Otro" ` | Asigna ` ('OTRO', 'Otro') ` a ` OTRO `. |
| 379 | ` venta = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` venta `. |
| 380 | ` "comercial.Venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 379. |
| 381 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 382 | ` related_name="cobros_cabezas", ` | Asigna o pasa ` "cobros_cabezas" ` al nombre ` related_name `. |
| 383 | ` ) ` | Delimita la estructura de la instrucción de la línea 379. |
| 385 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 387 | ` monto = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` monto `. |
| 388 | ` max_digits=14, ` | Asigna o pasa ` 14 ` al nombre ` max_digits `. |
| 389 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 390 | ` ) ` | Delimita la estructura de la instrucción de la línea 387. |
| 392 | ` medio = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` medio `. |
| 393 | ` max_length=20, ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 394 | ` choices=Medio.choices, ` | Asigna o pasa ` Medio.choices ` al nombre ` choices `. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 392. |
| 397 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 398 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 399 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 400 | ` ) ` | Delimita la estructura de la instrucción de la línea 397. |
| 402 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 403 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 404 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 405 | ` related_name="cobros_cabezas_registrados", ` | Asigna o pasa ` "cobros_cabezas_registrados" ` al nombre ` related_name `. |
| 406 | ` ) ` | Delimita la estructura de la instrucción de la línea 402. |
| 408 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 409 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 410 | ` ) ` | Delimita la estructura de la instrucción de la línea 408. |
| 412 | ` class Meta: ` | Define la clase ` Meta `. |
| 413 | ` db_table = "cobros_ventas_cabezas" ` | Asigna ` 'cobros_ventas_cabezas' ` a ` db_table `. |
| 414 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 416 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(monto__gt=0), name='cobro_cabezas_monto_pos')] ` a ` constraints `. |
| 417 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 418 | ` condition=models.Q(monto__gt=0), ` | Asigna o pasa ` models.Q(monto__gt=0) ` al nombre ` condition `. |
| 419 | ` name="cobro_cabezas_monto_pos", ` | Asigna o pasa ` "cobro_cabezas_monto_pos" ` al nombre ` name `. |
| 420 | ` ), ` | Delimita la estructura de la instrucción de la línea 416. |
| 421 | ` ] ` | Delimita la estructura de la instrucción de la línea 416. |
| 424 | ` class EntregaVentaCabezas(models.Model): ` | Define la clase ` EntregaVentaCabezas ` que hereda de ` models.Model `. |
| 426 | ` venta = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` venta `. |
| 427 | ` "comercial.Venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 426. |
| 428 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 429 | ` related_name="entregas_cabezas", ` | Asigna o pasa ` "entregas_cabezas" ` al nombre ` related_name `. |
| 430 | ` ) ` | Delimita la estructura de la instrucción de la línea 426. |
| 432 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 434 | ` cantidad = models.PositiveIntegerField() ` | Asigna ` models.PositiveIntegerField() ` a ` cantidad `. |
| 436 | ` lugar = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` lugar `. |
| 437 | ` max_length=255, ` | Asigna o pasa ` 255 ` al nombre ` max_length `. |
| 438 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 439 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 440 | ` ) ` | Delimita la estructura de la instrucción de la línea 436. |
| 442 | ` observacion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` observacion `. |
| 443 | ` blank=True, ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 444 | ` default="", ` | Asigna o pasa ` "" ` al nombre ` default `. |
| 445 | ` ) ` | Delimita la estructura de la instrucción de la línea 442. |
| 447 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 448 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 450 | ` related_name="entregas_cabezas_registradas", ` | Asigna o pasa ` "entregas_cabezas_registradas" ` al nombre ` related_name `. |
| 451 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 453 | ` registrado_en = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` registrado_en `. |
| 454 | ` auto_now_add=True, ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 455 | ` ) ` | Delimita la estructura de la instrucción de la línea 453. |
| 457 | ` class Meta: ` | Define la clase ` Meta `. |
| 458 | ` db_table = "entregas_ventas_cabezas" ` | Asigna ` 'entregas_ventas_cabezas' ` a ` db_table `. |
| 459 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 461 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad__gt=0), name='entrega_cabezas_cantidad_pos')] ` a ` constraints `. |
| 462 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 463 | ` condition=models.Q(cantidad__gt=0), ` | Asigna o pasa ` models.Q(cantidad__gt=0) ` al nombre ` condition `. |
| 464 | ` name="entrega_cabezas_cantidad_pos", ` | Asigna o pasa ` "entrega_cabezas_cantidad_pos" ` al nombre ` name `. |
| 465 | ` ), ` | Delimita la estructura de la instrucción de la línea 461. |
| 466 | ` ] ` | Delimita la estructura de la instrucción de la línea 461. |
| 469 | ` class EntregaProgramadaVentaCabezas(models.Model): ` | Define la clase ` EntregaProgramadaVentaCabezas ` que hereda de ` models.Model `. |
| 470 | ` venta = models.OneToOneField( ` | Asigna el resultado de ` models.OneToOneField ` a ` venta `. |
| 471 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 470. |
| 472 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 473 | ` related_name="entrega_programada_cabezas", ` | Asigna o pasa ` "entrega_programada_cabezas" ` al nombre ` related_name `. |
| 474 | ` ) ` | Delimita la estructura de la instrucción de la línea 470. |
| 475 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 476 | ` cantidad = models.PositiveIntegerField() ` | Asigna ` models.PositiveIntegerField() ` a ` cantidad `. |
| 477 | ` lugar = models.CharField(max_length=255, blank=True, default="") ` | Asigna ` models.CharField(max_length=255, blank=True, default='') ` a ` lugar `. |
| 478 | ` observacion = models.TextField(blank=True, default="") ` | Asigna ` models.TextField(blank=True, default='') ` a ` observacion `. |
| 479 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 480 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 479. |
| 481 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 482 | ` related_name="entregas_cabezas_programadas", ` | Asigna o pasa ` "entregas_cabezas_programadas" ` al nombre ` related_name `. |
| 483 | ` ) ` | Delimita la estructura de la instrucción de la línea 479. |
| 485 | ` class Meta: ` | Define la clase ` Meta `. |
| 486 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad__gt=0), name='entrega_programada_cant_pos')] ` a ` constraints `. |
| 487 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 488 | ` condition=models.Q(cantidad__gt=0), ` | Asigna o pasa ` models.Q(cantidad__gt=0) ` al nombre ` condition `. |
| 489 | ` name="entrega_programada_cant_pos", ` | Asigna o pasa ` "entrega_programada_cant_pos" ` al nombre ` name `. |
| 490 | ` ), ` | Delimita la estructura de la instrucción de la línea 486. |
| 491 | ` ] ` | Delimita la estructura de la instrucción de la línea 486. |
