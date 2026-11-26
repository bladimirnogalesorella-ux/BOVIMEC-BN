# backend/alimentacion/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/alimentacion/models.py)

72 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.conf import settings ` | Importa ` settings ` desde ` django.conf `. |
| 3 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 4 | ` from django.db.models.functions import Lower ` | Importa ` Lower ` desde ` django.db.models.functions `. |
| 7 | ` class Alimento(models.Model): ` | Define la clase ` Alimento ` que hereda de ` models.Model `. |
| 8 | ` nombre = models.CharField(max_length=120) ` | Asigna ` models.CharField(max_length=120) ` a ` nombre `. |
| 9 | ` activo = models.BooleanField(default=True) ` | Asigna ` models.BooleanField(default=True) ` a ` activo `. |
| 11 | ` class Meta: ` | Define la clase ` Meta `. |
| 12 | ` db_table = "alimentos" ` | Asigna ` 'alimentos' ` a ` db_table `. |
| 13 | ` ordering = ["nombre"] ` | Asigna ` ['nombre'] ` a ` ordering `. |
| 14 | ` constraints = [ ` | Asigna ` [models.UniqueConstraint(Lower('nombre'), name='alimento_nombre_ci_unico')] ` a ` constraints `. |
| 15 | ` models.UniqueConstraint( ` | Invoca ` models.UniqueConstraint ` con los argumentos indicados. |
| 16 | ` Lower("nombre"), ` | Invoca ` Lower ` con los argumentos indicados. |
| 17 | ` name="alimento_nombre_ci_unico", ` | Asigna o pasa ` "alimento_nombre_ci_unico" ` al nombre ` name `. |
| 18 | ` ), ` | Delimita la estructura de la instrucción de la línea 14. |
| 19 | ` ] ` | Delimita la estructura de la instrucción de la línea 14. |
| 21 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 22 | ` return self.nombre ` | Devuelve ` self.nombre ` al llamador. |
| 25 | ` class EntradaAlimento(models.Model): ` | Define la clase ` EntradaAlimento ` que hereda de ` models.Model `. |
| 26 | ` alimento = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` alimento `. |
| 27 | ` Alimento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 28 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 29 | ` related_name="entradas", ` | Asigna o pasa ` "entradas" ` al nombre ` related_name `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 31 | ` cantidad_kg = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` cantidad_kg `. |
| 32 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 33 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 35 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 36 | ` observacion = models.TextField(blank=True) ` | Asigna ` models.TextField(blank=True) ` a ` observacion `. |
| 37 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 38 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 42 | ` class Meta: ` | Define la clase ` Meta `. |
| 43 | ` db_table = "entradas_alimento" ` | Asigna ` 'entradas_alimento' ` a ` db_table `. |
| 44 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 45 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad_kg__gt=0), name='entrada_alimento_cantidad_positiva')] ` a ` constraints `. |
| 46 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 47 | ` condition=models.Q(cantidad_kg__gt=0), ` | Asigna o pasa ` models.Q(cantidad_kg__gt=0) ` al nombre ` condition `. |
| 48 | ` name="entrada_alimento_cantidad_positiva", ` | Asigna o pasa ` "entrada_alimento_cantidad_positiva" ` al nombre ` name `. |
| 49 | ` ), ` | Delimita la estructura de la instrucción de la línea 45. |
| 50 | ` ] ` | Delimita la estructura de la instrucción de la línea 45. |
| 53 | ` class ConsumoAlimento(models.Model): ` | Define la clase ` ConsumoAlimento ` que hereda de ` models.Model `. |
| 54 | ` alimento = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` alimento `. |
| 55 | ` Alimento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 57 | ` related_name="consumos", ` | Asigna o pasa ` "consumos" ` al nombre ` related_name `. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 59 | ` lote = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` lote `. |
| 60 | ` "ganado.Lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 61 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 62 | ` related_name="consumos_alimento", ` | Asigna o pasa ` "consumos_alimento" ` al nombre ` related_name `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 64 | ` cantidad_kg = models.DecimalField( ` | Asigna el resultado de ` models.DecimalField ` a ` cantidad_kg `. |
| 65 | ` max_digits=12, ` | Asigna o pasa ` 12 ` al nombre ` max_digits `. |
| 66 | ` decimal_places=2, ` | Asigna o pasa ` 2 ` al nombre ` decimal_places `. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` fecha = models.DateField() ` | Asigna ` models.DateField() ` a ` fecha `. |
| 69 | ` observacion = models.TextField(blank=True) ` | Asigna ` models.TextField(blank=True) ` a ` observacion `. |
| 70 | ` registrado_por = models.ForeignKey( ` | Asigna el resultado de ` models.ForeignKey ` a ` registrado_por `. |
| 71 | ` settings.AUTH_USER_MODEL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 72 | ` on_delete=models.PROTECT, ` | Asigna o pasa ` models.PROTECT ` al nombre ` on_delete `. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 75 | ` class Meta: ` | Define la clase ` Meta `. |
| 76 | ` db_table = "consumos_alimento" ` | Asigna ` 'consumos_alimento' ` a ` db_table `. |
| 77 | ` ordering = ["-fecha", "-id"] ` | Asigna ` ['-fecha', '-id'] ` a ` ordering `. |
| 78 | ` constraints = [ ` | Asigna ` [models.CheckConstraint(condition=models.Q(cantidad_kg__gt=0), name='consumo_alimento_cantidad_positiva')] ` a ` constraints `. |
| 79 | ` models.CheckConstraint( ` | Invoca ` models.CheckConstraint ` con los argumentos indicados. |
| 80 | ` condition=models.Q(cantidad_kg__gt=0), ` | Asigna o pasa ` models.Q(cantidad_kg__gt=0) ` al nombre ` condition `. |
| 81 | ` name="consumo_alimento_cantidad_positiva", ` | Asigna o pasa ` "consumo_alimento_cantidad_positiva" ` al nombre ` name `. |
| 82 | ` ), ` | Delimita la estructura de la instrucción de la línea 78. |
| 83 | ` ] ` | Delimita la estructura de la instrucción de la línea 78. |
