# backend/comercial/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/comercial/services.py)

209 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 5 | ` from compradores.services import registrar_comprador_publico ` | Importa ` registrar_comprador_publico ` desde ` compradores.services `. |
| 6 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 7 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 9 | ` from .models import SolicitudCompra, DetalleSolicitud ` | Importa ` SolicitudCompra, DetalleSolicitud ` desde ` .models `. |
| 12 | ` # ========================================== ` | Comentario o separador visual del código. |
| 13 | ` # BOVIMEC - SEGURIDAD ADMINISTRATIVA ` | Comentario que describe ` BOVIMEC - SEGURIDAD ADMINISTRATIVA `. |
| 14 | ` # ========================================== ` | Comentario o separador visual del código. |
| 16 | ` def validar_administrador(usuario): ` | Define la función ` validar_administrador ` con los parámetros ` usuario `. |
| 17 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (usuario and usuario.is_authenticated and usuario.is_active and usuario.is_staff) `. |
| 18 | ` usuario ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` and usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` and usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` and usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 22 | ` ): ` | Delimita la estructura de la instrucción de la línea 17. |
| 23 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 24 | ` "No tienes autorización para realizar esta operación." ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` # ========================================== ` | Comentario o separador visual del código. |
| 29 | ` # REGISTRAR SOLICITUD DE COMPRA ` | Comentario que describe ` REGISTRAR SOLICITUD DE COMPRA `. |
| 30 | ` # ========================================== ` | Comentario o separador visual del código. |
| 32 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_solicitud_compra `. |
| 33 | ` def registrar_solicitud_compra( ` | Define la función ` registrar_solicitud_compra ` con los parámetros ` comprador_id, ganado_ids, observacion `. |
| 34 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 35 | ` ganado_ids, ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 36 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 37 | ` ): ` | Delimita la estructura de la instrucción de la línea 33. |
| 38 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 39 | ` Registra una solicitud pendiente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` No reserva animales ni modifica su ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 42 | ` estado comercial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 43 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 45 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 46 | ` comprador = Comprador.objects.get( ` | Asigna el resultado de ` Comprador.objects.get ` a ` comprador `. |
| 47 | ` pk=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 48 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` except Comprador.DoesNotExist: ` | Atiende ` Comprador.DoesNotExist `. |
| 51 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 52 | ` "El comprador no existe o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` if not isinstance(ganado_ids, (list, tuple)): ` | Ejecuta esta rama si se cumple ` not isinstance(ganado_ids, (list, tuple)) `. |
| 56 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 57 | ` "Debe proporcionar una lista de animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` if not ganado_ids: ` | Ejecuta esta rama si se cumple ` not ganado_ids `. |
| 61 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 62 | ` "Debe seleccionar al menos un animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 65 | ` if len(ganado_ids) != len(set(ganado_ids)): ` | Ejecuta esta rama si se cumple ` len(ganado_ids) != len(set(ganado_ids)) `. |
| 66 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 67 | ` "No puede seleccionar el mismo animal dos veces." ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 70 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 71 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 72 | ` pk__in=ganado_ids, ` | Asigna o pasa ` ganado_ids ` al nombre ` pk__in `. |
| 73 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 74 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 78 | ` if len(animales) != len(ganado_ids): ` | Ejecuta esta rama si se cumple ` len(animales) != len(ganado_ids) `. |
| 79 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 80 | ` "Uno o más animales no están disponibles " ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` "o no están publicados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 84 | ` solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` solicitud `. |
| 85 | ` comprador=comprador, ` | Asigna o pasa ` comprador ` al nombre ` comprador `. |
| 86 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 87 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 90 | ` DetalleSolicitud.objects.bulk_create( ` | Invoca ` DetalleSolicitud.objects.bulk_create ` con los argumentos indicados. |
| 91 | ` [ ` | Delimita la estructura de la instrucción de la línea 90. |
| 92 | ` DetalleSolicitud( ` | Invoca ` DetalleSolicitud ` con los argumentos indicados. |
| 93 | ` solicitud=solicitud, ` | Asigna o pasa ` solicitud ` al nombre ` solicitud `. |
| 94 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 96 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 97 | ` ] ` | Delimita la estructura de la instrucción de la línea 90. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 100 | ` return solicitud ` | Devuelve ` solicitud ` al llamador. |
| 103 | ` # ========================================== ` | Comentario o separador visual del código. |
| 104 | ` # REGISTRO PÚBLICO DE SOLICITUD ` | Comentario que describe ` REGISTRO PÚBLICO DE SOLICITUD `. |
| 105 | ` # ========================================== ` | Comentario o separador visual del código. |
| 107 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_solicitud_publica `. |
| 108 | ` def registrar_solicitud_publica( ` | Define la función ` registrar_solicitud_publica ` con los parámetros ` nombres, apellidos, telefono, ganado_ids, email, direccion, observacion `. |
| 109 | ` nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 111 | ` telefono, ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 112 | ` ganado_ids, ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 113 | ` email="", ` | Asigna o pasa ` "" ` al nombre ` email `. |
| 114 | ` direccion="", ` | Asigna o pasa ` "" ` al nombre ` direccion `. |
| 115 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 116 | ` ): ` | Delimita la estructura de la instrucción de la línea 108. |
| 117 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 118 | ` Permite enviar solicitudes sin crear ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` cuentas de usuario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 121 | ` No reserva ni vende animales. ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 122 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 124 | ` comprador = registrar_comprador_publico( ` | Asigna el resultado de ` registrar_comprador_publico ` a ` comprador `. |
| 125 | ` nombres=nombres, ` | Asigna o pasa ` nombres ` al nombre ` nombres `. |
| 126 | ` apellidos=apellidos, ` | Asigna o pasa ` apellidos ` al nombre ` apellidos `. |
| 127 | ` telefono=telefono, ` | Asigna o pasa ` telefono ` al nombre ` telefono `. |
| 128 | ` email=email, ` | Asigna o pasa ` email ` al nombre ` email `. |
| 129 | ` direccion=direccion, ` | Asigna o pasa ` direccion ` al nombre ` direccion `. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 132 | ` solicitud = registrar_solicitud_compra( ` | Asigna el resultado de ` registrar_solicitud_compra ` a ` solicitud `. |
| 133 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 134 | ` ganado_ids=ganado_ids, ` | Asigna o pasa ` ganado_ids ` al nombre ` ganado_ids `. |
| 135 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 136 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 138 | ` return solicitud ` | Devuelve ` solicitud ` al llamador. |
| 141 | ` # ========================================== ` | Comentario o separador visual del código. |
| 142 | ` # REGISTRO ADMINISTRATIVO DE SOLICITUDES ` | Comentario que describe ` REGISTRO ADMINISTRATIVO DE SOLICITUDES `. |
| 143 | ` # ========================================== ` | Comentario o separador visual del código. |
| 145 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_solicitud_administrativa `. |
| 146 | ` def registrar_solicitud_administrativa( ` | Define la función ` registrar_solicitud_administrativa ` con los parámetros ` comprador_id, ganado_ids, usuario, observacion `. |
| 147 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 148 | ` ganado_ids, ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 149 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 150 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 151 | ` ): ` | Delimita la estructura de la instrucción de la línea 146. |
| 152 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 153 | ` Permite al administrador registrar ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` una solicitud manualmente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 156 | ` La solicitud queda PENDIENTE. ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 158 | ` Se conservan las validaciones de ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 159 | ` disponibilidad y publicación existentes. ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 160 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 162 | ` validar_administrador(usuario) ` | Invoca ` validar_administrador ` con los argumentos indicados. |
| 164 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 165 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 166 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 169 | ` return registrar_solicitud_compra( ` | Devuelve el resultado de ` registrar_solicitud_compra ` al llamador. |
| 170 | ` comprador_id=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` comprador_id `. |
| 171 | ` ganado_ids=ganado_ids, ` | Asigna o pasa ` ganado_ids ` al nombre ` ganado_ids `. |
| 172 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 176 | ` # ========================================== ` | Comentario o separador visual del código. |
| 177 | ` # ACTUALIZAR ESTADO DE SOLICITUD ` | Comentario que describe ` ACTUALIZAR ESTADO DE SOLICITUD `. |
| 178 | ` # ========================================== ` | Comentario o separador visual del código. |
| 180 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` actualizar_estado_solicitud `. |
| 181 | ` def actualizar_estado_solicitud( ` | Define la función ` actualizar_estado_solicitud ` con los parámetros ` solicitud_id, estado, usuario, observacion `. |
| 182 | ` solicitud_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 183 | ` estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 184 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 185 | ` observacion=None, ` | Asigna o pasa ` None ` al nombre ` observacion `. |
| 186 | ` ): ` | Delimita la estructura de la instrucción de la línea 181. |
| 187 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 188 | ` Gestiona el seguimiento administrativo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 190 | ` No crea reservas, no vende ganado y ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 191 | ` no modifica la disponibilidad. ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 193 | ` La aceptación se implementará junto ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 194 | ` con el servicio de reservas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 195 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 197 | ` validar_administrador(usuario) ` | Invoca ` validar_administrador ` con los argumentos indicados. |
| 199 | ` if not isinstance(estado, str): ` | Ejecuta esta rama si se cumple ` not isinstance(estado, str) `. |
| 200 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 201 | ` "El estado de la solicitud no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 204 | ` estado = estado.strip().upper() ` | Asigna ` estado.strip().upper() ` a ` estado `. |
| 206 | ` estados_permitidos = ( ` | Asigna ` ('PENDIENTE', 'REVISADA', 'RECHAZADA', 'CANCELADA') ` a ` estados_permitidos `. |
| 207 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 208 | ` "REVISADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 209 | ` "RECHAZADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 210 | ` "CANCELADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 213 | ` if estado not in estados_permitidos: ` | Ejecuta esta rama si se cumple ` estado not in estados_permitidos `. |
| 214 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 215 | ` "El estado solicitado no está habilitado. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` "La aceptación requiere crear una reserva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 217 | ` "mediante el servicio correspondiente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
| 220 | ` solicitud = ( ` | Asigna el resultado de ` SolicitudCompra.objects.select_for_update().filter(pk=solicitud_id).first ` a ` solicitud `. |
| 221 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 223 | ` .filter(pk=solicitud_id) ` | Filtra los resultados con los criterios indicados. |
| 224 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 225 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 227 | ` if solicitud is None: ` | Ejecuta esta rama si se cumple ` solicitud is None `. |
| 228 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 229 | ` "La solicitud de compra no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 228. |
| 230 | ` ) ` | Delimita la estructura de la instrucción de la línea 228. |
| 232 | ` if solicitud.estado == "ACEPTADA": ` | Ejecuta esta rama si se cumple ` solicitud.estado == 'ACEPTADA' `. |
| 233 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 234 | ` "Una solicitud aceptada debe gestionarse " ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 235 | ` "mediante el proceso de reservas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 233. |
| 238 | ` if solicitud.estado in ("RECHAZADA", "CANCELADA"): ` | Ejecuta esta rama si se cumple ` solicitud.estado in ('RECHAZADA', 'CANCELADA') `. |
| 239 | ` if estado != solicitud.estado: ` | Ejecuta esta rama si se cumple ` estado != solicitud.estado `. |
| 240 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 241 | ` "No se puede cambiar el estado de una " ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 242 | ` "solicitud rechazada o cancelada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 245 | ` solicitud.estado = estado ` | Asigna ` estado ` a ` solicitud.estado `. |
| 247 | ` campos_actualizados = ["estado"] ` | Asigna ` ['estado'] ` a ` campos_actualizados `. |
| 249 | ` if observacion is not None: ` | Ejecuta esta rama si se cumple ` observacion is not None `. |
| 250 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 251 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 252 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 255 | ` solicitud.observacion = observacion.strip() ` | Asigna ` observacion.strip() ` a ` solicitud.observacion `. |
| 256 | ` campos_actualizados.append("observacion") ` | Añade el elemento indicado al final de la colección. |
| 258 | ` solicitud.full_clean() ` | Ejecuta la validación del modelo. |
| 260 | ` solicitud.save( ` | Guarda los cambios de la instancia. |
| 261 | ` update_fields=campos_actualizados ` | Asigna o pasa ` campos_actualizados ` al nombre ` update_fields `. |
| 262 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 264 | ` return solicitud ` | Devuelve ` solicitud ` al llamador. |
