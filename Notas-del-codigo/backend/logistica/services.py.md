# backend/logistica/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/logistica/services.py)

78 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 6 | ` from .models import Ruta ` | Importa ` Ruta ` desde ` .models `. |
| 9 | ` def validar_distancia(valor): ` | Define la función ` validar_distancia ` con los parámetros ` valor `. |
| 10 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 11 | ` distancia = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` distancia `. |
| 12 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 13 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 14 | ` "La distancia debe ser un número válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 17 | ` if not distancia.is_finite(): ` | Ejecuta esta rama si se cumple ` not distancia.is_finite() `. |
| 18 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 19 | ` "La distancia debe ser un número finito." ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 22 | ` if distancia <= 0: ` | Ejecuta esta rama si se cumple ` distancia <= 0 `. |
| 23 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 24 | ` "La distancia debe ser mayor que cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 27 | ` return distancia ` | Devuelve ` distancia ` al llamador. |
| 30 | ` def listar_rutas(): ` | Define la función ` listar_rutas `. |
| 31 | ` return Ruta.objects.all().order_by( ` | Devuelve el resultado de ` Ruta.objects.all().order_by ` al llamador. |
| 32 | ` "origen", "destino", "id" ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 36 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_ruta `. |
| 37 | ` def registrar_ruta(origen, destino, distancia_km): ` | Define la función ` registrar_ruta ` con los parámetros ` origen, destino, distancia_km `. |
| 38 | ` origen = str(origen or "").strip() ` | Asigna ` str(origen or '').strip() ` a ` origen `. |
| 39 | ` destino = str(destino or "").strip() ` | Asigna ` str(destino or '').strip() ` a ` destino `. |
| 41 | ` if not origen or not destino: ` | Ejecuta esta rama si se cumple ` not origen or not destino `. |
| 42 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 43 | ` "El origen y el destino son obligatorios." ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 46 | ` if origen.casefold() == destino.casefold(): ` | Ejecuta esta rama si se cumple ` origen.casefold() == destino.casefold() `. |
| 47 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 48 | ` "El origen y el destino deben ser diferentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 51 | ` ruta = Ruta( ` | Asigna el resultado de ` Ruta ` a ` ruta `. |
| 52 | ` origen=origen, ` | Asigna o pasa ` origen ` al nombre ` origen `. |
| 53 | ` destino=destino, ` | Asigna o pasa ` destino ` al nombre ` destino `. |
| 54 | ` distancia_km=validar_distancia(distancia_km), ` | Asigna o pasa ` validar_distancia(distancia_km) ` al nombre ` distancia_km `. |
| 55 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 58 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 59 | ` ruta.save() ` | Guarda los cambios de la instancia. |
| 61 | ` return ruta ` | Devuelve ` ruta ` al llamador. |
| 64 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` actualizar_ruta `. |
| 65 | ` def actualizar_ruta( ` | Define la función ` actualizar_ruta ` con los parámetros ` ruta_id, origen, destino, distancia_km, estado `. |
| 66 | ` ruta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 67 | ` origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 68 | ` destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 69 | ` distancia_km, ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 70 | ` estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 71 | ` ): ` | Delimita la estructura de la instrucción de la línea 65. |
| 72 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 73 | ` ruta = Ruta.objects.select_for_update().get( ` | Asigna el resultado de ` Ruta.objects.select_for_update().get ` a ` ruta `. |
| 74 | ` pk=ruta_id ` | Asigna o pasa ` ruta_id ` al nombre ` pk `. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 76 | ` except (Ruta.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Ruta.DoesNotExist, ValueError, TypeError) `. |
| 77 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 78 | ` "La ruta solicitada no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 81 | ` origen = str(origen or "").strip() ` | Asigna ` str(origen or '').strip() ` a ` origen `. |
| 82 | ` destino = str(destino or "").strip() ` | Asigna ` str(destino or '').strip() ` a ` destino `. |
| 84 | ` if not origen or not destino: ` | Ejecuta esta rama si se cumple ` not origen or not destino `. |
| 85 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 86 | ` "El origen y el destino son obligatorios." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` if origen.casefold() == destino.casefold(): ` | Ejecuta esta rama si se cumple ` origen.casefold() == destino.casefold() `. |
| 90 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 91 | ` "El origen y el destino deben ser diferentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 94 | ` ruta.origen = origen ` | Asigna ` origen ` a ` ruta.origen `. |
| 95 | ` ruta.destino = destino ` | Asigna ` destino ` a ` ruta.destino `. |
| 96 | ` ruta.distancia_km = validar_distancia(distancia_km) ` | Asigna ` validar_distancia(distancia_km) ` a ` ruta.distancia_km `. |
| 97 | ` ruta.estado = estado ` | Asigna ` estado ` a ` ruta.estado `. |
| 99 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 100 | ` ruta.save() ` | Guarda los cambios de la instancia. |
| 102 | ` return ruta ` | Devuelve ` ruta ` al llamador. |
