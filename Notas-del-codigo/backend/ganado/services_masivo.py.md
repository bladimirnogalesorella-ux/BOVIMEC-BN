# backend/ganado/services_masivo.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/ganado/services_masivo.py)

108 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 5 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 6 | ` from ganado.services import registrar_ganado ` | Importa ` registrar_ganado ` desde ` ganado.services `. |
| 9 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_ganado_masivo `. |
| 10 | ` def registrar_ganado_masivo( ` | Define la función ` registrar_ganado_masivo ` con los parámetros ` lote_id, animales, usuario, publicado `. |
| 11 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 13 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 14 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 15 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 16 | ` ): ` | Delimita la estructura de la instrucción de la línea 10. |
| 17 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 18 | ` Registra varios animales en un lote existente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` Utiliza el servicio individual para conservar ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` las validaciones y el historial de movimientos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 23 | ` Si falla una fila, se revierte todo el lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 24 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 26 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 27 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 28 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 29 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 30 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 31 | ` ): ` | Delimita la estructura de la instrucción de la línea 26. |
| 32 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 33 | ` "No tienes permisos para registrar ganado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 36 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(lote_id, bool) or not isinstance(lote_id, int) or lote_id <= 0 `. |
| 37 | ` isinstance(lote_id, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 38 | ` or not isinstance(lote_id, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 39 | ` or lote_id <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 40 | ` ): ` | Delimita la estructura de la instrucción de la línea 36. |
| 41 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 42 | ` "El identificador del lote es inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` if not isinstance(publicado, bool): ` | Ejecuta esta rama si se cumple ` not isinstance(publicado, bool) `. |
| 46 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 47 | ` "El estado de publicación es inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` if not isinstance(animales, list): ` | Ejecuta esta rama si se cumple ` not isinstance(animales, list) `. |
| 51 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 52 | ` "Debes enviar una lista de animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` if not 1 <= len(animales) <= 200: ` | Ejecuta esta rama si se cumple ` not 1 <= len(animales) <= 200 `. |
| 56 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 57 | ` "Debes registrar entre 1 y 200 animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=lote_id).first ` a ` lote `. |
| 61 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 62 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 63 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 64 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 67 | ` if lote is None or lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote is None or lote.estado != 'ACTIVO' `. |
| 68 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 69 | ` "El lote no existe o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` # Comprobar códigos repetidos dentro del envío. ` | Comentario que describe ` Comprobar códigos repetidos dentro del envío. `. |
| 73 | ` codigos = set() ` | Asigna ` set() ` a ` codigos `. |
| 75 | ` for indice, datos in enumerate(animales, start=1): ` | Recorre ` enumerate(animales, start=1) ` y asigna cada elemento a ` (indice, datos) `. |
| 76 | ` if not isinstance(datos, dict): ` | Ejecuta esta rama si se cumple ` not isinstance(datos, dict) `. |
| 77 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 78 | ` f"Fila {indice}: datos inválidos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 81 | ` codigo = datos.get("codigo") ` | Asigna ` datos.get('codigo') ` a ` codigo `. |
| 83 | ` if not isinstance(codigo, str) or not codigo.strip(): ` | Ejecuta esta rama si se cumple ` not isinstance(codigo, str) or not codigo.strip() `. |
| 84 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 85 | ` f"Fila {indice}: el código es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 88 | ` codigo_normalizado = codigo.strip().casefold() ` | Asigna ` codigo.strip().casefold() ` a ` codigo_normalizado `. |
| 90 | ` if codigo_normalizado in codigos: ` | Ejecuta esta rama si se cumple ` codigo_normalizado in codigos `. |
| 91 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 92 | ` f"Fila {indice}: código duplicado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 93 | ` "dentro del registro masivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 96 | ` codigos.add(codigo_normalizado) ` | Invoca ` codigos.add ` con los argumentos indicados. |
| 98 | ` registrados = [] ` | Asigna ` [] ` a ` registrados `. |
| 100 | ` # Si cualquier registro falla, @transaction.atomic ` | Comentario que describe ` Si cualquier registro falla, @transaction.atomic `. |
| 101 | ` # deshace todos los animales y movimientos creados. ` | Comentario que describe ` deshace todos los animales y movimientos creados. `. |
| 102 | ` for indice, datos in enumerate(animales, start=1): ` | Recorre ` enumerate(animales, start=1) ` y asigna cada elemento a ` (indice, datos) `. |
| 103 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 104 | ` animal = registrar_ganado( ` | Asigna el resultado de ` registrar_ganado ` a ` animal `. |
| 105 | ` codigo=datos["codigo"].strip(), ` | Asigna o pasa ` datos["codigo"].strip() ` al nombre ` codigo `. |
| 106 | ` nombre_identificador=datos[ ` | Asigna o pasa ` datos[ ` al nombre ` nombre_identificador `. |
| 107 | ` "nombre_identificador" ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 108 | ` ], ` | Delimita la estructura de la instrucción de la línea 104. |
| 109 | ` raza_id=datos["raza_id"], ` | Asigna o pasa ` datos["raza_id"] ` al nombre ` raza_id `. |
| 110 | ` sexo=datos["sexo"], ` | Asigna o pasa ` datos["sexo"] ` al nombre ` sexo `. |
| 111 | ` precio=datos["precio"], ` | Asigna o pasa ` datos["precio"] ` al nombre ` precio `. |
| 112 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 113 | ` fecha_nacimiento=datos.get( ` | Asigna o pasa ` datos.get( ` al nombre ` fecha_nacimiento `. |
| 114 | ` "fecha_nacimiento" ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 115 | ` ), ` | Delimita la estructura de la instrucción de la línea 104. |
| 116 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 117 | ` publicado=publicado, ` | Asigna o pasa ` publicado ` al nombre ` publicado `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 120 | ` registrados.append(animal) ` | Añade el elemento indicado al final de la colección. |
| 122 | ` except (ValidationError, KeyError) as error: ` | Atiende ` (ValidationError, KeyError) ` y la guarda como ` error `. |
| 123 | ` if isinstance(error, ValidationError): ` | Ejecuta esta rama si se cumple ` isinstance(error, ValidationError) `. |
| 124 | ` mensaje = "; ".join(error.messages) ` | Asigna ` '; '.join(error.messages) ` a ` mensaje `. |
| 125 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 126 | ` mensaje = ( ` | Asigna ` f'Falta el campo {error.args[0]}.' ` a ` mensaje `. |
| 127 | ` f"Falta el campo {error.args[0]}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 130 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 131 | ` f"Fila {indice}: {mensaje}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` ) from error ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 134 | ` return registrados ` | Devuelve ` registrados ` al llamador. |
