# backend/finanzas/management/commands/registrar_compra_cabezas_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/registrar_compra_cabezas_v2.py)

302 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 5 | ` from django.core.management.base import BaseCommand, CommandError ` | Importa ` BaseCommand, CommandError ` desde ` django.core.management.base `. |
| 6 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from django.db.models import Q, Sum ` | Importa ` Q, Sum ` desde ` django.db.models `. |
| 9 | ` from finanzas.models import ( ` | Importa ` CompraCabezasLote, DistribucionGasto, GastoOperativo ` desde ` finanzas.models `. |
| 10 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 14 | ` from ganado.models import ( ` | Importa ` Lote, MovimientoCabezasLote, Ganado, BajaGanado, MovimientoLote ` desde ` ganado.models `. |
| 15 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 23 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 24 | ` help = ( ` | Asigna ` 'Registra compras iniciales o adicionales para cualquier lote, vinculando un gasto existente.' ` a ` help `. |
| 25 | ` "Registra compras iniciales o adicionales " ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` "para cualquier lote, vinculando un gasto existente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 29 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 30 | ` parser.add_argument("--lote-id", type=int, required=True) ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 31 | ` parser.add_argument("--gasto-id", type=int, required=True) ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 32 | ` parser.add_argument("--cantidad", type=int, required=True) ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 33 | ` parser.add_argument("--precio", required=True) ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 34 | ` parser.add_argument("--fecha", required=True) ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 36 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 37 | ` "--tipo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` required=True, ` | Asigna o pasa ` True ` al nombre ` required `. |
| 39 | ` choices=["INICIAL", "ADICIONAL"], ` | Asigna o pasa ` ["INICIAL", "ADICIONAL"] ` al nombre ` choices `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 42 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 43 | ` "--confirmar", ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` action="store_true", ` | Asigna o pasa ` "store_true" ` al nombre ` action `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 47 | ` def convertir_precio(self, valor): ` | Define la función ` convertir_precio ` con los parámetros ` self, valor `. |
| 48 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 49 | ` precio = Decimal(valor) ` | Asigna ` Decimal(valor) ` a ` precio `. |
| 50 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 51 | ` raise CommandError("El precio no es valido.") ` | Lanza la excepción ` CommandError('El precio no es valido.') `. |
| 53 | ` if ( ` | Ejecuta esta rama si se cumple ` not precio.is_finite() or precio <= 0 or precio.as_tuple().exponent < -2 `. |
| 54 | ` not precio.is_finite() ` | Invoca ` precio.is_finite ` con los argumentos indicados. |
| 55 | ` or precio <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 56 | ` or precio.as_tuple().exponent < -2 ` | Invoca ` precio.as_tuple ` con los argumentos indicados. |
| 57 | ` ): ` | Delimita la estructura de la instrucción de la línea 53. |
| 58 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 59 | ` "El precio debe ser positivo y " ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` "tener hasta dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` return precio.quantize(Decimal("0.01")) ` | Devuelve ` precio.quantize(Decimal('0.01')) ` al llamador. |
| 65 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` handle `. |
| 66 | ` def handle(self, *args, **opciones): ` | Define la función ` handle ` con los parámetros ` self `. |
| 67 | ` lote_id = opciones["lote_id"] ` | Asigna ` opciones['lote_id'] ` a ` lote_id `. |
| 68 | ` gasto_id = opciones["gasto_id"] ` | Asigna ` opciones['gasto_id'] ` a ` gasto_id `. |
| 69 | ` cantidad = opciones["cantidad"] ` | Asigna ` opciones['cantidad'] ` a ` cantidad `. |
| 70 | ` tipo = opciones["tipo"] ` | Asigna ` opciones['tipo'] ` a ` tipo `. |
| 71 | ` confirmar = opciones["confirmar"] ` | Asigna ` opciones['confirmar'] ` a ` confirmar `. |
| 73 | ` if lote_id <= 0 or gasto_id <= 0 or cantidad <= 0: ` | Ejecuta esta rama si se cumple ` lote_id <= 0 or gasto_id <= 0 or cantidad <= 0 `. |
| 74 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 75 | ` "Los identificadores y la cantidad " ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` "deben ser positivos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 79 | ` precio = self.convertir_precio( ` | Asigna el resultado de ` self.convertir_precio ` a ` precio `. |
| 80 | ` opciones["precio"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 83 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 84 | ` fecha = date.fromisoformat(opciones["fecha"]) ` | Asigna ` date.fromisoformat(opciones['fecha']) ` a ` fecha `. |
| 85 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 86 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 87 | ` "La fecha debe usar YYYY-MM-DD." ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 90 | ` total = precio * cantidad ` | Asigna ` precio * cantidad ` a ` total `. |
| 92 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=lote_id).first ` a ` lote `. |
| 93 | ` Lote.objects.select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 94 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 95 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 98 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 99 | ` raise CommandError("El lote no existe.") ` | Lanza la excepción ` CommandError('El lote no existe.') `. |
| 101 | ` if lote.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote.estado != 'ACTIVO' `. |
| 102 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 103 | ` "El lote no esta activo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 106 | ` if fecha < lote.fecha_inicio: ` | Ejecuta esta rama si se cumple ` fecha < lote.fecha_inicio `. |
| 107 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 108 | ` "La compra es anterior al inicio del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 111 | ` if ( ` | Ejecuta esta rama si se cumple ` Ganado.objects.filter(lote_actual_id=lote_id).exists() or BajaGanado.objects.filter(lote_id=lote_id).exists() or MovimientoLote.object… `. |
| 112 | ` Ganado.objects.filter(lote_actual_id=lote_id).exists() ` | Filtra los resultados con los criterios indicados. |
| 113 | ` or BajaGanado.objects.filter(lote_id=lote_id).exists() ` | Filtra los resultados con los criterios indicados. |
| 114 | ` or MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 115 | ` Q(lote_origen_id=lote_id) ` | Invoca ` Q ` con los argumentos indicados. |
| 116 | ` \| Q(lote_destino_id=lote_id) ` | Invoca ` Q ` con los argumentos indicados. |
| 117 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 118 | ` ): ` | Delimita la estructura de la instrucción de la línea 111. |
| 119 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 120 | ` "El lote tiene operaciones individuales. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 121 | ` "Se requiere conciliacion antes de " ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 122 | ` "registrar una compra por cabezas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 125 | ` gasto = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_for_update().filter(pk=gasto_id).first ` a ` gasto `. |
| 126 | ` GastoOperativo.objects.select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 127 | ` .filter(pk=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 128 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 131 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 132 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 133 | ` "El gasto de origen no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 136 | ` if gasto.monto != total: ` | Ejecuta esta rama si se cumple ` gasto.monto != total `. |
| 137 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 138 | ` "El importe de la compra no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` "con el gasto historico." ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 142 | ` if gasto.fecha_gasto != fecha: ` | Ejecuta esta rama si se cumple ` gasto.fecha_gasto != fecha `. |
| 143 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 144 | ` "La fecha de compra no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` "con la fecha del gasto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` distribuciones = list( ` | Asigna el resultado de ` list ` a ` distribuciones `. |
| 149 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 150 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 151 | ` .filter(gasto_id=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 154 | ` if len(distribuciones) != 1: ` | Ejecuta esta rama si se cumple ` len(distribuciones) != 1 `. |
| 155 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 156 | ` "El gasto debe tener exactamente " ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 157 | ` "una distribucion." ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 160 | ` distribucion = distribuciones[0] ` | Asigna ` distribuciones[0] ` a ` distribucion `. |
| 162 | ` if ( ` | Ejecuta esta rama si se cumple ` distribucion.lote_id != lote_id or distribucion.ganado_id is not None or distribucion.monto_asignado != total `. |
| 163 | ` distribucion.lote_id != lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` or distribucion.ganado_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 165 | ` or distribucion.monto_asignado != total ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 166 | ` ): ` | Delimita la estructura de la instrucción de la línea 162. |
| 167 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 168 | ` "El gasto no esta distribuido " ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` "correctamente a este lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 172 | ` existente = ( ` | Asigna el resultado de ` CompraCabezasLote.objects.select_for_update().filter(gasto_origen_id=gasto_id).first ` a ` existente `. |
| 173 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 172. |
| 174 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 175 | ` .filter(gasto_origen_id=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 176 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 172. |
| 179 | ` if existente is not None: ` | Ejecuta esta rama si se cumple ` existente is not None `. |
| 180 | ` if ( ` | Ejecuta esta rama si se cumple ` existente.lote_id == lote_id and existente.tipo == tipo and (existente.fecha_compra == fecha) and (existente.cantidad == cantidad) and… `. |
| 181 | ` existente.lote_id == lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 182 | ` and existente.tipo == tipo ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 183 | ` and existente.fecha_compra == fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 184 | ` and existente.cantidad == cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 185 | ` and existente.precio_unitario == precio ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 186 | ` ): ` | Delimita la estructura de la instrucción de la línea 180. |
| 187 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 188 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 189 | ` "La compra ya existe. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 190 | ` "No se duplico." ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 191 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 193 | ` return ` | Termina la función sin devolver un valor explícito. |
| 195 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 196 | ` "Este gasto ya esta vinculado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` "a una compra diferente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 200 | ` duplicada = CompraCabezasLote.objects.filter( ` | Asigna el resultado de ` CompraCabezasLote.objects.filter(lote_id=lote_id, fecha_compra=fecha, cantidad=cantidad, precio_unitario=precio, tipo=tipo).exists ` a ` duplicada `. |
| 201 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 202 | ` fecha_compra=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha_compra `. |
| 203 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 204 | ` precio_unitario=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_unitario `. |
| 205 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 206 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 208 | ` if duplicada: ` | Ejecuta esta rama si se cumple ` duplicada `. |
| 209 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 210 | ` "Existe otra compra con los mismos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` "datos. Verifica que no sea duplicada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 214 | ` compras = list( ` | Asigna el resultado de ` list ` a ` compras `. |
| 215 | ` CompraCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 214. |
| 216 | ` .filter(lote_id=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
| 219 | ` iniciales_compradas = sum( ` | Asigna el resultado de ` sum ` a ` iniciales_compradas `. |
| 220 | ` c.cantidad for c in compras ` | Aporta un valor o parte de la instrucción iniciada en la línea 219. |
| 221 | ` if c.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` c.tipo == "INICIAL" `. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 219. |
| 224 | ` adicionales_compradas = sum( ` | Asigna el resultado de ` sum ` a ` adicionales_compradas `. |
| 225 | ` c.cantidad for c in compras ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` if c.tipo == "ADICIONAL" ` | Decide si ejecuta la rama según ` c.tipo == "ADICIONAL" `. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 229 | ` if tipo == "INICIAL": ` | Ejecuta esta rama si se cumple ` tipo == 'INICIAL' `. |
| 230 | ` if ( ` | Ejecuta esta rama si se cumple ` iniciales_compradas + cantidad != lote.cantidad_inicial `. |
| 231 | ` iniciales_compradas + cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` != lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 233 | ` ): ` | Delimita la estructura de la instrucción de la línea 230. |
| 234 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 235 | ` "La compra INICIAL debe respaldar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` "la cantidad inicial completa del lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 237 | ` "No se modifica cantidad_inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 238 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 240 | ` movimientos = list( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 241 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 242 | ` .filter(lote_id=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 243 | ` .values( ` | Invoca ` .values ` con los argumentos indicados. |
| 244 | ` "tipo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 245 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 246 | ` "venta__estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 247 | ` "fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 240. |
| 248 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 251 | ` vendidos = sum( ` | Asigna el resultado de ` sum ` a ` vendidos `. |
| 252 | ` m["cantidad"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` for m in movimientos ` | Recorre los elementos según ` m in movimientos `. |
| 254 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 255 | ` m["tipo"] == "VENTA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 256 | ` and m["venta__estado"] == "CONFIRMADA" ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 257 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 258 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 260 | ` bajas = sum( ` | Asigna el resultado de ` sum ` a ` bajas `. |
| 261 | ` m["cantidad"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 260. |
| 262 | ` for m in movimientos ` | Recorre los elementos según ` m in movimientos `. |
| 263 | ` if m["tipo"] == "BAJA" ` | Decide si ejecuta la rama según ` m["tipo"] == "BAJA" `. |
| 264 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 266 | ` adicionales_nuevas = ( ` | Asigna ` cantidad if tipo == 'ADICIONAL' else 0 ` a ` adicionales_nuevas `. |
| 267 | ` cantidad if tipo == "ADICIONAL" else 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 268 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 270 | ` existencia = ( ` | Asigna ` lote.cantidad_inicial + adicionales_compradas + adicionales_nuevas - vendidos - bajas ` a ` existencia `. |
| 271 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 272 | ` + adicionales_compradas ` | Continúa la expresión con ` + adicionales_compradas `. |
| 273 | ` + adicionales_nuevas ` | Continúa la expresión con ` + adicionales_nuevas `. |
| 274 | ` - vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 275 | ` - bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 270. |
| 276 | ` ) ` | Delimita la estructura de la instrucción de la línea 270. |
| 278 | ` if existencia < 0: ` | Ejecuta esta rama si se cumple ` existencia < 0 `. |
| 279 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 280 | ` "La operacion produce inventario negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 279. |
| 281 | ` ) ` | Delimita la estructura de la instrucción de la línea 279. |
| 283 | ` # Se prohíbe una compra inicial posterior ` | Comentario que describe ` Se prohíbe una compra inicial posterior `. |
| 284 | ` # a movimientos ya registrados. ` | Comentario que describe ` a movimientos ya registrados. `. |
| 285 | ` if tipo == "INICIAL": ` | Ejecuta esta rama si se cumple ` tipo == 'INICIAL' `. |
| 286 | ` if any(m["fecha"] < fecha for m in movimientos): ` | Ejecuta esta rama si se cumple ` any((m['fecha'] < fecha for m in movimientos)) `. |
| 287 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 288 | ` "Existen movimientos anteriores " ` | Aporta un valor o parte de la instrucción iniciada en la línea 287. |
| 289 | ` "a la compra inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 287. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 287. |
| 292 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 293 | ` self.stdout.write("=== COMPRA DE CABEZAS V2 ===") ` | Escribe el contenido indicado en el documento o flujo. |
| 294 | ` self.stdout.write(f"Lote: {lote.nombre} (ID {lote_id})") ` | Escribe el contenido indicado en el documento o flujo. |
| 295 | ` self.stdout.write(f"Tipo: {tipo}") ` | Escribe el contenido indicado en el documento o flujo. |
| 296 | ` self.stdout.write(f"Gasto: {gasto_id}") ` | Escribe el contenido indicado en el documento o flujo. |
| 297 | ` self.stdout.write(f"Fecha: {fecha}") ` | Escribe el contenido indicado en el documento o flujo. |
| 298 | ` self.stdout.write(f"Cantidad: {cantidad}") ` | Escribe el contenido indicado en el documento o flujo. |
| 299 | ` self.stdout.write(f"Precio unitario: Bs {precio}") ` | Escribe el contenido indicado en el documento o flujo. |
| 300 | ` self.stdout.write(f"Importe total: Bs {total}") ` | Escribe el contenido indicado en el documento o flujo. |
| 301 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 302 | ` f"Cantidad inicial: {lote.cantidad_inicial}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 303 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 304 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 305 | ` f"Compras adicionales anteriores: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 304. |
| 306 | ` f"{adicionales_compradas}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 304. |
| 307 | ` ) ` | Delimita la estructura de la instrucción de la línea 304. |
| 308 | ` self.stdout.write(f"Vendidos: {vendidos}") ` | Escribe el contenido indicado en el documento o flujo. |
| 309 | ` self.stdout.write(f"Bajas: {bajas}") ` | Escribe el contenido indicado en el documento o flujo. |
| 310 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 311 | ` f"Existencia resultante: {existencia}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 312 | ` ) ` | Delimita la estructura de la instrucción de la línea 310. |
| 314 | ` if not confirmar: ` | Ejecuta esta rama si se cumple ` not confirmar `. |
| 315 | ` self.stdout.write("") ` | Escribe el contenido indicado en el documento o flujo. |
| 316 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 317 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 318 | ` "PREVISUALIZACION: no se guardaron cambios." ` | Especifica el valor o tipo de ` PREVISUALIZACION ` mediante ` no se guardaron cambios." `. |
| 319 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 321 | ` return ` | Termina la función sin devolver un valor explícito. |
| 323 | ` compra = CompraCabezasLote( ` | Asigna el resultado de ` CompraCabezasLote ` a ` compra `. |
| 324 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 325 | ` gasto_origen=gasto, ` | Asigna o pasa ` gasto ` al nombre ` gasto_origen `. |
| 326 | ` proveedor=None, ` | Asigna o pasa ` None ` al nombre ` proveedor `. |
| 327 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 328 | ` fecha_compra=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha_compra `. |
| 329 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 330 | ` precio_unitario=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_unitario `. |
| 331 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 332 | ` f"Compra {tipo.lower()} de " ` | Invoca ` tipo.lower ` con los argumentos indicados. |
| 333 | ` f"{cantidad} bovinos. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 323. |
| 334 | ` f"Vinculada al gasto historico " ` | Aporta un valor o parte de la instrucción iniciada en la línea 323. |
| 335 | ` f"ID {gasto_id}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 323. |
| 336 | ` ), ` | Delimita la estructura de la instrucción de la línea 323. |
| 337 | ` ) ` | Delimita la estructura de la instrucción de la línea 323. |
| 339 | ` compra.full_clean() ` | Ejecuta la validación del modelo. |
| 340 | ` compra.save() ` | Guarda los cambios de la instancia. |
| 342 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 343 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 344 | ` f"COMPRA REGISTRADA. ID: {compra.pk}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 342. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 342. |
| 346 | ` ) ` | Delimita la estructura de la instrucción de la línea 342. |
| 347 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 348 | ` "Se conserva el gasto historico." ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 349 | ` ) ` | Delimita la estructura de la instrucción de la línea 347. |
| 350 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 351 | ` "No se modifico cantidad_inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 350. |
| 352 | ` ) ` | Delimita la estructura de la instrucción de la línea 350. |
