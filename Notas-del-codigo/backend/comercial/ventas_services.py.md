# backend/comercial/ventas_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/comercial/ventas_services.py)

436 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 3 | ` from uuid import uuid4 ` | Importa ` uuid4 ` desde ` uuid `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 11 | ` from ganado.services import retirar_ganado_lote ` | Importa ` retirar_ganado_lote ` desde ` ganado.services `. |
| 12 | ` from comercial.models import ( ` | Importa ` Venta, DetalleVenta, Reserva, DetalleReserva ` desde ` comercial.models `. |
| 13 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` DetalleVenta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 15 | ` Reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 16 | ` DetalleReserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 20 | ` # ========================================== ` | Comentario o separador visual del código. |
| 21 | ` # BOVIMEC - SERVICIOS DE VENTAS ` | Comentario que describe ` BOVIMEC - SERVICIOS DE VENTAS `. |
| 22 | ` # ========================================== ` | Comentario o separador visual del código. |
| 25 | ` def validar_administrador_ventas(usuario): ` | Define la función ` validar_administrador_ventas ` con los parámetros ` usuario `. |
| 26 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (usuario and usuario.is_authenticated and usuario.is_active and usuario.is_staff) `. |
| 27 | ` usuario ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 28 | ` and usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 29 | ` and usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 30 | ` and usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 26. |
| 31 | ` ): ` | Delimita la estructura de la instrucción de la línea 26. |
| 32 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 33 | ` "No tienes autorización para gestionar ventas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 37 | ` def validar_precio_venta(valor): ` | Define la función ` validar_precio_venta ` con los parámetros ` valor `. |
| 38 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 39 | ` precio = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` precio `. |
| 40 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 41 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 42 | ` "El precio de venta no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` if not precio.is_finite(): ` | Ejecuta esta rama si se cumple ` not precio.is_finite() `. |
| 46 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 47 | ` "El precio debe ser un número finito." ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` if precio < 0: ` | Ejecuta esta rama si se cumple ` precio < 0 `. |
| 51 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 52 | ` "El precio no puede ser negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` if precio.as_tuple().exponent < -2: ` | Ejecuta esta rama si se cumple ` precio.as_tuple().exponent < -2 `. |
| 56 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 57 | ` "El precio admite como máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` if precio > Decimal("9999999999.99"): ` | Ejecuta esta rama si se cumple ` precio > Decimal('9999999999.99') `. |
| 61 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 62 | ` "El precio supera el máximo permitido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 65 | ` return precio.quantize(Decimal("0.01")) ` | Devuelve ` precio.quantize(Decimal('0.01')) ` al llamador. |
| 68 | ` def generar_numero_venta(): ` | Define la función ` generar_numero_venta `. |
| 69 | ` return f"V-{uuid4().hex[:16].upper()}" ` | Devuelve ` f'V-{uuid4().hex[:16].upper()}' ` al llamador. |
| 72 | ` def preparar_detalles(detalles): ` | Define la función ` preparar_detalles ` con los parámetros ` detalles `. |
| 73 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 74 | ` Valida los animales y sus precios. ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` Devuelve un diccionario: ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 76 | ` {ganado_id: precio_decimal} ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 77 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 79 | ` if not isinstance(detalles, (list, tuple)) or not detalles: ` | Ejecuta esta rama si se cumple ` not isinstance(detalles, (list, tuple)) or not detalles `. |
| 80 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 81 | ` "Debe seleccionar al menos un animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 84 | ` precios = {} ` | Asigna ` {} ` a ` precios `. |
| 86 | ` for item in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` item `. |
| 87 | ` if not isinstance(item, dict): ` | Ejecuta esta rama si se cumple ` not isinstance(item, dict) `. |
| 88 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 89 | ` "El detalle de venta no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 88. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 88. |
| 92 | ` ganado_id = item.get("ganado_id") ` | Asigna ` item.get('ganado_id') ` a ` ganado_id `. |
| 94 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(ganado_id, int) or isinstance(ganado_id, bool) or ganado_id <= 0 `. |
| 95 | ` not isinstance(ganado_id, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 96 | ` or isinstance(ganado_id, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 97 | ` or ganado_id <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 98 | ` ): ` | Delimita la estructura de la instrucción de la línea 94. |
| 99 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 100 | ` "El identificador del animal no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 103 | ` if ganado_id in precios: ` | Ejecuta esta rama si se cumple ` ganado_id in precios `. |
| 104 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 105 | ` "No puede agregar el mismo animal dos veces." ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 108 | ` precios[ganado_id] = validar_precio_venta( ` | Asigna el resultado de ` validar_precio_venta ` a ` precios[ganado_id] `. |
| 109 | ` item.get("precio_venta") ` | Invoca ` item.get ` con los argumentos indicados. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 112 | ` return precios ` | Devuelve ` precios ` al llamador. |
| 115 | ` def calcular_total(precios): ` | Define la función ` calcular_total ` con los parámetros ` precios `. |
| 116 | ` total = sum( ` | Asigna el resultado de ` sum ` a ` total `. |
| 117 | ` precios, ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 118 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 121 | ` if total > Decimal("999999999999.99"): ` | Ejecuta esta rama si se cumple ` total > Decimal('999999999999.99') `. |
| 122 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 123 | ` "El total supera el máximo permitido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 126 | ` return total ` | Devuelve ` total ` al llamador. |
| 129 | ` def obtener_animales_bloqueados(ganado_ids): ` | Define la función ` obtener_animales_bloqueados ` con los parámetros ` ganado_ids `. |
| 130 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 131 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 133 | ` .filter(pk__in=ganado_ids) ` | Filtra los resultados con los criterios indicados. |
| 134 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 137 | ` if len(animales) != len(ganado_ids): ` | Ejecuta esta rama si se cumple ` len(animales) != len(ganado_ids) `. |
| 138 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 139 | ` "Uno o más animales no existen." ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 142 | ` return animales ` | Devuelve ` animales ` al llamador. |
| 145 | ` def crear_venta( ` | Define la función ` crear_venta ` con los parámetros ` comprador, precios, animales, observacion, reserva `. |
| 146 | ` comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 147 | ` precios, ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 148 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 149 | ` observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 150 | ` reserva=None, ` | Asigna o pasa ` None ` al nombre ` reserva `. |
| 151 | ` ): ` | Delimita la estructura de la instrucción de la línea 145. |
| 152 | ` total = calcular_total(precios.values()) ` | Asigna ` calcular_total(precios.values()) ` a ` total `. |
| 154 | ` venta = Venta( ` | Asigna el resultado de ` Venta ` a ` venta `. |
| 155 | ` numero_venta=generar_numero_venta(), ` | Asigna o pasa ` generar_numero_venta() ` al nombre ` numero_venta `. |
| 156 | ` comprador=comprador if reserva is None else None, ` | Asigna o pasa ` comprador if reserva is None else None ` al nombre ` comprador `. |
| 157 | ` reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 158 | ` total=total, ` | Asigna o pasa ` total ` al nombre ` total `. |
| 159 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 160 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 163 | ` venta.full_clean() ` | Ejecuta la validación del modelo. |
| 164 | ` venta.save() ` | Guarda los cambios de la instancia. |
| 166 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 167 | ` detalle = DetalleVenta( ` | Asigna el resultado de ` DetalleVenta ` a ` detalle `. |
| 168 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 169 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 170 | ` precio_venta=precios[animal.pk], ` | Asigna o pasa ` precios[animal.pk] ` al nombre ` precio_venta `. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 172 | ` detalle.full_clean() ` | Ejecuta la validación del modelo. |
| 173 | ` detalle.save() ` | Guarda los cambios de la instancia. |
| 175 | ` return venta ` | Devuelve ` venta ` al llamador. |
| 178 | ` # ========================================== ` | Comentario o separador visual del código. |
| 179 | ` # REGISTRAR VENTA NORMAL ` | Comentario que describe ` REGISTRAR VENTA NORMAL `. |
| 180 | ` # ========================================== ` | Comentario o separador visual del código. |
| 182 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_venta_pendiente `. |
| 183 | ` def registrar_venta_pendiente( ` | Define la función ` registrar_venta_pendiente ` con los parámetros ` comprador_id, detalles, usuario, observacion `. |
| 184 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 185 | ` detalles, ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 186 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 187 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 188 | ` ): ` | Delimita la estructura de la instrucción de la línea 183. |
| 189 | ` validar_administrador_ventas(usuario) ` | Invoca ` validar_administrador_ventas ` con los argumentos indicados. |
| 191 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 192 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 193 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` comprador = Comprador.objects.filter( ` | Asigna el resultado de ` Comprador.objects.filter(pk=comprador_id, estado='ACTIVO').first ` a ` comprador `. |
| 197 | ` pk=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 198 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 199 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 201 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 202 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 203 | ` "El comprador no existe o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 202. |
| 204 | ` ) ` | Delimita la estructura de la instrucción de la línea 202. |
| 206 | ` precios = preparar_detalles(detalles) ` | Asigna ` preparar_detalles(detalles) ` a ` precios `. |
| 208 | ` animales = obtener_animales_bloqueados( ` | Asigna el resultado de ` obtener_animales_bloqueados ` a ` animales `. |
| 209 | ` list(precios.keys()) ` | Invoca ` list ` con los argumentos indicados. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 208. |
| 212 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 213 | ` if animal.estado != "DISPONIBLE": ` | Ejecuta esta rama si se cumple ` animal.estado != 'DISPONIBLE' `. |
| 214 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 215 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` "no está disponible para esta venta." ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
| 219 | ` return crear_venta( ` | Devuelve el resultado de ` crear_venta ` al llamador. |
| 220 | ` comprador=comprador, ` | Asigna o pasa ` comprador ` al nombre ` comprador `. |
| 221 | ` precios=precios, ` | Asigna o pasa ` precios ` al nombre ` precios `. |
| 222 | ` animales=animales, ` | Asigna o pasa ` animales ` al nombre ` animales `. |
| 223 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 224 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 227 | ` # ========================================== ` | Comentario o separador visual del código. |
| 228 | ` # REGISTRAR VENTA DESDE UNA RESERVA ` | Comentario que describe ` REGISTRAR VENTA DESDE UNA RESERVA `. |
| 229 | ` # ========================================== ` | Comentario o separador visual del código. |
| 231 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_venta_reservada `. |
| 232 | ` def registrar_venta_reservada( ` | Define la función ` registrar_venta_reservada ` con los parámetros ` reserva_id, detalles, usuario, observacion `. |
| 233 | ` reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 234 | ` detalles, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 235 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 236 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 237 | ` ): ` | Delimita la estructura de la instrucción de la línea 232. |
| 238 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 239 | ` Crea una venta pendiente utilizando una ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 240 | ` reserva activa. ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 242 | ` Permite vender todos o algunos de los ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 243 | ` animales incluidos en la reserva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 245 | ` No cambia todavía los estados del ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 246 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 248 | ` validar_administrador_ventas(usuario) ` | Invoca ` validar_administrador_ventas ` con los argumentos indicados. |
| 250 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 251 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 252 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 255 | ` precios = preparar_detalles(detalles) ` | Asigna ` preparar_detalles(detalles) ` a ` precios `. |
| 257 | ` reserva = ( ` | Asigna el resultado de ` Reserva.objects.select_for_update().filter(pk=reserva_id).first ` a ` reserva `. |
| 258 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 257. |
| 259 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 260 | ` .filter(pk=reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 261 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 262 | ` ) ` | Delimita la estructura de la instrucción de la línea 257. |
| 264 | ` if reserva is None: ` | Ejecuta esta rama si se cumple ` reserva is None `. |
| 265 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 266 | ` "La reserva no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 267 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 269 | ` if reserva.estado != "ACTIVA": ` | Ejecuta esta rama si se cumple ` reserva.estado != 'ACTIVA' `. |
| 270 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 271 | ` "La reserva no está activa." ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 272 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 274 | ` if reserva.fecha_vencimiento <= timezone.now(): ` | Ejecuta esta rama si se cumple ` reserva.fecha_vencimiento <= timezone.now() `. |
| 275 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 276 | ` "La reserva ya venció." ` | Aporta un valor o parte de la instrucción iniciada en la línea 275. |
| 277 | ` ) ` | Delimita la estructura de la instrucción de la línea 275. |
| 279 | ` if reserva.comprador_efectivo.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` reserva.comprador_efectivo.estado != 'ACTIVO' `. |
| 280 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 281 | ` "El comprador de la reserva está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 282 | ` ) ` | Delimita la estructura de la instrucción de la línea 280. |
| 284 | ` ids_reservados = set( ` | Asigna el resultado de ` set ` a ` ids_reservados `. |
| 285 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 286 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 287 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 288 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 290 | ` if not set(precios).issubset(ids_reservados): ` | Ejecuta esta rama si se cumple ` not set(precios).issubset(ids_reservados) `. |
| 291 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 292 | ` "Uno o más animales no pertenecen " ` | Aporta un valor o parte de la instrucción iniciada en la línea 291. |
| 293 | ` "a la reserva seleccionada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 291. |
| 294 | ` ) ` | Delimita la estructura de la instrucción de la línea 291. |
| 296 | ` animales = obtener_animales_bloqueados( ` | Asigna el resultado de ` obtener_animales_bloqueados ` a ` animales `. |
| 297 | ` list(precios.keys()) ` | Invoca ` list ` con los argumentos indicados. |
| 298 | ` ) ` | Delimita la estructura de la instrucción de la línea 296. |
| 300 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 301 | ` if animal.estado != "RESERVADO": ` | Ejecuta esta rama si se cumple ` animal.estado != 'RESERVADO' `. |
| 302 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 303 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 304 | ` "ya no está reservado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 305 | ` ) ` | Delimita la estructura de la instrucción de la línea 302. |
| 307 | ` # Evitar otro proceso de venta pendiente ` | Comentario que describe ` Evitar otro proceso de venta pendiente `. |
| 308 | ` # para el mismo animal dentro de esta reserva. ` | Comentario que describe ` para el mismo animal dentro de esta reserva. `. |
| 309 | ` pendientes = DetalleVenta.objects.filter( ` | Asigna el resultado de ` DetalleVenta.objects.filter ` a ` pendientes `. |
| 310 | ` venta__reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` venta__reserva `. |
| 311 | ` venta__estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` venta__estado `. |
| 312 | ` ganado_id__in=precios.keys(), ` | Asigna o pasa ` precios.keys() ` al nombre ` ganado_id__in `. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 309. |
| 315 | ` if pendientes.exists(): ` | Ejecuta esta rama si se cumple ` pendientes.exists() `. |
| 316 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 317 | ` "Uno o más animales ya tienen " ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 318 | ` "una venta pendiente en esta reserva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 319 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 321 | ` return crear_venta( ` | Devuelve el resultado de ` crear_venta ` al llamador. |
| 322 | ` comprador=reserva.comprador_efectivo, ` | Asigna o pasa ` reserva.comprador_efectivo ` al nombre ` comprador `. |
| 323 | ` precios=precios, ` | Asigna o pasa ` precios ` al nombre ` precios `. |
| 324 | ` animales=animales, ` | Asigna o pasa ` animales ` al nombre ` animales `. |
| 325 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 326 | ` reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 327 | ` ) ` | Delimita la estructura de la instrucción de la línea 321. |
| 330 | ` # ========================================== ` | Comentario o separador visual del código. |
| 331 | ` # CONFIRMAR VENTA ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 332 | ` # ========================================== ` | Comentario o separador visual del código. |
| 334 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` confirmar_venta `. |
| 335 | ` def confirmar_venta(venta_id, usuario): ` | Define la función ` confirmar_venta ` con los parámetros ` venta_id, usuario `. |
| 336 | ` validar_administrador_ventas(usuario) ` | Invoca ` validar_administrador_ventas ` con los argumentos indicados. |
| 338 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_for_update().filter(pk=venta_id).first ` a ` venta `. |
| 339 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 338. |
| 340 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 341 | ` .filter(pk=venta_id) ` | Filtra los resultados con los criterios indicados. |
| 342 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 343 | ` ) ` | Delimita la estructura de la instrucción de la línea 338. |
| 344 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 345 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 346 | ` "La venta no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 345. |
| 347 | ` ) ` | Delimita la estructura de la instrucción de la línea 345. |
| 349 | ` if venta.estado != "PENDIENTE": ` | Ejecuta esta rama si se cumple ` venta.estado != 'PENDIENTE' `. |
| 350 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 351 | ` "Solo pueden confirmarse ventas pendientes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 350. |
| 352 | ` ) ` | Delimita la estructura de la instrucción de la línea 350. |
| 354 | ` if venta.comprador_efectivo.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` venta.comprador_efectivo.estado != 'ACTIVO' `. |
| 355 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 356 | ` "El comprador está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 357 | ` ) ` | Delimita la estructura de la instrucción de la línea 355. |
| 359 | ` # Si procede de una reserva, bloquearla primero. ` | Comentario que describe ` Si procede de una reserva, bloquearla primero. `. |
| 360 | ` reserva = None ` | Asigna ` None ` a ` reserva `. |
| 362 | ` if venta.reserva_id is not None: ` | Ejecuta esta rama si se cumple ` venta.reserva_id is not None `. |
| 363 | ` reserva = ( ` | Asigna el resultado de ` Reserva.objects.select_for_update().filter(pk=venta.reserva_id).first ` a ` reserva `. |
| 364 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 365 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 366 | ` .filter(pk=venta.reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 367 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 368 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
| 370 | ` if reserva is None or reserva.estado != "ACTIVA": ` | Ejecuta esta rama si se cumple ` reserva is None or reserva.estado != 'ACTIVA' `. |
| 371 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 372 | ` "La reserva ya no está activa." ` | Aporta un valor o parte de la instrucción iniciada en la línea 371. |
| 373 | ` ) ` | Delimita la estructura de la instrucción de la línea 371. |
| 375 | ` if reserva.fecha_vencimiento <= timezone.now(): ` | Ejecuta esta rama si se cumple ` reserva.fecha_vencimiento <= timezone.now() `. |
| 376 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 377 | ` "La reserva ya venció." ` | Aporta un valor o parte de la instrucción iniciada en la línea 376. |
| 378 | ` ) ` | Delimita la estructura de la instrucción de la línea 376. |
| 380 | ` if reserva.comprador_efectivo.pk != venta.comprador_efectivo.pk: ` | Ejecuta esta rama si se cumple ` reserva.comprador_efectivo.pk != venta.comprador_efectivo.pk `. |
| 381 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 382 | ` "El comprador no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 383 | ` "con el de la reserva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 384 | ` ) ` | Delimita la estructura de la instrucción de la línea 381. |
| 386 | ` detalles = list( ` | Asigna el resultado de ` list ` a ` detalles `. |
| 387 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 386. |
| 388 | ` .filter(venta_id=venta.pk) ` | Filtra los resultados con los criterios indicados. |
| 389 | ` .order_by("ganado_id") ` | Ordena la consulta por los campos indicados. |
| 390 | ` ) ` | Delimita la estructura de la instrucción de la línea 386. |
| 392 | ` if not detalles: ` | Ejecuta esta rama si se cumple ` not detalles `. |
| 393 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 394 | ` "La venta no tiene animales registrados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 393. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 393. |
| 397 | ` ganado_ids = [ ` | Asigna ` [detalle.ganado_id for detalle in detalles] ` a ` ganado_ids `. |
| 398 | ` detalle.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 397. |
| 399 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 400 | ` ] ` | Delimita la estructura de la instrucción de la línea 397. |
| 402 | ` if len(ganado_ids) != len(set(ganado_ids)): ` | Ejecuta esta rama si se cumple ` len(ganado_ids) != len(set(ganado_ids)) `. |
| 403 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 404 | ` "La venta contiene animales duplicados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 405 | ` ) ` | Delimita la estructura de la instrucción de la línea 403. |
| 407 | ` animales = obtener_animales_bloqueados( ` | Asigna el resultado de ` obtener_animales_bloqueados ` a ` animales `. |
| 408 | ` ganado_ids ` | Aporta un valor o parte de la instrucción iniciada en la línea 407. |
| 409 | ` ) ` | Delimita la estructura de la instrucción de la línea 407. |
| 411 | ` estado_requerido = ( ` | Asigna ` 'RESERVADO' if reserva else 'DISPONIBLE' ` a ` estado_requerido `. |
| 412 | ` "RESERVADO" if reserva else "DISPONIBLE" ` | Aporta un valor o parte de la instrucción iniciada en la línea 411. |
| 413 | ` ) ` | Delimita la estructura de la instrucción de la línea 411. |
| 415 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 416 | ` if animal.estado != estado_requerido: ` | Ejecuta esta rama si se cumple ` animal.estado != estado_requerido `. |
| 417 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 418 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 417. |
| 419 | ` "ya no está disponible " ` | Aporta un valor o parte de la instrucción iniciada en la línea 417. |
| 420 | ` "para esta operación." ` | Aporta un valor o parte de la instrucción iniciada en la línea 417. |
| 421 | ` ) ` | Delimita la estructura de la instrucción de la línea 417. |
| 423 | ` if reserva is not None: ` | Ejecuta esta rama si se cumple ` reserva is not None `. |
| 424 | ` ids_reservados = set( ` | Asigna el resultado de ` set ` a ` ids_reservados `. |
| 425 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 426 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 427 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 428 | ` ) ` | Delimita la estructura de la instrucción de la línea 424. |
| 430 | ` if not set(ganado_ids).issubset(ids_reservados): ` | Ejecuta esta rama si se cumple ` not set(ganado_ids).issubset(ids_reservados) `. |
| 431 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 432 | ` "La venta incluye animales " ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 433 | ` "ajenos a la reserva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 434 | ` ) ` | Delimita la estructura de la instrucción de la línea 431. |
| 436 | ` # Impedir ventas duplicadas. ` | Comentario que describe ` Impedir ventas duplicadas. `. |
| 437 | ` venta_confirmada_previa = ( ` | Asigna el resultado de ` DetalleVenta.objects.filter(ganado_id__in=ganado_ids, venta__estado='CONFIRMADA').exclude(venta_id=venta.pk).exists ` a ` venta_confirmada_previa `. |
| 438 | ` DetalleVenta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 439 | ` ganado_id__in=ganado_ids, ` | Asigna o pasa ` ganado_ids ` al nombre ` ganado_id__in `. |
| 440 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 441 | ` ) ` | Delimita la estructura de la instrucción de la línea 437. |
| 442 | ` .exclude(venta_id=venta.pk) ` | Excluye los resultados que coinciden con los criterios indicados. |
| 443 | ` .exists() ` | Comprueba si existe alguna coincidencia. |
| 444 | ` ) ` | Delimita la estructura de la instrucción de la línea 437. |
| 446 | ` if venta_confirmada_previa: ` | Ejecuta esta rama si se cumple ` venta_confirmada_previa `. |
| 447 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 448 | ` "Uno o más animales ya fueron vendidos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 451 | ` total = calcular_total( ` | Asigna el resultado de ` calcular_total ` a ` total `. |
| 452 | ` detalle.precio_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 451. |
| 453 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 454 | ` ) ` | Delimita la estructura de la instrucción de la línea 451. |
| 456 | ` # Registrar las salidas antes de marcar VENDIDO. ` | Comentario que describe ` Registrar las salidas antes de marcar VENDIDO. `. |
| 457 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 458 | ` if animal.lote_actual_id is not None: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id is not None `. |
| 459 | ` retirar_ganado_lote( ` | Invoca ` retirar_ganado_lote ` con los argumentos indicados. |
| 460 | ` ganado_id=animal.pk, ` | Asigna o pasa ` animal.pk ` al nombre ` ganado_id `. |
| 461 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 462 | ` motivo=( ` | Asigna o pasa ` ( ` al nombre ` motivo `. |
| 463 | ` f"Salida por venta {venta.numero_venta}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 459. |
| 464 | ` ), ` | Delimita la estructura de la instrucción de la línea 459. |
| 465 | ` ) ` | Delimita la estructura de la instrucción de la línea 459. |
| 467 | ` Ganado.objects.filter( ` | Actualiza los campos indicados. |
| 468 | ` pk__in=ganado_ids ` | Asigna o pasa ` ganado_ids ` al nombre ` pk__in `. |
| 469 | ` ).update( ` | Actualiza los campos indicados. |
| 470 | ` estado="VENDIDO", ` | Asigna o pasa ` "VENDIDO" ` al nombre ` estado `. |
| 471 | ` publicado=False, ` | Asigna o pasa ` False ` al nombre ` publicado `. |
| 472 | ` ) ` | Delimita la estructura de la instrucción de la línea 467. |
| 474 | ` venta.total = total ` | Asigna ` total ` a ` venta.total `. |
| 475 | ` venta.estado = "CONFIRMADA" ` | Asigna ` 'CONFIRMADA' ` a ` venta.estado `. |
| 476 | ` venta.full_clean() ` | Ejecuta la validación del modelo. |
| 477 | ` venta.save(update_fields=["total", "estado"]) ` | Guarda los cambios de la instancia. |
| 479 | ` # Actualizar la reserva solamente cuando ` | Comentario que describe ` Actualizar la reserva solamente cuando `. |
| 480 | ` # todos sus animales estén vendidos. ` | Comentario que describe ` todos sus animales estén vendidos. `. |
| 481 | ` if reserva is not None: ` | Ejecuta esta rama si se cumple ` reserva is not None `. |
| 482 | ` ids_reserva = list( ` | Asigna el resultado de ` list ` a ` ids_reserva `. |
| 483 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 484 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 485 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 486 | ` ) ` | Delimita la estructura de la instrucción de la línea 482. |
| 488 | ` animales_sin_vender = Ganado.objects.filter( ` | Asigna el resultado de ` Ganado.objects.filter(pk__in=ids_reserva).exclude(estado='VENDIDO').exists ` a ` animales_sin_vender `. |
| 489 | ` pk__in=ids_reserva ` | Asigna o pasa ` ids_reserva ` al nombre ` pk__in `. |
| 490 | ` ).exclude( ` | Excluye los resultados que coinciden con los criterios indicados. |
| 491 | ` estado="VENDIDO" ` | Asigna o pasa ` "VENDIDO" ` al nombre ` estado `. |
| 492 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 494 | ` if not animales_sin_vender: ` | Ejecuta esta rama si se cumple ` not animales_sin_vender `. |
| 495 | ` reserva.estado = "CONCRETADA" ` | Asigna ` 'CONCRETADA' ` a ` reserva.estado `. |
| 496 | ` reserva.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 498 | ` return venta ` | Devuelve ` venta ` al llamador. |
| 501 | ` # ========================================== ` | Comentario o separador visual del código. |
| 502 | ` # CANCELAR VENTA PENDIENTE ` | Comentario que describe ` CANCELAR VENTA PENDIENTE `. |
| 503 | ` # ========================================== ` | Comentario o separador visual del código. |
| 505 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` cancelar_venta_pendiente `. |
| 506 | ` def cancelar_venta_pendiente( ` | Define la función ` cancelar_venta_pendiente ` con los parámetros ` venta_id, usuario, motivo `. |
| 507 | ` venta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 508 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 506. |
| 509 | ` motivo="", ` | Asigna o pasa ` "" ` al nombre ` motivo `. |
| 510 | ` ): ` | Delimita la estructura de la instrucción de la línea 506. |
| 511 | ` validar_administrador_ventas(usuario) ` | Invoca ` validar_administrador_ventas ` con los argumentos indicados. |
| 513 | ` if not isinstance(motivo, str): ` | Ejecuta esta rama si se cumple ` not isinstance(motivo, str) `. |
| 514 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 515 | ` "El motivo debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 514. |
| 516 | ` ) ` | Delimita la estructura de la instrucción de la línea 514. |
| 518 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_for_update().filter(pk=venta_id).first ` a ` venta `. |
| 519 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 518. |
| 520 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 521 | ` .filter(pk=venta_id) ` | Filtra los resultados con los criterios indicados. |
| 522 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 523 | ` ) ` | Delimita la estructura de la instrucción de la línea 518. |
| 525 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 526 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 527 | ` "La venta no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 526. |
| 528 | ` ) ` | Delimita la estructura de la instrucción de la línea 526. |
| 530 | ` if venta.estado != "PENDIENTE": ` | Ejecuta esta rama si se cumple ` venta.estado != 'PENDIENTE' `. |
| 531 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 532 | ` "Solo pueden cancelarse ventas pendientes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 531. |
| 533 | ` ) ` | Delimita la estructura de la instrucción de la línea 531. |
| 535 | ` venta.estado = "CANCELADA" ` | Asigna ` 'CANCELADA' ` a ` venta.estado `. |
| 537 | ` if motivo.strip(): ` | Ejecuta esta rama si se cumple ` motivo.strip() `. |
| 538 | ` venta.observacion = ( ` | Asigna el resultado de ` f'{venta.observacion}\nCancelación: {motivo.strip()}'.strip ` a ` venta.observacion `. |
| 539 | ` f"{venta.observacion}\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 538. |
| 540 | ` f"Cancelación: {motivo.strip()}" ` | Invoca ` motivo.strip ` con los argumentos indicados. |
| 541 | ` ).strip() ` | Invoca ` .strip ` con los argumentos indicados. |
| 543 | ` venta.save( ` | Guarda los cambios de la instancia. |
| 544 | ` update_fields=["estado", "observacion"] ` | Asigna o pasa ` ["estado", "observacion"] ` al nombre ` update_fields `. |
| 545 | ` ) ` | Delimita la estructura de la instrucción de la línea 543. |
| 547 | ` return venta ` | Devuelve ` venta ` al llamador. |
