# backend/ganado/cabezas_lote_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/cabezas_lote_graphql_v2.py)

520 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import uuid ` | Importa ` uuid `. |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 8 | ` from django.db.models import Q, Sum ` | Importa ` Q, Sum ` desde ` django.db.models `. |
| 9 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 14 | ` from comercial.models import Venta ` | Importa ` Venta ` desde ` comercial.models `. |
| 15 | ` from ganado.models import ( ` | Importa ` BajaGanado, Ganado, Lote, MovimientoCabezasLote, MovimientoLote ` desde ` ganado.models `. |
| 16 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 20 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 24 | ` # ========================================== ` | Comentario o separador visual del código. |
| 25 | ` # VALIDACIONES E INVENTARIO ` | Comentario que describe ` VALIDACIONES E INVENTARIO `. |
| 26 | ` # ========================================== ` | Comentario o separador visual del código. |
| 28 | ` def _entero_positivo(valor, nombre): ` | Define la función ` _entero_positivo ` con los parámetros ` valor, nombre `. |
| 29 | ` cadena = str(valor) ` | Asigna ` str(valor) ` a ` cadena `. |
| 31 | ` if not cadena.isdecimal() or int(cadena) < 1: ` | Ejecuta esta rama si se cumple ` not cadena.isdecimal() or int(cadena) < 1 `. |
| 32 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 33 | ` f"{nombre} debe ser un entero positivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 36 | ` return int(cadena) ` | Devuelve ` int(cadena) ` al llamador. |
| 39 | ` def _validar_modo_cabezas(lote): ` | Define la función ` _validar_modo_cabezas ` con los parámetros ` lote `. |
| 40 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 41 | ` Evita mezclar operaciones individuales y ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` colectivas sin conciliar el inventario. ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 43 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 44 | ` if ( ` | Ejecuta esta rama si se cumple ` Ganado.objects.filter(lote_actual_id=lote.pk).exists() or BajaGanado.objects.filter(lote_id=lote.pk).exists() or MovimientoLote.object… `. |
| 45 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 46 | ` lote_actual_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_actual_id `. |
| 47 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 48 | ` or BajaGanado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 49 | ` lote_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 50 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 51 | ` or MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 52 | ` Q(lote_origen_id=lote.pk) ` | Invoca ` Q ` con los argumentos indicados. |
| 53 | ` \| Q(lote_destino_id=lote.pk) ` | Invoca ` Q ` con los argumentos indicados. |
| 54 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 55 | ` ): ` | Delimita la estructura de la instrucción de la línea 44. |
| 56 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 57 | ` "Este lote tiene registros individuales. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` "Es necesario conciliarlos antes de operar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 59 | ` "por cantidad para evitar descuentos dobles." ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 63 | ` def _saldo(lote): ` | Define la función ` _saldo ` con los parámetros ` lote `. |
| 64 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 65 | ` El saldo nunca se almacena duplicado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` Se calcula desde los movimientos registrados. ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 67 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 69 | ` agregados = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(lote_id=lote.pk).aggregate ` a ` agregados `. |
| 70 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` .filter(lote_id=lote.pk) ` | Filtra los resultados con los criterios indicados. |
| 72 | ` .aggregate( ` | Calcula un resumen agregado de los registros. |
| 73 | ` bajas=Sum( ` | Asigna o pasa ` Sum( ` al nombre ` bajas `. |
| 74 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 75 | ` filter=Q(tipo="BAJA"), ` | Asigna o pasa ` Q(tipo="BAJA") ` al nombre ` filter `. |
| 76 | ` ), ` | Delimita la estructura de la instrucción de la línea 69. |
| 77 | ` vendidos=Sum( ` | Asigna o pasa ` Sum( ` al nombre ` vendidos `. |
| 78 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 79 | ` filter=Q( ` | Asigna o pasa ` Q( ` al nombre ` filter `. |
| 80 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 81 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 82 | ` ), ` | Delimita la estructura de la instrucción de la línea 69. |
| 83 | ` ), ` | Delimita la estructura de la instrucción de la línea 69. |
| 84 | ` pendientes=Sum( ` | Asigna o pasa ` Sum( ` al nombre ` pendientes `. |
| 85 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 86 | ` filter=Q( ` | Asigna o pasa ` Q( ` al nombre ` filter `. |
| 87 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 88 | ` venta__estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` venta__estado `. |
| 89 | ` ), ` | Delimita la estructura de la instrucción de la línea 69. |
| 90 | ` ), ` | Delimita la estructura de la instrucción de la línea 69. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 94 | ` bajas = agregados["bajas"] or 0 ` | Asigna ` agregados['bajas'] or 0 ` a ` bajas `. |
| 95 | ` vendidos = agregados["vendidos"] or 0 ` | Asigna ` agregados['vendidos'] or 0 ` a ` vendidos `. |
| 96 | ` pendientes = agregados["pendientes"] or 0 ` | Asigna ` agregados['pendientes'] or 0 ` a ` pendientes `. |
| 98 | ` # Las compras INICIALES ya estan incluidas ` | Comentario que describe ` Las compras INICIALES ya estan incluidas `. |
| 99 | ` # en lote.cantidad_inicial. ` | Comentario que describe ` en lote.cantidad_inicial. `. |
| 100 | ` # Solo se suman las compras ADICIONALES. ` | Comentario que describe ` Solo se suman las compras ADICIONALES. `. |
| 101 | ` from finanzas.models import CompraCabezasLote ` | Importa ` CompraCabezasLote ` desde ` finanzas.models `. |
| 103 | ` adicionales = ( ` | Asigna ` CompraCabezasLote.objects.filter(lote_id=lote.pk, tipo='ADICIONAL').aggregate(total=Sum('cantidad'))['total'] or 0 ` a ` adicionales `. |
| 104 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 106 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 107 | ` tipo="ADICIONAL", ` | Asigna o pasa ` "ADICIONAL" ` al nombre ` tipo `. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 109 | ` .aggregate(total=Sum("cantidad"))["total"] ` | Calcula un resumen agregado de los registros. |
| 110 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 113 | ` actuales = ( ` | Asigna ` lote.cantidad_inicial + adicionales - bajas - vendidos ` a ` actuales `. |
| 114 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 113. |
| 115 | ` + adicionales ` | Continúa la expresión con ` + adicionales `. |
| 116 | ` - bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 113. |
| 117 | ` - vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 113. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 120 | ` if actuales < 0: ` | Ejecuta esta rama si se cumple ` actuales < 0 `. |
| 121 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 122 | ` "El inventario del lote es negativo. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 123 | ` "Es necesaria una conciliación." ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 126 | ` return bajas, vendidos, pendientes, actuales ` | Devuelve ` (bajas, vendidos, pendientes, actuales) ` al llamador. |
| 129 | ` def _lote_bloqueado(lote_id): ` | Define la función ` _lote_bloqueado ` con los parámetros ` lote_id `. |
| 130 | ` pk = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` pk `. |
| 131 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` "ID de lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=pk).first ` a ` lote `. |
| 136 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 138 | ` .filter(pk=pk) ` | Filtra los resultados con los criterios indicados. |
| 139 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 142 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 143 | ` raise ValidationError("El lote no existe.") ` | Lanza la excepción ` ValidationError('El lote no existe.') `. |
| 145 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 146 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 147 | ` "El lote no está activo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 148 | ` ) ` | Delimita la estructura de la instrucción de la línea 146. |
| 150 | ` _validar_modo_cabezas(lote) ` | Invoca ` _validar_modo_cabezas ` con los argumentos indicados. |
| 152 | ` return lote ` | Devuelve ` lote ` al llamador. |
| 155 | ` def _precio(valor): ` | Define la función ` _precio ` con los parámetros ` valor `. |
| 156 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 157 | ` precio = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` precio `. |
| 158 | ` except ( ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 159 | ` InvalidOperation, ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 160 | ` TypeError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 161 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 162 | ` ): ` | Delimita la estructura de la instrucción de la línea 158. |
| 163 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 164 | ` "El importe de venta no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 167 | ` if ( ` | Ejecuta esta rama si se cumple ` not precio.is_finite() or precio <= 0 or precio.as_tuple().exponent < -2 or (precio > Decimal('999999999999.99')) `. |
| 168 | ` not precio.is_finite() ` | Invoca ` precio.is_finite ` con los argumentos indicados. |
| 169 | ` or precio <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 170 | ` or precio.as_tuple().exponent < -2 ` | Invoca ` precio.as_tuple ` con los argumentos indicados. |
| 171 | ` or precio > Decimal("999999999999.99") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 172 | ` ): ` | Delimita la estructura de la instrucción de la línea 167. |
| 173 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 174 | ` "El precio debe ser positivo " ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 175 | ` "y tener hasta dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 178 | ` return precio.quantize(Decimal("0.01")) ` | Devuelve ` precio.quantize(Decimal('0.01')) ` al llamador. |
| 181 | ` # ========================================== ` | Comentario o separador visual del código. |
| 182 | ` # CONFIRMAR Y CANCELAR VENTAS COLECTIVAS ` | Comentario que describe ` CONFIRMAR Y CANCELAR VENTAS COLECTIVAS `. |
| 183 | ` # ========================================== ` | Comentario o separador visual del código. |
| 185 | ` def _venta_cabezas_bloqueada(venta_id): ` | Define la función ` _venta_cabezas_bloqueada ` con los parámetros ` venta_id `. |
| 186 | ` pk = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` pk `. |
| 187 | ` venta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 188 | ` "ID de venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
| 191 | ` movimiento = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(venta_id=pk, tipo='VENTA').first ` a ` movimiento `. |
| 192 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 193 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 194 | ` venta_id=pk, ` | Asigna o pasa ` pk ` al nombre ` venta_id `. |
| 195 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 196 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 197 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 200 | ` if movimiento is None: ` | Ejecuta esta rama si se cumple ` movimiento is None `. |
| 201 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 202 | ` "La venta no corresponde a " ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` "la modalidad por cabezas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 204 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 206 | ` lote = _lote_bloqueado( ` | Asigna el resultado de ` _lote_bloqueado ` a ` lote `. |
| 207 | ` movimiento.lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 208 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 210 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_for_update().filter(pk=pk).first ` a ` venta `. |
| 211 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 212 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 213 | ` .filter(pk=pk) ` | Filtra los resultados con los criterios indicados. |
| 214 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 210. |
| 217 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 218 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 219 | ` "La venta no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 220 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 222 | ` if venta.estado != "PENDIENTE": ` | Ejecuta esta rama si se cumple ` venta.estado != 'PENDIENTE' `. |
| 223 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 224 | ` "Solo se puede modificar una " ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 225 | ` "venta pendiente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 228 | ` return lote, movimiento, venta ` | Devuelve ` (lote, movimiento, venta) ` al llamador. |
| 231 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` confirmar_venta_cabezas `. |
| 232 | ` def confirmar_venta_cabezas(venta_id): ` | Define la función ` confirmar_venta_cabezas ` con los parámetros ` venta_id `. |
| 233 | ` lote, movimiento, venta = ( ` | Asigna ` _venta_cabezas_bloqueada(venta_id) ` a ` (lote, movimiento, venta) `. |
| 234 | ` _venta_cabezas_bloqueada(venta_id) ` | Invoca ` _venta_cabezas_bloqueada ` con los argumentos indicados. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 233. |
| 237 | ` _, _, _, actuales = _saldo(lote) ` | Asigna ` _saldo(lote) ` a ` (_, _, _, actuales) `. |
| 239 | ` if movimiento.cantidad > actuales: ` | Ejecuta esta rama si se cumple ` movimiento.cantidad > actuales `. |
| 240 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 241 | ` f"Solo quedan {actuales} cabezas. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 242 | ` "No se puede confirmar esta venta." ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 245 | ` venta.estado = "CONFIRMADA" ` | Asigna ` 'CONFIRMADA' ` a ` venta.estado `. |
| 246 | ` venta.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 248 | ` movimiento.fecha = timezone.localdate() ` | Asigna ` timezone.localdate() ` a ` movimiento.fecha `. |
| 249 | ` movimiento.save(update_fields=["fecha"]) ` | Guarda los cambios de la instancia. |
| 251 | ` return venta ` | Devuelve ` venta ` al llamador. |
| 254 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` cancelar_venta_cabezas `. |
| 255 | ` def cancelar_venta_cabezas( ` | Define la función ` cancelar_venta_cabezas ` con los parámetros ` venta_id, motivo `. |
| 256 | ` venta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 257 | ` motivo="", ` | Asigna o pasa ` "" ` al nombre ` motivo `. |
| 258 | ` ): ` | Delimita la estructura de la instrucción de la línea 255. |
| 259 | ` _, _, venta = ( ` | Asigna ` _venta_cabezas_bloqueada(venta_id) ` a ` (_, _, venta) `. |
| 260 | ` _venta_cabezas_bloqueada(venta_id) ` | Invoca ` _venta_cabezas_bloqueada ` con los argumentos indicados. |
| 261 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 263 | ` venta.estado = "CANCELADA" ` | Asigna ` 'CANCELADA' ` a ` venta.estado `. |
| 265 | ` if motivo.strip(): ` | Ejecuta esta rama si se cumple ` motivo.strip() `. |
| 266 | ` venta.observacion = ( ` | Asigna ` (venta.observacion + '\n' if venta.observacion else '') + 'Cancelación: ' + motivo.strip() ` a ` venta.observacion `. |
| 267 | ` ( ` | Delimita la estructura de la instrucción de la línea 266. |
| 268 | ` venta.observacion + "\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 269 | ` if venta.observacion ` | Decide si ejecuta la rama según ` venta.observacion `. |
| 270 | ` else "" ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 271 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 272 | ` + "Cancelación: " ` | Continúa la expresión con ` + "Cancelación: " `. |
| 273 | ` + motivo.strip() ` | Invoca ` motivo.strip ` con los argumentos indicados. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 276 | ` venta.save( ` | Guarda los cambios de la instancia. |
| 277 | ` update_fields=[ ` | Asigna o pasa ` [ ` al nombre ` update_fields `. |
| 278 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 279 | ` "observacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 280 | ` ] ` | Delimita la estructura de la instrucción de la línea 276. |
| 281 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 282 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 283 | ` venta.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 285 | ` return venta ` | Devuelve ` venta ` al llamador. |
| 288 | ` # ========================================== ` | Comentario o separador visual del código. |
| 289 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 290 | ` # ========================================== ` | Comentario o separador visual del código. |
| 292 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenCabezasLoteV2Type `. |
| 293 | ` class ResumenCabezasLoteV2Type: ` | Define la clase ` ResumenCabezasLoteV2Type `. |
| 294 | ` cantidad_inicial: int ` | Declara el tipo ` int ` para ` cantidad_inicial `. |
| 295 | ` bajas: int ` | Declara el tipo ` int ` para ` bajas `. |
| 296 | ` ventas_confirmadas: int ` | Declara el tipo ` int ` para ` ventas_confirmadas `. |
| 297 | ` ventas_pendientes: int ` | Declara el tipo ` int ` para ` ventas_pendientes `. |
| 298 | ` cabezas_actuales: int ` | Declara el tipo ` int ` para ` cabezas_actuales `. |
| 299 | ` modo_compatible: bool ` | Declara el tipo ` bool ` para ` modo_compatible `. |
| 302 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MovimientoCabezasLoteV2Type `. |
| 303 | ` class MovimientoCabezasLoteV2Type: ` | Define la clase ` MovimientoCabezasLoteV2Type `. |
| 304 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 305 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 306 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 307 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 308 | ` causa: str ` | Declara el tipo ` str ` para ` causa `. |
| 309 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 310 | ` venta_id: strawberry.ID \| None ` | Declara el tipo ` strawberry.ID \| None ` para ` venta_id `. |
| 311 | ` estado_venta: str \| None ` | Declara el tipo ` str \| None ` para ` estado_venta `. |
| 314 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoCabezasLoteV2Type `. |
| 315 | ` class ResultadoCabezasLoteV2Type: ` | Define la clase ` ResultadoCabezasLoteV2Type `. |
| 316 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 317 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 318 | ` movimiento_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` movimiento_id `. |
| 319 | ` venta_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` venta_id `. |
| 322 | ` def _error(error): ` | Define la función ` _error ` con los parámetros ` error `. |
| 323 | ` return ResultadoCabezasLoteV2Type( ` | Devuelve el resultado de ` ResultadoCabezasLoteV2Type ` al llamador. |
| 324 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 325 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 326 | ` ) ` | Delimita la estructura de la instrucción de la línea 323. |
| 329 | ` # ========================================== ` | Comentario o separador visual del código. |
| 330 | ` # CONSULTAS ` | Comentario que describe ` CONSULTAS `. |
| 331 | ` # ========================================== ` | Comentario o separador visual del código. |
| 333 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasCabezasLoteV2 `. |
| 334 | ` class ConsultasCabezasLoteV2: ` | Define la clase ` ConsultasCabezasLoteV2 `. |
| 336 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` resumen_cabezas_lote_v2 `. |
| 337 | ` def resumen_cabezas_lote_v2( ` | Define la función ` resumen_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 338 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 340 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 341 | ` ) -> ResumenCabezasLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 343 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 345 | ` lote = Lote.objects.get( ` | Asigna el resultado de ` Lote.objects.get ` a ` lote `. |
| 346 | ` pk=_entero_positivo( ` | Asigna o pasa ` _entero_positivo( ` al nombre ` pk `. |
| 347 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 345. |
| 348 | ` "ID de lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 345. |
| 349 | ` ) ` | Delimita la estructura de la instrucción de la línea 345. |
| 350 | ` ) ` | Delimita la estructura de la instrucción de la línea 345. |
| 352 | ` bajas, vendidos, pendientes, actuales = ( ` | Asigna ` _saldo(lote) ` a ` (bajas, vendidos, pendientes, actuales) `. |
| 353 | ` _saldo(lote) ` | Invoca ` _saldo ` con los argumentos indicados. |
| 354 | ` ) ` | Delimita la estructura de la instrucción de la línea 352. |
| 356 | ` compatible = not ( ` | Asigna ` not (Ganado.objects.filter(lote_actual_id=lote.pk).exists() or BajaGanado.objects.filter(lote_id=lote.pk).exists() or MovimientoLote.o… ` a ` compatible `. |
| 357 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 358 | ` lote_actual_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_actual_id `. |
| 359 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 360 | ` or BajaGanado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 361 | ` lote_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 362 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 363 | ` or MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 364 | ` Q(lote_origen_id=lote.pk) ` | Invoca ` Q ` con los argumentos indicados. |
| 365 | ` \| Q(lote_destino_id=lote.pk) ` | Invoca ` Q ` con los argumentos indicados. |
| 366 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 367 | ` ) ` | Delimita la estructura de la instrucción de la línea 356. |
| 369 | ` return ResumenCabezasLoteV2Type( ` | Devuelve el resultado de ` ResumenCabezasLoteV2Type ` al llamador. |
| 370 | ` cantidad_inicial=lote.cantidad_inicial, ` | Asigna o pasa ` lote.cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 371 | ` bajas=bajas, ` | Asigna o pasa ` bajas ` al nombre ` bajas `. |
| 372 | ` ventas_confirmadas=vendidos, ` | Asigna o pasa ` vendidos ` al nombre ` ventas_confirmadas `. |
| 373 | ` ventas_pendientes=pendientes, ` | Asigna o pasa ` pendientes ` al nombre ` ventas_pendientes `. |
| 374 | ` cabezas_actuales=actuales, ` | Asigna o pasa ` actuales ` al nombre ` cabezas_actuales `. |
| 375 | ` modo_compatible=compatible, ` | Asigna o pasa ` compatible ` al nombre ` modo_compatible `. |
| 376 | ` ) ` | Delimita la estructura de la instrucción de la línea 369. |
| 378 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` movimientos_cabezas_lote_v2 `. |
| 379 | ` def movimientos_cabezas_lote_v2( ` | Define la función ` movimientos_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 380 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 379. |
| 381 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 382 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 383 | ` ) -> list[MovimientoCabezasLoteV2Type]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 379. |
| 385 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 387 | ` pk = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` pk `. |
| 388 | ` lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 387. |
| 389 | ` "ID de lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 387. |
| 390 | ` ) ` | Delimita la estructura de la instrucción de la línea 387. |
| 392 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(lote_id=pk).select_related('venta').order_by ` a ` movimientos `. |
| 393 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 392. |
| 394 | ` .filter(lote_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 395 | ` .select_related("venta") ` | Incluye relaciones en la misma consulta. |
| 396 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 397 | ` ) ` | Delimita la estructura de la instrucción de la línea 392. |
| 399 | ` return [ ` | Devuelve ` [MovimientoCabezasLoteV2Type(id=str(m.pk), tipo=m.tipo, cantidad=m.cantidad, fecha=m.fecha, causa=m.causa, observacion=m.observacion, … ` al llamador. |
| 400 | ` MovimientoCabezasLoteV2Type( ` | Invoca ` MovimientoCabezasLoteV2Type ` con los argumentos indicados. |
| 401 | ` id=str(m.pk), ` | Asigna o pasa ` str(m.pk) ` al nombre ` id `. |
| 402 | ` tipo=m.tipo, ` | Asigna o pasa ` m.tipo ` al nombre ` tipo `. |
| 403 | ` cantidad=m.cantidad, ` | Asigna o pasa ` m.cantidad ` al nombre ` cantidad `. |
| 404 | ` fecha=m.fecha, ` | Asigna o pasa ` m.fecha ` al nombre ` fecha `. |
| 405 | ` causa=m.causa, ` | Asigna o pasa ` m.causa ` al nombre ` causa `. |
| 406 | ` observacion=m.observacion, ` | Asigna o pasa ` m.observacion ` al nombre ` observacion `. |
| 407 | ` venta_id=( ` | Asigna o pasa ` ( ` al nombre ` venta_id `. |
| 408 | ` str(m.venta_id) ` | Invoca ` str ` con los argumentos indicados. |
| 409 | ` if m.venta_id ` | Decide si ejecuta la rama según ` m.venta_id `. |
| 410 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 411 | ` ), ` | Delimita la estructura de la instrucción de la línea 399. |
| 412 | ` estado_venta=( ` | Asigna o pasa ` ( ` al nombre ` estado_venta `. |
| 413 | ` m.venta.estado ` | Aporta un valor o parte de la instrucción iniciada en la línea 399. |
| 414 | ` if m.venta_id ` | Decide si ejecuta la rama según ` m.venta_id `. |
| 415 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 416 | ` ), ` | Delimita la estructura de la instrucción de la línea 399. |
| 417 | ` ) ` | Delimita la estructura de la instrucción de la línea 399. |
| 418 | ` for m in movimientos ` | Recorre los elementos según ` m in movimientos `. |
| 419 | ` ] ` | Delimita la estructura de la instrucción de la línea 399. |
| 422 | ` # ========================================== ` | Comentario o separador visual del código. |
| 423 | ` # MUTACIONES ` | Comentario que describe ` MUTACIONES `. |
| 424 | ` # ========================================== ` | Comentario o separador visual del código. |
| 426 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesCabezasLoteV2 `. |
| 427 | ` class MutacionesCabezasLoteV2: ` | Define la clase ` MutacionesCabezasLoteV2 `. |
| 429 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_baja_cabezas_lote_v2 `. |
| 430 | ` def registrar_baja_cabezas_lote_v2( ` | Define la función ` registrar_baja_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id, cantidad, fecha, causa, observacion `. |
| 431 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 430. |
| 432 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 433 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 434 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 435 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 436 | ` causa: str, ` | Especifica el valor o tipo de ` causa ` mediante ` str `. |
| 437 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 438 | ` ) -> ResultadoCabezasLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 430. |
| 440 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 442 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 443 | ` if fecha > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate() `. |
| 444 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 445 | ` "La fecha de baja no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 444. |
| 446 | ` ) ` | Delimita la estructura de la instrucción de la línea 444. |
| 448 | ` if ( ` | Ejecuta esta rama si se cumple ` not causa.strip() or len(causa.strip()) > 150 `. |
| 449 | ` not causa.strip() ` | Invoca ` causa.strip ` con los argumentos indicados. |
| 450 | ` or len(causa.strip()) > 150 ` | Invoca ` len ` con los argumentos indicados. |
| 451 | ` ): ` | Delimita la estructura de la instrucción de la línea 448. |
| 452 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 453 | ` "Especificá una causa de " ` | Aporta un valor o parte de la instrucción iniciada en la línea 452. |
| 454 | ` "hasta 150 caracteres." ` | Aporta un valor o parte de la instrucción iniciada en la línea 452. |
| 455 | ` ) ` | Delimita la estructura de la instrucción de la línea 452. |
| 457 | ` cantidad = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` cantidad `. |
| 458 | ` cantidad, ` | Aporta un valor o parte de la instrucción iniciada en la línea 457. |
| 459 | ` "Cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 457. |
| 460 | ` ) ` | Delimita la estructura de la instrucción de la línea 457. |
| 462 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 463 | ` lote = _lote_bloqueado(lote_id) ` | Asigna ` _lote_bloqueado(lote_id) ` a ` lote `. |
| 465 | ` if ( ` | Ejecuta esta rama si se cumple ` lote.fecha_inicio and fecha < lote.fecha_inicio `. |
| 466 | ` lote.fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 465. |
| 467 | ` and fecha < lote.fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 465. |
| 468 | ` ): ` | Delimita la estructura de la instrucción de la línea 465. |
| 469 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 470 | ` "La baja no puede preceder " ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 471 | ` "al inicio del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 472 | ` ) ` | Delimita la estructura de la instrucción de la línea 469. |
| 474 | ` _, _, _, actuales = _saldo(lote) ` | Asigna ` _saldo(lote) ` a ` (_, _, _, actuales) `. |
| 476 | ` if cantidad > actuales: ` | Ejecuta esta rama si se cumple ` cantidad > actuales `. |
| 477 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 478 | ` f"Solo quedan {actuales} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 477. |
| 479 | ` "cabezas en el lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 477. |
| 480 | ` ) ` | Delimita la estructura de la instrucción de la línea 477. |
| 482 | ` movimiento = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.create ` a ` movimiento `. |
| 483 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 484 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 485 | ` tipo="BAJA", ` | Asigna o pasa ` "BAJA" ` al nombre ` tipo `. |
| 486 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 487 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 488 | ` causa=causa.strip(), ` | Asigna o pasa ` causa.strip() ` al nombre ` causa `. |
| 489 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 490 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 491 | ` ) ` | Delimita la estructura de la instrucción de la línea 482. |
| 492 | ` ) ` | Delimita la estructura de la instrucción de la línea 482. |
| 494 | ` return ResultadoCabezasLoteV2Type( ` | Devuelve el resultado de ` ResultadoCabezasLoteV2Type ` al llamador. |
| 495 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 496 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 497 | ` "Baja por cantidad " ` | Aporta un valor o parte de la instrucción iniciada en la línea 494. |
| 498 | ` "registrada correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 494. |
| 499 | ` ), ` | Delimita la estructura de la instrucción de la línea 494. |
| 500 | ` movimiento_id=str(movimiento.pk), ` | Asigna o pasa ` str(movimiento.pk) ` al nombre ` movimiento_id `. |
| 501 | ` ) ` | Delimita la estructura de la instrucción de la línea 494. |
| 503 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 504 | ` return _error(error) ` | Devuelve ` _error(error) ` al llamador. |
| 506 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_venta_cabezas_lote_v2 `. |
| 507 | ` def registrar_venta_cabezas_lote_v2( ` | Define la función ` registrar_venta_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id, comprador_id, cantidad, precio_total, observacion `. |
| 508 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 507. |
| 509 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 510 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 511 | ` comprador_id: int, ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 512 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 513 | ` precio_total: str, ` | Especifica el valor o tipo de ` precio_total ` mediante ` str `. |
| 514 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 515 | ` ) -> ResultadoCabezasLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 507. |
| 517 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 519 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 520 | ` cantidad = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` cantidad `. |
| 521 | ` cantidad, ` | Aporta un valor o parte de la instrucción iniciada en la línea 520. |
| 522 | ` "Cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 520. |
| 523 | ` ) ` | Delimita la estructura de la instrucción de la línea 520. |
| 525 | ` comprador_id = _entero_positivo( ` | Asigna el resultado de ` _entero_positivo ` a ` comprador_id `. |
| 526 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 525. |
| 527 | ` "ID de comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 525. |
| 528 | ` ) ` | Delimita la estructura de la instrucción de la línea 525. |
| 530 | ` total = _precio(precio_total) ` | Asigna ` _precio(precio_total) ` a ` total `. |
| 532 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 533 | ` lote = _lote_bloqueado(lote_id) ` | Asigna ` _lote_bloqueado(lote_id) ` a ` lote `. |
| 535 | ` _, _, _, actuales = _saldo(lote) ` | Asigna ` _saldo(lote) ` a ` (_, _, _, actuales) `. |
| 537 | ` if cantidad > actuales: ` | Ejecuta esta rama si se cumple ` cantidad > actuales `. |
| 538 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 539 | ` f"Solo quedan {actuales} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 538. |
| 540 | ` "cabezas en el lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 538. |
| 541 | ` ) ` | Delimita la estructura de la instrucción de la línea 538. |
| 543 | ` if not Comprador.objects.filter( ` | Ejecuta esta rama si se cumple ` not Comprador.objects.filter(pk=comprador_id).exists() `. |
| 544 | ` pk=comprador_id ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 545 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 546 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 547 | ` "El comprador no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 546. |
| 548 | ` ) ` | Delimita la estructura de la instrucción de la línea 546. |
| 550 | ` venta = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` venta `. |
| 551 | ` numero_venta=( ` | Asigna o pasa ` ( ` al nombre ` numero_venta `. |
| 552 | ` "VC-" ` | Aporta un valor o parte de la instrucción iniciada en la línea 550. |
| 553 | ` + uuid.uuid4().hex[:20].upper() ` | Invoca ` uuid.uuid4 ` con los argumentos indicados. |
| 554 | ` ), ` | Delimita la estructura de la instrucción de la línea 550. |
| 555 | ` comprador_id=comprador_id, ` | Asigna o pasa ` comprador_id ` al nombre ` comprador_id `. |
| 556 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 557 | ` total=total, ` | Asigna o pasa ` total ` al nombre ` total `. |
| 558 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 559 | ` ) ` | Delimita la estructura de la instrucción de la línea 550. |
| 561 | ` movimiento = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.create ` a ` movimiento `. |
| 562 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 563 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 564 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 565 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 566 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 567 | ` fecha=timezone.localdate(), ` | Asigna o pasa ` timezone.localdate() ` al nombre ` fecha `. |
| 568 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 569 | ` ) ` | Delimita la estructura de la instrucción de la línea 561. |
| 570 | ` ) ` | Delimita la estructura de la instrucción de la línea 561. |
| 572 | ` return ResultadoCabezasLoteV2Type( ` | Devuelve el resultado de ` ResultadoCabezasLoteV2Type ` al llamador. |
| 573 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 574 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 575 | ` "Venta por cantidad creada " ` | Aporta un valor o parte de la instrucción iniciada en la línea 572. |
| 576 | ` "como pendiente. Todavía no " ` | Aporta un valor o parte de la instrucción iniciada en la línea 572. |
| 577 | ` "descuenta cabezas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 572. |
| 578 | ` ), ` | Delimita la estructura de la instrucción de la línea 572. |
| 579 | ` movimiento_id=str(movimiento.pk), ` | Asigna o pasa ` str(movimiento.pk) ` al nombre ` movimiento_id `. |
| 580 | ` venta_id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` venta_id `. |
| 581 | ` ) ` | Delimita la estructura de la instrucción de la línea 572. |
| 583 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 584 | ` return _error(error) ` | Devuelve ` _error(error) ` al llamador. |
| 586 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` confirmar_venta_cabezas_lote_v2 `. |
| 587 | ` def confirmar_venta_cabezas_lote_v2( ` | Define la función ` confirmar_venta_cabezas_lote_v2 ` con los parámetros ` self, info, venta_id `. |
| 588 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 589 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 590 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 591 | ` ) -> ResultadoCabezasLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 593 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 595 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 596 | ` venta = confirmar_venta_cabezas(venta_id) ` | Asigna ` confirmar_venta_cabezas(venta_id) ` a ` venta `. |
| 598 | ` return ResultadoCabezasLoteV2Type( ` | Devuelve el resultado de ` ResultadoCabezasLoteV2Type ` al llamador. |
| 599 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 600 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 601 | ` "Venta confirmada. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 598. |
| 602 | ` "Cabezas descontadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 598. |
| 603 | ` ), ` | Delimita la estructura de la instrucción de la línea 598. |
| 604 | ` venta_id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` venta_id `. |
| 605 | ` ) ` | Delimita la estructura de la instrucción de la línea 598. |
| 607 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 608 | ` return _error(error) ` | Devuelve ` _error(error) ` al llamador. |
| 610 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` cancelar_venta_cabezas_lote_v2 `. |
| 611 | ` def cancelar_venta_cabezas_lote_v2( ` | Define la función ` cancelar_venta_cabezas_lote_v2 ` con los parámetros ` self, info, venta_id, motivo `. |
| 612 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 611. |
| 613 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 614 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 615 | ` motivo: str = "", ` | Especifica el valor o tipo de ` motivo ` mediante ` str = "" `. |
| 616 | ` ) -> ResultadoCabezasLoteV2Type: ` | Aporta un valor o parte de la instrucción iniciada en la línea 611. |
| 618 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 620 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 621 | ` venta = cancelar_venta_cabezas( ` | Asigna el resultado de ` cancelar_venta_cabezas ` a ` venta `. |
| 622 | ` venta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 621. |
| 623 | ` motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 621. |
| 624 | ` ) ` | Delimita la estructura de la instrucción de la línea 621. |
| 626 | ` return ResultadoCabezasLoteV2Type( ` | Devuelve el resultado de ` ResultadoCabezasLoteV2Type ` al llamador. |
| 627 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 628 | ` mensaje="Venta pendiente cancelada.", ` | Asigna o pasa ` "Venta pendiente cancelada." ` al nombre ` mensaje `. |
| 629 | ` venta_id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` venta_id `. |
| 630 | ` ) ` | Delimita la estructura de la instrucción de la línea 626. |
| 632 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 633 | ` return _error(error) ` | Devuelve ` _error(error) ` al llamador. |
