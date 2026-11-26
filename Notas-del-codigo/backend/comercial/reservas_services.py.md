# backend/comercial/reservas_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/comercial/reservas_services.py)

272 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import datetime ` | Importa ` datetime ` desde ` datetime `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 6 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 10 | ` from comercial.models import Reserva, DetalleReserva ` | Importa ` Reserva, DetalleReserva ` desde ` comercial.models `. |
| 13 | ` # ========================================== ` | Comentario o separador visual del código. |
| 14 | ` # BOVIMEC - SERVICIOS DE RESERVAS ` | Comentario que describe ` BOVIMEC - SERVICIOS DE RESERVAS `. |
| 15 | ` # ========================================== ` | Comentario o separador visual del código. |
| 18 | ` def validar_administrador(usuario): ` | Define la función ` validar_administrador ` con los parámetros ` usuario `. |
| 19 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 20 | ` Comprueba los permisos administrativos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 23 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (usuario and usuario.is_authenticated and usuario.is_active and usuario.is_staff) `. |
| 24 | ` usuario ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` and usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` and usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 27 | ` and usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 28 | ` ): ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 30 | ` "No tienes autorización para gestionar reservas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 34 | ` def validar_fecha_vencimiento(fecha): ` | Define la función ` validar_fecha_vencimiento ` con los parámetros ` fecha `. |
| 35 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 36 | ` Comprueba que la fecha sea válida y futura. ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 39 | ` if not isinstance(fecha, datetime): ` | Ejecuta esta rama si se cumple ` not isinstance(fecha, datetime) `. |
| 40 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 41 | ` "Debe proporcionar una fecha de vencimiento válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 44 | ` if timezone.is_naive(fecha): ` | Ejecuta esta rama si se cumple ` timezone.is_naive(fecha) `. |
| 45 | ` fecha = timezone.make_aware( ` | Asigna el resultado de ` timezone.make_aware ` a ` fecha `. |
| 46 | ` fecha, ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` timezone.get_current_timezone(), ` | Invoca ` timezone.get_current_timezone ` con los argumentos indicados. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 50 | ` if fecha <= timezone.now(): ` | Ejecuta esta rama si se cumple ` fecha <= timezone.now() `. |
| 51 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 52 | ` "La fecha de vencimiento debe ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` return fecha ` | Devuelve ` fecha ` al llamador. |
| 58 | ` # ========================================== ` | Comentario o separador visual del código. |
| 59 | ` # REGISTRAR RESERVA ` | Comentario que describe ` REGISTRAR RESERVA `. |
| 60 | ` # ========================================== ` | Comentario o separador visual del código. |
| 62 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_reserva `. |
| 63 | ` def registrar_reserva( ` | Define la función ` registrar_reserva ` con los parámetros ` comprador_id, ganado_ids, fecha_vencimiento, usuario, observacion `. |
| 64 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ganado_ids, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 66 | ` fecha_vencimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 67 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 68 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 69 | ` ): ` | Delimita la estructura de la instrucción de la línea 63. |
| 70 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 71 | ` Registra una reserva activa. ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 73 | ` Los animales cambian de DISPONIBLE a RESERVADO. ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 75 | ` No registra ventas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 76 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 78 | ` validar_administrador(usuario) ` | Invoca ` validar_administrador ` con los argumentos indicados. |
| 80 | ` fecha_vencimiento = validar_fecha_vencimiento( ` | Asigna el resultado de ` validar_fecha_vencimiento ` a ` fecha_vencimiento `. |
| 81 | ` fecha_vencimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 84 | ` if not isinstance(ganado_ids, (list, tuple)): ` | Ejecuta esta rama si se cumple ` not isinstance(ganado_ids, (list, tuple)) `. |
| 85 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 86 | ` "Debe proporcionar una lista de animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` if not ganado_ids: ` | Ejecuta esta rama si se cumple ` not ganado_ids `. |
| 90 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 91 | ` "Debe seleccionar al menos un animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 94 | ` if any( ` | Ejecuta esta rama si se cumple el resultado de ` any `. |
| 95 | ` not isinstance(pk, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 96 | ` or isinstance(pk, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 97 | ` or pk <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 98 | ` for pk in ganado_ids ` | Recorre los elementos según ` pk in ganado_ids `. |
| 99 | ` ): ` | Delimita la estructura de la instrucción de la línea 94. |
| 100 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 101 | ` "Los identificadores de animales no son válidos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 102 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 104 | ` if len(ganado_ids) != len(set(ganado_ids)): ` | Ejecuta esta rama si se cumple ` len(ganado_ids) != len(set(ganado_ids)) `. |
| 105 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 106 | ` "No puede reservar el mismo animal dos veces." ` | Aporta un valor o parte de la instrucción iniciada en la línea 105. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 109 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 110 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 111 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 114 | ` comprador = Comprador.objects.filter( ` | Asigna el resultado de ` Comprador.objects.filter(pk=comprador_id, estado='ACTIVO').first ` a ` comprador `. |
| 115 | ` pk=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 116 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 117 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 119 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 120 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 121 | ` "El comprador no existe o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 124 | ` # Bloquear las filas durante la transacción. ` | Comentario que describe ` Bloquear las filas durante la transacción. `. |
| 125 | ` # Así evitamos que dos operaciones reserven ` | Comentario que describe ` Así evitamos que dos operaciones reserven `. |
| 126 | ` # simultáneamente los mismos animales. ` | Comentario que describe ` simultáneamente los mismos animales. `. |
| 128 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 129 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 131 | ` .filter(pk__in=ganado_ids) ` | Filtra los resultados con los criterios indicados. |
| 132 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 135 | ` if len(animales) != len(ganado_ids): ` | Ejecuta esta rama si se cumple ` len(animales) != len(ganado_ids) `. |
| 136 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 137 | ` "Uno o más animales no existen." ` | Aporta un valor o parte de la instrucción iniciada en la línea 136. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 136. |
| 140 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 141 | ` if animal.estado != "DISPONIBLE": ` | Ejecuta esta rama si se cumple ` animal.estado != 'DISPONIBLE' `. |
| 142 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 143 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 144 | ` "no está disponible para reservar." ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` # Crear la reserva ` | Comentario que describe ` Crear la reserva `. |
| 148 | ` reserva = Reserva( ` | Asigna el resultado de ` Reserva ` a ` reserva `. |
| 149 | ` comprador=comprador, ` | Asigna o pasa ` comprador ` al nombre ` comprador `. |
| 150 | ` fecha_vencimiento=fecha_vencimiento, ` | Asigna o pasa ` fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 151 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 152 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 155 | ` reserva.full_clean() ` | Ejecuta la validación del modelo. |
| 156 | ` reserva.save() ` | Guarda los cambios de la instancia. |
| 158 | ` # Relacionar los animales con la reserva ` | Comentario que describe ` Relacionar los animales con la reserva `. |
| 159 | ` DetalleReserva.objects.bulk_create([ ` | Invoca ` DetalleReserva.objects.bulk_create ` con los argumentos indicados. |
| 160 | ` DetalleReserva( ` | Invoca ` DetalleReserva ` con los argumentos indicados. |
| 161 | ` reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 162 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 159. |
| 164 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 165 | ` ]) ` | Delimita la estructura de la instrucción de la línea 159. |
| 167 | ` # Cambiar la disponibilidad ` | Comentario que describe ` Cambiar la disponibilidad `. |
| 168 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 169 | ` animal.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` animal.estado `. |
| 171 | ` Ganado.objects.bulk_update( ` | Invoca ` Ganado.objects.bulk_update ` con los argumentos indicados. |
| 172 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 173 | ` ["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 176 | ` return reserva ` | Devuelve ` reserva ` al llamador. |
| 179 | ` # ========================================== ` | Comentario o separador visual del código. |
| 180 | ` # CANCELAR RESERVA ` | Comentario que describe ` CANCELAR RESERVA `. |
| 181 | ` # ========================================== ` | Comentario o separador visual del código. |
| 183 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` cancelar_reserva `. |
| 184 | ` def cancelar_reserva( ` | Define la función ` cancelar_reserva ` con los parámetros ` reserva_id, usuario, motivo `. |
| 185 | ` reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 186 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 187 | ` motivo="", ` | Asigna o pasa ` "" ` al nombre ` motivo `. |
| 188 | ` ): ` | Delimita la estructura de la instrucción de la línea 184. |
| 189 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 190 | ` Cancela una reserva activa y libera ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 191 | ` sus animales, si siguen reservados. ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 192 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 194 | ` validar_administrador(usuario) ` | Invoca ` validar_administrador ` con los argumentos indicados. |
| 196 | ` if not isinstance(motivo, str): ` | Ejecuta esta rama si se cumple ` not isinstance(motivo, str) `. |
| 197 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 198 | ` "El motivo debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 201 | ` reserva = ( ` | Asigna el resultado de ` Reserva.objects.select_for_update().filter(pk=reserva_id).first ` a ` reserva `. |
| 202 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 204 | ` .filter(pk=reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 205 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 208 | ` if reserva is None: ` | Ejecuta esta rama si se cumple ` reserva is None `. |
| 209 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 210 | ` "La reserva no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 213 | ` if reserva.estado != "ACTIVA": ` | Ejecuta esta rama si se cumple ` reserva.estado != 'ACTIVA' `. |
| 214 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 215 | ` "Solamente se pueden cancelar reservas activas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
| 218 | ` animales_ids = list( ` | Asigna el resultado de ` list ` a ` animales_ids `. |
| 219 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 220 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 221 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 224 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 225 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 227 | ` .filter(pk__in=animales_ids) ` | Filtra los resultados con los criterios indicados. |
| 228 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 229 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 231 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 232 | ` if animal.estado == "RESERVADO": ` | Ejecuta esta rama si se cumple ` animal.estado == 'RESERVADO' `. |
| 233 | ` animal.estado = "DISPONIBLE" ` | Asigna ` 'DISPONIBLE' ` a ` animal.estado `. |
| 235 | ` Ganado.objects.bulk_update( ` | Invoca ` Ganado.objects.bulk_update ` con los argumentos indicados. |
| 236 | ` [ ` | Delimita la estructura de la instrucción de la línea 235. |
| 237 | ` animal ` | Aporta un valor o parte de la instrucción iniciada en la línea 235. |
| 238 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 239 | ` if animal.estado == "DISPONIBLE" ` | Decide si ejecuta la rama según ` animal.estado == "DISPONIBLE" `. |
| 240 | ` ], ` | Delimita la estructura de la instrucción de la línea 235. |
| 241 | ` ["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 235. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 244 | ` reserva.estado = "CANCELADA" ` | Asigna ` 'CANCELADA' ` a ` reserva.estado `. |
| 246 | ` if motivo.strip(): ` | Ejecuta esta rama si se cumple ` motivo.strip() `. |
| 247 | ` texto = f"Cancelación: {motivo.strip()}" ` | Asigna ` f'Cancelación: {motivo.strip()}' ` a ` texto `. |
| 249 | ` reserva.observacion = ( ` | Asigna ` f'{reserva.observacion}\n{texto}'.strip() ` a ` reserva.observacion `. |
| 250 | ` f"{reserva.observacion}\n{texto}".strip() ` | Invoca ` .strip ` con los argumentos indicados. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 249. |
| 253 | ` reserva.save( ` | Guarda los cambios de la instancia. |
| 254 | ` update_fields=["estado", "observacion"] ` | Asigna o pasa ` ["estado", "observacion"] ` al nombre ` update_fields `. |
| 255 | ` ) ` | Delimita la estructura de la instrucción de la línea 253. |
| 257 | ` return reserva ` | Devuelve ` reserva ` al llamador. |
| 260 | ` # ========================================== ` | Comentario o separador visual del código. |
| 261 | ` # VENCER RESERVAS ` | Comentario que describe ` VENCER RESERVAS `. |
| 262 | ` # ========================================== ` | Comentario o separador visual del código. |
| 264 | ` def vencer_reservas(): ` | Define la función ` vencer_reservas `. |
| 265 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 266 | ` Identifica reservas activas cuyo plazo terminó. ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 268 | ` Se ejecutará desde una tarea programada ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 269 | ` en una etapa posterior. ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 270 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 272 | ` ahora = timezone.now() ` | Asigna ` timezone.now() ` a ` ahora `. |
| 274 | ` ids_vencidos = list( ` | Asigna el resultado de ` list ` a ` ids_vencidos `. |
| 275 | ` Reserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 276 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 277 | ` fecha_vencimiento__lte=ahora, ` | Asigna o pasa ` ahora ` al nombre ` fecha_vencimiento__lte `. |
| 278 | ` ).values_list("pk", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 281 | ` total = 0 ` | Asigna ` 0 ` a ` total `. |
| 283 | ` for reserva_id in ids_vencidos: ` | Recorre ` ids_vencidos ` y asigna cada elemento a ` reserva_id `. |
| 284 | ` if vencer_reserva_individual( ` | Ejecuta esta rama si se cumple el resultado de ` vencer_reserva_individual `. |
| 285 | ` reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` ahora, ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 287 | ` ): ` | Delimita la estructura de la instrucción de la línea 284. |
| 288 | ` total += 1 ` | Actualiza ` total ` usando su valor anterior y ` 1 `. |
| 290 | ` return total ` | Devuelve ` total ` al llamador. |
| 293 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` vencer_reserva_individual `. |
| 294 | ` def vencer_reserva_individual( ` | Define la función ` vencer_reserva_individual ` con los parámetros ` reserva_id, ahora `. |
| 295 | ` reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 294. |
| 296 | ` ahora=None, ` | Asigna o pasa ` None ` al nombre ` ahora `. |
| 297 | ` ): ` | Delimita la estructura de la instrucción de la línea 294. |
| 298 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 299 | ` Procesa una reserva vencida de forma atómica. ` | Aporta un valor o parte de la instrucción iniciada en la línea 298. |
| 300 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 298. |
| 302 | ` if ahora is None: ` | Ejecuta esta rama si se cumple ` ahora is None `. |
| 303 | ` ahora = timezone.now() ` | Asigna ` timezone.now() ` a ` ahora `. |
| 305 | ` reserva = ( ` | Asigna el resultado de ` Reserva.objects.select_for_update().filter(pk=reserva_id).first ` a ` reserva `. |
| 306 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 305. |
| 307 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 308 | ` .filter(pk=reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 309 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 305. |
| 312 | ` if reserva is None: ` | Ejecuta esta rama si se cumple ` reserva is None `. |
| 313 | ` return False ` | Devuelve ` False ` al llamador. |
| 315 | ` if reserva.estado != "ACTIVA": ` | Ejecuta esta rama si se cumple ` reserva.estado != 'ACTIVA' `. |
| 316 | ` return False ` | Devuelve ` False ` al llamador. |
| 318 | ` if reserva.fecha_vencimiento > ahora: ` | Ejecuta esta rama si se cumple ` reserva.fecha_vencimiento > ahora `. |
| 319 | ` return False ` | Devuelve ` False ` al llamador. |
| 321 | ` animales_ids = list( ` | Asigna el resultado de ` list ` a ` animales_ids `. |
| 322 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 323 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 324 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 325 | ` ) ` | Delimita la estructura de la instrucción de la línea 321. |
| 327 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 328 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 327. |
| 329 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 330 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 331 | ` pk__in=animales_ids, ` | Asigna o pasa ` animales_ids ` al nombre ` pk__in `. |
| 332 | ` estado="RESERVADO", ` | Asigna o pasa ` "RESERVADO" ` al nombre ` estado `. |
| 333 | ` ) ` | Delimita la estructura de la instrucción de la línea 327. |
| 334 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 335 | ` ) ` | Delimita la estructura de la instrucción de la línea 327. |
| 337 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 338 | ` animal.estado = "DISPONIBLE" ` | Asigna ` 'DISPONIBLE' ` a ` animal.estado `. |
| 340 | ` if animales: ` | Ejecuta esta rama si se cumple ` animales `. |
| 341 | ` Ganado.objects.bulk_update( ` | Invoca ` Ganado.objects.bulk_update ` con los argumentos indicados. |
| 342 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 341. |
| 343 | ` ["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 341. |
| 344 | ` ) ` | Delimita la estructura de la instrucción de la línea 341. |
| 346 | ` reserva.estado = "VENCIDA" ` | Asigna ` 'VENCIDA' ` a ` reserva.estado `. |
| 347 | ` reserva.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 349 | ` return True ` | Devuelve ` True ` al llamador. |
