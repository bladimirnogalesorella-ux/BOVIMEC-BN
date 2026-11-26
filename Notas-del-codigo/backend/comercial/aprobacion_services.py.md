# backend/comercial/aprobacion_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/comercial/aprobacion_services.py)

103 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import datetime ` | Importa ` datetime ` desde ` datetime `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from comercial.models import ( ` | Importa ` SolicitudCompra, DetalleSolicitud, Reserva ` desde ` comercial.models `. |
| 8 | ` SolicitudCompra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` DetalleSolicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` Reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 12 | ` from comercial.reservas_services import ( ` | Importa ` registrar_reserva, validar_administrador, validar_fecha_vencimiento ` desde ` comercial.reservas_services `. |
| 13 | ` registrar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` validar_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 15 | ` validar_fecha_vencimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 19 | ` # ========================================== ` | Comentario o separador visual del código. |
| 20 | ` # BOVIMEC - APROBACIÓN DE SOLICITUDES ` | Comentario que describe ` BOVIMEC - APROBACIÓN DE SOLICITUDES `. |
| 21 | ` # ========================================== ` | Comentario o separador visual del código. |
| 23 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` aprobar_solicitud_compra `. |
| 24 | ` def aprobar_solicitud_compra( ` | Define la función ` aprobar_solicitud_compra ` con los parámetros ` solicitud_id, fecha_vencimiento, usuario, observacion `. |
| 25 | ` solicitud_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` fecha_vencimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 27 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 28 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 29 | ` ): ` | Delimita la estructura de la instrucción de la línea 24. |
| 30 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 31 | ` Aprueba una solicitud y crea una reserva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 33 | ` Toda la operación es atómica: ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 34 | ` - Valida solicitud y animales. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 35 | ` - Crea reserva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 36 | ` - Reserva los animales. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 37 | ` - Vincula reserva y solicitud. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 38 | ` - Cambia solicitud a ACEPTADA. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 40 | ` No confirma ninguna venta. ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 41 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 43 | ` validar_administrador(usuario) ` | Invoca ` validar_administrador ` con los argumentos indicados. |
| 45 | ` fecha_vencimiento = validar_fecha_vencimiento( ` | Asigna el resultado de ` validar_fecha_vencimiento ` a ` fecha_vencimiento `. |
| 46 | ` fecha_vencimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 50 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 51 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 54 | ` # Bloquear solicitud para evitar aprobaciones ` | Comentario que describe ` Bloquear solicitud para evitar aprobaciones `. |
| 55 | ` # simultáneas de la misma solicitud. ` | Comentario que describe ` simultáneas de la misma solicitud. `. |
| 56 | ` solicitud = ( ` | Asigna el resultado de ` SolicitudCompra.objects.select_for_update().select_related('comprador').filter(pk=solicitud_id).first ` a ` solicitud `. |
| 57 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 59 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 60 | ` .filter(pk=solicitud_id) ` | Filtra los resultados con los criterios indicados. |
| 61 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 64 | ` if solicitud is None: ` | Ejecuta esta rama si se cumple ` solicitud is None `. |
| 65 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 66 | ` "La solicitud de compra no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 65. |
| 69 | ` if solicitud.estado not in ("PENDIENTE", "REVISADA"): ` | Ejecuta esta rama si se cumple ` solicitud.estado not in ('PENDIENTE', 'REVISADA') `. |
| 70 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 71 | ` "Solo pueden aprobarse solicitudes " ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 72 | ` "pendientes o revisadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 75 | ` if solicitud.comprador.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` solicitud.comprador.estado != 'ACTIVO' `. |
| 76 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 77 | ` "El comprador de la solicitud está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 80 | ` if Reserva.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` Reserva.objects.filter(solicitud_id=solicitud.pk).exists `. |
| 81 | ` solicitud_id=solicitud.pk ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 82 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 83 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 84 | ` "Esta solicitud ya tiene una reserva asociada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 87 | ` ganado_ids = list( ` | Asigna el resultado de ` list ` a ` ganado_ids `. |
| 88 | ` DetalleSolicitud.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` .filter(solicitud_id=solicitud.pk) ` | Filtra los resultados con los criterios indicados. |
| 90 | ` .order_by("ganado_id") ` | Ordena la consulta por los campos indicados. |
| 91 | ` .values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 94 | ` if not ganado_ids: ` | Ejecuta esta rama si se cumple ` not ganado_ids `. |
| 95 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 96 | ` "La solicitud no tiene animales registrados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 99 | ` # registrar_reserva valida la disponibilidad, ` | Comentario que describe ` registrar_reserva valida la disponibilidad, `. |
| 100 | ` # bloquea los animales y cambia su estado. ` | Comentario que describe ` bloquea los animales y cambia su estado. `. |
| 101 | ` reserva = registrar_reserva( ` | Asigna el resultado de ` registrar_reserva ` a ` reserva `. |
| 102 | ` comprador_id=solicitud.comprador_id, ` | Asigna o pasa ` solicitud.comprador_id ` al nombre ` comprador_id `. |
| 103 | ` ganado_ids=ganado_ids, ` | Asigna o pasa ` ganado_ids ` al nombre ` ganado_ids `. |
| 104 | ` fecha_vencimiento=fecha_vencimiento, ` | Asigna o pasa ` fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 105 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 106 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 109 | ` # Asociar la reserva a la solicitud. ` | Comentario que describe ` Asociar la reserva a la solicitud. `. |
| 110 | ` # El comprador se obtiene desde la solicitud, ` | Comentario que describe ` El comprador se obtiene desde la solicitud, `. |
| 111 | ` # evitando guardar la misma referencia dos veces. ` | Comentario que describe ` evitando guardar la misma referencia dos veces. `. |
| 112 | ` reserva.solicitud = solicitud ` | Asigna ` solicitud ` a ` reserva.solicitud `. |
| 113 | ` reserva.comprador = None ` | Asigna ` None ` a ` reserva.comprador `. |
| 115 | ` reserva.full_clean() ` | Ejecuta la validación del modelo. |
| 116 | ` reserva.save( ` | Guarda los cambios de la instancia. |
| 117 | ` update_fields=["solicitud", "comprador"] ` | Asigna o pasa ` ["solicitud", "comprador"] ` al nombre ` update_fields `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 120 | ` # Aceptar la solicitud solamente después ` | Comentario que describe ` Aceptar la solicitud solamente después `. |
| 121 | ` # de que la reserva fue creada. ` | Comentario que describe ` de que la reserva fue creada. `. |
| 122 | ` solicitud.estado = "ACEPTADA" ` | Asigna ` 'ACEPTADA' ` a ` solicitud.estado `. |
| 123 | ` solicitud.full_clean() ` | Ejecuta la validación del modelo. |
| 124 | ` solicitud.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 126 | ` return reserva ` | Devuelve ` reserva ` al llamador. |
