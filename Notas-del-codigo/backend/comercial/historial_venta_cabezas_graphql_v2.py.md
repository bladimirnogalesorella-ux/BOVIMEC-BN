# backend/comercial/historial_venta_cabezas_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/comercial/historial_venta_cabezas_graphql_v2.py)

152 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date, datetime ` | Importa ` date, datetime ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 6 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 8 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 9 | ` from comercial.models import ( ` | Importa ` CobroVentaCabezas, EntregaVentaCabezas ` desde ` comercial.models `. |
| 10 | ` CobroVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` EntregaVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 13 | ` from ganado.models import MovimientoCabezasLote ` | Importa ` MovimientoCabezasLote ` desde ` ganado.models `. |
| 16 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CobroHistorialCabezasV2 `. |
| 17 | ` class CobroHistorialCabezasV2: ` | Define la clase ` CobroHistorialCabezasV2 `. |
| 18 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 19 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 20 | ` monto: str ` | Declara el tipo ` str ` para ` monto `. |
| 21 | ` medio: str ` | Declara el tipo ` str ` para ` medio `. |
| 22 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 25 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` EntregaHistorialCabezasV2 `. |
| 26 | ` class EntregaHistorialCabezasV2: ` | Define la clase ` EntregaHistorialCabezasV2 `. |
| 27 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 28 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 29 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 30 | ` lugar: str ` | Declara el tipo ` str ` para ` lugar `. |
| 31 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 34 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` HistorialVentaCabezasV2 `. |
| 35 | ` class HistorialVentaCabezasV2: ` | Define la clase ` HistorialVentaCabezasV2 `. |
| 36 | ` venta_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` venta_id `. |
| 37 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 38 | ` fecha: datetime ` | Declara el tipo ` datetime ` para ` fecha `. |
| 39 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 40 | ` comprador: str ` | Declara el tipo ` str ` para ` comprador `. |
| 42 | ` cantidad_vendida: int ` | Declara el tipo ` int ` para ` cantidad_vendida `. |
| 43 | ` total_venta: str ` | Declara el tipo ` str ` para ` total_venta `. |
| 44 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 46 | ` cobrado: str ` | Declara el tipo ` str ` para ` cobrado `. |
| 47 | ` pendiente_cobro: str ` | Declara el tipo ` str ` para ` pendiente_cobro `. |
| 49 | ` cantidad_entregada: int ` | Declara el tipo ` int ` para ` cantidad_entregada `. |
| 50 | ` cantidad_pendiente_entrega: int ` | Declara el tipo ` int ` para ` cantidad_pendiente_entrega `. |
| 52 | ` cobros: list[CobroHistorialCabezasV2] ` | Declara el tipo ` list[CobroHistorialCabezasV2] ` para ` cobros `. |
| 53 | ` entregas: list[EntregaHistorialCabezasV2] ` | Declara el tipo ` list[EntregaHistorialCabezasV2] ` para ` entregas `. |
| 56 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasHistorialVentaCabezasV2 `. |
| 57 | ` class ConsultasHistorialVentaCabezasV2: ` | Define la clase ` ConsultasHistorialVentaCabezasV2 `. |
| 59 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` historial_venta_cabezas_v2 `. |
| 60 | ` def historial_venta_cabezas_v2( ` | Define la función ` historial_venta_cabezas_v2 ` con los parámetros ` self, info, venta_id `. |
| 61 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 62 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 63 | ` venta_id: strawberry.ID, ` | Especifica el valor o tipo de ` venta_id ` mediante ` strawberry.ID `. |
| 64 | ` ) -> HistorialVentaCabezasV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 66 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 68 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 69 | ` pk = int(str(venta_id)) ` | Asigna ` int(str(venta_id)) ` a ` pk `. |
| 70 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 71 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 72 | ` "El identificador de venta no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 75 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 76 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 77 | ` "El identificador de venta no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 80 | ` movimiento = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.select_related('venta', 'venta__comprador', 'venta__reserva').filter(venta_id=pk, tipo='VENTA').first ` a ` movimiento `. |
| 81 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 83 | ` "venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 84 | ` "venta__comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 85 | ` "venta__reserva", ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 87 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 88 | ` venta_id=pk, ` | Asigna o pasa ` pk ` al nombre ` venta_id `. |
| 89 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 91 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 94 | ` if movimiento is None: ` | Ejecuta esta rama si se cumple ` movimiento is None `. |
| 95 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 96 | ` "No existe una venta por cantidad " ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` "con ese identificador." ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` venta = movimiento.venta ` | Asigna ` movimiento.venta ` a ` venta `. |
| 102 | ` comprador = venta.comprador_efectivo ` | Asigna ` venta.comprador_efectivo ` a ` comprador `. |
| 104 | ` nombre = ( ` | Asigna ` ' '.join(filter(None, [comprador.nombres, comprador.apellidos])).strip() if comprador is not None else 'Comprador no identificado' ` a ` nombre `. |
| 105 | ` " ".join( ` | Invoca ` .join ` con los argumentos indicados. |
| 106 | ` filter( ` | Filtra los resultados con los criterios indicados. |
| 107 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 108 | ` [ ` | Delimita la estructura de la instrucción de la línea 104. |
| 109 | ` comprador.nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 110 | ` comprador.apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 111 | ` ], ` | Delimita la estructura de la instrucción de la línea 104. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 113 | ` ).strip() ` | Invoca ` .strip ` con los argumentos indicados. |
| 114 | ` if comprador is not None ` | Decide si ejecuta la rama según ` comprador is not None `. |
| 115 | ` else "Comprador no identificado" ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 118 | ` cobros_qs = list( ` | Asigna el resultado de ` list ` a ` cobros_qs `. |
| 119 | ` CobroVentaCabezas.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` .filter(venta_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 121 | ` .order_by("fecha", "id") ` | Ordena la consulta por los campos indicados. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 124 | ` entregas_qs = list( ` | Asigna el resultado de ` list ` a ` entregas_qs `. |
| 125 | ` EntregaVentaCabezas.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` .filter(venta_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 127 | ` .order_by("fecha", "id") ` | Ordena la consulta por los campos indicados. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 130 | ` cobrado = sum( ` | Asigna el resultado de ` sum ` a ` cobrado `. |
| 131 | ` (registro.monto for registro in cobros_qs), ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` entregada = sum( ` | Asigna el resultado de ` sum ` a ` entregada `. |
| 136 | ` registro.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` for registro in entregas_qs ` | Recorre los elementos según ` registro in entregas_qs `. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 140 | ` return HistorialVentaCabezasV2( ` | Devuelve el resultado de ` HistorialVentaCabezasV2 ` al llamador. |
| 141 | ` venta_id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` venta_id `. |
| 142 | ` numero_venta=venta.numero_venta, ` | Asigna o pasa ` venta.numero_venta ` al nombre ` numero_venta `. |
| 143 | ` fecha=venta.fecha, ` | Asigna o pasa ` venta.fecha ` al nombre ` fecha `. |
| 144 | ` estado=venta.estado, ` | Asigna o pasa ` venta.estado ` al nombre ` estado `. |
| 145 | ` comprador=nombre, ` | Asigna o pasa ` nombre ` al nombre ` comprador `. |
| 147 | ` cantidad_vendida=movimiento.cantidad, ` | Asigna o pasa ` movimiento.cantidad ` al nombre ` cantidad_vendida `. |
| 148 | ` total_venta=str(venta.total), ` | Asigna o pasa ` str(venta.total) ` al nombre ` total_venta `. |
| 149 | ` observacion=venta.observacion or "", ` | Asigna o pasa ` venta.observacion or "" ` al nombre ` observacion `. |
| 151 | ` cobrado=str(cobrado), ` | Asigna o pasa ` str(cobrado) ` al nombre ` cobrado `. |
| 152 | ` pendiente_cobro=str( ` | Asigna o pasa ` str( ` al nombre ` pendiente_cobro `. |
| 153 | ` venta.total - cobrado ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 154 | ` ), ` | Delimita la estructura de la instrucción de la línea 140. |
| 156 | ` cantidad_entregada=entregada, ` | Asigna o pasa ` entregada ` al nombre ` cantidad_entregada `. |
| 157 | ` cantidad_pendiente_entrega=( ` | Asigna o pasa ` ( ` al nombre ` cantidad_pendiente_entrega `. |
| 158 | ` movimiento.cantidad - entregada ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 159 | ` ), ` | Delimita la estructura de la instrucción de la línea 140. |
| 161 | ` cobros=[ ` | Asigna o pasa ` [ ` al nombre ` cobros `. |
| 162 | ` CobroHistorialCabezasV2( ` | Invoca ` CobroHistorialCabezasV2 ` con los argumentos indicados. |
| 163 | ` id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` id `. |
| 164 | ` fecha=registro.fecha, ` | Asigna o pasa ` registro.fecha ` al nombre ` fecha `. |
| 165 | ` monto=str(registro.monto), ` | Asigna o pasa ` str(registro.monto) ` al nombre ` monto `. |
| 166 | ` medio=registro.medio, ` | Asigna o pasa ` registro.medio ` al nombre ` medio `. |
| 167 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 168 | ` registro.observacion or "" ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 169 | ` ), ` | Delimita la estructura de la instrucción de la línea 140. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 171 | ` for registro in cobros_qs ` | Recorre los elementos según ` registro in cobros_qs `. |
| 172 | ` ], ` | Delimita la estructura de la instrucción de la línea 140. |
| 174 | ` entregas=[ ` | Asigna o pasa ` [ ` al nombre ` entregas `. |
| 175 | ` EntregaHistorialCabezasV2( ` | Invoca ` EntregaHistorialCabezasV2 ` con los argumentos indicados. |
| 176 | ` id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` id `. |
| 177 | ` fecha=registro.fecha, ` | Asigna o pasa ` registro.fecha ` al nombre ` fecha `. |
| 178 | ` cantidad=registro.cantidad, ` | Asigna o pasa ` registro.cantidad ` al nombre ` cantidad `. |
| 179 | ` lugar=registro.lugar or "", ` | Asigna o pasa ` registro.lugar or "" ` al nombre ` lugar `. |
| 180 | ` observacion=( ` | Asigna o pasa ` ( ` al nombre ` observacion `. |
| 181 | ` registro.observacion or "" ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 182 | ` ), ` | Delimita la estructura de la instrucción de la línea 140. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 184 | ` for registro in entregas_qs ` | Recorre los elementos según ` registro in entregas_qs `. |
| 185 | ` ], ` | Delimita la estructura de la instrucción de la línea 140. |
| 186 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
