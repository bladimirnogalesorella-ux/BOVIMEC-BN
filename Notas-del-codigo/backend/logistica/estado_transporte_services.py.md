# backend/logistica/estado_transporte_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/logistica/estado_transporte_services.py)

50 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 5 | ` from .models import Transporte ` | Importa ` Transporte ` desde ` .models `. |
| 8 | ` # ========================================== ` | Comentario o separador visual del código. |
| 9 | ` # TRANSICIONES PERMITIDAS ` | Comentario que describe ` TRANSICIONES PERMITIDAS `. |
| 10 | ` # ========================================== ` | Comentario o separador visual del código. |
| 12 | ` TRANSICIONES = { ` | Asigna ` {'PROGRAMADO': {'EN_RUTA', 'CANCELADO'}, 'EN_RUTA': {'FINALIZADO'}, 'FINALIZADO': set(), 'CANCELADO': set()} ` a ` TRANSICIONES `. |
| 13 | ` "PROGRAMADO": {"EN_RUTA", "CANCELADO"}, ` | Especifica el valor o tipo de ` PROGRAMADO ` mediante ` {"EN_RUTA", "CANCELADO"} `. |
| 14 | ` "EN_RUTA": {"FINALIZADO"}, ` | Especifica el valor o tipo de ` EN_RUTA ` mediante ` {"FINALIZADO"} `. |
| 15 | ` "FINALIZADO": set(), ` | Especifica el valor o tipo de ` FINALIZADO ` mediante ` set() `. |
| 16 | ` "CANCELADO": set(), ` | Especifica el valor o tipo de ` CANCELADO ` mediante ` set() `. |
| 17 | ` } ` | Delimita la estructura de la instrucción de la línea 12. |
| 20 | ` # ========================================== ` | Comentario o separador visual del código. |
| 21 | ` # CAMBIAR ESTADO DEL TRANSPORTE ` | Comentario que describe ` CAMBIAR ESTADO DEL TRANSPORTE `. |
| 22 | ` # ========================================== ` | Comentario o separador visual del código. |
| 24 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` cambiar_estado_transporte `. |
| 25 | ` def cambiar_estado_transporte(transporte_id, nuevo_estado): ` | Define la función ` cambiar_estado_transporte ` con los parámetros ` transporte_id, nuevo_estado `. |
| 27 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 28 | ` transporte = ( ` | Asigna el resultado de ` Transporte.objects.select_for_update().get ` a ` transporte `. |
| 29 | ` Transporte.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 30 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 31 | ` .get(pk=transporte_id) ` | Invoca ` .get ` con los argumentos indicados. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 34 | ` except (Transporte.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Transporte.DoesNotExist, ValueError, TypeError) `. |
| 35 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 36 | ` "El transporte seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` nuevo_estado = str(nuevo_estado or "").strip().upper() ` | Asigna ` str(nuevo_estado or '').strip().upper() ` a ` nuevo_estado `. |
| 40 | ` estado_actual = transporte.estado ` | Asigna ` transporte.estado ` a ` estado_actual `. |
| 42 | ` if nuevo_estado not in TRANSICIONES: ` | Ejecuta esta rama si se cumple ` nuevo_estado not in TRANSICIONES `. |
| 43 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 44 | ` "El estado solicitado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 47 | ` if nuevo_estado == estado_actual: ` | Ejecuta esta rama si se cumple ` nuevo_estado == estado_actual `. |
| 48 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 49 | ` "El transporte ya tiene ese estado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 52 | ` estados_permitidos = TRANSICIONES.get( ` | Asigna el resultado de ` TRANSICIONES.get ` a ` estados_permitidos `. |
| 53 | ` estado_actual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` set() ` | Invoca ` set ` con los argumentos indicados. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 57 | ` if nuevo_estado not in estados_permitidos: ` | Ejecuta esta rama si se cumple ` nuevo_estado not in estados_permitidos `. |
| 58 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 59 | ` f"No se puede cambiar de {estado_actual} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` f"a {nuevo_estado}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` transporte.estado = nuevo_estado ` | Asigna ` nuevo_estado ` a ` transporte.estado `. |
| 65 | ` transporte.full_clean() ` | Ejecuta la validación del modelo. |
| 66 | ` transporte.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 68 | ` return transporte ` | Devuelve ` transporte ` al llamador. |
