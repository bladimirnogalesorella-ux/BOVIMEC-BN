# backend/finanzas/services/adquisiciones_cabezas_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/finanzas/services/adquisiciones_cabezas_services.py)

302 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from django.db.models import Q, Sum ` | Importa ` Q, Sum ` desde ` django.db.models `. |
| 9 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto, GastoOperativo ` desde ` finanzas.models `. |
| 10 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 14 | ` from finanzas.services.gastos_services import registrar_gasto_operativo ` | Importa ` registrar_gasto_operativo ` desde ` finanzas.services.gastos_services `. |
| 15 | ` from ganado.models import ( ` | Importa ` BajaGanado, Ganado, Lote, MovimientoCabezasLote, MovimientoLote ` desde ` ganado.models `. |
| 16 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 20 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 24 | ` def _entero(valor, nombre): ` | Define la función ` _entero ` con los parámetros ` valor, nombre `. |
| 25 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(valor, bool) or not isinstance(valor, int) or valor <= 0 `. |
| 26 | ` isinstance(valor, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 27 | ` or not isinstance(valor, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 28 | ` or valor <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 29 | ` ): ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 31 | ` f"{nombre} debe ser un entero positivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 33 | ` return valor ` | Devuelve ` valor ` al llamador. |
| 36 | ` def _precio(valor): ` | Define la función ` _precio ` con los parámetros ` valor `. |
| 37 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 38 | ` resultado = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` resultado `. |
| 39 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 40 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 41 | ` "El precio unitario no es valido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 44 | ` if ( ` | Ejecuta esta rama si se cumple ` not resultado.is_finite() or resultado <= 0 or resultado.as_tuple().exponent < -2 or (resultado > Decimal('9999999999.99')) `. |
| 45 | ` not resultado.is_finite() ` | Invoca ` resultado.is_finite ` con los argumentos indicados. |
| 46 | ` or resultado <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 47 | ` or resultado.as_tuple().exponent < -2 ` | Invoca ` resultado.as_tuple ` con los argumentos indicados. |
| 48 | ` or resultado > Decimal("9999999999.99") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 49 | ` ): ` | Delimita la estructura de la instrucción de la línea 44. |
| 50 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 51 | ` "El precio unitario debe ser positivo " ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 52 | ` "y tener hasta dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 55 | ` return resultado.quantize(Decimal("0.01")) ` | Devuelve ` resultado.quantize(Decimal('0.01')) ` al llamador. |
| 58 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` vincular_compra_colectiva_a_gasto `. |
| 59 | ` def vincular_compra_colectiva_a_gasto( ` | Define la función ` vincular_compra_colectiva_a_gasto ` con los parámetros ` gasto_id, lote_id, tipo, cantidad, precio_unitario, proveedor_id `. |
| 60 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 61 | ` gasto_id: int, ` | Especifica el valor o tipo de ` gasto_id ` mediante ` int `. |
| 62 | ` lote_id: int, ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 63 | ` tipo: str, ` | Especifica el valor o tipo de ` tipo ` mediante ` str `. |
| 64 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 65 | ` precio_unitario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 66 | ` proveedor_id: int \| None = None, ` | Especifica el valor o tipo de ` proveedor_id ` mediante ` int \| None = None `. |
| 67 | ` ) -> CompraCabezasLote: ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 68 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 69 | ` Vincula un gasto ya registrado con una compra colectiva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 71 | ` INICIAL: respalda cabezas ya incluidas en cantidad_inicial. ` | Especifica el valor o tipo de ` INICIAL ` mediante ` respalda cabezas ya incluidas en cantidad_inicial. `. |
| 72 | ` ADICIONAL: incrementa el inventario calculado. ` | Especifica el valor o tipo de ` ADICIONAL ` mediante ` incrementa el inventario calculado. `. |
| 74 | ` No modifica cantidad_inicial. ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 75 | ` No crea un segundo gasto. ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 76 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 78 | ` gasto_id = _entero(gasto_id, "Gasto") ` | Asigna ` _entero(gasto_id, 'Gasto') ` a ` gasto_id `. |
| 79 | ` lote_id = _entero(lote_id, "Lote") ` | Asigna ` _entero(lote_id, 'Lote') ` a ` lote_id `. |
| 80 | ` cantidad = _entero(cantidad, "Cantidad") ` | Asigna ` _entero(cantidad, 'Cantidad') ` a ` cantidad `. |
| 81 | ` precio = _precio(precio_unitario) ` | Asigna ` _precio(precio_unitario) ` a ` precio `. |
| 83 | ` if tipo not in ("INICIAL", "ADICIONAL"): ` | Ejecuta esta rama si se cumple ` tipo not in ('INICIAL', 'ADICIONAL') `. |
| 84 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 85 | ` "Tipo de compra no valido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 88 | ` total = precio * cantidad ` | Asigna ` precio * cantidad ` a ` total `. |
| 90 | ` # Bloquear el lote para coordinar operaciones. ` | Comentario que describe ` Bloquear el lote para coordinar operaciones. `. |
| 91 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=lote_id).first ` a ` lote `. |
| 92 | ` Lote.objects.select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 93 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 94 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 97 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 98 | ` raise ValidationError("El lote no existe.") ` | Lanza la excepción ` ValidationError('El lote no existe.') `. |
| 100 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 101 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 102 | ` "Solo se pueden registrar compras " ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` "en lotes activos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 106 | ` # No mezclar fichas individuales y cabezas colectivas. ` | Comentario que describe ` No mezclar fichas individuales y cabezas colectivas. `. |
| 107 | ` if ( ` | Ejecuta esta rama si se cumple ` Ganado.objects.filter(lote_actual_id=lote_id).exists() or BajaGanado.objects.filter(lote_id=lote_id).exists() or MovimientoLote.object… `. |
| 108 | ` Ganado.objects.filter(lote_actual_id=lote_id).exists() ` | Filtra los resultados con los criterios indicados. |
| 109 | ` or BajaGanado.objects.filter(lote_id=lote_id).exists() ` | Filtra los resultados con los criterios indicados. |
| 110 | ` or MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 111 | ` Q(lote_origen_id=lote_id) ` | Invoca ` Q ` con los argumentos indicados. |
| 112 | ` \| Q(lote_destino_id=lote_id) ` | Invoca ` Q ` con los argumentos indicados. |
| 113 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 114 | ` ): ` | Delimita la estructura de la instrucción de la línea 107. |
| 115 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 116 | ` "El lote tiene registros individuales. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` "No se puede mezclar el inventario." ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 120 | ` gasto = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_for_update().filter(pk=gasto_id).first ` a ` gasto `. |
| 121 | ` GastoOperativo.objects.select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 122 | ` .filter(pk=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 123 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 126 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 127 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 128 | ` "No existe el gasto de origen." ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 131 | ` if gasto.monto != total: ` | Ejecuta esta rama si se cumple ` gasto.monto != total `. |
| 132 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 133 | ` "El importe del gasto no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 134 | ` "con cantidad por precio unitario." ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 137 | ` if ( ` | Ejecuta esta rama si se cumple ` lote.fecha_inicio is not None and gasto.fecha_gasto < lote.fecha_inicio `. |
| 138 | ` lote.fecha_inicio is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` and gasto.fecha_gasto < lote.fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 140 | ` ): ` | Delimita la estructura de la instrucción de la línea 137. |
| 141 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 142 | ` "La compra es anterior al inicio del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 145 | ` # Cada adquisición debe corresponder íntegramente ` | Comentario que describe ` Cada adquisición debe corresponder íntegramente `. |
| 146 | ` # a una distribución de gasto del mismo lote. ` | Comentario que describe ` a una distribución de gasto del mismo lote. `. |
| 147 | ` distribuciones = list( ` | Asigna el resultado de ` list ` a ` distribuciones `. |
| 148 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 150 | ` .filter(gasto_id=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` if len(distribuciones) != 1: ` | Ejecuta esta rama si se cumple ` len(distribuciones) != 1 `. |
| 154 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 155 | ` "La compra requiere exactamente una " ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 156 | ` "distribución al lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 159 | ` distribucion = distribuciones[0] ` | Asigna ` distribuciones[0] ` a ` distribucion `. |
| 161 | ` if ( ` | Ejecuta esta rama si se cumple ` distribucion.lote_id != lote_id or distribucion.ganado_id is not None or distribucion.monto_asignado != total `. |
| 162 | ` distribucion.lote_id != lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 163 | ` or distribucion.ganado_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 164 | ` or distribucion.monto_asignado != total ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 165 | ` ): ` | Delimita la estructura de la instrucción de la línea 161. |
| 166 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 167 | ` "La distribución del gasto no corresponde " ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 168 | ` "al lote o al importe de la compra." ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 169 | ` ) ` | Delimita la estructura de la instrucción de la línea 166. |
| 171 | ` # El mismo gasto nunca puede financiar dos ` | Comentario que describe ` El mismo gasto nunca puede financiar dos `. |
| 172 | ` # registros colectivos diferentes. ` | Comentario que describe ` registros colectivos diferentes. `. |
| 173 | ` existente = ( ` | Asigna el resultado de ` CompraCabezasLote.objects.select_for_update().filter(gasto_origen_id=gasto_id).first ` a ` existente `. |
| 174 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 175 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 176 | ` .filter(gasto_origen_id=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 177 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 180 | ` if existente is not None: ` | Ejecuta esta rama si se cumple ` existente is not None `. |
| 181 | ` if ( ` | Ejecuta esta rama si se cumple ` existente.lote_id == lote_id and existente.tipo == tipo and (existente.cantidad == cantidad) and (existente.precio_unitario == precio)… `. |
| 182 | ` existente.lote_id == lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 183 | ` and existente.tipo == tipo ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 184 | ` and existente.cantidad == cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 185 | ` and existente.precio_unitario == precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 186 | ` and existente.fecha_compra == gasto.fecha_gasto ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 187 | ` and existente.proveedor_id == proveedor_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 188 | ` ): ` | Delimita la estructura de la instrucción de la línea 181. |
| 189 | ` return existente ` | Devuelve ` existente ` al llamador. |
| 191 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 192 | ` "Este gasto ya tiene otra adquisición asociada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 195 | ` if proveedor_id is not None: ` | Ejecuta esta rama si se cumple ` proveedor_id is not None `. |
| 196 | ` proveedor_id = _entero( ` | Asigna el resultado de ` _entero ` a ` proveedor_id `. |
| 197 | ` proveedor_id, "Proveedor" ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 200 | ` from finanzas.models import ProveedorGanado ` | Importa ` ProveedorGanado ` desde ` finanzas.models `. |
| 202 | ` if not ProveedorGanado.objects.filter( ` | Ejecuta esta rama si se cumple ` not ProveedorGanado.objects.filter(pk=proveedor_id).exists() `. |
| 203 | ` pk=proveedor_id ` | Asigna o pasa ` proveedor_id ` al nombre ` pk `. |
| 204 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 205 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 206 | ` "El proveedor indicado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 209 | ` # Verificar respaldo de la cantidad inicial. ` | Comentario que describe ` Verificar respaldo de la cantidad inicial. `. |
| 210 | ` iniciales = ( ` | Asigna ` CompraCabezasLote.objects.filter(lote_id=lote_id, tipo='INICIAL').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` iniciales `. |
| 211 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 212 | ` .filter(lote_id=lote_id, tipo="INICIAL") ` | Filtra los resultados con los criterios indicados. |
| 213 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 214 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 210. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 210. |
| 217 | ` if tipo == "INICIAL": ` | Ejecuta esta rama si se cumple ` tipo == 'INICIAL' `. |
| 218 | ` if iniciales + cantidad != lote.cantidad_inicial: ` | Ejecuta esta rama si se cumple ` iniciales + cantidad != lote.cantidad_inicial `. |
| 219 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 220 | ` "La compra inicial debe respaldar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` "la cantidad inicial declarada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` adicionales = ( ` | Asigna ` CompraCabezasLote.objects.filter(lote_id=lote_id, tipo='ADICIONAL').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` adicionales `. |
| 225 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` .filter(lote_id=lote_id, tipo="ADICIONAL") ` | Filtra los resultados con los criterios indicados. |
| 227 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 228 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 229 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 231 | ` movimientos = MovimientoCabezasLote.objects.filter( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter ` a ` movimientos `. |
| 232 | ` lote_id=lote_id ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 233 | ` ) ` | Delimita la estructura de la instrucción de la línea 231. |
| 235 | ` vendidos = ( ` | Asigna ` movimientos.filter(tipo='VENTA', venta__estado='CONFIRMADA').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` vendidos `. |
| 236 | ` movimientos.filter( ` | Filtra los resultados con los criterios indicados. |
| 237 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 238 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 240 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 241 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 235. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 244 | ` bajas = ( ` | Asigna ` movimientos.filter(tipo='BAJA').aggregate(s=Sum('cantidad'))['s'] or 0 ` a ` bajas `. |
| 245 | ` movimientos.filter(tipo="BAJA") ` | Filtra los resultados con los criterios indicados. |
| 246 | ` .aggregate(s=Sum("cantidad"))["s"] ` | Calcula un resumen agregado de los registros. |
| 247 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 244. |
| 248 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 250 | ` existencia = ( ` | Asigna ` lote.cantidad_inicial + adicionales + (cantidad if tipo == 'ADICIONAL' else 0) - vendidos - bajas ` a ` existencia `. |
| 251 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 252 | ` + adicionales ` | Continúa la expresión con ` + adicionales `. |
| 253 | ` + (cantidad if tipo == "ADICIONAL" else 0) ` | Continúa la expresión con ` + (cantidad if tipo == "ADICIONAL" else 0) `. |
| 254 | ` - vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 255 | ` - bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 256 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 258 | ` if existencia < 0: ` | Ejecuta esta rama si se cumple ` existencia < 0 `. |
| 259 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 260 | ` "La operación deja un inventario negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 263 | ` # No reclasificar dos veces una compra equivalente. ` | Comentario que describe ` No reclasificar dos veces una compra equivalente. `. |
| 264 | ` if CompraCabezasLote.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` CompraCabezasLote.objects.filter(lote_id=lote_id, tipo=tipo, fecha_compra=gasto.fecha_gasto, cantidad=cantidad, precio_unitario=precio… `. |
| 265 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 266 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 267 | ` fecha_compra=gasto.fecha_gasto, ` | Asigna o pasa ` gasto.fecha_gasto ` al nombre ` fecha_compra `. |
| 268 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 269 | ` precio_unitario=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_unitario `. |
| 270 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 271 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 272 | ` "Existe una compra equivalente con " ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 273 | ` "otro gasto. Revisá si está duplicada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 276 | ` compra = CompraCabezasLote( ` | Asigna el resultado de ` CompraCabezasLote ` a ` compra `. |
| 277 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 278 | ` proveedor_id=proveedor_id, ` | Asigna o pasa ` proveedor_id ` al nombre ` proveedor_id `. |
| 279 | ` gasto_origen=gasto, ` | Asigna o pasa ` gasto ` al nombre ` gasto_origen `. |
| 280 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 281 | ` fecha_compra=gasto.fecha_gasto, ` | Asigna o pasa ` gasto.fecha_gasto ` al nombre ` fecha_compra `. |
| 282 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 283 | ` precio_unitario=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_unitario `. |
| 284 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 285 | ` f"Adquisición {tipo.lower()} vinculada " ` | Invoca ` tipo.lower ` con los argumentos indicados. |
| 286 | ` f"al gasto #{gasto_id}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 287 | ` ), ` | Delimita la estructura de la instrucción de la línea 276. |
| 288 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 290 | ` compra.full_clean() ` | Ejecuta la validación del modelo. |
| 291 | ` compra.save() ` | Guarda los cambios de la instancia. |
| 293 | ` return compra ` | Devuelve ` compra ` al llamador. |
| 296 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_gasto_y_compra_cabezas `. |
| 297 | ` def registrar_gasto_y_compra_cabezas( ` | Define la función ` registrar_gasto_y_compra_cabezas ` con los parámetros ` categoria_id, fecha_gasto, concepto, monto, descripcion, distribuciones, lote_id, tipo, cantidad, precio_unitario, proveedor_id `. |
| 298 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 299 | ` categoria_id: int, ` | Especifica el valor o tipo de ` categoria_id ` mediante ` int `. |
| 300 | ` fecha_gasto: date, ` | Especifica el valor o tipo de ` fecha_gasto ` mediante ` date `. |
| 301 | ` concepto: str, ` | Especifica el valor o tipo de ` concepto ` mediante ` str `. |
| 302 | ` monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 303 | ` descripcion: str, ` | Especifica el valor o tipo de ` descripcion ` mediante ` str `. |
| 304 | ` distribuciones, ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 305 | ` lote_id: int, ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 306 | ` tipo: str, ` | Especifica el valor o tipo de ` tipo ` mediante ` str `. |
| 307 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 308 | ` precio_unitario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 309 | ` proveedor_id: int \| None = None, ` | Especifica el valor o tipo de ` proveedor_id ` mediante ` int \| None = None `. |
| 310 | ` ): ` | Delimita la estructura de la instrucción de la línea 297. |
| 311 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 312 | ` Una operación registra gasto + distribución ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 313 | ` + compra colectiva. ` | Continúa la expresión con ` + compra colectiva. `. |
| 315 | ` Si algo falla, la transacción completa ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 316 | ` se revierte automáticamente. ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 317 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 319 | ` # Una adquisicion debe declararse expresamente ` | Comentario que describe ` Una adquisicion debe declararse expresamente `. |
| 320 | ` # y utilizar la categoria existente de ganado. ` | Comentario que describe ` y utilizar la categoria existente de ganado. `. |
| 321 | ` # Nunca inferirla desde la descripcion. ` | Comentario que describe ` Nunca inferirla desde la descripcion. `. |
| 322 | ` from finanzas.models import CategoriaGasto ` | Importa ` CategoriaGasto ` desde ` finanzas.models `. |
| 324 | ` categoria = CategoriaGasto.objects.filter( ` | Asigna el resultado de ` CategoriaGasto.objects.filter(pk=categoria_id, activo=True).first ` a ` categoria `. |
| 325 | ` pk=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` pk `. |
| 326 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 327 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 329 | ` if ( ` | Ejecuta esta rama si se cumple ` categoria is None or categoria.nombre.strip().casefold() != 'manejo de ganado' `. |
| 330 | ` categoria is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 329. |
| 331 | ` or categoria.nombre.strip().casefold() ` | Invoca ` categoria.nombre.strip ` con los argumentos indicados. |
| 332 | ` != "manejo de ganado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 329. |
| 333 | ` ): ` | Delimita la estructura de la instrucción de la línea 329. |
| 334 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 335 | ` "La adquisicion colectiva debe utilizar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 334. |
| 336 | ` "la categoria Manejo de ganado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 334. |
| 337 | ` ) ` | Delimita la estructura de la instrucción de la línea 334. |
| 339 | ` gasto = registrar_gasto_operativo( ` | Asigna el resultado de ` registrar_gasto_operativo ` a ` gasto `. |
| 340 | ` categoria_id=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` categoria_id `. |
| 341 | ` fecha_gasto=fecha_gasto, ` | Asigna o pasa ` fecha_gasto ` al nombre ` fecha_gasto `. |
| 342 | ` concepto=concepto, ` | Asigna o pasa ` concepto ` al nombre ` concepto `. |
| 343 | ` monto=monto, ` | Asigna o pasa ` monto ` al nombre ` monto `. |
| 344 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 345 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 346 | ` ) ` | Delimita la estructura de la instrucción de la línea 339. |
| 348 | ` compra = vincular_compra_colectiva_a_gasto( ` | Asigna el resultado de ` vincular_compra_colectiva_a_gasto ` a ` compra `. |
| 349 | ` gasto_id=gasto.pk, ` | Asigna o pasa ` gasto.pk ` al nombre ` gasto_id `. |
| 350 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 351 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 352 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 353 | ` precio_unitario=precio_unitario, ` | Asigna o pasa ` precio_unitario ` al nombre ` precio_unitario `. |
| 354 | ` proveedor_id=proveedor_id, ` | Asigna o pasa ` proveedor_id ` al nombre ` proveedor_id `. |
| 355 | ` ) ` | Delimita la estructura de la instrucción de la línea 348. |
| 357 | ` return gasto, compra ` | Devuelve ` (gasto, compra) ` al llamador. |
