# backend/logistica/transporte_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/logistica/transporte_services.py)

51 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import datetime ` | Importa ` datetime ` desde ` datetime `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 6 | ` from .models import Ruta, Transporte ` | Importa ` Ruta, Transporte ` desde ` .models `. |
| 9 | ` def listar_transportes(): ` | Define la función ` listar_transportes `. |
| 10 | ` return ( ` | Devuelve el resultado de ` Transporte.objects.select_related('ruta').order_by ` al llamador. |
| 11 | ` Transporte.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` .select_related("ruta") ` | Incluye relaciones en la misma consulta. |
| 13 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 17 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_transporte `. |
| 18 | ` def registrar_transporte( ` | Define la función ` registrar_transporte ` con los parámetros ` ruta_id, fecha, conductor, transportista `. |
| 19 | ` ruta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` fecha, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 21 | ` conductor, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 22 | ` transportista, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 23 | ` ): ` | Delimita la estructura de la instrucción de la línea 18. |
| 24 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 25 | ` ruta = Ruta.objects.get(pk=ruta_id) ` | Asigna ` Ruta.objects.get(pk=ruta_id) ` a ` ruta `. |
| 26 | ` except (Ruta.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Ruta.DoesNotExist, ValueError, TypeError) `. |
| 27 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 28 | ` "La ruta seleccionada no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 31 | ` if not isinstance(fecha, datetime): ` | Ejecuta esta rama si se cumple ` not isinstance(fecha, datetime) `. |
| 32 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 33 | ` "La fecha del transporte no es válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 36 | ` if fecha.tzinfo is None or fecha.utcoffset() is None: ` | Ejecuta esta rama si se cumple ` fecha.tzinfo is None or fecha.utcoffset() is None `. |
| 37 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 38 | ` "La fecha debe incluir zona horaria." ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 41 | ` conductor = str(conductor or "").strip() ` | Asigna ` str(conductor or '').strip() ` a ` conductor `. |
| 42 | ` transportista = str(transportista or "").strip() ` | Asigna ` str(transportista or '').strip() ` a ` transportista `. |
| 44 | ` if not conductor: ` | Ejecuta esta rama si se cumple ` not conductor `. |
| 45 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 46 | ` "El conductor es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` if not transportista: ` | Ejecuta esta rama si se cumple ` not transportista `. |
| 50 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 51 | ` "El transportista es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 54 | ` transporte = Transporte( ` | Asigna el resultado de ` Transporte ` a ` transporte `. |
| 55 | ` ruta=ruta, ` | Asigna o pasa ` ruta ` al nombre ` ruta `. |
| 56 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 57 | ` conductor=conductor, ` | Asigna o pasa ` conductor ` al nombre ` conductor `. |
| 58 | ` transportista=transportista, ` | Asigna o pasa ` transportista ` al nombre ` transportista `. |
| 59 | ` estado="PROGRAMADO", ` | Asigna o pasa ` "PROGRAMADO" ` al nombre ` estado `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 62 | ` transporte.full_clean() ` | Ejecuta la validación del modelo. |
| 63 | ` transporte.save() ` | Guarda los cambios de la instancia. |
| 65 | ` return transporte ` | Devuelve ` transporte ` al llamador. |
