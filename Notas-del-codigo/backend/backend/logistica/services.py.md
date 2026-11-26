# backend/backend/logistica/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/backend/logistica/services.py)

88 líneas con contenido en el archivo de referencia.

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
| 32 | ` "origen", ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 33 | ` "destino", ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 34 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 35 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 38 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_ruta `. |
| 39 | ` def registrar_ruta( ` | Define la función ` registrar_ruta ` con los parámetros ` origen, destino, distancia_km `. |
| 40 | ` origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 42 | ` distancia_km, ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 43 | ` ): ` | Delimita la estructura de la instrucción de la línea 39. |
| 44 | ` origen = str(origen or "").strip() ` | Asigna ` str(origen or '').strip() ` a ` origen `. |
| 45 | ` destino = str(destino or "").strip() ` | Asigna ` str(destino or '').strip() ` a ` destino `. |
| 47 | ` if not origen or not destino: ` | Ejecuta esta rama si se cumple ` not origen or not destino `. |
| 48 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 49 | ` "El origen y el destino son obligatorios." ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 52 | ` if origen.casefold() == destino.casefold(): ` | Ejecuta esta rama si se cumple ` origen.casefold() == destino.casefold() `. |
| 53 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 54 | ` "El origen y el destino deben ser diferentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 57 | ` ruta = Ruta( ` | Asigna el resultado de ` Ruta ` a ` ruta `. |
| 58 | ` origen=origen, ` | Asigna o pasa ` origen ` al nombre ` origen `. |
| 59 | ` destino=destino, ` | Asigna o pasa ` destino ` al nombre ` destino `. |
| 60 | ` distancia_km=validar_distancia( ` | Asigna o pasa ` validar_distancia( ` al nombre ` distancia_km `. |
| 61 | ` distancia_km ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 62 | ` ), ` | Delimita la estructura de la instrucción de la línea 57. |
| 63 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 66 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 67 | ` ruta.save() ` | Guarda los cambios de la instancia. |
| 69 | ` return ruta ` | Devuelve ` ruta ` al llamador. |
| 72 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` actualizar_ruta `. |
| 73 | ` def actualizar_ruta( ` | Define la función ` actualizar_ruta ` con los parámetros ` ruta_id, origen, destino, distancia_km, estado `. |
| 74 | ` ruta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` origen, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 76 | ` destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 77 | ` distancia_km, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 78 | ` estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 79 | ` ): ` | Delimita la estructura de la instrucción de la línea 73. |
| 80 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 81 | ` ruta = Ruta.objects.select_for_update().get( ` | Asigna el resultado de ` Ruta.objects.select_for_update().get ` a ` ruta `. |
| 82 | ` pk=ruta_id ` | Asigna o pasa ` ruta_id ` al nombre ` pk `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 81. |
| 84 | ` except (Ruta.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Ruta.DoesNotExist, ValueError, TypeError) `. |
| 85 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 86 | ` "La ruta solicitada no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` origen = str(origen or "").strip() ` | Asigna ` str(origen or '').strip() ` a ` origen `. |
| 90 | ` destino = str(destino or "").strip() ` | Asigna ` str(destino or '').strip() ` a ` destino `. |
| 92 | ` if not origen or not destino: ` | Ejecuta esta rama si se cumple ` not origen or not destino `. |
| 93 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 94 | ` "El origen y el destino son obligatorios." ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 97 | ` if origen.casefold() == destino.casefold(): ` | Ejecuta esta rama si se cumple ` origen.casefold() == destino.casefold() `. |
| 98 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 99 | ` "El origen y el destino deben ser diferentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 102 | ` ruta.origen = origen ` | Asigna ` origen ` a ` ruta.origen `. |
| 103 | ` ruta.destino = destino ` | Asigna ` destino ` a ` ruta.destino `. |
| 104 | ` ruta.distancia_km = validar_distancia( ` | Asigna el resultado de ` validar_distancia ` a ` ruta.distancia_km `. |
| 105 | ` distancia_km ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 107 | ` ruta.estado = estado ` | Asigna ` estado ` a ` ruta.estado `. |
| 109 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 110 | ` ruta.save() ` | Guarda los cambios de la instancia. |
| 112 | ` return ruta ` | Devuelve ` ruta ` al llamador. |
