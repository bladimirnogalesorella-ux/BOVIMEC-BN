# backend/comercial/ventas_lotes_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/comercial/ventas_lotes_services.py)

262 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal, InvalidOperation, ROUND_FLOOR ` | Importa ` Decimal, InvalidOperation, ROUND_FLOOR ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from ganado.models import Ganado, Lote ` | Importa ` Ganado, Lote ` desde ` ganado.models `. |
| 9 | ` from comercial.ventas_services import ( ` | Importa ` validar_administrador_ventas, validar_precio_venta, registrar_venta_pendiente ` desde ` comercial.ventas_services `. |
| 10 | ` validar_administrador_ventas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` validar_precio_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` registrar_venta_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 16 | ` # ========================================== ` | Comentario o separador visual del código. |
| 17 | ` # BOVIMEC - VENTAS POR LOTES ` | Comentario que describe ` BOVIMEC - VENTAS POR LOTES `. |
| 18 | ` # ========================================== ` | Comentario o separador visual del código. |
| 21 | ` def validar_total_negociado(valor): ` | Define la función ` validar_total_negociado ` con los parámetros ` valor `. |
| 22 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 23 | ` Valida el precio total negociado de un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 24 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 26 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 27 | ` total = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` total `. |
| 28 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 29 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 30 | ` "El precio total negociado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 33 | ` if not total.is_finite(): ` | Ejecuta esta rama si se cumple ` not total.is_finite() `. |
| 34 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 35 | ` "El precio negociado debe ser finito." ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` if total < 0: ` | Ejecuta esta rama si se cumple ` total < 0 `. |
| 39 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 40 | ` "El precio negociado no puede ser negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 43 | ` if total.as_tuple().exponent < -2: ` | Ejecuta esta rama si se cumple ` total.as_tuple().exponent < -2 `. |
| 44 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 45 | ` "El precio admite máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 48 | ` if total > Decimal("999999999999.99"): ` | Ejecuta esta rama si se cumple ` total > Decimal('999999999999.99') `. |
| 49 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 50 | ` "El total supera el máximo permitido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 53 | ` return total.quantize(Decimal("0.01")) ` | Devuelve ` total.quantize(Decimal('0.01')) ` al llamador. |
| 56 | ` def distribuir_precio_proporcional(animales, total): ` | Define la función ` distribuir_precio_proporcional ` con los parámetros ` animales, total `. |
| 57 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 58 | ` Distribuye el total proporcionalmente ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 59 | ` según el precio registrado de cada animal. ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 61 | ` Trabaja en centavos para evitar diferencias ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 62 | ` por redondeo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 63 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 65 | ` precios = [ ` | Asigna ` [validar_precio_venta(animal.precio) for animal in animales] ` a ` precios `. |
| 66 | ` validar_precio_venta(animal.precio) ` | Invoca ` validar_precio_venta ` con los argumentos indicados. |
| 67 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 68 | ` ] ` | Delimita la estructura de la instrucción de la línea 65. |
| 70 | ` suma_precios = sum( ` | Asigna el resultado de ` sum ` a ` suma_precios `. |
| 71 | ` precios, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 72 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 75 | ` # Si todos los animales tienen precio cero, ` | Comentario que describe ` Si todos los animales tienen precio cero, `. |
| 76 | ` # se distribuye el total en partes iguales. ` | Comentario que describe ` se distribuye el total en partes iguales. `. |
| 77 | ` if suma_precios == 0: ` | Ejecuta esta rama si se cumple ` suma_precios == 0 `. |
| 78 | ` pesos = [ ` | Asigna ` [Decimal('1') for _ in animales] ` a ` pesos `. |
| 79 | ` Decimal("1") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 80 | ` for _ in animales ` | Recorre los elementos según ` _ in animales `. |
| 81 | ` ] ` | Delimita la estructura de la instrucción de la línea 78. |
| 82 | ` suma_pesos = Decimal(len(animales)) ` | Asigna ` Decimal(len(animales)) ` a ` suma_pesos `. |
| 83 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 84 | ` pesos = precios ` | Asigna ` precios ` a ` pesos `. |
| 85 | ` suma_pesos = suma_precios ` | Asigna ` suma_precios ` a ` suma_pesos `. |
| 87 | ` total_centavos = int(total * 100) ` | Asigna ` int(total * 100) ` a ` total_centavos `. |
| 89 | ` importes_exactos = [ ` | Asigna ` [Decimal(total_centavos) * peso / suma_pesos for peso in pesos] ` a ` importes_exactos `. |
| 90 | ` Decimal(total_centavos) * peso / suma_pesos ` | Invoca ` Decimal ` con los argumentos indicados. |
| 91 | ` for peso in pesos ` | Recorre los elementos según ` peso in pesos `. |
| 92 | ` ] ` | Delimita la estructura de la instrucción de la línea 89. |
| 94 | ` importes_enteros = [ ` | Asigna ` [int(importe.to_integral_value(rounding=ROUND_FLOOR)) for importe in importes_exactos] ` a ` importes_enteros `. |
| 95 | ` int( ` | Invoca ` int ` con los argumentos indicados. |
| 96 | ` importe.to_integral_value( ` | Invoca ` importe.to_integral_value ` con los argumentos indicados. |
| 97 | ` rounding=ROUND_FLOOR ` | Asigna o pasa ` ROUND_FLOOR ` al nombre ` rounding `. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 94. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 94. |
| 100 | ` for importe in importes_exactos ` | Recorre los elementos según ` importe in importes_exactos `. |
| 101 | ` ] ` | Delimita la estructura de la instrucción de la línea 94. |
| 103 | ` centavos_restantes = ( ` | Asigna ` total_centavos - sum(importes_enteros) ` a ` centavos_restantes `. |
| 104 | ` total_centavos - sum(importes_enteros) ` | Invoca ` sum ` con los argumentos indicados. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 107 | ` # Los centavos restantes se asignan a ` | Comentario que describe ` Los centavos restantes se asignan a `. |
| 108 | ` # las mayores fracciones decimales. ` | Comentario que describe ` las mayores fracciones decimales. `. |
| 109 | ` orden = sorted( ` | Asigna el resultado de ` sorted ` a ` orden `. |
| 110 | ` range(len(animales)), ` | Invoca ` range ` con los argumentos indicados. |
| 111 | ` key=lambda i: ( ` | Asigna o pasa ` lambda i: ( ` al nombre ` key `. |
| 112 | ` -( ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 113 | ` importes_exactos[i] ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 114 | ` - importes_enteros[i] ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 115 | ` ), ` | Delimita la estructura de la instrucción de la línea 109. |
| 116 | ` animales[i].pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 117 | ` ), ` | Delimita la estructura de la instrucción de la línea 109. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 120 | ` for i in orden[:centavos_restantes]: ` | Recorre ` orden[:centavos_restantes] ` y asigna cada elemento a ` i `. |
| 121 | ` importes_enteros[i] += 1 ` | Actualiza ` importes_enteros[i] ` usando su valor anterior y ` 1 `. |
| 123 | ` resultado = {} ` | Asigna ` {} ` a ` resultado `. |
| 125 | ` for i, animal in enumerate(animales): ` | Recorre ` enumerate(animales) ` y asigna cada elemento a ` (i, animal) `. |
| 126 | ` precio = ( ` | Asigna ` Decimal(importes_enteros[i]) / Decimal('100') ` a ` precio `. |
| 127 | ` Decimal(importes_enteros[i]) ` | Invoca ` Decimal ` con los argumentos indicados. |
| 128 | ` / Decimal("100") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 131 | ` resultado[animal.pk] = validar_precio_venta( ` | Asigna el resultado de ` validar_precio_venta ` a ` resultado[animal.pk] `. |
| 132 | ` precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
| 138 | ` # ========================================== ` | Comentario o separador visual del código. |
| 139 | ` # REGISTRAR VENTA PENDIENTE POR LOTE ` | Comentario que describe ` REGISTRAR VENTA PENDIENTE POR LOTE `. |
| 140 | ` # ========================================== ` | Comentario o separador visual del código. |
| 142 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_venta_lote_pendiente `. |
| 143 | ` def registrar_venta_lote_pendiente( ` | Define la función ` registrar_venta_lote_pendiente ` con los parámetros ` lote_id, comprador_id, usuario, ganado_ids, precio_total_negociado, observacion `. |
| 144 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 146 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 147 | ` ganado_ids=None, ` | Asigna o pasa ` None ` al nombre ` ganado_ids `. |
| 148 | ` precio_total_negociado=None, ` | Asigna o pasa ` None ` al nombre ` precio_total_negociado `. |
| 149 | ` observacion="", ` | Asigna o pasa ` "" ` al nombre ` observacion `. |
| 150 | ` ): ` | Delimita la estructura de la instrucción de la línea 143. |
| 151 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 152 | ` Registra una venta pendiente por lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 154 | ` ganado_ids=None: ` | Asigna o pasa ` None: ` al nombre ` ganado_ids `. |
| 155 | ` Selecciona el lote completo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 157 | ` ganado_ids=[1, 2]: ` | Asigna o pasa ` [1, 2]: ` al nombre ` ganado_ids `. |
| 158 | ` Selecciona solo esos animales del lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 160 | ` precio_total_negociado=None: ` | Asigna o pasa ` None: ` al nombre ` precio_total_negociado `. |
| 161 | ` Suma los precios individuales. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 163 | ` precio_total_negociado="18000.00": ` | Asigna o pasa ` "18000.00": ` al nombre ` precio_total_negociado `. |
| 164 | ` Distribuye el importe proporcionalmente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 166 | ` No modifica el estado del ganado hasta ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 167 | ` que se confirme la venta. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 168 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 170 | ` validar_administrador_ventas(usuario) ` | Invoca ` validar_administrador_ventas ` con los argumentos indicados. |
| 172 | ` if not isinstance(observacion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observacion, str) `. |
| 173 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 174 | ` "La observación debe ser un texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 177 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(lote_id, int) or isinstance(lote_id, bool) or lote_id <= 0 `. |
| 178 | ` not isinstance(lote_id, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 179 | ` or isinstance(lote_id, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 180 | ` or lote_id <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 177. |
| 181 | ` ): ` | Delimita la estructura de la instrucción de la línea 177. |
| 182 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 183 | ` "El identificador del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` # Bloquear el lote. ` | Comentario que describe ` Bloquear el lote. `. |
| 187 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=lote_id).first ` a ` lote `. |
| 188 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 190 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 191 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 194 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 195 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 196 | ` "El lote seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 199 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 200 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 201 | ` "No se puede vender un lote inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 204 | ` venta_completa = ganado_ids is None ` | Asigna ` ganado_ids is None ` a ` venta_completa `. |
| 206 | ` if venta_completa: ` | Ejecuta esta rama si se cumple ` venta_completa `. |
| 207 | ` # Seleccionar todos los animales del lote. ` | Comentario que describe ` Seleccionar todos los animales del lote. `. |
| 208 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 209 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 210 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 211 | ` .filter(lote_actual_id=lote.pk) ` | Filtra los resultados con los criterios indicados. |
| 212 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 208. |
| 215 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 216 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(ganado_ids, (list, tuple)) or not ganado_ids `. |
| 217 | ` not isinstance(ganado_ids, (list, tuple)) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 218 | ` or not ganado_ids ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 219 | ` ): ` | Delimita la estructura de la instrucción de la línea 216. |
| 220 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 221 | ` "Debe seleccionar al menos un animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 224 | ` if any( ` | Ejecuta esta rama si se cumple el resultado de ` any `. |
| 225 | ` not isinstance(pk, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 226 | ` or isinstance(pk, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 227 | ` or pk <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 228 | ` for pk in ganado_ids ` | Recorre los elementos según ` pk in ganado_ids `. |
| 229 | ` ): ` | Delimita la estructura de la instrucción de la línea 224. |
| 230 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 231 | ` "Los identificadores no son válidos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 234 | ` if len(ganado_ids) != len(set(ganado_ids)): ` | Ejecuta esta rama si se cumple ` len(ganado_ids) != len(set(ganado_ids)) `. |
| 235 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 236 | ` "No puede seleccionar un animal dos veces." ` | Aporta un valor o parte de la instrucción iniciada en la línea 235. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 239 | ` animales = list( ` | Asigna el resultado de ` list ` a ` animales `. |
| 240 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 241 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 242 | ` .filter(pk__in=ganado_ids) ` | Filtra los resultados con los criterios indicados. |
| 243 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 244 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 246 | ` if len(animales) != len(ganado_ids): ` | Ejecuta esta rama si se cumple ` len(animales) != len(ganado_ids) `. |
| 247 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 248 | ` "Uno o más animales no existen." ` | Aporta un valor o parte de la instrucción iniciada en la línea 247. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 247. |
| 251 | ` if not animales: ` | Ejecuta esta rama si se cumple ` not animales `. |
| 252 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 253 | ` "El lote no tiene animales seleccionados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 252. |
| 254 | ` ) ` | Delimita la estructura de la instrucción de la línea 252. |
| 256 | ` # Comprobar que todos pertenezcan al lote ` | Comentario que describe ` Comprobar que todos pertenezcan al lote `. |
| 257 | ` # y se encuentren disponibles. ` | Comentario que describe ` y se encuentren disponibles. `. |
| 258 | ` for animal in animales: ` | Recorre ` animales ` y asigna cada elemento a ` animal `. |
| 259 | ` if animal.lote_actual_id != lote.pk: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id != lote.pk `. |
| 260 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 261 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 260. |
| 262 | ` "no pertenece al lote seleccionado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 260. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 265 | ` if animal.estado != "DISPONIBLE": ` | Ejecuta esta rama si se cumple ` animal.estado != 'DISPONIBLE' `. |
| 266 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 267 | ` f"El animal {animal.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 268 | ` "no está disponible para vender." ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 269 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 271 | ` # Calcular los precios. ` | Comentario que describe ` Calcular los precios. `. |
| 272 | ` if precio_total_negociado is None: ` | Ejecuta esta rama si se cumple ` precio_total_negociado is None `. |
| 273 | ` precios = { ` | Asigna ` {animal.pk: validar_precio_venta(animal.precio) for animal in animales} ` a ` precios `. |
| 274 | ` animal.pk: validar_precio_venta( ` | Especifica el valor o tipo de ` animal.pk ` mediante ` validar_precio_venta( `. |
| 275 | ` animal.precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 276 | ` ) ` | Delimita la estructura de la instrucción de la línea 273. |
| 277 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 278 | ` } ` | Delimita la estructura de la instrucción de la línea 273. |
| 279 | ` modalidad = "PRECIOS INDIVIDUALES" ` | Asigna ` 'PRECIOS INDIVIDUALES' ` a ` modalidad `. |
| 281 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 282 | ` total = validar_total_negociado( ` | Asigna el resultado de ` validar_total_negociado ` a ` total `. |
| 283 | ` precio_total_negociado ` | Aporta un valor o parte de la instrucción iniciada en la línea 282. |
| 284 | ` ) ` | Delimita la estructura de la instrucción de la línea 282. |
| 286 | ` precios = distribuir_precio_proporcional( ` | Asigna el resultado de ` distribuir_precio_proporcional ` a ` precios `. |
| 287 | ` animales, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 288 | ` total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 289 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 291 | ` modalidad = "PRECIO TOTAL NEGOCIADO" ` | Asigna ` 'PRECIO TOTAL NEGOCIADO' ` a ` modalidad `. |
| 293 | ` # Registrar la venta reutilizando ` | Comentario que describe ` Registrar la venta reutilizando `. |
| 294 | ` # el servicio que ya fue probado. ` | Comentario que describe ` el servicio que ya fue probado. `. |
| 295 | ` detalles = [ ` | Asigna ` [{'ganado_id': animal.pk, 'precio_venta': str(precios[animal.pk])} for animal in animales] ` a ` detalles `. |
| 296 | ` { ` | Delimita la estructura de la instrucción de la línea 295. |
| 297 | ` "ganado_id": animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` animal.pk `. |
| 298 | ` "precio_venta": str(precios[animal.pk]), ` | Especifica el valor o tipo de ` precio_venta ` mediante ` str(precios[animal.pk]) `. |
| 299 | ` } ` | Delimita la estructura de la instrucción de la línea 295. |
| 300 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 301 | ` ] ` | Delimita la estructura de la instrucción de la línea 295. |
| 303 | ` tipo = ( ` | Asigna ` 'LOTE COMPLETO' if venta_completa else 'ANIMALES SELECCIONADOS' ` a ` tipo `. |
| 304 | ` "LOTE COMPLETO" ` | Aporta un valor o parte de la instrucción iniciada en la línea 303. |
| 305 | ` if venta_completa ` | Decide si ejecuta la rama según ` venta_completa `. |
| 306 | ` else "ANIMALES SELECCIONADOS" ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 307 | ` ) ` | Delimita la estructura de la instrucción de la línea 303. |
| 309 | ` descripcion = ( ` | Asigna ` f'Venta por lote {lote.codigo} \| {tipo} \| {modalidad}' ` a ` descripcion `. |
| 310 | ` f"Venta por lote {lote.codigo} \| " ` | Aporta un valor o parte de la instrucción iniciada en la línea 309. |
| 311 | ` f"{tipo} \| {modalidad}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 309. |
| 312 | ` ) ` | Delimita la estructura de la instrucción de la línea 309. |
| 314 | ` if observacion.strip(): ` | Ejecuta esta rama si se cumple ` observacion.strip() `. |
| 315 | ` descripcion += ( ` | Actualiza ` descripcion ` usando su valor anterior y ` f'\n{observacion.strip()}' `. |
| 316 | ` f"\n{observacion.strip()}" ` | Invoca ` observacion.strip ` con los argumentos indicados. |
| 317 | ` ) ` | Delimita la estructura de la instrucción de la línea 315. |
| 319 | ` venta = registrar_venta_pendiente( ` | Asigna el resultado de ` registrar_venta_pendiente ` a ` venta `. |
| 320 | ` comprador_id=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` comprador_id `. |
| 321 | ` detalles=detalles, ` | Asigna o pasa ` detalles ` al nombre ` detalles `. |
| 322 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 323 | ` observacion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` observacion `. |
| 324 | ` ) ` | Delimita la estructura de la instrucción de la línea 319. |
| 326 | ` return venta ` | Devuelve ` venta ` al llamador. |
