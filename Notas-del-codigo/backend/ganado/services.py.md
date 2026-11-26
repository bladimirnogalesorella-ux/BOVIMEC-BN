# backend/ganado/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/ganado/services.py)

579 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 4 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 6 | ` from .models import Ganado, Lote, MovimientoLote ` | Importa ` Ganado, Lote, MovimientoLote ` desde ` .models `. |
| 9 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` ingresar_ganado_lote `. |
| 10 | ` def ingresar_ganado_lote(ganado_id, lote_id, usuario): ` | Define la función ` ingresar_ganado_lote ` con los parámetros ` ganado_id, lote_id, usuario `. |
| 11 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 12 | ` Asigna un animal a un lote activo y registra ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` automáticamente el movimiento de ingreso. ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 16 | ` # Verificar que exista un usuario autorizado ` | Comentario que describe ` Verificar que exista un usuario autorizado `. |
| 17 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 18 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 22 | ` ): ` | Delimita la estructura de la instrucción de la línea 17. |
| 23 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 24 | ` "Se requiere un administrador autorizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 27 | ` # Bloquear el animal durante la operación ` | Comentario que describe ` Bloquear el animal durante la operación `. |
| 28 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 29 | ` animal = Ganado.objects.select_for_update().get( ` | Asigna el resultado de ` Ganado.objects.select_for_update().get ` a ` animal `. |
| 30 | ` pk=ganado_id ` | Asigna o pasa ` ganado_id ` al nombre ` pk `. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 32 | ` except Ganado.DoesNotExist: ` | Atiende ` Ganado.DoesNotExist `. |
| 33 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 34 | ` "El animal seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 35 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 37 | ` # Comprobar que el lote exista y esté activo ` | Comentario que describe ` Comprobar que el lote exista y esté activo `. |
| 38 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 39 | ` lote = Lote.objects.get(pk=lote_id) ` | Asigna ` Lote.objects.get(pk=lote_id) ` a ` lote `. |
| 40 | ` except Lote.DoesNotExist: ` | Atiende ` Lote.DoesNotExist `. |
| 41 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 42 | ` "El lote seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 46 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 47 | ` "No se puede ingresar ganado a un lote inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` # Evitar asignar animales vendidos ` | Comentario que describe ` Evitar asignar animales vendidos `. |
| 51 | ` if animal.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` animal.estado == 'VENDIDO' `. |
| 52 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 53 | ` "No se puede asignar un animal vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 56 | ` # El ingreso solo corresponde a animales sin lote ` | Comentario que describe ` El ingreso solo corresponde a animales sin lote `. |
| 57 | ` if animal.lote_actual_id is not None: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id is not None `. |
| 58 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 59 | ` "El animal ya pertenece a un lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` "Debe utilizar la operación de traslado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` # Actualizar el lote actual ` | Comentario que describe ` Actualizar el lote actual `. |
| 64 | ` animal.lote_actual = lote ` | Asigna ` lote ` a ` animal.lote_actual `. |
| 65 | ` animal.save(update_fields=["lote_actual"]) ` | Guarda los cambios de la instancia. |
| 67 | ` # Registrar el historial del ingreso ` | Comentario que describe ` Registrar el historial del ingreso `. |
| 68 | ` movimiento = MovimientoLote.objects.create( ` | Asigna el resultado de ` MovimientoLote.objects.create ` a ` movimiento `. |
| 69 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 70 | ` lote_origen=None, ` | Asigna o pasa ` None ` al nombre ` lote_origen `. |
| 71 | ` lote_destino=lote, ` | Asigna o pasa ` lote ` al nombre ` lote_destino `. |
| 72 | ` tipo_movimiento="INGRESO", ` | Asigna o pasa ` "INGRESO" ` al nombre ` tipo_movimiento `. |
| 73 | ` motivo="Ingreso de ganado al lote", ` | Asigna o pasa ` "Ingreso de ganado al lote" ` al nombre ` motivo `. |
| 74 | ` usuario=usuario ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 77 | ` return movimiento ` | Devuelve ` movimiento ` al llamador. |
| 79 | ` # SERVICIO: TRASLADAR GANADO ENTRE LOTES ` | Comentario que describe ` SERVICIO: TRASLADAR GANADO ENTRE LOTES `. |
| 80 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` trasladar_ganado_lote `. |
| 81 | ` def trasladar_ganado_lote(ganado_id, lote_destino_id, usuario): ` | Define la función ` trasladar_ganado_lote ` con los parámetros ` ganado_id, lote_destino_id, usuario `. |
| 82 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 83 | ` Traslada un animal de su lote actual a otro lote activo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 85 | ` Registra el movimiento y actualiza el lote del animal ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 86 | ` dentro de una misma transacción. ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 87 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 89 | ` # 1. Verificar permisos administrativos ` | Comentario que describe ` 1. Verificar permisos administrativos `. |
| 90 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 91 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 93 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 94 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 95 | ` ): ` | Delimita la estructura de la instrucción de la línea 90. |
| 96 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 97 | ` "Se requiere un administrador autorizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 100 | ` # 2. Buscar y bloquear el animal ` | Comentario que describe ` 2. Buscar y bloquear el animal `. |
| 101 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 102 | ` animal = Ganado.objects.select_for_update().get( ` | Asigna el resultado de ` Ganado.objects.select_for_update().get ` a ` animal `. |
| 103 | ` pk=ganado_id ` | Asigna o pasa ` ganado_id ` al nombre ` pk `. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 105 | ` except Ganado.DoesNotExist: ` | Atiende ` Ganado.DoesNotExist `. |
| 106 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 107 | ` "El animal seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 110 | ` # 3. Verificar que el animal pertenezca a un lote ` | Comentario que describe ` 3. Verificar que el animal pertenezca a un lote `. |
| 111 | ` if animal.lote_actual_id is None: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id is None `. |
| 112 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 113 | ` "El animal no pertenece a ningún lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` "Debe utilizar la operación de ingreso." ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 117 | ` # 4. Verificar su estado comercial ` | Comentario que describe ` 4. Verificar su estado comercial `. |
| 118 | ` if animal.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` animal.estado == 'VENDIDO' `. |
| 119 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 120 | ` "No se puede trasladar un animal vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 123 | ` # 5. Buscar el lote de destino ` | Comentario que describe ` 5. Buscar el lote de destino `. |
| 124 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 125 | ` lote_destino = Lote.objects.get( ` | Asigna el resultado de ` Lote.objects.get ` a ` lote_destino `. |
| 126 | ` pk=lote_destino_id ` | Asigna o pasa ` lote_destino_id ` al nombre ` pk `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 128 | ` except Lote.DoesNotExist: ` | Atiende ` Lote.DoesNotExist `. |
| 129 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 130 | ` "El lote de destino no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 133 | ` # 6. Comprobar que el lote esté activo ` | Comentario que describe ` 6. Comprobar que el lote esté activo `. |
| 134 | ` if lote_destino.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote_destino.estado != 'ACTIVO' `. |
| 135 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 136 | ` "No se puede trasladar ganado a un lote inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 139 | ` # 7. Evitar traslados al mismo lote ` | Comentario que describe ` 7. Evitar traslados al mismo lote `. |
| 140 | ` if animal.lote_actual_id == lote_destino.pk: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id == lote_destino.pk `. |
| 141 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 142 | ` "El animal ya pertenece al lote seleccionado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 145 | ` # 8. Conservar el lote de origen ` | Comentario que describe ` 8. Conservar el lote de origen `. |
| 146 | ` lote_origen = animal.lote_actual ` | Asigna ` animal.lote_actual ` a ` lote_origen `. |
| 148 | ` # 9. Actualizar el lote actual ` | Comentario que describe ` 9. Actualizar el lote actual `. |
| 149 | ` animal.lote_actual = lote_destino ` | Asigna ` lote_destino ` a ` animal.lote_actual `. |
| 150 | ` animal.save(update_fields=["lote_actual"]) ` | Guarda los cambios de la instancia. |
| 152 | ` # 10. Registrar el movimiento histórico ` | Comentario que describe ` 10. Registrar el movimiento histórico `. |
| 153 | ` movimiento = MovimientoLote.objects.create( ` | Asigna el resultado de ` MovimientoLote.objects.create ` a ` movimiento `. |
| 154 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 155 | ` lote_origen=lote_origen, ` | Asigna o pasa ` lote_origen ` al nombre ` lote_origen `. |
| 156 | ` lote_destino=lote_destino, ` | Asigna o pasa ` lote_destino ` al nombre ` lote_destino `. |
| 157 | ` tipo_movimiento="TRASLADO", ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 158 | ` motivo="Traslado de ganado entre lotes", ` | Asigna o pasa ` "Traslado de ganado entre lotes" ` al nombre ` motivo `. |
| 159 | ` usuario=usuario ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 162 | ` return movimiento ` | Devuelve ` movimiento ` al llamador. |
| 164 | ` # SERVICIO: RETIRAR GANADO DE UN LOTE ` | Comentario que describe ` SERVICIO: RETIRAR GANADO DE UN LOTE `. |
| 165 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` retirar_ganado_lote `. |
| 166 | ` def retirar_ganado_lote(ganado_id, usuario, motivo): ` | Define la función ` retirar_ganado_lote ` con los parámetros ` ganado_id, usuario, motivo `. |
| 167 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 168 | ` Retira un animal de su lote actual y registra ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` el movimiento de salida. ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 171 | ` No modifica el estado comercial del animal. ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 172 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 174 | ` # Verificar permisos ` | Comentario que describe ` Verificar permisos `. |
| 175 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 176 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 177 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 178 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 179 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 180 | ` ): ` | Delimita la estructura de la instrucción de la línea 175. |
| 181 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 182 | ` "Se requiere un administrador autorizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 181. |
| 185 | ` # Verificar motivo ` | Comentario que describe ` Verificar motivo `. |
| 186 | ` if not isinstance(motivo, str) or not motivo.strip(): ` | Ejecuta esta rama si se cumple ` not isinstance(motivo, str) or not motivo.strip() `. |
| 187 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 188 | ` "Debe indicar el motivo de la salida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 191 | ` # Bloquear el animal ` | Comentario que describe ` Bloquear el animal `. |
| 192 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 193 | ` animal = Ganado.objects.select_for_update().get( ` | Asigna el resultado de ` Ganado.objects.select_for_update().get ` a ` animal `. |
| 194 | ` pk=ganado_id ` | Asigna o pasa ` ganado_id ` al nombre ` pk `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 193. |
| 196 | ` except Ganado.DoesNotExist: ` | Atiende ` Ganado.DoesNotExist `. |
| 197 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 198 | ` "El animal seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 201 | ` # Comprobar su lote actual ` | Comentario que describe ` Comprobar su lote actual `. |
| 202 | ` if animal.lote_actual_id is None: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id is None `. |
| 203 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 204 | ` "El animal no pertenece a ningún lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 207 | ` # Conservar el origen ` | Comentario que describe ` Conservar el origen `. |
| 208 | ` lote_origen = animal.lote_actual ` | Asigna ` animal.lote_actual ` a ` lote_origen `. |
| 210 | ` # Retirar el animal ` | Comentario que describe ` Retirar el animal `. |
| 211 | ` animal.lote_actual = None ` | Asigna ` None ` a ` animal.lote_actual `. |
| 212 | ` animal.save(update_fields=["lote_actual"]) ` | Guarda los cambios de la instancia. |
| 214 | ` # Registrar el historial ` | Comentario que describe ` Registrar el historial `. |
| 215 | ` movimiento = MovimientoLote.objects.create( ` | Asigna el resultado de ` MovimientoLote.objects.create ` a ` movimiento `. |
| 216 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 217 | ` lote_origen=lote_origen, ` | Asigna o pasa ` lote_origen ` al nombre ` lote_origen `. |
| 218 | ` lote_destino=None, ` | Asigna o pasa ` None ` al nombre ` lote_destino `. |
| 219 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 220 | ` motivo=motivo.strip(), ` | Asigna o pasa ` motivo.strip() ` al nombre ` motivo `. |
| 221 | ` usuario=usuario ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 224 | ` return movimiento ` | Devuelve ` movimiento ` al llamador. |
| 226 | ` # SERVICIO: REGISTRAR NUEVO GANADO ` | Comentario que describe ` SERVICIO: REGISTRAR NUEVO GANADO `. |
| 228 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 229 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 231 | ` from django.db import IntegrityError ` | Importa ` IntegrityError ` desde ` django.db `. |
| 233 | ` from .models import Raza ` | Importa ` Raza ` desde ` .models `. |
| 236 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_ganado `. |
| 237 | ` def registrar_ganado( ` | Define la función ` registrar_ganado ` con los parámetros ` codigo, nombre_identificador, raza_id, sexo, precio, usuario, fecha_nacimiento, lote_id, publicado `. |
| 238 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 239 | ` nombre_identificador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 240 | ` raza_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 241 | ` sexo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 242 | ` precio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 243 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 244 | ` fecha_nacimiento=None, ` | Asigna o pasa ` None ` al nombre ` fecha_nacimiento `. |
| 245 | ` lote_id=None, ` | Asigna o pasa ` None ` al nombre ` lote_id `. |
| 246 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 247 | ` ): ` | Delimita la estructura de la instrucción de la línea 237. |
| 248 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 249 | ` Registra un nuevo animal en BoviMec. ` | Aporta un valor o parte de la instrucción iniciada en la línea 248. |
| 251 | ` Valida los datos y registra el ingreso al lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 248. |
| 252 | ` mediante el servicio existente, si corresponde. ` | Aporta un valor o parte de la instrucción iniciada en la línea 248. |
| 253 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 248. |
| 255 | ` # 1. Validar permisos administrativos ` | Comentario que describe ` 1. Validar permisos administrativos `. |
| 256 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 257 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 256. |
| 258 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 256. |
| 259 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 256. |
| 260 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 256. |
| 261 | ` ): ` | Delimita la estructura de la instrucción de la línea 256. |
| 262 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 263 | ` "Se requiere un administrador autorizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 264 | ` ) ` | Delimita la estructura de la instrucción de la línea 262. |
| 266 | ` # 2. Validar codigo ` | Comentario que describe ` 2. Validar codigo `. |
| 267 | ` if not isinstance(codigo, str) or not codigo.strip(): ` | Ejecuta esta rama si se cumple ` not isinstance(codigo, str) or not codigo.strip() `. |
| 268 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 269 | ` "El codigo del animal es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 268. |
| 272 | ` codigo = codigo.strip() ` | Asigna ` codigo.strip() ` a ` codigo `. |
| 274 | ` if Ganado.objects.filter(codigo=codigo).exists(): ` | Ejecuta esta rama si se cumple ` Ganado.objects.filter(codigo=codigo).exists() `. |
| 275 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 276 | ` "Ya existe un animal con ese codigo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 275. |
| 277 | ` ) ` | Delimita la estructura de la instrucción de la línea 275. |
| 279 | ` # 3. Validar nombre ` | Comentario que describe ` 3. Validar nombre `. |
| 280 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(nombre_identificador, str) or not nombre_identificador.strip() `. |
| 281 | ` not isinstance(nombre_identificador, str) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 282 | ` or not nombre_identificador.strip() ` | Invoca ` nombre_identificador.strip ` con los argumentos indicados. |
| 283 | ` ): ` | Delimita la estructura de la instrucción de la línea 280. |
| 284 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 285 | ` "El nombre identificador es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 288 | ` nombre_identificador = nombre_identificador.strip() ` | Asigna ` nombre_identificador.strip() ` a ` nombre_identificador `. |
| 290 | ` # 4. Validar raza ` | Comentario que describe ` 4. Validar raza `. |
| 291 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 292 | ` raza = Raza.objects.get(pk=raza_id) ` | Asigna ` Raza.objects.get(pk=raza_id) ` a ` raza `. |
| 293 | ` except (Raza.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Raza.DoesNotExist, ValueError, TypeError) `. |
| 294 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 295 | ` "La raza seleccionada no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 296 | ` ) ` | Delimita la estructura de la instrucción de la línea 294. |
| 298 | ` # 5. Validar sexo ` | Comentario que describe ` 5. Validar sexo `. |
| 299 | ` if sexo not in ("MACHO", "HEMBRA"): ` | Ejecuta esta rama si se cumple ` sexo not in ('MACHO', 'HEMBRA') `. |
| 300 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 301 | ` "El sexo debe ser MACHO o HEMBRA." ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 302 | ` ) ` | Delimita la estructura de la instrucción de la línea 300. |
| 304 | ` # 6. Validar precio ` | Comentario que describe ` 6. Validar precio `. |
| 305 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 306 | ` precio_decimal = Decimal(str(precio)) ` | Asigna ` Decimal(str(precio)) ` a ` precio_decimal `. |
| 307 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 308 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 309 | ` "El precio debe ser un numero valido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 308. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 308. |
| 312 | ` if not precio_decimal.is_finite(): ` | Ejecuta esta rama si se cumple ` not precio_decimal.is_finite() `. |
| 313 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 314 | ` "El precio debe ser un numero finito." ` | Aporta un valor o parte de la instrucción iniciada en la línea 313. |
| 315 | ` ) ` | Delimita la estructura de la instrucción de la línea 313. |
| 317 | ` if precio_decimal < 0: ` | Ejecuta esta rama si se cumple ` precio_decimal < 0 `. |
| 318 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 319 | ` "El precio no puede ser negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 318. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 318. |
| 322 | ` # 7. Validar fecha de nacimiento ` | Comentario que describe ` 7. Validar fecha de nacimiento `. |
| 323 | ` if fecha_nacimiento is not None: ` | Ejecuta esta rama si se cumple ` fecha_nacimiento is not None `. |
| 324 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(fecha_nacimiento, date) or fecha_nacimiento > date.today() `. |
| 325 | ` not isinstance(fecha_nacimiento, date) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 326 | ` or fecha_nacimiento > date.today() ` | Invoca ` date.today ` con los argumentos indicados. |
| 327 | ` ): ` | Delimita la estructura de la instrucción de la línea 324. |
| 328 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 329 | ` "La fecha de nacimiento no es valida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 328. |
| 330 | ` ) ` | Delimita la estructura de la instrucción de la línea 328. |
| 332 | ` # 8. Validar publicacion ` | Comentario que describe ` 8. Validar publicacion `. |
| 333 | ` if not isinstance(publicado, bool): ` | Ejecuta esta rama si se cumple ` not isinstance(publicado, bool) `. |
| 334 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 335 | ` "El campo publicado debe ser verdadero o falso." ` | Aporta un valor o parte de la instrucción iniciada en la línea 334. |
| 336 | ` ) ` | Delimita la estructura de la instrucción de la línea 334. |
| 338 | ` # 9. Validar lote antes del registro ` | Comentario que describe ` 9. Validar lote antes del registro `. |
| 339 | ` if lote_id is not None: ` | Ejecuta esta rama si se cumple ` lote_id is not None `. |
| 340 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 341 | ` lote = Lote.objects.get(pk=lote_id) ` | Asigna ` Lote.objects.get(pk=lote_id) ` a ` lote `. |
| 342 | ` except (Lote.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Lote.DoesNotExist, ValueError, TypeError) `. |
| 343 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 344 | ` "El lote seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 343. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 343. |
| 347 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 348 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 349 | ` "No se puede registrar ganado en un lote inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 348. |
| 350 | ` ) ` | Delimita la estructura de la instrucción de la línea 348. |
| 352 | ` # 10. Crear animal sin lote inicialmente ` | Comentario que describe ` 10. Crear animal sin lote inicialmente `. |
| 353 | ` # El estado inicial siempre sera DISPONIBLE. ` | Comentario que describe ` El estado inicial siempre sera DISPONIBLE. `. |
| 354 | ` animal = Ganado( ` | Asigna el resultado de ` Ganado ` a ` animal `. |
| 355 | ` codigo=codigo, ` | Asigna o pasa ` codigo ` al nombre ` codigo `. |
| 356 | ` nombre_identificador=nombre_identificador, ` | Asigna o pasa ` nombre_identificador ` al nombre ` nombre_identificador `. |
| 357 | ` raza=raza, ` | Asigna o pasa ` raza ` al nombre ` raza `. |
| 358 | ` sexo=sexo, ` | Asigna o pasa ` sexo ` al nombre ` sexo `. |
| 359 | ` precio=precio_decimal, ` | Asigna o pasa ` precio_decimal ` al nombre ` precio `. |
| 360 | ` fecha_nacimiento=fecha_nacimiento, ` | Asigna o pasa ` fecha_nacimiento ` al nombre ` fecha_nacimiento `. |
| 361 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 362 | ` publicado=publicado, ` | Asigna o pasa ` publicado ` al nombre ` publicado `. |
| 363 | ` lote_actual=None, ` | Asigna o pasa ` None ` al nombre ` lote_actual `. |
| 364 | ` ) ` | Delimita la estructura de la instrucción de la línea 354. |
| 366 | ` # Ejecutar validaciones del modelo Django ` | Comentario que describe ` Ejecutar validaciones del modelo Django `. |
| 367 | ` animal.full_clean() ` | Ejecuta la validación del modelo. |
| 369 | ` # Guardar el registro en PostgreSQL ` | Comentario que describe ` Guardar el registro en PostgreSQL `. |
| 370 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 371 | ` # Un savepoint permite convertir errores de ` | Comentario que describe ` Un savepoint permite convertir errores de `. |
| 372 | ` # integridad sin dejar la transaccion inutilizable. ` | Comentario que describe ` integridad sin dejar la transaccion inutilizable. `. |
| 373 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 374 | ` animal.save() ` | Guarda los cambios de la instancia. |
| 375 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 376 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 377 | ` "No se pudo registrar el animal. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 376. |
| 378 | ` "Verifique que el codigo sea unico." ` | Aporta un valor o parte de la instrucción iniciada en la línea 376. |
| 379 | ` ) ` | Delimita la estructura de la instrucción de la línea 376. |
| 381 | ` # 11. Registrar ingreso al lote si se selecciono uno ` | Comentario que describe ` 11. Registrar ingreso al lote si se selecciono uno `. |
| 382 | ` if lote_id is not None: ` | Ejecuta esta rama si se cumple ` lote_id is not None `. |
| 383 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 384 | ` ganado_id=animal.pk, ` | Asigna o pasa ` animal.pk ` al nombre ` ganado_id `. |
| 385 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 386 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 387 | ` ) ` | Delimita la estructura de la instrucción de la línea 383. |
| 389 | ` animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 391 | ` return animal ` | Devuelve ` animal ` al llamador. |
| 393 | ` # ============================================ ` | Comentario o separador visual del código. |
| 394 | ` # BOVIMEC - REGISTRO ADMINISTRATIVO DE LOTES ` | Comentario que describe ` BOVIMEC - REGISTRO ADMINISTRATIVO DE LOTES `. |
| 395 | ` # ============================================ ` | Comentario o separador visual del código. |
| 398 | ` # ============================================ ` | Comentario o separador visual del código. |
| 399 | ` # REGISTRAR LOTE - BOVIMEC V2 ` | Comentario que describe ` REGISTRAR LOTE - BOVIMEC V2 `. |
| 400 | ` # CANTIDAD INICIAL DE BOVINOS ` | Comentario que describe ` CANTIDAD INICIAL DE BOVINOS `. |
| 401 | ` # ============================================ ` | Comentario o separador visual del código. |
| 403 | ` def registrar_lote( ` | Define la función ` registrar_lote ` con los parámetros ` codigo, nombre, usuario, descripcion, estado, cantidad_inicial, fecha_inicio, machos_iniciales, hembras_iniciales `. |
| 404 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 405 | ` nombre, ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 406 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 407 | ` descripcion="", ` | Asigna o pasa ` "" ` al nombre ` descripcion `. |
| 408 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 409 | ` cantidad_inicial=0, ` | Asigna o pasa ` 0 ` al nombre ` cantidad_inicial `. |
| 410 | ` fecha_inicio=None, ` | Asigna o pasa ` None ` al nombre ` fecha_inicio `. |
| 411 | ` machos_iniciales=0, ` | Asigna o pasa ` 0 ` al nombre ` machos_iniciales `. |
| 412 | ` hembras_iniciales=0, ` | Asigna o pasa ` 0 ` al nombre ` hembras_iniciales `. |
| 413 | ` ): ` | Delimita la estructura de la instrucción de la línea 403. |
| 414 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 416 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 417 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 418 | ` from django.utils.dateparse import parse_date ` | Importa ` parse_date ` desde ` django.utils.dateparse `. |
| 420 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 422 | ` # ======================================== ` | Comentario o separador visual del código. |
| 423 | ` # VALIDAR ADMINISTRADOR ` | Comentario que describe ` VALIDAR ADMINISTRADOR `. |
| 424 | ` # ======================================== ` | Comentario o separador visual del código. |
| 425 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 426 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 425. |
| 427 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 425. |
| 428 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 425. |
| 429 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 425. |
| 430 | ` ): ` | Delimita la estructura de la instrucción de la línea 425. |
| 431 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 432 | ` "No tienes autorización para registrar lotes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 431. |
| 435 | ` # ======================================== ` | Comentario o separador visual del código. |
| 436 | ` # LIMPIAR DATOS ` | Comentario que describe ` LIMPIAR DATOS `. |
| 437 | ` # ======================================== ` | Comentario o separador visual del código. |
| 438 | ` codigo = (codigo or "").strip().upper() ` | Asigna ` (codigo or '').strip().upper() ` a ` codigo `. |
| 439 | ` nombre = (nombre or "").strip() ` | Asigna ` (nombre or '').strip() ` a ` nombre `. |
| 440 | ` descripcion = (descripcion or "").strip() ` | Asigna ` (descripcion or '').strip() ` a ` descripcion `. |
| 441 | ` estado = (estado or "ACTIVO").strip().upper() ` | Asigna ` (estado or 'ACTIVO').strip().upper() ` a ` estado `. |
| 443 | ` # ======================================== ` | Comentario o separador visual del código. |
| 444 | ` # VALIDAR CAMPOS ` | Comentario que describe ` VALIDAR CAMPOS `. |
| 445 | ` # ======================================== ` | Comentario o separador visual del código. |
| 446 | ` if not codigo: ` | Ejecuta esta rama si se cumple ` not codigo `. |
| 447 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 448 | ` "El código del lote es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 451 | ` if not nombre: ` | Ejecuta esta rama si se cumple ` not nombre `. |
| 452 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 453 | ` "El nombre del lote es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 452. |
| 454 | ` ) ` | Delimita la estructura de la instrucción de la línea 452. |
| 456 | ` if estado not in ("ACTIVO", "INACTIVO"): ` | Ejecuta esta rama si se cumple ` estado not in ('ACTIVO', 'INACTIVO') `. |
| 457 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 458 | ` "El estado debe ser ACTIVO o INACTIVO." ` | Aporta un valor o parte de la instrucción iniciada en la línea 457. |
| 459 | ` ) ` | Delimita la estructura de la instrucción de la línea 457. |
| 461 | ` # ======================================== ` | Comentario o separador visual del código. |
| 462 | ` # VALIDAR CANTIDAD INICIAL ` | Comentario que describe ` VALIDAR CANTIDAD INICIAL `. |
| 463 | ` # ======================================== ` | Comentario o separador visual del código. |
| 464 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(cantidad_inicial, bool) or not isinstance(cantidad_inicial, int) or cantidad_inicial < 0 `. |
| 465 | ` isinstance(cantidad_inicial, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 466 | ` or not isinstance(cantidad_inicial, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 467 | ` or cantidad_inicial < 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 464. |
| 468 | ` ): ` | Delimita la estructura de la instrucción de la línea 464. |
| 469 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 470 | ` "La cantidad inicial debe ser un número " ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 471 | ` "entero igual o mayor que cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 472 | ` ) ` | Delimita la estructura de la instrucción de la línea 469. |
| 474 | ` # ======================================== ` | Comentario o separador visual del código. |
| 475 | ` # VALIDAR FECHA DE INICIO ` | Comentario que describe ` VALIDAR FECHA DE INICIO `. |
| 476 | ` # ======================================== ` | Comentario o separador visual del código. |
| 477 | ` if fecha_inicio == "": ` | Ejecuta esta rama si se cumple ` fecha_inicio == '' `. |
| 478 | ` fecha_inicio = None ` | Asigna ` None ` a ` fecha_inicio `. |
| 480 | ` if isinstance(fecha_inicio, str): ` | Ejecuta esta rama si se cumple ` isinstance(fecha_inicio, str) `. |
| 481 | ` fecha_inicio = parse_date(fecha_inicio) ` | Asigna ` parse_date(fecha_inicio) ` a ` fecha_inicio `. |
| 483 | ` if fecha_inicio is None: ` | Ejecuta esta rama si se cumple ` fecha_inicio is None `. |
| 484 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 485 | ` "La fecha de inicio no es válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 484. |
| 486 | ` ) ` | Delimita la estructura de la instrucción de la línea 484. |
| 488 | ` if ( ` | Ejecuta esta rama si se cumple ` fecha_inicio is not None and (not isinstance(fecha_inicio, date)) `. |
| 489 | ` fecha_inicio is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 488. |
| 490 | ` and not isinstance(fecha_inicio, date) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 491 | ` ): ` | Delimita la estructura de la instrucción de la línea 488. |
| 492 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 493 | ` "La fecha de inicio no es válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 492. |
| 494 | ` ) ` | Delimita la estructura de la instrucción de la línea 492. |
| 496 | ` # ======================================== ` | Comentario o separador visual del código. |
| 497 | ` # PREPARAR LOTE ` | Comentario que describe ` PREPARAR LOTE `. |
| 498 | ` # ======================================== ` | Comentario o separador visual del código. |
| 499 | ` lote = Lote( ` | Asigna el resultado de ` Lote ` a ` lote `. |
| 500 | ` codigo=codigo, ` | Asigna o pasa ` codigo ` al nombre ` codigo `. |
| 501 | ` nombre=nombre, ` | Asigna o pasa ` nombre ` al nombre ` nombre `. |
| 502 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 503 | ` estado=estado, ` | Asigna o pasa ` estado ` al nombre ` estado `. |
| 504 | ` cantidad_inicial=cantidad_inicial, ` | Asigna o pasa ` cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 505 | ` fecha_inicio=fecha_inicio, ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha_inicio `. |
| 506 | ` machos_iniciales=machos_iniciales, ` | Asigna o pasa ` machos_iniciales ` al nombre ` machos_iniciales `. |
| 507 | ` hembras_iniciales=hembras_iniciales, ` | Asigna o pasa ` hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 508 | ` ) ` | Delimita la estructura de la instrucción de la línea 499. |
| 510 | ` # Validaciones del modelo Django. ` | Comentario que describe ` Validaciones del modelo Django. `. |
| 511 | ` lote.full_clean() ` | Ejecuta la validación del modelo. |
| 513 | ` # ======================================== ` | Comentario o separador visual del código. |
| 514 | ` # GUARDAR EN POSTGRESQL ` | Comentario que describe ` GUARDAR EN POSTGRESQL `. |
| 515 | ` # ======================================== ` | Comentario o separador visual del código. |
| 516 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 517 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 518 | ` lote.save() ` | Guarda los cambios de la instancia. |
| 520 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 521 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 522 | ` "No se pudo registrar el lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 521. |
| 523 | ` "Verifica que el código sea único." ` | Aporta un valor o parte de la instrucción iniciada en la línea 521. |
| 524 | ` ) ` | Delimita la estructura de la instrucción de la línea 521. |
| 526 | ` return lote ` | Devuelve ` lote ` al llamador. |
| 529 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 530 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 531 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 533 | ` # Verificar permisos administrativos ` | Comentario que describe ` Verificar permisos administrativos `. |
| 534 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 535 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 534. |
| 536 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 534. |
| 537 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 534. |
| 538 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 534. |
| 539 | ` ): ` | Delimita la estructura de la instrucción de la línea 534. |
| 540 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 541 | ` "No tienes autorización para registrar lotes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 540. |
| 542 | ` ) ` | Delimita la estructura de la instrucción de la línea 540. |
| 544 | ` # Limpiar los datos ` | Comentario que describe ` Limpiar los datos `. |
| 545 | ` codigo = (codigo or "").strip().upper() ` | Asigna ` (codigo or '').strip().upper() ` a ` codigo `. |
| 546 | ` nombre = (nombre or "").strip() ` | Asigna ` (nombre or '').strip() ` a ` nombre `. |
| 547 | ` descripcion = (descripcion or "").strip() ` | Asigna ` (descripcion or '').strip() ` a ` descripcion `. |
| 548 | ` estado = (estado or "").strip().upper() ` | Asigna ` (estado or '').strip().upper() ` a ` estado `. |
| 550 | ` # Validar campos obligatorios ` | Comentario que describe ` Validar campos obligatorios `. |
| 551 | ` if not codigo: ` | Ejecuta esta rama si se cumple ` not codigo `. |
| 552 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 553 | ` "El código del lote es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 552. |
| 554 | ` ) ` | Delimita la estructura de la instrucción de la línea 552. |
| 556 | ` if not nombre: ` | Ejecuta esta rama si se cumple ` not nombre `. |
| 557 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 558 | ` "El nombre del lote es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 557. |
| 559 | ` ) ` | Delimita la estructura de la instrucción de la línea 557. |
| 561 | ` # Validar estado ` | Comentario que describe ` Validar estado `. |
| 562 | ` if estado not in ["ACTIVO", "INACTIVO"]: ` | Ejecuta esta rama si se cumple ` estado not in ['ACTIVO', 'INACTIVO'] `. |
| 563 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 564 | ` "El estado debe ser ACTIVO o INACTIVO." ` | Aporta un valor o parte de la instrucción iniciada en la línea 563. |
| 565 | ` ) ` | Delimita la estructura de la instrucción de la línea 563. |
| 567 | ` # Guardar en PostgreSQL ` | Comentario que describe ` Guardar en PostgreSQL `. |
| 568 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 570 | ` if Lote.objects.filter(codigo=codigo).exists(): ` | Ejecuta esta rama si se cumple ` Lote.objects.filter(codigo=codigo).exists() `. |
| 571 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 572 | ` "Ya existe un lote con ese código." ` | Aporta un valor o parte de la instrucción iniciada en la línea 571. |
| 573 | ` ) ` | Delimita la estructura de la instrucción de la línea 571. |
| 575 | ` lote = Lote( ` | Asigna el resultado de ` Lote ` a ` lote `. |
| 576 | ` codigo=codigo, ` | Asigna o pasa ` codigo ` al nombre ` codigo `. |
| 577 | ` nombre=nombre, ` | Asigna o pasa ` nombre ` al nombre ` nombre `. |
| 578 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 579 | ` estado=estado, ` | Asigna o pasa ` estado ` al nombre ` estado `. |
| 580 | ` ) ` | Delimita la estructura de la instrucción de la línea 575. |
| 582 | ` lote.full_clean() ` | Ejecuta la validación del modelo. |
| 583 | ` lote.save() ` | Guarda los cambios de la instancia. |
| 585 | ` return lote ` | Devuelve ` lote ` al llamador. |
| 587 | ` # ============================================= ` | Comentario o separador visual del código. |
| 588 | ` # BOVIMEC - EDICIÓN ADMINISTRATIVA DE LOTES ` | Comentario que describe ` BOVIMEC - EDICIÓN ADMINISTRATIVA DE LOTES `. |
| 589 | ` # ============================================= ` | Comentario o separador visual del código. |
| 591 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` archivar_lote `. |
| 592 | ` def archivar_lote(lote_id): ` | Define la función ` archivar_lote ` con los parámetros ` lote_id `. |
| 593 | ` lote = Lote.objects.select_for_update().filter(pk=lote_id).first() ` | Asigna ` Lote.objects.select_for_update().filter(pk=lote_id).first() ` a ` lote `. |
| 594 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 595 | ` raise ValidationError("El lote seleccionado no existe.") ` | Lanza la excepción ` ValidationError('El lote seleccionado no existe.') `. |
| 596 | ` if lote.archivado_en is None: ` | Ejecuta esta rama si se cumple ` lote.archivado_en is None `. |
| 597 | ` lote.archivado_en = timezone.now() ` | Asigna ` timezone.now() ` a ` lote.archivado_en `. |
| 598 | ` lote.estado = "INACTIVO" ` | Asigna ` 'INACTIVO' ` a ` lote.estado `. |
| 599 | ` lote.save(update_fields=["archivado_en", "estado"]) ` | Guarda los cambios de la instancia. |
| 600 | ` return lote ` | Devuelve ` lote ` al llamador. |
| 603 | ` def editar_lote( ` | Define la función ` editar_lote ` con los parámetros ` lote_id, nombre, descripcion, estado, usuario, machos_iniciales, hembras_iniciales `. |
| 604 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 603. |
| 605 | ` nombre, ` | Aporta un valor o parte de la instrucción iniciada en la línea 603. |
| 606 | ` descripcion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 603. |
| 607 | ` estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 603. |
| 608 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 603. |
| 609 | ` machos_iniciales=None, ` | Asigna o pasa ` None ` al nombre ` machos_iniciales `. |
| 610 | ` hembras_iniciales=None, ` | Asigna o pasa ` None ` al nombre ` hembras_iniciales `. |
| 611 | ` ): ` | Delimita la estructura de la instrucción de la línea 603. |
| 612 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 613 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 614 | ` from django.db.models import Count ` | Importa ` Count ` desde ` django.db.models `. |
| 616 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 618 | ` # Verificar autorización administrativa ` | Comentario que describe ` Verificar autorización administrativa `. |
| 619 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 620 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 619. |
| 621 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 619. |
| 622 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 619. |
| 623 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 619. |
| 624 | ` ): ` | Delimita la estructura de la instrucción de la línea 619. |
| 625 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 626 | ` "No tienes autorización para editar lotes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 625. |
| 627 | ` ) ` | Delimita la estructura de la instrucción de la línea 625. |
| 629 | ` # Limpiar los datos recibidos ` | Comentario que describe ` Limpiar los datos recibidos `. |
| 630 | ` nombre = (nombre or "").strip() ` | Asigna ` (nombre or '').strip() ` a ` nombre `. |
| 631 | ` descripcion = (descripcion or "").strip() ` | Asigna ` (descripcion or '').strip() ` a ` descripcion `. |
| 632 | ` estado = (estado or "").strip().upper() ` | Asigna ` (estado or '').strip().upper() ` a ` estado `. |
| 634 | ` # Validar nombre obligatorio ` | Comentario que describe ` Validar nombre obligatorio `. |
| 635 | ` if not nombre: ` | Ejecuta esta rama si se cumple ` not nombre `. |
| 636 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 637 | ` "El nombre del lote es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 636. |
| 638 | ` ) ` | Delimita la estructura de la instrucción de la línea 636. |
| 640 | ` # Validar estado ` | Comentario que describe ` Validar estado `. |
| 641 | ` if estado not in ("ACTIVO", "INACTIVO"): ` | Ejecuta esta rama si se cumple ` estado not in ('ACTIVO', 'INACTIVO') `. |
| 642 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 643 | ` "El estado del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 642. |
| 644 | ` ) ` | Delimita la estructura de la instrucción de la línea 642. |
| 646 | ` # Operación protegida por transacción ` | Comentario que describe ` Operación protegida por transacción `. |
| 647 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 649 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=lote_id).first ` a ` lote `. |
| 650 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 649. |
| 651 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 652 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 653 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 654 | ` ) ` | Delimita la estructura de la instrucción de la línea 649. |
| 656 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 657 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 658 | ` "El lote seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 657. |
| 659 | ` ) ` | Delimita la estructura de la instrucción de la línea 657. |
| 661 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 663 | ` # Verificar animales asignados actualmente ` | Comentario que describe ` Verificar animales asignados actualmente `. |
| 664 | ` total_animales = lote.animales.count() ` | Asigna ` lote.animales.count() ` a ` total_animales `. |
| 666 | ` if estado == "INACTIVO" and total_animales > 0: ` | Ejecuta esta rama si se cumple ` estado == 'INACTIVO' and total_animales > 0 `. |
| 667 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 668 | ` "No se puede desactivar un lote que " ` | Aporta un valor o parte de la instrucción iniciada en la línea 667. |
| 669 | ` "todavía tiene animales asignados. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 667. |
| 670 | ` "Primero traslade o retire los animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 667. |
| 671 | ` ) ` | Delimita la estructura de la instrucción de la línea 667. |
| 673 | ` # Actualizar solamente campos editables ` | Comentario que describe ` Actualizar solamente campos editables `. |
| 674 | ` lote.nombre = nombre ` | Asigna ` nombre ` a ` lote.nombre `. |
| 675 | ` lote.descripcion = descripcion ` | Asigna ` descripcion ` a ` lote.descripcion `. |
| 676 | ` lote.estado = estado ` | Asigna ` estado ` a ` lote.estado `. |
| 677 | ` if machos_iniciales is not None: ` | Ejecuta esta rama si se cumple ` machos_iniciales is not None `. |
| 678 | ` lote.machos_iniciales = machos_iniciales ` | Asigna ` machos_iniciales ` a ` lote.machos_iniciales `. |
| 679 | ` if hembras_iniciales is not None: ` | Ejecuta esta rama si se cumple ` hembras_iniciales is not None `. |
| 680 | ` lote.hembras_iniciales = hembras_iniciales ` | Asigna ` hembras_iniciales ` a ` lote.hembras_iniciales `. |
| 682 | ` # Validar antes de guardar ` | Comentario que describe ` Validar antes de guardar `. |
| 683 | ` lote.full_clean() ` | Ejecuta la validación del modelo. |
| 685 | ` lote.save( ` | Guarda los cambios de la instancia. |
| 686 | ` update_fields=[ ` | Asigna o pasa ` [ ` al nombre ` update_fields `. |
| 687 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 685. |
| 688 | ` "descripcion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 685. |
| 689 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 685. |
| 690 | ` "machos_iniciales", ` | Aporta un valor o parte de la instrucción iniciada en la línea 685. |
| 691 | ` "hembras_iniciales", ` | Aporta un valor o parte de la instrucción iniciada en la línea 685. |
| 692 | ` ] ` | Delimita la estructura de la instrucción de la línea 685. |
| 693 | ` ) ` | Delimita la estructura de la instrucción de la línea 685. |
| 695 | ` return lote ` | Devuelve ` lote ` al llamador. |
