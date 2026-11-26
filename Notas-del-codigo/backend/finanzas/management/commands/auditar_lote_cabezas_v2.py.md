# backend/finanzas/management/commands/auditar_lote_cabezas_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/finanzas/management/commands/auditar_lote_cabezas_v2.py)

414 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.apps import apps ` | Importa ` apps ` desde ` django.apps `. |
| 5 | ` from django.core.management.base import ( ` | Importa ` BaseCommand, CommandError ` desde ` django.core.management.base `. |
| 6 | ` BaseCommand, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 7 | ` CommandError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 8 | ` ) ` | Delimita la estructura de la instrucción de la línea 5. |
| 11 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 14 | ` def dinero(valor): ` | Define la función ` dinero ` con los parámetros ` valor `. |
| 15 | ` numero = f"{valor:,.2f}" ` | Asigna ` f'{valor:,.2f}' ` a ` numero `. |
| 16 | ` numero = numero.replace(",", "#") ` | Asigna ` numero.replace(',', '#') ` a ` numero `. |
| 17 | ` numero = numero.replace(".", ",") ` | Asigna ` numero.replace('.', ',') ` a ` numero `. |
| 18 | ` numero = numero.replace("#", ".") ` | Asigna ` numero.replace('#', '.') ` a ` numero `. |
| 19 | ` return f"Bs {numero}" ` | Devuelve ` f'Bs {numero}' ` al llamador. |
| 22 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 23 | ` help = ( ` | Asigna ` 'Audita compras, ventas, cobros, bajas e inventario de un lote sin modificar datos.' ` a ` help `. |
| 24 | ` "Audita compras, ventas, cobros, bajas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` "e inventario de un lote sin modificar datos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` def add_arguments(self, parser): ` | Define la función ` add_arguments ` con los parámetros ` self, parser `. |
| 29 | ` parser.add_argument( ` | Invoca ` parser.add_argument ` con los argumentos indicados. |
| 30 | ` "--lote-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` type=int, ` | Asigna o pasa ` int ` al nombre ` type `. |
| 32 | ` required=True, ` | Asigna o pasa ` True ` al nombre ` required `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 35 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 36 | ` lote_id = options["lote_id"] ` | Asigna ` options['lote_id'] ` a ` lote_id `. |
| 38 | ` if lote_id < 1: ` | Ejecuta esta rama si se cumple ` lote_id < 1 `. |
| 39 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 40 | ` "El ID del lote debe ser positivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 43 | ` Lote = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Lote `. |
| 44 | ` "ganado", "Lote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 46 | ` Compra = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Compra `. |
| 47 | ` "finanzas", "CompraCabezasLote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 49 | ` Movimiento = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Movimiento `. |
| 50 | ` "ganado", "MovimientoCabezasLote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 52 | ` Venta = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Venta `. |
| 53 | ` "comercial", "Venta" ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 55 | ` Cobro = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Cobro `. |
| 56 | ` "comercial", "CobroVentaCabezas" ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 58 | ` Gasto = apps.get_model( ` | Asigna el resultado de ` apps.get_model ` a ` Gasto `. |
| 59 | ` "finanzas", "GastoOperativo" ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 62 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=lote_id).first ` a ` lote `. |
| 63 | ` pk=lote_id ` | Asigna o pasa ` lote_id ` al nombre ` pk `. |
| 64 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 66 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 67 | ` raise CommandError( ` | Lanza la excepción el resultado de ` CommandError `. |
| 68 | ` f"No existe el lote {lote_id}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 72 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 73 | ` print(" BOVIMEC-V2 \| AUDITORIA FINANCIERA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 74 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 75 | ` print("Lote:", lote.nombre) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 76 | ` print("ID:", lote.pk) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 77 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 79 | ` # ================================== ` | Comentario o separador visual del código. |
| 80 | ` # COMPRAS REGISTRADAS ` | Comentario que describe ` COMPRAS REGISTRADAS `. |
| 81 | ` # ================================== ` | Comentario o separador visual del código. |
| 83 | ` compras = list( ` | Asigna el resultado de ` list ` a ` compras `. |
| 84 | ` Compra.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 85 | ` lote_id=lote_id ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 86 | ` ).order_by("fecha_compra", "id") ` | Ordena la consulta por los campos indicados. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 89 | ` cantidad_comprada = sum( ` | Asigna el resultado de ` sum ` a ` cantidad_comprada `. |
| 90 | ` c.cantidad for c in compras ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 93 | ` total_compra = sum( ` | Asigna el resultado de ` sum ` a ` total_compra `. |
| 94 | ` ( ` | Delimita la estructura de la instrucción de la línea 93. |
| 95 | ` Decimal(c.cantidad) ` | Invoca ` Decimal ` con los argumentos indicados. |
| 96 | ` * c.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 97 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 98 | ` ), ` | Delimita la estructura de la instrucción de la línea 93. |
| 99 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 102 | ` precios = { ` | Asigna ` {c.precio_unitario for c in compras} ` a ` precios `. |
| 103 | ` c.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 105 | ` } ` | Delimita la estructura de la instrucción de la línea 102. |
| 107 | ` # PROTECCION_GENERAL_COSTOS_INICIALES_V2 ` | Comentario que describe ` PROTECCION_GENERAL_COSTOS_INICIALES_V2 `. |
| 108 | ` # Solo calcular costo uniforme cuando ` | Comentario que describe ` Solo calcular costo uniforme cuando `. |
| 109 | ` # el costo inicial del lote este respaldado. ` | Comentario que describe ` el costo inicial del lote este respaldado. `. |
| 110 | ` iniciales_con_costo = sum( ` | Asigna el resultado de ` sum ` a ` iniciales_con_costo `. |
| 111 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 113 | ` if compra.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` compra.tipo == "INICIAL" `. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 116 | ` if iniciales_con_costo != lote.cantidad_inicial: ` | Ejecuta esta rama si se cumple ` iniciales_con_costo != lote.cantidad_inicial `. |
| 117 | ` precios = set() ` | Asigna ` set() ` a ` precios `. |
| 119 | ` print("=== COMPRAS ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 120 | ` print("Operaciones:", len(compras)) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 121 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 122 | ` "Cabezas compradas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 123 | ` cantidad_comprada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 125 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 126 | ` "Importe de compras:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` dinero(total_compra), ` | Invoca ` dinero ` con los argumentos indicados. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 129 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 130 | ` "Cantidad inicial declarada:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` lote.cantidad_inicial, ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 134 | ` for compra in compras: ` | Recorre ` compras ` y asigna cada elemento a ` compra `. |
| 135 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 136 | ` f"Compra #{compra.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` f"{compra.cantidad} bovinos, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` f"precio {dinero(compra.precio_unitario)}, " ` | Invoca ` dinero ` con los argumentos indicados. |
| 139 | ` f"gasto origen ID " ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 140 | ` f"{compra.gasto_origen_id}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 143 | ` # ================================== ` | Comentario o separador visual del código. |
| 144 | ` # MOVIMIENTOS DE CABEZAS ` | Comentario que describe ` MOVIMIENTOS DE CABEZAS `. |
| 145 | ` # ================================== ` | Comentario o separador visual del código. |
| 147 | ` movimientos = list( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 148 | ` Movimiento.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 149 | ` lote_id=lote_id ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 150 | ` ).order_by("fecha", "id") ` | Ordena la consulta por los campos indicados. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` movimientos_venta = [ ` | Asigna ` [m for m in movimientos if m.tipo == 'VENTA'] ` a ` movimientos_venta `. |
| 154 | ` m for m in movimientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 155 | ` if m.tipo == "VENTA" ` | Decide si ejecuta la rama según ` m.tipo == "VENTA" `. |
| 156 | ` ] ` | Delimita la estructura de la instrucción de la línea 153. |
| 158 | ` bajas = [ ` | Asigna ` [m for m in movimientos if m.tipo == 'BAJA'] ` a ` bajas `. |
| 159 | ` m for m in movimientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 160 | ` if m.tipo == "BAJA" ` | Decide si ejecuta la rama según ` m.tipo == "BAJA" `. |
| 161 | ` ] ` | Delimita la estructura de la instrucción de la línea 158. |
| 163 | ` venta_ids = { ` | Asigna ` {m.venta_id for m in movimientos_venta if m.venta_id is not None} ` a ` venta_ids `. |
| 164 | ` m.venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 165 | ` for m in movimientos_venta ` | Recorre los elementos según ` m in movimientos_venta `. |
| 166 | ` if m.venta_id is not None ` | Decide si ejecuta la rama según ` m.venta_id is not None `. |
| 167 | ` } ` | Delimita la estructura de la instrucción de la línea 163. |
| 169 | ` ventas = { ` | Asigna ` {v.pk: v for v in Venta.objects.filter(pk__in=venta_ids)} ` a ` ventas `. |
| 170 | ` v.pk: v ` | Especifica el valor o tipo de ` v.pk ` mediante ` v `. |
| 171 | ` for v in Venta.objects.filter( ` | Recorre los elementos según ` v in Venta.objects.filter( `. |
| 172 | ` pk__in=venta_ids ` | Asigna o pasa ` venta_ids ` al nombre ` pk__in `. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 174 | ` } ` | Delimita la estructura de la instrucción de la línea 169. |
| 176 | ` ids_confirmadas = { ` | Asigna ` {vid for vid, venta in ventas.items() if venta.estado == 'CONFIRMADA'} ` a ` ids_confirmadas `. |
| 177 | ` vid ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` for vid, venta in ventas.items() ` | Recorre los elementos según ` vid, venta in ventas.items() `. |
| 179 | ` if venta.estado == "CONFIRMADA" ` | Decide si ejecuta la rama según ` venta.estado == "CONFIRMADA" `. |
| 180 | ` } ` | Delimita la estructura de la instrucción de la línea 176. |
| 182 | ` movimientos_confirmados = [ ` | Asigna ` [m for m in movimientos_venta if m.venta_id in ids_confirmadas] ` a ` movimientos_confirmados `. |
| 183 | ` m for m in movimientos_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` if m.venta_id in ids_confirmadas ` | Decide si ejecuta la rama según ` m.venta_id in ids_confirmadas `. |
| 185 | ` ] ` | Delimita la estructura de la instrucción de la línea 182. |
| 187 | ` cabezas_vendidas = sum( ` | Asigna el resultado de ` sum ` a ` cabezas_vendidas `. |
| 188 | ` m.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` for m in movimientos_confirmados ` | Recorre los elementos según ` m in movimientos_confirmados `. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 192 | ` cabezas_baja = sum( ` | Asigna el resultado de ` sum ` a ` cabezas_baja `. |
| 193 | ` m.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` for m in bajas ` | Recorre los elementos según ` m in bajas `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 197 | ` adicionales = sum( ` | Asigna el resultado de ` sum ` a ` adicionales `. |
| 198 | ` c.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 200 | ` if c.tipo == "ADICIONAL" ` | Decide si ejecuta la rama según ` c.tipo == "ADICIONAL" `. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 203 | ` iniciales_compradas = sum( ` | Asigna el resultado de ` sum ` a ` iniciales_compradas `. |
| 204 | ` c.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` for c in compras ` | Recorre los elementos según ` c in compras `. |
| 206 | ` if c.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` c.tipo == "INICIAL" `. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 209 | ` cabezas_calculadas = ( ` | Asigna ` lote.cantidad_inicial + adicionales - cabezas_vendidas - cabezas_baja ` a ` cabezas_calculadas `. |
| 210 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 211 | ` + adicionales ` | Continúa la expresión con ` + adicionales `. |
| 212 | ` - cabezas_vendidas ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 213 | ` - cabezas_baja ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 214 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 216 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 217 | ` print("=== MOVIMIENTOS ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 218 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 219 | ` "Cabezas vendidas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 220 | ` cabezas_vendidas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 221 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 222 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 223 | ` "Cabezas dadas de baja:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 224 | ` cabezas_baja, ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 225 | ` ) ` | Delimita la estructura de la instrucción de la línea 222. |
| 226 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 227 | ` "Cabezas restantes calculadas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 226. |
| 228 | ` cabezas_calculadas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 226. |
| 229 | ` ) ` | Delimita la estructura de la instrucción de la línea 226. |
| 231 | ` for baja in bajas: ` | Recorre ` bajas ` y asigna cada elemento a ` baja `. |
| 232 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 233 | ` f"Baja #{baja.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 234 | ` f"{baja.cantidad} bovino(s), " ` | Invoca ` bovino ` con los argumentos indicados. |
| 235 | ` f"causa: {baja.causa}, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 236 | ` f"observacion: {baja.observacion}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 239 | ` # ================================== ` | Comentario o separador visual del código. |
| 240 | ` # VENTAS Y COBROS ` | Comentario que describe ` VENTAS Y COBROS `. |
| 241 | ` # ================================== ` | Comentario o separador visual del código. |
| 243 | ` total_ventas = sum( ` | Asigna el resultado de ` sum ` a ` total_ventas `. |
| 244 | ` ( ` | Delimita la estructura de la instrucción de la línea 243. |
| 245 | ` ventas[vid].total ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 246 | ` for vid in ids_confirmadas ` | Recorre los elementos según ` vid in ids_confirmadas `. |
| 247 | ` ), ` | Delimita la estructura de la instrucción de la línea 243. |
| 248 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 243. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
| 251 | ` cobros = list( ` | Asigna el resultado de ` list ` a ` cobros `. |
| 252 | ` Cobro.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 253 | ` venta_id__in=ids_confirmadas ` | Asigna o pasa ` ids_confirmadas ` al nombre ` venta_id__in `. |
| 254 | ` ).order_by("fecha", "id") ` | Ordena la consulta por los campos indicados. |
| 255 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 257 | ` total_cobrado = sum( ` | Asigna el resultado de ` sum ` a ` total_cobrado `. |
| 258 | ` (c.monto for c in cobros), ` | Aporta un valor o parte de la instrucción iniciada en la línea 257. |
| 259 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 257. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 257. |
| 262 | ` pendiente = ( ` | Asigna ` total_ventas - total_cobrado ` a ` pendiente `. |
| 263 | ` total_ventas - total_cobrado ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 264 | ` ) ` | Delimita la estructura de la instrucción de la línea 262. |
| 266 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 267 | ` print("=== VENTAS Y COBROS ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 268 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 269 | ` "Ventas confirmadas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 268. |
| 270 | ` len(ids_confirmadas), ` | Invoca ` len ` con los argumentos indicados. |
| 271 | ` ) ` | Delimita la estructura de la instrucción de la línea 268. |
| 272 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 273 | ` "Total vendido:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 274 | ` dinero(total_ventas), ` | Invoca ` dinero ` con los argumentos indicados. |
| 275 | ` ) ` | Delimita la estructura de la instrucción de la línea 272. |
| 276 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 277 | ` "Cobros registrados:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 278 | ` len(cobros), ` | Invoca ` len ` con los argumentos indicados. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 280 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 281 | ` "Total cobrado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 282 | ` dinero(total_cobrado), ` | Invoca ` dinero ` con los argumentos indicados. |
| 283 | ` ) ` | Delimita la estructura de la instrucción de la línea 280. |
| 284 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 285 | ` "Saldo calculado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` dinero(pendiente), ` | Invoca ` dinero ` con los argumentos indicados. |
| 287 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 289 | ` for cobro in cobros: ` | Recorre ` cobros ` y asigna cada elemento a ` cobro `. |
| 290 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 291 | ` f"Cobro #{cobro.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 290. |
| 292 | ` f"venta {cobro.venta_id}, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 290. |
| 293 | ` f"{cobro.fecha}, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 290. |
| 294 | ` f"{dinero(cobro.monto)}, " ` | Invoca ` dinero ` con los argumentos indicados. |
| 295 | ` f"{cobro.medio}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 290. |
| 296 | ` ) ` | Delimita la estructura de la instrucción de la línea 290. |
| 298 | ` # ================================== ` | Comentario o separador visual del código. |
| 299 | ` # REFERENCIAS DE COSTO ` | Comentario que describe ` REFERENCIAS DE COSTO `. |
| 300 | ` # ================================== ` | Comentario o separador visual del código. |
| 302 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 303 | ` print("=== REFERENCIAS DE COSTO ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 305 | ` if len(precios) == 1: ` | Ejecuta esta rama si se cumple ` len(precios) == 1 `. |
| 306 | ` unitario = next(iter(precios)) ` | Asigna ` next(iter(precios)) ` a ` unitario `. |
| 308 | ` costo_vendidos = ( ` | Asigna ` unitario * cabezas_vendidas ` a ` costo_vendidos `. |
| 309 | ` unitario * cabezas_vendidas ` | Aporta un valor o parte de la instrucción iniciada en la línea 308. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 308. |
| 312 | ` costo_bajas = ( ` | Asigna ` unitario * cabezas_baja ` a ` costo_bajas `. |
| 313 | ` unitario * cabezas_baja ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 314 | ` ) ` | Delimita la estructura de la instrucción de la línea 312. |
| 316 | ` inventario_estimado = ( ` | Asigna ` unitario * cabezas_calculadas ` a ` inventario_estimado `. |
| 317 | ` unitario * cabezas_calculadas ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 318 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 320 | ` margen_antes_otros_gastos = ( ` | Asigna ` total_ventas - costo_vendidos - costo_bajas ` a ` margen_antes_otros_gastos `. |
| 321 | ` total_ventas ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 322 | ` - costo_vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 323 | ` - costo_bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 324 | ` ) ` | Delimita la estructura de la instrucción de la línea 320. |
| 326 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 327 | ` "Precio de compra uniforme:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 326. |
| 328 | ` dinero(unitario), ` | Invoca ` dinero ` con los argumentos indicados. |
| 329 | ` ) ` | Delimita la estructura de la instrucción de la línea 326. |
| 330 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 331 | ` "Costo de vendidos:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 330. |
| 332 | ` dinero(costo_vendidos), ` | Invoca ` dinero ` con los argumentos indicados. |
| 333 | ` ) ` | Delimita la estructura de la instrucción de la línea 330. |
| 334 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 335 | ` "Costo estimado de bajas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 334. |
| 336 | ` dinero(costo_bajas), ` | Invoca ` dinero ` con los argumentos indicados. |
| 337 | ` ) ` | Delimita la estructura de la instrucción de la línea 334. |
| 338 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 339 | ` "Valor estimado del inventario:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 338. |
| 340 | ` dinero(inventario_estimado), ` | Invoca ` dinero ` con los argumentos indicados. |
| 341 | ` ) ` | Delimita la estructura de la instrucción de la línea 338. |
| 342 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 343 | ` "Margen antes de otros gastos:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 342. |
| 344 | ` dinero(margen_antes_otros_gastos), ` | Invoca ` dinero ` con los argumentos indicados. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 342. |
| 347 | ` # Conciliación del costo de compra. ` | Comentario que describe ` Conciliación del costo de compra. `. |
| 348 | ` suma_costos = ( ` | Asigna ` costo_vendidos + costo_bajas + inventario_estimado ` a ` suma_costos `. |
| 349 | ` costo_vendidos ` | Aporta un valor o parte de la instrucción iniciada en la línea 348. |
| 350 | ` + costo_bajas ` | Continúa la expresión con ` + costo_bajas `. |
| 351 | ` + inventario_estimado ` | Continúa la expresión con ` + inventario_estimado `. |
| 352 | ` ) ` | Delimita la estructura de la instrucción de la línea 348. |
| 354 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 355 | ` "Costo de compra conciliado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 354. |
| 356 | ` dinero(suma_costos), ` | Invoca ` dinero ` con los argumentos indicados. |
| 357 | ` ) ` | Delimita la estructura de la instrucción de la línea 354. |
| 359 | ` if ( ` | Ejecuta esta rama si se cumple ` suma_costos != total_compra `. |
| 360 | ` suma_costos != total_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 359. |
| 361 | ` ): ` | Delimita la estructura de la instrucción de la línea 359. |
| 362 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 363 | ` "ADVERTENCIA: Los costos no " ` | Especifica el valor o tipo de ` ADVERTENCIA ` mediante ` Los costos no " `. |
| 364 | ` "concuerdan con las compras." ` | Aporta un valor o parte de la instrucción iniciada en la línea 362. |
| 365 | ` ) ` | Delimita la estructura de la instrucción de la línea 362. |
| 367 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 368 | ` "NOTA: Son referencias calculadas " ` | Especifica el valor o tipo de ` NOTA ` mediante ` Son referencias calculadas " `. |
| 369 | ` "con un costo unitario uniforme." ` | Aporta un valor o parte de la instrucción iniciada en la línea 367. |
| 370 | ` ) ` | Delimita la estructura de la instrucción de la línea 367. |
| 371 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 372 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 373 | ` "No se calcula un costo uniforme: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 372. |
| 374 | ` "hay varios precios o no hay compras." ` | Aporta un valor o parte de la instrucción iniciada en la línea 372. |
| 375 | ` ) ` | Delimita la estructura de la instrucción de la línea 372. |
| 377 | ` # ================================== ` | Comentario o separador visual del código. |
| 378 | ` # COMPROBAR EL GASTO DE ORIGEN ` | Comentario que describe ` COMPROBAR EL GASTO DE ORIGEN `. |
| 379 | ` # ================================== ` | Comentario o separador visual del código. |
| 381 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 382 | ` print("=== VINCULOS CON GASTOS ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 384 | ` for compra in compras: ` | Recorre ` compras ` y asigna cada elemento a ` compra `. |
| 385 | ` if compra.gasto_origen_id is None: ` | Ejecuta esta rama si se cumple ` compra.gasto_origen_id is None `. |
| 386 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 387 | ` f"Compra #{compra.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 386. |
| 388 | ` "sin gasto de origen." ` | Aporta un valor o parte de la instrucción iniciada en la línea 386. |
| 389 | ` ) ` | Delimita la estructura de la instrucción de la línea 386. |
| 390 | ` continue ` | Salta a la siguiente iteración. |
| 392 | ` gasto = Gasto.objects.filter( ` | Asigna el resultado de ` Gasto.objects.filter(pk=compra.gasto_origen_id).first ` a ` gasto `. |
| 393 | ` pk=compra.gasto_origen_id ` | Asigna o pasa ` compra.gasto_origen_id ` al nombre ` pk `. |
| 394 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 396 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 397 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 398 | ` f"Compra #{compra.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 397. |
| 399 | ` "no se encontró el gasto asociado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 397. |
| 400 | ` ) ` | Delimita la estructura de la instrucción de la línea 397. |
| 401 | ` continue ` | Salta a la siguiente iteración. |
| 403 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 404 | ` f"Compra #{compra.pk} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 405 | ` f"-> gasto #{gasto.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 406 | ` f"{dinero(gasto.monto)}" ` | Invoca ` dinero ` con los argumentos indicados. |
| 407 | ` ) ` | Delimita la estructura de la instrucción de la línea 403. |
| 409 | ` # ================================== ` | Comentario o separador visual del código. |
| 410 | ` # ADVERTENCIAS ` | Comentario que describe ` ADVERTENCIAS `. |
| 411 | ` # ================================== ` | Comentario o separador visual del código. |
| 413 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 414 | ` print("=== VALIDACIONES ===") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 416 | ` advertencias = [] ` | Asigna ` [] ` a ` advertencias `. |
| 418 | ` # Las compras adicionales no deben coincidir ` | Comentario que describe ` Las compras adicionales no deben coincidir `. |
| 419 | ` # con la cantidad inicial del lote. ` | Comentario que describe ` con la cantidad inicial del lote. `. |
| 420 | ` # Una compra inicial registrada debe respaldar ` | Comentario que describe ` Una compra inicial registrada debe respaldar `. |
| 421 | ` # exactamente la cantidad inicial declarada. ` | Comentario que describe ` exactamente la cantidad inicial declarada. `. |
| 422 | ` if ( ` | Ejecuta esta rama si se cumple ` iniciales_compradas > 0 and iniciales_compradas != lote.cantidad_inicial `. |
| 423 | ` iniciales_compradas > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 422. |
| 424 | ` and iniciales_compradas != lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 422. |
| 425 | ` ): ` | Delimita la estructura de la instrucción de la línea 422. |
| 426 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 427 | ` "Las compras INICIALES no coinciden " ` | Aporta un valor o parte de la instrucción iniciada en la línea 426. |
| 428 | ` "con la cantidad inicial declarada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 426. |
| 429 | ` ) ` | Delimita la estructura de la instrucción de la línea 426. |
| 431 | ` if ( ` | Ejecuta esta rama si se cumple ` not iniciales_compradas and lote.cantidad_inicial > 0 `. |
| 432 | ` not iniciales_compradas ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 433 | ` and lote.cantidad_inicial > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 431. |
| 434 | ` ): ` | Delimita la estructura de la instrucción de la línea 431. |
| 435 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 436 | ` "Las cabezas iniciales no tienen una " ` | Aporta un valor o parte de la instrucción iniciada en la línea 435. |
| 437 | ` "compra colectiva inicial registrada; " ` | Aporta un valor o parte de la instrucción iniciada en la línea 435. |
| 438 | ` "su costo debe verificarse." ` | Aporta un valor o parte de la instrucción iniciada en la línea 435. |
| 439 | ` ) ` | Delimita la estructura de la instrucción de la línea 435. |
| 441 | ` if cabezas_calculadas < 0: ` | Ejecuta esta rama si se cumple ` cabezas_calculadas < 0 `. |
| 442 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 443 | ` "El saldo de cabezas es negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 442. |
| 444 | ` ) ` | Delimita la estructura de la instrucción de la línea 442. |
| 446 | ` if pendiente < CERO: ` | Ejecuta esta rama si se cumple ` pendiente < CERO `. |
| 447 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 448 | ` "Los cobros superan el total vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 447. |
| 449 | ` ) ` | Delimita la estructura de la instrucción de la línea 447. |
| 451 | ` movimientos_no_confirmados = [ ` | Asigna ` [m for m in movimientos_venta if m.venta_id not in ids_confirmadas] ` a ` movimientos_no_confirmados `. |
| 452 | ` m for m in movimientos_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 451. |
| 453 | ` if m.venta_id not in ids_confirmadas ` | Decide si ejecuta la rama según ` m.venta_id not in ids_confirmadas `. |
| 454 | ` ] ` | Delimita la estructura de la instrucción de la línea 451. |
| 456 | ` if movimientos_no_confirmados: ` | Ejecuta esta rama si se cumple ` movimientos_no_confirmados `. |
| 457 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 458 | ` "Existen movimientos de venta sin " ` | Aporta un valor o parte de la instrucción iniciada en la línea 457. |
| 459 | ` "una venta confirmada vinculada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 457. |
| 460 | ` ) ` | Delimita la estructura de la instrucción de la línea 457. |
| 462 | ` otros_tipos = { ` | Asigna ` {m.tipo for m in movimientos if m.tipo not in ('VENTA', 'BAJA')} ` a ` otros_tipos `. |
| 463 | ` m.tipo ` | Aporta un valor o parte de la instrucción iniciada en la línea 462. |
| 464 | ` for m in movimientos ` | Recorre los elementos según ` m in movimientos `. |
| 465 | ` if m.tipo not in ("VENTA", "BAJA") ` | Decide si ejecuta la rama según ` m.tipo not in ("VENTA", "BAJA") `. |
| 466 | ` } ` | Delimita la estructura de la instrucción de la línea 462. |
| 468 | ` if otros_tipos: ` | Ejecuta esta rama si se cumple ` otros_tipos `. |
| 469 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 470 | ` "Existen otros tipos de movimiento " ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 471 | ` "que deben conciliarse por separado: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 469. |
| 472 | ` + ", ".join(sorted(otros_tipos)) ` | Invoca ` .join ` con los argumentos indicados. |
| 473 | ` ) ` | Delimita la estructura de la instrucción de la línea 469. |
| 475 | ` if advertencias: ` | Ejecuta esta rama si se cumple ` advertencias `. |
| 476 | ` for aviso in advertencias: ` | Recorre ` advertencias ` y asigna cada elemento a ` aviso `. |
| 477 | ` print("REVISAR:", aviso) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 478 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 479 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 480 | ` "Las cantidades y cobros básicos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 479. |
| 481 | ` "no presentan estas inconsistencias." ` | Aporta un valor o parte de la instrucción iniciada en la línea 479. |
| 482 | ` ) ` | Delimita la estructura de la instrucción de la línea 479. |
| 484 | ` print() ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 485 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 486 | ` "AUDITORIA DE SOLO LECTURA FINALIZADA." ` | Aporta un valor o parte de la instrucción iniciada en la línea 485. |
| 487 | ` ) ` | Delimita la estructura de la instrucción de la línea 485. |
| 488 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 489 | ` "No equivale a una utilidad contable " ` | Aporta un valor o parte de la instrucción iniciada en la línea 488. |
| 490 | ` "o flujo de caja definitivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 488. |
| 491 | ` ) ` | Delimita la estructura de la instrucción de la línea 488. |
