# backend/comercial/cobros_entregas_cabezas_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/comercial/cobros_entregas_cabezas_graphql_v2.py)

405 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 2 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 3 | ` from zoneinfo import ZoneInfo ` | Importa ` ZoneInfo ` desde ` zoneinfo `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 9 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 10 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 12 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 14 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 16 | ` from comercial.models import ( ` | Importa ` CobroVentaCabezas, EntregaProgramadaVentaCabezas, EntregaVentaCabezas, Venta ` desde ` comercial.models `. |
| 17 | ` CobroVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` EntregaProgramadaVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 19 | ` EntregaVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 20 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 23 | ` from ganado.models import ( ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 24 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` # ========================================== ` | Comentario o separador visual del código. |
| 30 | ` # VALIDACIONES ` | Comentario que describe ` VALIDACIONES `. |
| 31 | ` # ========================================== ` | Comentario o separador visual del código. |
| 33 | ` ZONA_HORARIA_BOLIVIA = ZoneInfo("America/La_Paz") ` | Asigna ` ZoneInfo('America/La_Paz') ` a ` ZONA_HORARIA_BOLIVIA `. |
| 35 | ` def _id(valor): ` | Define la función ` _id ` con los parámetros ` valor `. |
| 36 | ` texto = str(valor) ` | Asigna ` str(valor) ` a ` texto `. |
| 38 | ` if not texto.isdecimal() or int(texto) <= 0: ` | Ejecuta esta rama si se cumple ` not texto.isdecimal() or int(texto) <= 0 `. |
| 39 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 40 | ` "Identificador inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 43 | ` return int(texto) ` | Devuelve ` int(texto) ` al llamador. |
| 46 | ` def _monto(valor): ` | Define la función ` _monto ` con los parámetros ` valor `. |
| 47 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 48 | ` numero = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` numero `. |
| 49 | ` except ( ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 50 | ` InvalidOperation, ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 51 | ` TypeError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 52 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 53 | ` ): ` | Delimita la estructura de la instrucción de la línea 49. |
| 54 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 55 | ` "Monto inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 58 | ` if ( ` | Ejecuta esta rama si se cumple ` not numero.is_finite() or numero <= 0 or numero > Decimal('999999999999.99') or (numero.as_tuple().exponent < -2) `. |
| 59 | ` not numero.is_finite() ` | Invoca ` numero.is_finite ` con los argumentos indicados. |
| 60 | ` or numero <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` or numero > Decimal("999999999999.99") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 62 | ` or numero.as_tuple().exponent < -2 ` | Invoca ` numero.as_tuple ` con los argumentos indicados. |
| 63 | ` ): ` | Delimita la estructura de la instrucción de la línea 58. |
| 64 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 65 | ` "Monto positivo con hasta 2 decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` return numero.quantize(Decimal("0.01")) ` | Devuelve ` numero.quantize(Decimal('0.01')) ` al llamador. |
| 71 | ` def _fecha_valida(fecha, venta): ` | Define la función ` _fecha_valida ` con los parámetros ` fecha, venta `. |
| 72 | ` if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) `. |
| 73 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 74 | ` "La fecha no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 77 | ` fecha_venta = ( ` | Asigna ` timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA) if timezone.is_aware(venta.fecha) else venta.fecha.date() ` a ` fecha_venta `. |
| 78 | ` timezone.localdate(venta.fecha, ZONA_HORARIA_BOLIVIA) ` | Invoca ` timezone.localdate ` con los argumentos indicados. |
| 79 | ` if timezone.is_aware(venta.fecha) ` | Decide si ejecuta la rama según ` timezone.is_aware(venta.fecha) `. |
| 80 | ` else venta.fecha.date() ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 83 | ` if fecha < fecha_venta: ` | Ejecuta esta rama si se cumple ` fecha < fecha_venta `. |
| 84 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 85 | ` "La fecha no puede preceder a la venta." ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 89 | ` def _venta_bloqueada(venta_id): ` | Define la función ` _venta_bloqueada ` con los parámetros ` venta_id `. |
| 90 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_for_update().filter(pk=_id(venta_id)).first ` a ` venta `. |
| 91 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 93 | ` .filter(pk=_id(venta_id)) ` | Filtra los resultados con los criterios indicados. |
| 94 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 97 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 98 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 99 | ` "La venta no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 102 | ` if venta.estado != "CONFIRMADA": ` | Ejecuta esta rama si se cumple ` venta.estado != 'CONFIRMADA' `. |
| 103 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 104 | ` "Solo se admiten cobros y entregas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` "de ventas confirmadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 108 | ` movimiento = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(venta_id=venta.pk, tipo='VENTA').first ` a ` movimiento `. |
| 109 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 111 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 112 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 114 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 117 | ` if movimiento is None: ` | Ejecuta esta rama si se cumple ` movimiento is None `. |
| 118 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 119 | ` "No es una venta colectiva por cabezas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 122 | ` movimiento.lote.validar_disponible() ` | Invoca ` movimiento.lote.validar_disponible ` con los argumentos indicados. |
| 123 | ` return venta, movimiento ` | Devuelve ` (venta, movimiento) ` al llamador. |
| 126 | ` def _validar_cantidad_entrega(venta, movimiento, cantidad, lugar): ` | Define la función ` _validar_cantidad_entrega ` con los parámetros ` venta, movimiento, cantidad, lugar `. |
| 127 | ` if type(cantidad) is not int or cantidad <= 0: ` | Ejecuta esta rama si se cumple ` type(cantidad) is not int or cantidad <= 0 `. |
| 128 | ` raise ValidationError("Ingresá una cantidad positiva.") ` | Lanza la excepción ` ValidationError('Ingresá una cantidad positiva.') `. |
| 129 | ` if len(lugar) > 255: ` | Ejecuta esta rama si se cumple ` len(lugar) > 255 `. |
| 130 | ` raise ValidationError("El lugar es demasiado largo.") ` | Lanza la excepción ` ValidationError('El lugar es demasiado largo.') `. |
| 132 | ` entregadas = EntregaVentaCabezas.objects.filter(venta=venta).aggregate( ` | Asigna ` EntregaVentaCabezas.objects.filter(venta=venta).aggregate(total=Sum('cantidad', default=0))['total'] ` a ` entregadas `. |
| 133 | ` total=Sum("cantidad", default=0), ` | Asigna o pasa ` Sum("cantidad", default=0) ` al nombre ` total `. |
| 134 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 135 | ` pendientes = movimiento.cantidad - entregadas ` | Asigna ` movimiento.cantidad - entregadas ` a ` pendientes `. |
| 136 | ` if cantidad > pendientes: ` | Ejecuta esta rama si se cumple ` cantidad > pendientes `. |
| 137 | ` raise ValidationError(f"Pendientes de entregar: {pendientes} cabezas.") ` | Lanza la excepción ` ValidationError(f'Pendientes de entregar: {pendientes} cabezas.') `. |
| 140 | ` # ========================================== ` | Comentario o separador visual del código. |
| 141 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 142 | ` # ========================================== ` | Comentario o separador visual del código. |
| 144 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` EntregaProgramadaCabezasV2Tipo `. |
| 145 | ` class EntregaProgramadaCabezasV2Tipo: ` | Define la clase ` EntregaProgramadaCabezasV2Tipo `. |
| 146 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 147 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 148 | ` lugar: str ` | Declara el tipo ` str ` para ` lugar `. |
| 149 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 152 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` BalanceVentaCabezasV2Tipo `. |
| 153 | ` class BalanceVentaCabezasV2Tipo: ` | Define la clase ` BalanceVentaCabezasV2Tipo `. |
| 154 | ` venta_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` venta_id `. |
| 156 | ` cantidad_vendida: int ` | Declara el tipo ` int ` para ` cantidad_vendida `. |
| 157 | ` cantidad_entregada: int ` | Declara el tipo ` int ` para ` cantidad_entregada `. |
| 158 | ` cantidad_pendiente_entrega: int ` | Declara el tipo ` int ` para ` cantidad_pendiente_entrega `. |
| 160 | ` total_venta: str ` | Declara el tipo ` str ` para ` total_venta `. |
| 161 | ` cobrado: str ` | Declara el tipo ` str ` para ` cobrado `. |
| 162 | ` pendiente_cobro: str ` | Declara el tipo ` str ` para ` pendiente_cobro `. |
| 164 | ` pagada: bool ` | Declara el tipo ` bool ` para ` pagada `. |
| 165 | ` entregada: bool ` | Declara el tipo ` bool ` para ` entregada `. |
| 166 | ` entrega_programada: EntregaProgramadaCabezasV2Tipo \| None ` | Declara el tipo ` EntregaProgramadaCabezasV2Tipo \| None ` para ` entrega_programada `. |
| 169 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoMovimientoVentaCabezasV2 `. |
| 170 | ` class ResultadoMovimientoVentaCabezasV2: ` | Define la clase ` ResultadoMovimientoVentaCabezasV2 `. |
| 171 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 172 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 174 | ` registro_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` registro_id `. |
| 177 | ` def _fallo(error): ` | Define la función ` _fallo ` con los parámetros ` error `. |
| 178 | ` return ResultadoMovimientoVentaCabezasV2( ` | Devuelve el resultado de ` ResultadoMovimientoVentaCabezasV2 ` al llamador. |
| 179 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 180 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 178. |
| 184 | ` # ========================================== ` | Comentario o separador visual del código. |
| 185 | ` # CONSULTAS DE COBROS Y ENTREGAS ` | Comentario que describe ` CONSULTAS DE COBROS Y ENTREGAS `. |
| 186 | ` # ========================================== ` | Comentario o separador visual del código. |
| 188 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasCobrosEntregasCabezasV2 `. |
| 189 | ` class ConsultasCobrosEntregasCabezasV2: ` | Define la clase ` ConsultasCobrosEntregasCabezasV2 `. |
| 191 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` balances_ventas_cabezas_lote_v2 `. |
| 192 | ` def balances_ventas_cabezas_lote_v2( ` | Define la función ` balances_ventas_cabezas_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 193 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 195 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 196 | ` ) -> list[BalanceVentaCabezasV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 198 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 200 | ` lote_pk = _id(lote_id) ` | Asigna ` _id(lote_id) ` a ` lote_pk `. |
| 202 | ` if not Lote.objects.filter( ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=lote_pk).exists() `. |
| 203 | ` pk=lote_pk ` | Asigna o pasa ` lote_pk ` al nombre ` pk `. |
| 204 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 205 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 206 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 209 | ` movimientos = list( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 210 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 212 | ` lote_id=lote_pk, ` | Asigna o pasa ` lote_pk ` al nombre ` lote_id `. |
| 213 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 214 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 216 | ` .select_related("venta") ` | Incluye relaciones en la misma consulta. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 219 | ` ids = [ ` | Asigna ` [movimiento.venta_id for movimiento in movimientos] ` a ` ids `. |
| 220 | ` movimiento.venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 222 | ` ] ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` pagos = { ` | Asigna ` {fila['venta_id']: fila['suma'] for fila in CobroVentaCabezas.objects.filter(venta_id__in=ids).values('venta_id').annotate(suma=Sum('m… ` a ` pagos `. |
| 225 | ` fila["venta_id"]: fila["suma"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` for fila in ( ` | Recorre los elementos según ` fila in ( `. |
| 227 | ` CobroVentaCabezas.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 228 | ` .filter(venta_id__in=ids) ` | Filtra los resultados con los criterios indicados. |
| 229 | ` .values("venta_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 230 | ` .annotate(suma=Sum("monto")) ` | Añade un cálculo a cada resultado. |
| 231 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 232 | ` } ` | Delimita la estructura de la instrucción de la línea 224. |
| 234 | ` entregas = { ` | Asigna ` {fila['venta_id']: fila['suma'] for fila in EntregaVentaCabezas.objects.filter(venta_id__in=ids).values('venta_id').annotate(suma=Sum(… ` a ` entregas `. |
| 235 | ` fila["venta_id"]: fila["suma"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` for fila in ( ` | Recorre los elementos según ` fila in ( `. |
| 237 | ` EntregaVentaCabezas.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 238 | ` .filter(venta_id__in=ids) ` | Filtra los resultados con los criterios indicados. |
| 239 | ` .values("venta_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 240 | ` .annotate(suma=Sum("cantidad")) ` | Añade un cálculo a cada resultado. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 242 | ` } ` | Delimita la estructura de la instrucción de la línea 234. |
| 244 | ` programaciones = { ` | Asigna ` {programacion.venta_id: EntregaProgramadaCabezasV2Tipo(fecha=programacion.fecha, cantidad=programacion.cantidad, lugar=programacion.lu… ` a ` programaciones `. |
| 245 | ` programacion.venta_id: EntregaProgramadaCabezasV2Tipo( ` | Especifica el valor o tipo de ` programacion.venta_id ` mediante ` EntregaProgramadaCabezasV2Tipo( `. |
| 246 | ` fecha=programacion.fecha, ` | Asigna o pasa ` programacion.fecha ` al nombre ` fecha `. |
| 247 | ` cantidad=programacion.cantidad, ` | Asigna o pasa ` programacion.cantidad ` al nombre ` cantidad `. |
| 248 | ` lugar=programacion.lugar, ` | Asigna o pasa ` programacion.lugar ` al nombre ` lugar `. |
| 249 | ` observacion=programacion.observacion, ` | Asigna o pasa ` programacion.observacion ` al nombre ` observacion `. |
| 250 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 251 | ` for programacion in EntregaProgramadaVentaCabezas.objects.filter( ` | Recorre los elementos según ` programacion in EntregaProgramadaVentaCabezas.objects.filter( `. |
| 252 | ` venta_id__in=ids, ` | Asigna o pasa ` ids ` al nombre ` venta_id__in `. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 254 | ` } ` | Delimita la estructura de la instrucción de la línea 244. |
| 256 | ` salida = [] ` | Asigna ` [] ` a ` salida `. |
| 258 | ` for movimiento in movimientos: ` | Recorre ` movimientos ` y asigna cada elemento a ` movimiento `. |
| 260 | ` cobrado = ( ` | Asigna ` pagos.get(movimiento.venta_id) or Decimal('0.00') ` a ` cobrado `. |
| 261 | ` pagos.get(movimiento.venta_id) ` | Invoca ` pagos.get ` con los argumentos indicados. |
| 262 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 265 | ` entregado = ( ` | Asigna ` entregas.get(movimiento.venta_id) or 0 ` a ` entregado `. |
| 266 | ` entregas.get(movimiento.venta_id) ` | Invoca ` entregas.get ` con los argumentos indicados. |
| 267 | ` or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 268 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 270 | ` saldo = ( ` | Asigna ` movimiento.venta.total - cobrado ` a ` saldo `. |
| 271 | ` movimiento.venta.total - cobrado ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 272 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 274 | ` salida.append( ` | Añade el elemento indicado al final de la colección. |
| 275 | ` BalanceVentaCabezasV2Tipo( ` | Invoca ` BalanceVentaCabezasV2Tipo ` con los argumentos indicados. |
| 276 | ` venta_id=str( ` | Asigna o pasa ` str( ` al nombre ` venta_id `. |
| 277 | ` movimiento.venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 278 | ` ), ` | Delimita la estructura de la instrucción de la línea 274. |
| 279 | ` cantidad_vendida=( ` | Asigna o pasa ` ( ` al nombre ` cantidad_vendida `. |
| 280 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 281 | ` ), ` | Delimita la estructura de la instrucción de la línea 274. |
| 282 | ` cantidad_entregada=entregado, ` | Asigna o pasa ` entregado ` al nombre ` cantidad_entregada `. |
| 283 | ` cantidad_pendiente_entrega=( ` | Asigna o pasa ` ( ` al nombre ` cantidad_pendiente_entrega `. |
| 284 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 285 | ` - entregado ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 286 | ` ), ` | Delimita la estructura de la instrucción de la línea 274. |
| 287 | ` total_venta=str( ` | Asigna o pasa ` str( ` al nombre ` total_venta `. |
| 288 | ` movimiento.venta.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 289 | ` ), ` | Delimita la estructura de la instrucción de la línea 274. |
| 290 | ` cobrado=str(cobrado), ` | Asigna o pasa ` str(cobrado) ` al nombre ` cobrado `. |
| 291 | ` pendiente_cobro=str(saldo), ` | Asigna o pasa ` str(saldo) ` al nombre ` pendiente_cobro `. |
| 292 | ` pagada=(saldo == 0), ` | Asigna o pasa ` (saldo == 0) ` al nombre ` pagada `. |
| 293 | ` entregada=( ` | Asigna o pasa ` ( ` al nombre ` entregada `. |
| 294 | ` entregado ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 295 | ` == movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 296 | ` ), ` | Delimita la estructura de la instrucción de la línea 274. |
| 297 | ` entrega_programada=programaciones.get(movimiento.venta_id), ` | Asigna o pasa ` programaciones.get(movimiento.venta_id) ` al nombre ` entrega_programada `. |
| 298 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 299 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 301 | ` return salida ` | Devuelve ` salida ` al llamador. |
| 304 | ` # ========================================== ` | Comentario o separador visual del código. |
| 305 | ` # MUTACIONES DE COBROS Y ENTREGAS ` | Comentario que describe ` MUTACIONES DE COBROS Y ENTREGAS `. |
| 306 | ` # ========================================== ` | Comentario o separador visual del código. |
| 308 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesCobrosEntregasCabezasV2 `. |
| 309 | ` class MutacionesCobrosEntregasCabezasV2: ` | Define la clase ` MutacionesCobrosEntregasCabezasV2 `. |
| 311 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_cobro_venta_cabezas_v2 `. |
| 312 | ` def registrar_cobro_venta_cabezas_v2( ` | Define la función ` registrar_cobro_venta_cabezas_v2 ` con los parámetros ` self, info, venta_id, monto, medio, fecha, observacion, lote_id `. |
| 313 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 314 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 315 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 316 | ` monto: str, ` | Especifica el valor o tipo de ` monto ` mediante ` str `. |
| 317 | ` medio: str, ` | Especifica el valor o tipo de ` medio ` mediante ` str `. |
| 318 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 319 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 320 | ` lote_id: strawberry.ID \| None = None, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID \| None = None `. |
| 321 | ` ) -> ResultadoMovimientoVentaCabezasV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 323 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 325 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 326 | ` importe = _monto(monto) ` | Asigna ` _monto(monto) ` a ` importe `. |
| 328 | ` if ( ` | Ejecuta esta rama si se cumple ` medio not in CobroVentaCabezas.Medio.values `. |
| 329 | ` medio ` | Aporta un valor o parte de la instrucción iniciada en la línea 328. |
| 330 | ` not in CobroVentaCabezas.Medio.values ` | Aporta un valor o parte de la instrucción iniciada en la línea 328. |
| 331 | ` ): ` | Delimita la estructura de la instrucción de la línea 328. |
| 332 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 333 | ` "Medio de pago no permitido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 332. |
| 334 | ` ) ` | Delimita la estructura de la instrucción de la línea 332. |
| 336 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 338 | ` venta, movimiento = _venta_bloqueada( ` | Asigna el resultado de ` _venta_bloqueada ` a ` (venta, movimiento) `. |
| 339 | ` venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 338. |
| 340 | ` ) ` | Delimita la estructura de la instrucción de la línea 338. |
| 341 | ` if lote_id is not None and movimiento.lote_id != _id(lote_id): ` | Ejecuta esta rama si se cumple ` lote_id is not None and movimiento.lote_id != _id(lote_id) `. |
| 342 | ` raise ValidationError("La venta no pertenece al lote indicado.") ` | Lanza la excepción ` ValidationError('La venta no pertenece al lote indicado.') `. |
| 344 | ` _fecha_valida(fecha, venta) ` | Invoca ` _fecha_valida ` con los argumentos indicados. |
| 346 | ` cobrado = ( ` | Asigna ` CobroVentaCabezas.objects.filter(venta_id=venta.pk).aggregate(suma=Sum('monto'))['suma'] or Decimal('0.00') ` a ` cobrado `. |
| 347 | ` CobroVentaCabezas.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 346. |
| 348 | ` .filter(venta_id=venta.pk) ` | Filtra los resultados con los criterios indicados. |
| 349 | ` .aggregate( ` | Calcula un resumen agregado de los registros. |
| 350 | ` suma=Sum("monto") ` | Asigna o pasa ` Sum("monto") ` al nombre ` suma `. |
| 351 | ` )["suma"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 346. |
| 352 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 353 | ` ) ` | Delimita la estructura de la instrucción de la línea 346. |
| 355 | ` if cobrado + importe > venta.total: ` | Ejecuta esta rama si se cumple ` cobrado + importe > venta.total `. |
| 356 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 357 | ` "Saldo máximo por cobrar: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 356. |
| 358 | ` f"Bs {venta.total - cobrado}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 356. |
| 359 | ` ) ` | Delimita la estructura de la instrucción de la línea 356. |
| 361 | ` registro = CobroVentaCabezas( ` | Asigna el resultado de ` CobroVentaCabezas ` a ` registro `. |
| 362 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 363 | ` monto=importe, ` | Asigna o pasa ` importe ` al nombre ` monto `. |
| 364 | ` medio=medio, ` | Asigna o pasa ` medio ` al nombre ` medio `. |
| 365 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 366 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 367 | ` observacion.strip() ` | Invoca ` observacion.strip ` con los argumentos indicados. |
| 368 | ` ), ` | Delimita la estructura de la instrucción de la línea 361. |
| 369 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 370 | ` ) ` | Delimita la estructura de la instrucción de la línea 361. |
| 372 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 373 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 375 | ` return ResultadoMovimientoVentaCabezasV2( ` | Devuelve el resultado de ` ResultadoMovimientoVentaCabezasV2 ` al llamador. |
| 376 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 377 | ` mensaje="Cobro registrado.", ` | Asigna o pasa ` "Cobro registrado." ` al nombre ` mensaje `. |
| 378 | ` registro_id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` registro_id `. |
| 379 | ` ) ` | Delimita la estructura de la instrucción de la línea 375. |
| 381 | ` except ( ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 382 | ` ValidationError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 383 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 384 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 385 | ` return _fallo(error) ` | Devuelve ` _fallo(error) ` al llamador. |
| 387 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_entrega_venta_cabezas_v2 `. |
| 388 | ` def registrar_entrega_venta_cabezas_v2( ` | Define la función ` registrar_entrega_venta_cabezas_v2 ` con los parámetros ` self, info, venta_id, cantidad, fecha, lugar, observacion `. |
| 389 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 390 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 391 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 392 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 393 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 394 | ` lugar: str = "", ` | Especifica el valor o tipo de ` lugar ` mediante ` str = "" `. |
| 395 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 396 | ` ) -> ResultadoMovimientoVentaCabezasV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 398 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 400 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 401 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 403 | ` venta, movimiento = ( ` | Asigna ` _venta_bloqueada(venta_id) ` a ` (venta, movimiento) `. |
| 404 | ` _venta_bloqueada(venta_id) ` | Invoca ` _venta_bloqueada ` con los argumentos indicados. |
| 405 | ` ) ` | Delimita la estructura de la instrucción de la línea 403. |
| 407 | ` _fecha_valida(fecha, venta) ` | Invoca ` _fecha_valida ` con los argumentos indicados. |
| 408 | ` _validar_cantidad_entrega(venta, movimiento, cantidad, lugar) ` | Invoca ` _validar_cantidad_entrega ` con los argumentos indicados. |
| 410 | ` registro = EntregaVentaCabezas( ` | Asigna el resultado de ` EntregaVentaCabezas ` a ` registro `. |
| 411 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 412 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 413 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 414 | ` lugar=lugar.strip(), ` | Asigna o pasa ` lugar.strip() ` al nombre ` lugar `. |
| 415 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 416 | ` observacion.strip() ` | Invoca ` observacion.strip ` con los argumentos indicados. |
| 417 | ` ), ` | Delimita la estructura de la instrucción de la línea 410. |
| 418 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 419 | ` ) ` | Delimita la estructura de la instrucción de la línea 410. |
| 421 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 422 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 424 | ` programacion = EntregaProgramadaVentaCabezas.objects.filter( ` | Asigna el resultado de ` EntregaProgramadaVentaCabezas.objects.filter(venta=venta).first ` a ` programacion `. |
| 425 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 426 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 427 | ` if programacion is not None: ` | Ejecuta esta rama si se cumple ` programacion is not None `. |
| 428 | ` if cantidad >= programacion.cantidad: ` | Ejecuta esta rama si se cumple ` cantidad >= programacion.cantidad `. |
| 429 | ` programacion.delete() ` | Elimina el registro o elemento indicado. |
| 430 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 431 | ` programacion.cantidad -= cantidad ` | Actualiza ` programacion.cantidad ` usando su valor anterior y ` cantidad `. |
| 432 | ` programacion.save(update_fields=["cantidad"]) ` | Guarda los cambios de la instancia. |
| 434 | ` return ResultadoMovimientoVentaCabezasV2( ` | Devuelve el resultado de ` ResultadoMovimientoVentaCabezasV2 ` al llamador. |
| 435 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 436 | ` mensaje="Entrega registrada.", ` | Asigna o pasa ` "Entrega registrada." ` al nombre ` mensaje `. |
| 437 | ` registro_id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` registro_id `. |
| 438 | ` ) ` | Delimita la estructura de la instrucción de la línea 434. |
| 440 | ` except ( ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 441 | ` ValidationError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 442 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 443 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 440. |
| 444 | ` return _fallo(error) ` | Devuelve ` _fallo(error) ` al llamador. |
| 446 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` programar_entrega_venta_cabezas_v2 `. |
| 447 | ` def programar_entrega_venta_cabezas_v2( ` | Define la función ` programar_entrega_venta_cabezas_v2 ` con los parámetros ` self, info, venta_id, cantidad, fecha, lugar, observacion `. |
| 448 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 450 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 451 | ` cantidad: int, ` | Especifica el valor o tipo de ` cantidad ` mediante ` int `. |
| 452 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 453 | ` lugar: str = "", ` | Especifica el valor o tipo de ` lugar ` mediante ` str = "" `. |
| 454 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 455 | ` ) -> ResultadoMovimientoVentaCabezasV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 456 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 457 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 458 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 459 | ` venta, movimiento = _venta_bloqueada(venta_id) ` | Asigna ` _venta_bloqueada(venta_id) ` a ` (venta, movimiento) `. |
| 460 | ` if fecha <= timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha <= timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) `. |
| 461 | ` raise ValidationError("Elegí una fecha futura para programar la entrega.") ` | Lanza la excepción ` ValidationError('Elegí una fecha futura para programar la entrega.') `. |
| 462 | ` _validar_cantidad_entrega(venta, movimiento, cantidad, lugar) ` | Invoca ` _validar_cantidad_entrega ` con los argumentos indicados. |
| 463 | ` programacion, creada = EntregaProgramadaVentaCabezas.objects.update_or_create( ` | Asigna el resultado de ` EntregaProgramadaVentaCabezas.objects.update_or_create ` a ` (programacion, creada) `. |
| 464 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 465 | ` defaults={ ` | Asigna o pasa ` { ` al nombre ` defaults `. |
| 466 | ` "fecha": fecha, ` | Especifica el valor o tipo de ` fecha ` mediante ` fecha `. |
| 467 | ` "cantidad": cantidad, ` | Especifica el valor o tipo de ` cantidad ` mediante ` cantidad `. |
| 468 | ` "lugar": lugar.strip(), ` | Especifica el valor o tipo de ` lugar ` mediante ` lugar.strip() `. |
| 469 | ` "observacion": observacion.strip(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.strip() `. |
| 470 | ` "registrado_por": usuario, ` | Especifica el valor o tipo de ` registrado_por ` mediante ` usuario `. |
| 471 | ` }, ` | Delimita la estructura de la instrucción de la línea 463. |
| 472 | ` ) ` | Delimita la estructura de la instrucción de la línea 463. |
| 473 | ` return ResultadoMovimientoVentaCabezasV2( ` | Devuelve el resultado de ` ResultadoMovimientoVentaCabezasV2 ` al llamador. |
| 474 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 475 | ` mensaje="Entrega programada." if creada else "Programación actualizada.", ` | Asigna o pasa ` "Entrega programada." if creada else "Programación actualizada." ` al nombre ` mensaje `. |
| 476 | ` registro_id=str(programacion.pk), ` | Asigna o pasa ` str(programacion.pk) ` al nombre ` registro_id `. |
| 477 | ` ) ` | Delimita la estructura de la instrucción de la línea 473. |
| 478 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 479 | ` return _fallo(error) ` | Devuelve ` _fallo(error) ` al llamador. |
| 481 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` cancelar_programacion_entrega_venta_cabezas_v2 `. |
| 482 | ` def cancelar_programacion_entrega_venta_cabezas_v2( ` | Define la función ` cancelar_programacion_entrega_venta_cabezas_v2 ` con los parámetros ` self, info, venta_id `. |
| 483 | ` self, info: Info, venta_id: strawberry.ID, ` | Aporta un valor o parte de la instrucción iniciada en la línea 482. |
| 484 | ` ) -> ResultadoMovimientoVentaCabezasV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 482. |
| 485 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 486 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 487 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 488 | ` venta, _ = _venta_bloqueada(venta_id) ` | Asigna ` _venta_bloqueada(venta_id) ` a ` (venta, _) `. |
| 489 | ` EntregaProgramadaVentaCabezas.objects.filter(venta=venta).delete() ` | Elimina el registro o elemento indicado. |
| 490 | ` return ResultadoMovimientoVentaCabezasV2( ` | Devuelve el resultado de ` ResultadoMovimientoVentaCabezasV2 ` al llamador. |
| 491 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 492 | ` mensaje="Programación cancelada.", ` | Asigna o pasa ` "Programación cancelada." ` al nombre ` mensaje `. |
| 493 | ` ) ` | Delimita la estructura de la instrucción de la línea 490. |
| 494 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 495 | ` return _fallo(error) ` | Devuelve ` _fallo(error) ` al llamador. |
