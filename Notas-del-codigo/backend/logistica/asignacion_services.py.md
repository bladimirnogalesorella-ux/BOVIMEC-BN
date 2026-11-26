# backend/logistica/asignacion_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/logistica/asignacion_services.py)

91 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 5 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 6 | ` from .models import Transporte, TransporteGanado ` | Importa ` Transporte, TransporteGanado ` desde ` .models `. |
| 9 | ` # ========================================== ` | Comentario o separador visual del código. |
| 10 | ` # LISTAR GANADO ASIGNADO A UN TRANSPORTE ` | Comentario que describe ` LISTAR GANADO ASIGNADO A UN TRANSPORTE `. |
| 11 | ` # ========================================== ` | Comentario o separador visual del código. |
| 13 | ` def listar_ganado_asignado(transporte_id): ` | Define la función ` listar_ganado_asignado ` con los parámetros ` transporte_id `. |
| 14 | ` return ( ` | Devuelve el resultado de ` TransporteGanado.objects.filter(transporte_id=transporte_id).select_related('ganado', 'transporte').order_by ` al llamador. |
| 15 | ` TransporteGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` .filter(transporte_id=transporte_id) ` | Filtra los resultados con los criterios indicados. |
| 17 | ` .select_related("ganado", "transporte") ` | Incluye relaciones en la misma consulta. |
| 18 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 22 | ` # ========================================== ` | Comentario o separador visual del código. |
| 23 | ` # ASIGNAR GANADO A UN TRANSPORTE ` | Comentario que describe ` ASIGNAR GANADO A UN TRANSPORTE `. |
| 24 | ` # ========================================== ` | Comentario o separador visual del código. |
| 26 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` asignar_ganado_transporte `. |
| 27 | ` def asignar_ganado_transporte(transporte_id, ganado_id): ` | Define la función ` asignar_ganado_transporte ` con los parámetros ` transporte_id, ganado_id `. |
| 29 | ` # Verificar que exista el transporte ` | Comentario que describe ` Verificar que exista el transporte `. |
| 30 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 31 | ` transporte = Transporte.objects.get( ` | Asigna el resultado de ` Transporte.objects.get ` a ` transporte `. |
| 32 | ` pk=transporte_id ` | Asigna o pasa ` transporte_id ` al nombre ` pk `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 34 | ` except (Transporte.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Transporte.DoesNotExist, ValueError, TypeError) `. |
| 35 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 36 | ` "El transporte seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` # Bloquear el animal mientras se comprueba ` | Comentario que describe ` Bloquear el animal mientras se comprueba `. |
| 40 | ` # su disponibilidad y se crea la asignación ` | Comentario que describe ` su disponibilidad y se crea la asignación `. |
| 41 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 42 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.select_for_update().get ` a ` animal `. |
| 43 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 45 | ` .get(pk=ganado_id) ` | Invoca ` .get ` con los argumentos indicados. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 47 | ` except (Ganado.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Ganado.DoesNotExist, ValueError, TypeError) `. |
| 48 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 49 | ` "El animal seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 52 | ` # No permitir viajes cerrados ` | Comentario que describe ` No permitir viajes cerrados `. |
| 53 | ` if transporte.estado in ("CANCELADO", "FINALIZADO"): ` | Ejecuta esta rama si se cumple ` transporte.estado in ('CANCELADO', 'FINALIZADO') `. |
| 54 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 55 | ` "No se puede asignar ganado a un transporte " ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` "cancelado o finalizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 59 | ` # No permitir animales vendidos ` | Comentario que describe ` No permitir animales vendidos `. |
| 60 | ` if animal.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` animal.estado == 'VENDIDO' `. |
| 61 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 62 | ` "No se puede asignar ganado vendido " ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` "a un transporte." ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 66 | ` # Evitar repetir el animal en el mismo viaje ` | Comentario que describe ` Evitar repetir el animal en el mismo viaje `. |
| 67 | ` if TransporteGanado.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` TransporteGanado.objects.filter(transporte=transporte, ganado=animal).exists `. |
| 68 | ` transporte=transporte, ` | Asigna o pasa ` transporte ` al nombre ` transporte `. |
| 69 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 70 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 71 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 72 | ` "Este animal ya está asignado al transporte." ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 75 | ` # Evitar que el animal esté en otro viaje activo ` | Comentario que describe ` Evitar que el animal esté en otro viaje activo `. |
| 76 | ` otro_transporte = TransporteGanado.objects.filter( ` | Asigna el resultado de ` TransporteGanado.objects.filter(ganado=animal, transporte__estado__in=['PROGRAMADO', 'EN_RUTA']).exclude(transporte=transporte).exists ` a ` otro_transporte `. |
| 77 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 78 | ` transporte__estado__in=[ ` | Asigna o pasa ` [ ` al nombre ` transporte__estado__in `. |
| 79 | ` "PROGRAMADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 80 | ` "EN_RUTA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 81 | ` ], ` | Delimita la estructura de la instrucción de la línea 76. |
| 82 | ` ).exclude( ` | Excluye los resultados que coinciden con los criterios indicados. |
| 83 | ` transporte=transporte ` | Asigna o pasa ` transporte ` al nombre ` transporte `. |
| 84 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 86 | ` if otro_transporte: ` | Ejecuta esta rama si se cumple ` otro_transporte `. |
| 87 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 88 | ` "Este animal ya está asignado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` "a otro transporte activo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 92 | ` # Crear la asignación ` | Comentario que describe ` Crear la asignación `. |
| 93 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 94 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 95 | ` asignacion = TransporteGanado( ` | Asigna el resultado de ` TransporteGanado ` a ` asignacion `. |
| 96 | ` transporte=transporte, ` | Asigna o pasa ` transporte ` al nombre ` transporte `. |
| 97 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` asignacion.full_clean() ` | Ejecuta la validación del modelo. |
| 101 | ` asignacion.save() ` | Guarda los cambios de la instancia. |
| 103 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 104 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 105 | ` "No se pudo registrar la asignación. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` "Verifica que no esté duplicada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 109 | ` # Este return pertenece a la función ` | Comentario que describe ` Este return pertenece a la función `. |
| 110 | ` return asignacion ` | Devuelve ` asignacion ` al llamador. |
