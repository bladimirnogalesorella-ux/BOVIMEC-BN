# backend/compradores/models.py

Modelos que describen datos, relaciones y reglas de validación.

[Abrir el archivo del proyecto](../../../backend/compradores/models.py)

43 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.db import models ` | Importa ` models ` desde ` django.db `. |
| 4 | ` # MODELO COMPRADOR ` | Comentario que describe ` MODELO COMPRADOR `. |
| 5 | ` class Comprador(models.Model): ` | Define la clase ` Comprador ` que hereda de ` models.Model `. |
| 7 | ` ESTADOS = [ ` | Asigna ` [('ACTIVO', 'Activo'), ('INACTIVO', 'Inactivo')] ` a ` ESTADOS `. |
| 8 | ` ('ACTIVO', 'Activo'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` ('INACTIVO', 'Inactivo'), ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` ] ` | Delimita la estructura de la instrucción de la línea 7. |
| 12 | ` nombres = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` nombres `. |
| 13 | ` max_length=100 ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 16 | ` apellidos = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` apellidos `. |
| 17 | ` max_length=100 ` | Asigna o pasa ` 100 ` al nombre ` max_length `. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 20 | ` ci_nit = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` ci_nit `. |
| 21 | ` max_length=30, ` | Asigna o pasa ` 30 ` al nombre ` max_length `. |
| 22 | ` unique=True, ` | Asigna o pasa ` True ` al nombre ` unique `. |
| 23 | ` null=True, ` | Asigna o pasa ` True ` al nombre ` null `. |
| 24 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 27 | ` telefono = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` telefono `. |
| 28 | ` max_length=20 ` | Asigna o pasa ` 20 ` al nombre ` max_length `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 31 | ` email = models.EmailField( ` | Asigna el resultado de ` models.EmailField ` a ` email `. |
| 32 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 35 | ` direccion = models.TextField( ` | Asigna el resultado de ` models.TextField ` a ` direccion `. |
| 36 | ` blank=True ` | Asigna o pasa ` True ` al nombre ` blank `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` estado = models.CharField( ` | Asigna el resultado de ` models.CharField ` a ` estado `. |
| 40 | ` max_length=10, ` | Asigna o pasa ` 10 ` al nombre ` max_length `. |
| 41 | ` choices=ESTADOS, ` | Asigna o pasa ` ESTADOS ` al nombre ` choices `. |
| 42 | ` default='ACTIVO' ` | Asigna o pasa ` 'ACTIVO' ` al nombre ` default `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 45 | ` fecha_registro = models.DateTimeField( ` | Asigna el resultado de ` models.DateTimeField ` a ` fecha_registro `. |
| 46 | ` auto_now_add=True ` | Asigna o pasa ` True ` al nombre ` auto_now_add `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` class Meta: ` | Define la clase ` Meta `. |
| 50 | ` db_table = 'compradores' ` | Asigna ` 'compradores' ` a ` db_table `. |
| 51 | ` verbose_name = 'Comprador' ` | Asigna ` 'Comprador' ` a ` verbose_name `. |
| 52 | ` verbose_name_plural = 'Compradores' ` | Asigna ` 'Compradores' ` a ` verbose_name_plural `. |
| 53 | ` ordering = ['nombres', 'apellidos'] ` | Asigna ` ['nombres', 'apellidos'] ` a ` ordering `. |
| 55 | ` def __str__(self): ` | Define la función ` __str__ ` con los parámetros ` self `. |
| 56 | ` return f"{self.nombres} {self.apellidos}" ` | Devuelve ` f'{self.nombres} {self.apellidos}' ` al llamador. |
