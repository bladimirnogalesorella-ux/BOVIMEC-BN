# backend/finanzas/balance_lote_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/balance_lote_graphql_v2.py)

699 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date, datetime, time ` | Importa ` date, datetime, time ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, ROUND_HALF_UP ` | Importa ` Decimal, ROUND_HALF_UP ` desde ` decimal `. |
| 4 | ` from zoneinfo import ZoneInfo ` | Importa ` ZoneInfo ` desde ` zoneinfo `. |
| 6 | ` import strawberry ` | Importa ` strawberry `. |
| 8 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 9 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 11 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 13 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 15 | ` from comercial.models import ( ` | Importa ` CobroDetalleVenta, CobroVentaCabezas, Venta ` desde ` comercial.models `. |
| 16 | ` CobroDetalleVenta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` CobroVentaCabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 21 | ` from comercial.cobros_lote_graphql_v2 import ( ` | Importa ` detalles_confirmados_del_lote ` desde ` comercial.cobros_lote_graphql_v2 `. |
| 22 | ` detalles_confirmados_del_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 25 | ` from finanzas.models import ( ` | Importa ` DetalleCompraGanado, DistribucionGasto, GastoOperativo, IngresoAdicionalLote ` desde ` finanzas.models `. |
| 26 | ` DetalleCompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 27 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 28 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 29 | ` IngresoAdicionalLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 32 | ` from finanzas.models_compra_cabezas_v2 import ( ` | Importa ` CompraCabezasLote ` desde ` finanzas.models_compra_cabezas_v2 `. |
| 33 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 36 | ` from finanzas.costos_lote_v2 import calcular_costos_lote ` | Importa ` calcular_costos_lote ` desde ` finanzas.costos_lote_v2 `. |
| 38 | ` from ganado.models import ( ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 39 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 44 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 45 | ` # CONSTANTES ` | Comentario que describe ` CONSTANTES `. |
| 46 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 48 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 49 | ` DOS = Decimal("0.01") ` | Asigna ` Decimal('0.01') ` a ` DOS `. |
| 52 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 53 | ` # FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 54 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 56 | ` def formato(valor): ` | Define la función ` formato ` con los parámetros ` valor `. |
| 57 | ` """Convierte un importe a texto con dos decimales.""" ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 58 | ` return str( ` | Devuelve el resultado de ` str ` al llamador. |
| 59 | ` Decimal(valor).quantize( ` | Invoca ` Decimal ` con los argumentos indicados. |
| 60 | ` DOS, ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` rounding=ROUND_HALF_UP, ` | Asigna o pasa ` ROUND_HALF_UP ` al nombre ` rounding `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 66 | ` def suma_campo(queryset, nombre): ` | Define la función ` suma_campo ` con los parámetros ` queryset, nombre `. |
| 67 | ` """Suma un campo del queryset sin devolver None.""" ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 68 | ` resultado = queryset.aggregate( ` | Asigna el resultado de ` queryset.aggregate ` a ` resultado `. |
| 69 | ` total=Sum(nombre) ` | Asigna o pasa ` Sum(nombre) ` al nombre ` total `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` return resultado["total"] or CERO ` | Devuelve ` resultado['total'] or CERO ` al llamador. |
| 75 | ` def obtener_id_venta_colectiva(movimiento): ` | Define la función ` obtener_id_venta_colectiva ` con los parámetros ` movimiento `. |
| 76 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 77 | ` Obtiene el identificador de la venta vinculada. ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 79 | ` Django genera venta_id para la relacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 80 | ` aunque Pylance no siempre lo reconoce. ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 81 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 82 | ` venta_id = getattr( ` | Asigna el resultado de ` getattr ` a ` venta_id `. |
| 83 | ` movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` "venta_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 85 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 88 | ` if venta_id is None: ` | Ejecuta esta rama si se cumple ` venta_id is None `. |
| 89 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 90 | ` "Existe un movimiento de venta colectiva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` "sin una venta vinculada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 94 | ` return venta_id ` | Devuelve ` venta_id ` al llamador. |
| 97 | ` def obtener_total_venta_colectiva(movimiento): ` | Define la función ` obtener_total_venta_colectiva ` con los parámetros ` movimiento `. |
| 98 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 99 | ` Recupera el importe de una venta colectiva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` Se comprueba expresamente la relacion ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 102 | ` antes de acceder al importe. ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 103 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 104 | ` venta = movimiento.venta ` | Asigna ` movimiento.venta ` a ` venta `. |
| 106 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 107 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 108 | ` "La venta colectiva no tiene " ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` "un registro de venta asociado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 112 | ` return venta.total ` | Devuelve ` venta.total ` al llamador. |
| 115 | ` def obtener_id_gasto_origen(compra): ` | Define la función ` obtener_id_gasto_origen ` con los parámetros ` compra `. |
| 116 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 117 | ` Obtiene el gasto asociado a una adquisicion. ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 119 | ` gasto_origen_id es generado por Django ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 120 | ` para la relacion del modelo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 121 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 122 | ` return getattr( ` | Devuelve el resultado de ` getattr ` al llamador. |
| 123 | ` compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` "gasto_origen_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 125 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 129 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 130 | ` # TIPO GRAPHQL: BALANCE ECONOMICO ` | Comentario que describe ` TIPO GRAPHQL: BALANCE ECONOMICO `. |
| 131 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 133 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` BalanceEconomicoLoteV2 `. |
| 134 | ` class BalanceEconomicoLoteV2: ` | Define la clase ` BalanceEconomicoLoteV2 `. |
| 136 | ` gastos_directos_periodo: str ` | Declara el tipo ` str ` para ` gastos_directos_periodo `. |
| 137 | ` gastos_animales_periodo: str ` | Declara el tipo ` str ` para ` gastos_animales_periodo `. |
| 139 | ` ventas_periodo: str ` | Declara el tipo ` str ` para ` ventas_periodo `. |
| 140 | ` cobros_periodo: str ` | Declara el tipo ` str ` para ` cobros_periodo `. |
| 141 | ` gastos_periodo: str ` | Declara el tipo ` str ` para ` gastos_periodo `. |
| 143 | ` flujo_operativo_parcial: str ` | Declara el tipo ` str ` para ` flujo_operativo_parcial `. |
| 144 | ` saldo_pendiente_actual: str ` | Declara el tipo ` str ` para ` saldo_pendiente_actual `. |
| 146 | ` animales_vendidos_periodo: int ` | Declara el tipo ` int ` para ` animales_vendidos_periodo `. |
| 148 | ` costo_compra_vendidos: str ` | Declara el tipo ` str ` para ` costo_compra_vendidos `. |
| 149 | ` animales_sin_costo_compra: int ` | Declara el tipo ` int ` para ` animales_sin_costo_compra `. |
| 151 | ` margen_estimado_periodo: str \| None ` | Declara el tipo ` str \| None ` para ` margen_estimado_periodo `. |
| 153 | ` compras_colectivas_periodo: str ` | Declara el tipo ` str ` para ` compras_colectivas_periodo `. |
| 154 | ` costo_bajas_periodo: str ` | Declara el tipo ` str ` para ` costo_bajas_periodo `. |
| 156 | ` valor_inventario_colectivo_actual: str \| None ` | Declara el tipo ` str \| None ` para ` valor_inventario_colectivo_actual `. |
| 159 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 160 | ` # CONSULTAS GRAPHQL ` | Comentario que describe ` CONSULTAS GRAPHQL `. |
| 161 | ` # ===================================================== ` | Comentario o separador visual del código. |
| 163 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` BalanceGeneralInicioV2 `. |
| 164 | ` class BalanceGeneralInicioV2: ` | Define la clase ` BalanceGeneralInicioV2 `. |
| 165 | ` ventas_confirmadas: str ` | Declara el tipo ` str ` para ` ventas_confirmadas `. |
| 166 | ` cobros: str ` | Declara el tipo ` str ` para ` cobros `. |
| 167 | ` ingresos_adicionales: str ` | Declara el tipo ` str ` para ` ingresos_adicionales `. |
| 168 | ` gastos_operativos: str ` | Declara el tipo ` str ` para ` gastos_operativos `. |
| 169 | ` resultado_parcial: str ` | Declara el tipo ` str ` para ` resultado_parcial `. |
| 172 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasBalanceLoteV2 `. |
| 173 | ` class ConsultasBalanceLoteV2: ` | Define la clase ` ConsultasBalanceLoteV2 `. |
| 175 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` balance_general_inicio_v2 `. |
| 176 | ` def balance_general_inicio_v2(self, info: Info) -> BalanceGeneralInicioV2: ` | Define la función ` balance_general_inicio_v2 ` con los parámetros ` self, info `. |
| 177 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 179 | ` zona = ZoneInfo("America/La_Paz") ` | Asigna ` ZoneInfo('America/La_Paz') ` a ` zona `. |
| 180 | ` ahora = timezone.now() ` | Asigna ` timezone.now() ` a ` ahora `. |
| 181 | ` hoy = timezone.localdate(ahora, zona) ` | Asigna ` timezone.localdate(ahora, zona) ` a ` hoy `. |
| 182 | ` inicio = hoy.replace(day=1) ` | Asigna ` hoy.replace(day=1) ` a ` inicio `. |
| 183 | ` inicio_ventas = datetime.combine(inicio, time.min, tzinfo=zona) ` | Asigna ` datetime.combine(inicio, time.min, tzinfo=zona) ` a ` inicio_ventas `. |
| 185 | ` ventas = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` ventas `. |
| 186 | ` Venta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 187 | ` estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 188 | ` fecha__range=(inicio_ventas, ahora), ` | Asigna o pasa ` (inicio_ventas, ahora) ` al nombre ` fecha__range `. |
| 189 | ` ), ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` "total", ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 191 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 192 | ` cobros_individuales = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_individuales `. |
| 193 | ` CobroDetalleVenta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 194 | ` detalle_venta__venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` detalle_venta__venta__estado `. |
| 195 | ` fecha_cobro__range=(inicio, hoy), ` | Asigna o pasa ` (inicio, hoy) ` al nombre ` fecha_cobro__range `. |
| 196 | ` ), ` | Delimita la estructura de la instrucción de la línea 192. |
| 197 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 199 | ` cobros_colectivos = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_colectivos `. |
| 200 | ` CobroVentaCabezas.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 201 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 202 | ` fecha__range=(inicio, hoy), ` | Asigna o pasa ` (inicio, hoy) ` al nombre ` fecha__range `. |
| 203 | ` ), ` | Delimita la estructura de la instrucción de la línea 199. |
| 204 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 206 | ` gastos = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` gastos `. |
| 207 | ` GastoOperativo.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 208 | ` fecha_gasto__range=(inicio, hoy), ` | Asigna o pasa ` (inicio, hoy) ` al nombre ` fecha_gasto__range `. |
| 209 | ` compra_colectiva_reclasificada__isnull=True, ` | Asigna o pasa ` True ` al nombre ` compra_colectiva_reclasificada__isnull `. |
| 210 | ` ), ` | Delimita la estructura de la instrucción de la línea 206. |
| 211 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 213 | ` ingresos = IngresoAdicionalLote.objects.filter( ` | Asigna el resultado de ` IngresoAdicionalLote.objects.filter(fecha__range=(inicio, hoy)).only ` a ` ingresos `. |
| 214 | ` fecha__range=(inicio, hoy), ` | Asigna o pasa ` (inicio, hoy) ` al nombre ` fecha__range `. |
| 215 | ` ).only("cantidad", "precio_unitario") ` | Invoca ` .only ` con los argumentos indicados. |
| 216 | ` adicionales = sum((ingreso.total for ingreso in ingresos.iterator()), CERO) ` | Asigna ` sum((ingreso.total for ingreso in ingresos.iterator()), CERO) ` a ` adicionales `. |
| 218 | ` return BalanceGeneralInicioV2( ` | Devuelve el resultado de ` BalanceGeneralInicioV2 ` al llamador. |
| 219 | ` ventas_confirmadas=formato(ventas), ` | Asigna o pasa ` formato(ventas) ` al nombre ` ventas_confirmadas `. |
| 220 | ` cobros=formato(cobros_individuales + cobros_colectivos), ` | Asigna o pasa ` formato(cobros_individuales + cobros_colectivos) ` al nombre ` cobros `. |
| 221 | ` ingresos_adicionales=formato(adicionales), ` | Asigna o pasa ` formato(adicionales) ` al nombre ` ingresos_adicionales `. |
| 222 | ` gastos_operativos=formato(gastos), ` | Asigna o pasa ` formato(gastos) ` al nombre ` gastos_operativos `. |
| 223 | ` resultado_parcial=formato(ventas + adicionales - gastos), ` | Asigna o pasa ` formato(ventas + adicionales - gastos) ` al nombre ` resultado_parcial `. |
| 224 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 226 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` balance_economico_lote_v2 `. |
| 227 | ` def balance_economico_lote_v2( ` | Define la función ` balance_economico_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 228 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 229 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 230 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 231 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 232 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 233 | ` ) -> BalanceEconomicoLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 235 | ` # =========================================== ` | Comentario o separador visual del código. |
| 236 | ` # 1. AUTORIZACION Y VALIDACIONES ` | Comentario que describe ` 1. AUTORIZACION Y VALIDACIONES `. |
| 237 | ` # =========================================== ` | Comentario o separador visual del código. |
| 239 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 241 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 242 | ` pk_lote = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk_lote `. |
| 243 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 244 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 245 | ` "Identificador de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 244. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 248 | ` if pk_lote <= 0: ` | Ejecuta esta rama si se cumple ` pk_lote <= 0 `. |
| 249 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 250 | ` "Identificador de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 249. |
| 253 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=pk_lote).first ` a ` lote `. |
| 254 | ` pk=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` pk `. |
| 255 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 257 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 258 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 259 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 258. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 258. |
| 262 | ` if ( ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin or fecha_fin > timezone.localdate() `. |
| 263 | ` fecha_inicio > fecha_fin ` | Aporta un valor o parte de la instrucción iniciada en la línea 262. |
| 264 | ` or fecha_fin > timezone.localdate() ` | Invoca ` timezone.localdate ` con los argumentos indicados. |
| 265 | ` ): ` | Delimita la estructura de la instrucción de la línea 262. |
| 266 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 267 | ` "Intervalo de fechas inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 268 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 270 | ` # =========================================== ` | Comentario o separador visual del código. |
| 271 | ` # 2. VENTAS INDIVIDUALES ` | Comentario que describe ` 2. VENTAS INDIVIDUALES `. |
| 272 | ` # =========================================== ` | Comentario o separador visual del código. |
| 274 | ` detalles = list( ` | Asigna el resultado de ` list ` a ` detalles `. |
| 275 | ` detalles_confirmados_del_lote( ` | Invoca ` detalles_confirmados_del_lote ` con los argumentos indicados. |
| 276 | ` pk_lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 274. |
| 277 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 278 | ` ) ` | Delimita la estructura de la instrucción de la línea 274. |
| 280 | ` detalles_periodo = [ ` | Asigna ` [detalle for detalle in detalles if fecha_inicio <= timezone.localtime(detalle.venta.fecha).date() <= fecha_fin] ` a ` detalles_periodo `. |
| 281 | ` detalle ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 282 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 283 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 284 | ` fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 285 | ` <= timezone.localtime( ` | Invoca ` timezone.localtime ` con los argumentos indicados. |
| 286 | ` detalle.venta.fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 287 | ` ).date() ` | Invoca ` .date ` con los argumentos indicados. |
| 288 | ` <= fecha_fin ` | Aporta un valor o parte de la instrucción iniciada en la línea 280. |
| 289 | ` ) ` | Delimita la estructura de la instrucción de la línea 280. |
| 290 | ` ] ` | Delimita la estructura de la instrucción de la línea 280. |
| 292 | ` ids_detalles = [ ` | Asigna ` [detalle.pk for detalle in detalles] ` a ` ids_detalles `. |
| 293 | ` detalle.pk ` | Aporta un valor o parte de la instrucción iniciada en la línea 292. |
| 294 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 295 | ` ] ` | Delimita la estructura de la instrucción de la línea 292. |
| 297 | ` ventas_ind = sum( ` | Asigna el resultado de ` sum ` a ` ventas_ind `. |
| 298 | ` ( ` | Delimita la estructura de la instrucción de la línea 297. |
| 299 | ` detalle.precio_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 300 | ` for detalle in detalles_periodo ` | Recorre los elementos según ` detalle in detalles_periodo `. |
| 301 | ` ), ` | Delimita la estructura de la instrucción de la línea 297. |
| 302 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 303 | ` ) ` | Delimita la estructura de la instrucción de la línea 297. |
| 305 | ` historico_ind = sum( ` | Asigna el resultado de ` sum ` a ` historico_ind `. |
| 306 | ` ( ` | Delimita la estructura de la instrucción de la línea 305. |
| 307 | ` detalle.precio_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 305. |
| 308 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 309 | ` ), ` | Delimita la estructura de la instrucción de la línea 305. |
| 310 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 305. |
| 311 | ` ) ` | Delimita la estructura de la instrucción de la línea 305. |
| 313 | ` # Cobros de ventas individuales ` | Comentario que describe ` Cobros de ventas individuales `. |
| 314 | ` # correspondientes al periodo. ` | Comentario que describe ` correspondientes al periodo. `. |
| 316 | ` cobros_ind = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_ind `. |
| 317 | ` CobroDetalleVenta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 318 | ` detalle_venta_id__in=ids_detalles, ` | Asigna o pasa ` ids_detalles ` al nombre ` detalle_venta_id__in `. |
| 319 | ` fecha_cobro__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha_cobro__range `. |
| 320 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 321 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 322 | ` ), ` | Delimita la estructura de la instrucción de la línea 316. |
| 323 | ` ), ` | Delimita la estructura de la instrucción de la línea 316. |
| 324 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 325 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 327 | ` # Cobros historicos de las ventas ` | Comentario que describe ` Cobros historicos de las ventas `. |
| 328 | ` # individuales del lote. ` | Comentario que describe ` individuales del lote. `. |
| 330 | ` cobros_ind_total = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_ind_total `. |
| 331 | ` CobroDetalleVenta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 332 | ` detalle_venta_id__in=ids_detalles, ` | Asigna o pasa ` ids_detalles ` al nombre ` detalle_venta_id__in `. |
| 333 | ` ), ` | Delimita la estructura de la instrucción de la línea 330. |
| 334 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 330. |
| 335 | ` ) ` | Delimita la estructura de la instrucción de la línea 330. |
| 337 | ` # =========================================== ` | Comentario o separador visual del código. |
| 338 | ` # 3. VENTAS COLECTIVAS CONFIRMADAS ` | Comentario que describe ` 3. VENTAS COLECTIVAS CONFIRMADAS `. |
| 339 | ` # =========================================== ` | Comentario o separador visual del código. |
| 341 | ` movimientos = list( ` | Asigna el resultado de ` list ` a ` movimientos `. |
| 342 | ` MovimientoCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 343 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 344 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 345 | ` venta__estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` venta__estado `. |
| 346 | ` ).select_related( ` | Incluye relaciones en la misma consulta. |
| 347 | ` "venta" ` | Aporta un valor o parte de la instrucción iniciada en la línea 341. |
| 348 | ` ) ` | Delimita la estructura de la instrucción de la línea 341. |
| 349 | ` ) ` | Delimita la estructura de la instrucción de la línea 341. |
| 351 | ` ids_individuales = { ` | Asigna ` {detalle.venta_id for detalle in detalles} ` a ` ids_individuales `. |
| 352 | ` detalle.venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 351. |
| 353 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 354 | ` } ` | Delimita la estructura de la instrucción de la línea 351. |
| 356 | ` # CORRECCION PYLANCE: ` | Comentario que describe ` CORRECCION PYLANCE: `. |
| 357 | ` # Comprobar venta_id antes de utilizarlo. ` | Comentario que describe ` Comprobar venta_id antes de utilizarlo. `. |
| 359 | ` ids_colectivas = [ ` | Asigna ` [obtener_id_venta_colectiva(movimiento) for movimiento in movimientos] ` a ` ids_colectivas `. |
| 360 | ` obtener_id_venta_colectiva( ` | Invoca ` obtener_id_venta_colectiva ` con los argumentos indicados. |
| 361 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 359. |
| 362 | ` ) ` | Delimita la estructura de la instrucción de la línea 359. |
| 363 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 364 | ` ] ` | Delimita la estructura de la instrucción de la línea 359. |
| 366 | ` # Evitar que una misma venta colectiva ` | Comentario que describe ` Evitar que una misma venta colectiva `. |
| 367 | ` # se cuente mas de una vez. ` | Comentario que describe ` se cuente mas de una vez. `. |
| 369 | ` if len(ids_colectivas) != len( ` | Ejecuta esta rama si se cumple ` len(ids_colectivas) != len(set(ids_colectivas)) `. |
| 370 | ` set(ids_colectivas) ` | Invoca ` set ` con los argumentos indicados. |
| 371 | ` ): ` | Delimita la estructura de la instrucción de la línea 369. |
| 372 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 373 | ` "Existen múltiples movimientos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 372. |
| 374 | ` "para una misma venta colectiva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 372. |
| 375 | ` ) ` | Delimita la estructura de la instrucción de la línea 372. |
| 377 | ` # Evitar doble conteo entre ventas ` | Comentario que describe ` Evitar doble conteo entre ventas `. |
| 378 | ` # individuales y colectivas. ` | Comentario que describe ` individuales y colectivas. `. |
| 380 | ` if ids_individuales.intersection( ` | Ejecuta esta rama si se cumple el resultado de ` ids_individuales.intersection `. |
| 381 | ` ids_colectivas ` | Aporta un valor o parte de la instrucción iniciada en la línea 380. |
| 382 | ` ): ` | Delimita la estructura de la instrucción de la línea 380. |
| 383 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 384 | ` "Una venta aparece como individual " ` | Aporta un valor o parte de la instrucción iniciada en la línea 383. |
| 385 | ` "y colectiva al mismo tiempo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 383. |
| 386 | ` ) ` | Delimita la estructura de la instrucción de la línea 383. |
| 388 | ` movimientos_periodo = [ ` | Asigna ` [movimiento for movimiento in movimientos if fecha_inicio <= movimiento.fecha <= fecha_fin] ` a ` movimientos_periodo `. |
| 389 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 390 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 391 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 392 | ` fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 393 | ` <= movimiento.fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 394 | ` <= fecha_fin ` | Aporta un valor o parte de la instrucción iniciada en la línea 388. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 388. |
| 396 | ` ] ` | Delimita la estructura de la instrucción de la línea 388. |
| 398 | ` # CORRECCION PYLANCE: ` | Comentario que describe ` CORRECCION PYLANCE: `. |
| 399 | ` # No acceder directamente a ` | Comentario que describe ` No acceder directamente a `. |
| 400 | ` # movimiento.venta.total sin validar. ` | Comentario que describe ` movimiento.venta.total sin validar. `. |
| 402 | ` ventas_cabezas = sum( ` | Asigna el resultado de ` sum ` a ` ventas_cabezas `. |
| 403 | ` ( ` | Delimita la estructura de la instrucción de la línea 402. |
| 404 | ` obtener_total_venta_colectiva( ` | Invoca ` obtener_total_venta_colectiva ` con los argumentos indicados. |
| 405 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 406 | ` ) ` | Delimita la estructura de la instrucción de la línea 402. |
| 407 | ` for movimiento in movimientos_periodo ` | Recorre los elementos según ` movimiento in movimientos_periodo `. |
| 408 | ` ), ` | Delimita la estructura de la instrucción de la línea 402. |
| 409 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 402. |
| 410 | ` ) ` | Delimita la estructura de la instrucción de la línea 402. |
| 412 | ` historico_cabezas = sum( ` | Asigna el resultado de ` sum ` a ` historico_cabezas `. |
| 413 | ` ( ` | Delimita la estructura de la instrucción de la línea 412. |
| 414 | ` obtener_total_venta_colectiva( ` | Invoca ` obtener_total_venta_colectiva ` con los argumentos indicados. |
| 415 | ` movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 412. |
| 416 | ` ) ` | Delimita la estructura de la instrucción de la línea 412. |
| 417 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 418 | ` ), ` | Delimita la estructura de la instrucción de la línea 412. |
| 419 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 412. |
| 420 | ` ) ` | Delimita la estructura de la instrucción de la línea 412. |
| 422 | ` # Cobros colectivos del periodo. ` | Comentario que describe ` Cobros colectivos del periodo. `. |
| 424 | ` cobros_cabezas = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_cabezas `. |
| 425 | ` CobroVentaCabezas.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 426 | ` venta_id__in=ids_colectivas, ` | Asigna o pasa ` ids_colectivas ` al nombre ` venta_id__in `. |
| 427 | ` fecha__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha__range `. |
| 428 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 424. |
| 429 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 424. |
| 430 | ` ), ` | Delimita la estructura de la instrucción de la línea 424. |
| 431 | ` ), ` | Delimita la estructura de la instrucción de la línea 424. |
| 432 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 424. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 424. |
| 435 | ` # Cobros colectivos historicos. ` | Comentario que describe ` Cobros colectivos historicos. `. |
| 437 | ` cobros_cabezas_total = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` cobros_cabezas_total `. |
| 438 | ` CobroVentaCabezas.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 439 | ` venta_id__in=ids_colectivas, ` | Asigna o pasa ` ids_colectivas ` al nombre ` venta_id__in `. |
| 440 | ` ), ` | Delimita la estructura de la instrucción de la línea 437. |
| 441 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 437. |
| 442 | ` ) ` | Delimita la estructura de la instrucción de la línea 437. |
| 444 | ` # =========================================== ` | Comentario o separador visual del código. |
| 445 | ` # 4. INGRESOS Y SALDOS ` | Comentario que describe ` 4. INGRESOS Y SALDOS `. |
| 446 | ` # =========================================== ` | Comentario o separador visual del código. |
| 448 | ` ventas = ( ` | Asigna ` ventas_ind + ventas_cabezas ` a ` ventas `. |
| 449 | ` ventas_ind ` | Aporta un valor o parte de la instrucción iniciada en la línea 448. |
| 450 | ` + ventas_cabezas ` | Continúa la expresión con ` + ventas_cabezas `. |
| 451 | ` ) ` | Delimita la estructura de la instrucción de la línea 448. |
| 453 | ` cobros = ( ` | Asigna ` cobros_ind + cobros_cabezas ` a ` cobros `. |
| 454 | ` cobros_ind ` | Aporta un valor o parte de la instrucción iniciada en la línea 453. |
| 455 | ` + cobros_cabezas ` | Continúa la expresión con ` + cobros_cabezas `. |
| 456 | ` ) ` | Delimita la estructura de la instrucción de la línea 453. |
| 458 | ` pendiente = ( ` | Asigna ` historico_ind + historico_cabezas - cobros_ind_total - cobros_cabezas_total ` a ` pendiente `. |
| 459 | ` historico_ind ` | Aporta un valor o parte de la instrucción iniciada en la línea 458. |
| 460 | ` + historico_cabezas ` | Continúa la expresión con ` + historico_cabezas `. |
| 461 | ` - cobros_ind_total ` | Aporta un valor o parte de la instrucción iniciada en la línea 458. |
| 462 | ` - cobros_cabezas_total ` | Aporta un valor o parte de la instrucción iniciada en la línea 458. |
| 463 | ` ) ` | Delimita la estructura de la instrucción de la línea 458. |
| 465 | ` vendidos_cabezas = sum( ` | Asigna el resultado de ` sum ` a ` vendidos_cabezas `. |
| 466 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 465. |
| 467 | ` for movimiento in movimientos_periodo ` | Recorre los elementos según ` movimiento in movimientos_periodo `. |
| 468 | ` ) ` | Delimita la estructura de la instrucción de la línea 465. |
| 470 | ` vendidos = ( ` | Asigna ` len(detalles_periodo) + vendidos_cabezas ` a ` vendidos `. |
| 471 | ` len(detalles_periodo) ` | Invoca ` len ` con los argumentos indicados. |
| 472 | ` + vendidos_cabezas ` | Continúa la expresión con ` + vendidos_cabezas `. |
| 473 | ` ) ` | Delimita la estructura de la instrucción de la línea 470. |
| 475 | ` # =========================================== ` | Comentario o separador visual del código. |
| 476 | ` # 5. COMPRAS COLECTIVAS ` | Comentario que describe ` 5. COMPRAS COLECTIVAS `. |
| 477 | ` # =========================================== ` | Comentario o separador visual del código. |
| 479 | ` compras = list( ` | Asigna el resultado de ` list ` a ` compras `. |
| 480 | ` CompraCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 481 | ` lote_id=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 482 | ` ) ` | Delimita la estructura de la instrucción de la línea 479. |
| 483 | ` ) ` | Delimita la estructura de la instrucción de la línea 479. |
| 485 | ` compras_periodo = [ ` | Asigna ` [compra for compra in compras if fecha_inicio <= compra.fecha_compra <= fecha_fin] ` a ` compras_periodo `. |
| 486 | ` compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 485. |
| 487 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 488 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 489 | ` fecha_inicio ` | Aporta un valor o parte de la instrucción iniciada en la línea 485. |
| 490 | ` <= compra.fecha_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 485. |
| 491 | ` <= fecha_fin ` | Aporta un valor o parte de la instrucción iniciada en la línea 485. |
| 492 | ` ) ` | Delimita la estructura de la instrucción de la línea 485. |
| 493 | ` ] ` | Delimita la estructura de la instrucción de la línea 485. |
| 495 | ` suma_compras_periodo = sum( ` | Asigna el resultado de ` sum ` a ` suma_compras_periodo `. |
| 496 | ` ( ` | Delimita la estructura de la instrucción de la línea 495. |
| 497 | ` compra.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 495. |
| 498 | ` for compra in compras_periodo ` | Recorre los elementos según ` compra in compras_periodo `. |
| 499 | ` ), ` | Delimita la estructura de la instrucción de la línea 495. |
| 500 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 495. |
| 501 | ` ) ` | Delimita la estructura de la instrucción de la línea 495. |
| 503 | ` compras_iniciales = sum( ` | Asigna el resultado de ` sum ` a ` compras_iniciales `. |
| 504 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 503. |
| 505 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 506 | ` if compra.tipo == "INICIAL" ` | Decide si ejecuta la rama según ` compra.tipo == "INICIAL" `. |
| 507 | ` ) ` | Delimita la estructura de la instrucción de la línea 503. |
| 509 | ` compras_adicionales = sum( ` | Asigna el resultado de ` sum ` a ` compras_adicionales `. |
| 510 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 509. |
| 511 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 512 | ` if compra.tipo == "ADICIONAL" ` | Decide si ejecuta la rama según ` compra.tipo == "ADICIONAL" `. |
| 513 | ` ) ` | Delimita la estructura de la instrucción de la línea 509. |
| 515 | ` cantidad_comprada = sum( ` | Asigna el resultado de ` sum ` a ` cantidad_comprada `. |
| 516 | ` compra.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 515. |
| 517 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 518 | ` ) ` | Delimita la estructura de la instrucción de la línea 515. |
| 520 | ` valor_comprado = sum( ` | Asigna el resultado de ` sum ` a ` valor_comprado `. |
| 521 | ` ( ` | Delimita la estructura de la instrucción de la línea 520. |
| 522 | ` compra.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 520. |
| 523 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 524 | ` ), ` | Delimita la estructura de la instrucción de la línea 520. |
| 525 | ` CERO, ` | Aporta un valor o parte de la instrucción iniciada en la línea 520. |
| 526 | ` ) ` | Delimita la estructura de la instrucción de la línea 520. |
| 528 | ` # =========================================== ` | Comentario o separador visual del código. |
| 529 | ` # 6. GASTOS OPERATIVOS ` | Comentario que describe ` 6. GASTOS OPERATIVOS `. |
| 530 | ` # =========================================== ` | Comentario o separador visual del código. |
| 532 | ` desglose = calcular_costos_lote( ` | Asigna el resultado de ` calcular_costos_lote ` a ` desglose `. |
| 533 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 534 | ` fecha_inicio=fecha_inicio, ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha_inicio `. |
| 535 | ` fecha_fin=fecha_fin, ` | Asigna o pasa ` fecha_fin ` al nombre ` fecha_fin `. |
| 536 | ` ) ` | Delimita la estructura de la instrucción de la línea 532. |
| 538 | ` # CORRECCION PYLANCE: ` | Comentario que describe ` CORRECCION PYLANCE: `. |
| 539 | ` # Obtener los identificadores mediante ` | Comentario que describe ` Obtener los identificadores mediante `. |
| 540 | ` # un acceso compatible con Django. ` | Comentario que describe ` un acceso compatible con Django. `. |
| 542 | ` ids_gastos = [] ` | Asigna ` [] ` a ` ids_gastos `. |
| 544 | ` for compra in compras: ` | Recorre ` compras ` y asigna cada elemento a ` compra `. |
| 545 | ` gasto_id = obtener_id_gasto_origen( ` | Asigna el resultado de ` obtener_id_gasto_origen ` a ` gasto_id `. |
| 546 | ` compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 545. |
| 547 | ` ) ` | Delimita la estructura de la instrucción de la línea 545. |
| 549 | ` if gasto_id is not None: ` | Ejecuta esta rama si se cumple ` gasto_id is not None `. |
| 550 | ` ids_gastos.append(gasto_id) ` | Añade el elemento indicado al final de la colección. |
| 552 | ` # Las adquisiciones vinculadas ya ` | Comentario que describe ` Las adquisiciones vinculadas ya `. |
| 553 | ` # representan compras de ganado. ` | Comentario que describe ` representan compras de ganado. `. |
| 554 | ` # Sus gastos asociados no deben ` | Comentario que describe ` Sus gastos asociados no deben `. |
| 555 | ` # contarse otra vez como gasto operativo. ` | Comentario que describe ` contarse otra vez como gasto operativo. `. |
| 557 | ` distribuciones = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones `. |
| 558 | ` DistribucionGasto.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 559 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 560 | ` gasto_id__in=ids_gastos, ` | Asigna o pasa ` ids_gastos ` al nombre ` gasto_id__in `. |
| 561 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 562 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 557. |
| 563 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 557. |
| 564 | ` ), ` | Delimita la estructura de la instrucción de la línea 557. |
| 565 | ` ) ` | Delimita la estructura de la instrucción de la línea 557. |
| 566 | ` ) ` | Delimita la estructura de la instrucción de la línea 557. |
| 568 | ` descontar_directos = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` descontar_directos `. |
| 569 | ` distribuciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 570 | ` ganado__isnull=True, ` | Asigna o pasa ` True ` al nombre ` ganado__isnull `. |
| 571 | ` ), ` | Delimita la estructura de la instrucción de la línea 568. |
| 572 | ` "monto_asignado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 568. |
| 573 | ` ) ` | Delimita la estructura de la instrucción de la línea 568. |
| 575 | ` descontar_animales = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` descontar_animales `. |
| 576 | ` distribuciones.filter( ` | Filtra los resultados con los criterios indicados. |
| 577 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 578 | ` ), ` | Delimita la estructura de la instrucción de la línea 575. |
| 579 | ` "monto_asignado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 575. |
| 580 | ` ) ` | Delimita la estructura de la instrucción de la línea 575. |
| 582 | ` directos = ( ` | Asigna ` desglose.directos - descontar_directos ` a ` directos `. |
| 583 | ` desglose.directos ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 584 | ` - descontar_directos ` | Aporta un valor o parte de la instrucción iniciada en la línea 582. |
| 585 | ` ) ` | Delimita la estructura de la instrucción de la línea 582. |
| 587 | ` por_animal = ( ` | Asigna ` desglose.por_animal - descontar_animales ` a ` por_animal `. |
| 588 | ` desglose.por_animal ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 589 | ` - descontar_animales ` | Aporta un valor o parte de la instrucción iniciada en la línea 587. |
| 590 | ` ) ` | Delimita la estructura de la instrucción de la línea 587. |
| 592 | ` gastos = ( ` | Asigna ` directos + por_animal ` a ` gastos `. |
| 593 | ` directos ` | Aporta un valor o parte de la instrucción iniciada en la línea 592. |
| 594 | ` + por_animal ` | Continúa la expresión con ` + por_animal `. |
| 595 | ` ) ` | Delimita la estructura de la instrucción de la línea 592. |
| 597 | ` if min( ` | Ejecuta esta rama si se cumple ` min(directos, por_animal, gastos) < CERO `. |
| 598 | ` directos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 597. |
| 599 | ` por_animal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 597. |
| 600 | ` gastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 597. |
| 601 | ` ) < CERO: ` | Aporta un valor o parte de la instrucción iniciada en la línea 597. |
| 602 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 603 | ` "Los gastos reclasificados superan " ` | Aporta un valor o parte de la instrucción iniciada en la línea 602. |
| 604 | ` "los gastos operativos calculados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 602. |
| 605 | ` ) ` | Delimita la estructura de la instrucción de la línea 602. |
| 607 | ` # =========================================== ` | Comentario o separador visual del código. |
| 608 | ` # 7. COSTO DE VENTAS INDIVIDUALES ` | Comentario que describe ` 7. COSTO DE VENTAS INDIVIDUALES `. |
| 609 | ` # =========================================== ` | Comentario o separador visual del código. |
| 611 | ` ids_ganados = [ ` | Asigna ` [detalle.ganado_id for detalle in detalles_periodo] ` a ` ids_ganados `. |
| 612 | ` detalle.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 611. |
| 613 | ` for detalle in detalles_periodo ` | Recorre los elementos según ` detalle in detalles_periodo `. |
| 614 | ` ] ` | Delimita la estructura de la instrucción de la línea 611. |
| 616 | ` compras_individuales = dict( ` | Asigna el resultado de ` dict ` a ` compras_individuales `. |
| 617 | ` DetalleCompraGanado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 618 | ` ganado_id__in=ids_ganados, ` | Asigna o pasa ` ids_ganados ` al nombre ` ganado_id__in `. |
| 619 | ` ).values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 620 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 616. |
| 621 | ` "precio_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 616. |
| 622 | ` ) ` | Delimita la estructura de la instrucción de la línea 616. |
| 623 | ` ) ` | Delimita la estructura de la instrucción de la línea 616. |
| 625 | ` costo_individual = CERO ` | Asigna ` CERO ` a ` costo_individual `. |
| 626 | ` sin_costo_individual = 0 ` | Asigna ` 0 ` a ` sin_costo_individual `. |
| 628 | ` for detalle in detalles_periodo: ` | Recorre ` detalles_periodo ` y asigna cada elemento a ` detalle `. |
| 630 | ` costo = compras_individuales.get( ` | Asigna el resultado de ` compras_individuales.get ` a ` costo `. |
| 631 | ` detalle.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 630. |
| 632 | ` ) ` | Delimita la estructura de la instrucción de la línea 630. |
| 634 | ` if costo is None: ` | Ejecuta esta rama si se cumple ` costo is None `. |
| 635 | ` sin_costo_individual += 1 ` | Actualiza ` sin_costo_individual ` usando su valor anterior y ` 1 `. |
| 636 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 637 | ` costo_individual += costo ` | Actualiza ` costo_individual ` usando su valor anterior y ` costo `. |
| 639 | ` # =========================================== ` | Comentario o separador visual del código. |
| 640 | ` # 8. EXISTENCIAS FISICAS COLECTIVAS ` | Comentario que describe ` 8. EXISTENCIAS FISICAS COLECTIVAS `. |
| 641 | ` # =========================================== ` | Comentario o separador visual del código. |
| 643 | ` # El ganado inicial ya forma parte ` | Comentario que describe ` El ganado inicial ya forma parte `. |
| 644 | ` # de lote.cantidad_inicial. ` | Comentario que describe ` de lote.cantidad_inicial. `. |
| 645 | ` # ` | Comentario o separador visual del código. |
| 646 | ` # Las compras INICIALES respaldan ` | Comentario que describe ` Las compras INICIALES respaldan `. |
| 647 | ` # su costo, pero no agregan cabezas. ` | Comentario que describe ` su costo, pero no agregan cabezas. `. |
| 648 | ` # ` | Comentario o separador visual del código. |
| 649 | ` # Las compras ADICIONALES ` | Comentario que describe ` Las compras ADICIONALES `. |
| 650 | ` # incrementan las existencias. ` | Comentario que describe ` incrementan las existencias. `. |
| 652 | ` ventas_historicas_cabezas = sum( ` | Asigna el resultado de ` sum ` a ` ventas_historicas_cabezas `. |
| 653 | ` movimiento.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 652. |
| 654 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 655 | ` ) ` | Delimita la estructura de la instrucción de la línea 652. |
| 657 | ` bajas_historicas_cabezas = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` bajas_historicas_cabezas `. |
| 658 | ` MovimientoCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 659 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 660 | ` tipo="BAJA", ` | Asigna o pasa ` "BAJA" ` al nombre ` tipo `. |
| 661 | ` ), ` | Delimita la estructura de la instrucción de la línea 657. |
| 662 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 657. |
| 663 | ` ) ` | Delimita la estructura de la instrucción de la línea 657. |
| 665 | ` bajas_periodo_cabezas = suma_campo( ` | Asigna el resultado de ` suma_campo ` a ` bajas_periodo_cabezas `. |
| 666 | ` MovimientoCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 667 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 668 | ` tipo="BAJA", ` | Asigna o pasa ` "BAJA" ` al nombre ` tipo `. |
| 669 | ` fecha__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha__range `. |
| 670 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 665. |
| 671 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 665. |
| 672 | ` ), ` | Delimita la estructura de la instrucción de la línea 665. |
| 673 | ` ), ` | Delimita la estructura de la instrucción de la línea 665. |
| 674 | ` "cantidad", ` | Aporta un valor o parte de la instrucción iniciada en la línea 665. |
| 675 | ` ) ` | Delimita la estructura de la instrucción de la línea 665. |
| 677 | ` cabezas_disponibles_historicas = ( ` | Asigna ` lote.cantidad_inicial + compras_adicionales ` a ` cabezas_disponibles_historicas `. |
| 678 | ` lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 677. |
| 679 | ` + compras_adicionales ` | Continúa la expresión con ` + compras_adicionales `. |
| 680 | ` ) ` | Delimita la estructura de la instrucción de la línea 677. |
| 682 | ` cabezas_restantes = ( ` | Asigna ` cabezas_disponibles_historicas - ventas_historicas_cabezas - bajas_historicas_cabezas ` a ` cabezas_restantes `. |
| 683 | ` cabezas_disponibles_historicas ` | Aporta un valor o parte de la instrucción iniciada en la línea 682. |
| 684 | ` - ventas_historicas_cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 682. |
| 685 | ` - bajas_historicas_cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 682. |
| 686 | ` ) ` | Delimita la estructura de la instrucción de la línea 682. |
| 688 | ` if cabezas_restantes < 0: ` | Ejecuta esta rama si se cumple ` cabezas_restantes < 0 `. |
| 689 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 690 | ` "Las ventas y bajas superan las " ` | Aporta un valor o parte de la instrucción iniciada en la línea 689. |
| 691 | ` "existencias físicas del lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 689. |
| 692 | ` "Conciliá el inventario." ` | Aporta un valor o parte de la instrucción iniciada en la línea 689. |
| 693 | ` ) ` | Delimita la estructura de la instrucción de la línea 689. |
| 695 | ` # =========================================== ` | Comentario o separador visual del código. |
| 696 | ` # 9. VALORACION DEL GANADO COLECTIVO ` | Comentario que describe ` 9. VALORACION DEL GANADO COLECTIVO `. |
| 697 | ` # =========================================== ` | Comentario o separador visual del código. |
| 699 | ` costos_iniciales_completos = ( ` | Asigna ` compras_iniciales == lote.cantidad_inicial ` a ` costos_iniciales_completos `. |
| 700 | ` compras_iniciales ` | Aporta un valor o parte de la instrucción iniciada en la línea 699. |
| 701 | ` == lote.cantidad_inicial ` | Aporta un valor o parte de la instrucción iniciada en la línea 699. |
| 702 | ` ) ` | Delimita la estructura de la instrucción de la línea 699. |
| 704 | ` costos_colectivos_validos = ( ` | Asigna ` cantidad_comprada > 0 and costos_iniciales_completos and (cantidad_comprada == compras_iniciales + compras_adicionales) ` a ` costos_colectivos_validos `. |
| 705 | ` cantidad_comprada > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 706 | ` and costos_iniciales_completos ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 707 | ` and cantidad_comprada == ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 708 | ` compras_iniciales ` | Aporta un valor o parte de la instrucción iniciada en la línea 704. |
| 709 | ` + compras_adicionales ` | Continúa la expresión con ` + compras_adicionales `. |
| 710 | ` ) ` | Delimita la estructura de la instrucción de la línea 704. |
| 711 | ` ) ` | Delimita la estructura de la instrucción de la línea 704. |
| 713 | ` costo_unitario = None ` | Asigna ` None ` a ` costo_unitario `. |
| 715 | ` if costos_colectivos_validos: ` | Ejecuta esta rama si se cumple ` costos_colectivos_validos `. |
| 717 | ` # Costo promedio ponderado de ` | Comentario que describe ` Costo promedio ponderado de `. |
| 718 | ` # las adquisiciones registradas. ` | Comentario que describe ` las adquisiciones registradas. `. |
| 720 | ` costo_unitario = ( ` | Asigna ` valor_comprado / Decimal(cantidad_comprada) ` a ` costo_unitario `. |
| 721 | ` valor_comprado ` | Aporta un valor o parte de la instrucción iniciada en la línea 720. |
| 722 | ` / Decimal(cantidad_comprada) ` | Invoca ` Decimal ` con los argumentos indicados. |
| 723 | ` ) ` | Delimita la estructura de la instrucción de la línea 720. |
| 725 | ` if costo_unitario is None: ` | Ejecuta esta rama si se cumple ` costo_unitario is None `. |
| 727 | ` sin_costo_cabezas = ( ` | Asigna ` vendidos_cabezas ` a ` sin_costo_cabezas `. |
| 728 | ` vendidos_cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 727. |
| 729 | ` ) ` | Delimita la estructura de la instrucción de la línea 727. |
| 731 | ` costo_cabezas_vendidas = CERO ` | Asigna ` CERO ` a ` costo_cabezas_vendidas `. |
| 732 | ` costo_bajas = CERO ` | Asigna ` CERO ` a ` costo_bajas `. |
| 733 | ` valor_restante = None ` | Asigna ` None ` a ` valor_restante `. |
| 735 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 737 | ` sin_costo_cabezas = 0 ` | Asigna ` 0 ` a ` sin_costo_cabezas `. |
| 739 | ` costo_cabezas_vendidas = ( ` | Asigna ` costo_unitario * vendidos_cabezas ` a ` costo_cabezas_vendidas `. |
| 740 | ` costo_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 739. |
| 741 | ` * vendidos_cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 739. |
| 742 | ` ) ` | Delimita la estructura de la instrucción de la línea 739. |
| 744 | ` costo_bajas = ( ` | Asigna ` costo_unitario * bajas_periodo_cabezas ` a ` costo_bajas `. |
| 745 | ` costo_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 744. |
| 746 | ` * bajas_periodo_cabezas ` | Aporta un valor o parte de la instrucción iniciada en la línea 744. |
| 747 | ` ) ` | Delimita la estructura de la instrucción de la línea 744. |
| 749 | ` valor_restante = ( ` | Asigna ` costo_unitario * cabezas_restantes ` a ` valor_restante `. |
| 750 | ` costo_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 749. |
| 751 | ` * cabezas_restantes ` | Aporta un valor o parte de la instrucción iniciada en la línea 749. |
| 752 | ` ) ` | Delimita la estructura de la instrucción de la línea 749. |
| 754 | ` # =========================================== ` | Comentario o separador visual del código. |
| 755 | ` # 10. MARGEN ECONOMICO ESTIMADO ` | Comentario que describe ` 10. MARGEN ECONOMICO ESTIMADO `. |
| 756 | ` # =========================================== ` | Comentario o separador visual del código. |
| 758 | ` faltantes = ( ` | Asigna ` sin_costo_individual + sin_costo_cabezas ` a ` faltantes `. |
| 759 | ` sin_costo_individual ` | Aporta un valor o parte de la instrucción iniciada en la línea 758. |
| 760 | ` + sin_costo_cabezas ` | Continúa la expresión con ` + sin_costo_cabezas `. |
| 761 | ` ) ` | Delimita la estructura de la instrucción de la línea 758. |
| 763 | ` costo_compra = ( ` | Asigna ` costo_individual + costo_cabezas_vendidas ` a ` costo_compra `. |
| 764 | ` costo_individual ` | Aporta un valor o parte de la instrucción iniciada en la línea 763. |
| 765 | ` + costo_cabezas_vendidas ` | Continúa la expresión con ` + costo_cabezas_vendidas `. |
| 766 | ` ) ` | Delimita la estructura de la instrucción de la línea 763. |
| 768 | ` margen = None ` | Asigna ` None ` a ` margen `. |
| 770 | ` # Mantener la correccion financiera ` | Comentario que describe ` Mantener la correccion financiera `. |
| 771 | ` # aprobada en el PASO 69. ` | Comentario que describe ` aprobada en el PASO 69. `. |
| 772 | ` # ` | Comentario o separador visual del código. |
| 773 | ` # No se debe presentar una ganancia ` | Comentario que describe ` No se debe presentar una ganancia `. |
| 774 | ` # calculada cuando faltan costos ` | Comentario que describe ` calculada cuando faltan costos `. |
| 775 | ` # iniciales del ganado. ` | Comentario que describe ` iniciales del ganado. `. |
| 777 | ` costo_inicial_pendiente = ( ` | Asigna ` lote.cantidad_inicial > 0 and (not costos_iniciales_completos) ` a ` costo_inicial_pendiente `. |
| 778 | ` lote.cantidad_inicial > 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 777. |
| 779 | ` and not costos_iniciales_completos ` | Aporta un valor o parte de la instrucción iniciada en la línea 777. |
| 780 | ` ) ` | Delimita la estructura de la instrucción de la línea 777. |
| 782 | ` costos_ventas_completos = ( ` | Asigna ` faltantes == 0 ` a ` costos_ventas_completos `. |
| 783 | ` faltantes == 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 782. |
| 784 | ` ) ` | Delimita la estructura de la instrucción de la línea 782. |
| 786 | ` costos_bajas_completos = ( ` | Asigna ` costo_unitario is not None or bajas_periodo_cabezas == 0 ` a ` costos_bajas_completos `. |
| 787 | ` costo_unitario is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 786. |
| 788 | ` or bajas_periodo_cabezas == 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 786. |
| 789 | ` ) ` | Delimita la estructura de la instrucción de la línea 786. |
| 791 | ` if ( ` | Ejecuta esta rama si se cumple ` costos_ventas_completos and costos_bajas_completos and (not costo_inicial_pendiente) `. |
| 792 | ` costos_ventas_completos ` | Aporta un valor o parte de la instrucción iniciada en la línea 791. |
| 793 | ` and costos_bajas_completos ` | Aporta un valor o parte de la instrucción iniciada en la línea 791. |
| 794 | ` and not costo_inicial_pendiente ` | Aporta un valor o parte de la instrucción iniciada en la línea 791. |
| 795 | ` ): ` | Delimita la estructura de la instrucción de la línea 791. |
| 797 | ` margen = ( ` | Asigna ` ventas - costo_compra - costo_bajas - gastos ` a ` margen `. |
| 798 | ` ventas ` | Aporta un valor o parte de la instrucción iniciada en la línea 797. |
| 799 | ` - costo_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 797. |
| 800 | ` - costo_bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 797. |
| 801 | ` - gastos ` | Aporta un valor o parte de la instrucción iniciada en la línea 797. |
| 802 | ` ) ` | Delimita la estructura de la instrucción de la línea 797. |
| 804 | ` # =========================================== ` | Comentario o separador visual del código. |
| 805 | ` # 11. RESPUESTA GRAPHQL ` | Comentario que describe ` 11. RESPUESTA GRAPHQL `. |
| 806 | ` # =========================================== ` | Comentario o separador visual del código. |
| 808 | ` return BalanceEconomicoLoteV2( ` | Devuelve el resultado de ` BalanceEconomicoLoteV2 ` al llamador. |
| 810 | ` gastos_directos_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_directos_periodo `. |
| 811 | ` directos ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 812 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 814 | ` gastos_animales_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_animales_periodo `. |
| 815 | ` por_animal ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 816 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 818 | ` ventas_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` ventas_periodo `. |
| 819 | ` ventas ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 820 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 822 | ` cobros_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` cobros_periodo `. |
| 823 | ` cobros ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 824 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 826 | ` gastos_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` gastos_periodo `. |
| 827 | ` gastos ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 828 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 830 | ` # Indicador parcial historico: ` | Comentario que describe ` Indicador parcial historico: `. |
| 831 | ` # cobros menos egresos registrados. ` | Comentario que describe ` cobros menos egresos registrados. `. |
| 832 | ` # ` | Comentario o separador visual del código. |
| 833 | ` # No equivale a utilidad neta ` | Comentario que describe ` No equivale a utilidad neta `. |
| 834 | ` # ni a flujo de caja auditado. ` | Comentario que describe ` ni a flujo de caja auditado. `. |
| 836 | ` flujo_operativo_parcial=formato( ` | Asigna o pasa ` formato( ` al nombre ` flujo_operativo_parcial `. |
| 837 | ` cobros - desglose.total ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 838 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 840 | ` saldo_pendiente_actual=formato( ` | Asigna o pasa ` formato( ` al nombre ` saldo_pendiente_actual `. |
| 841 | ` pendiente ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 842 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 844 | ` animales_vendidos_periodo=vendidos, ` | Asigna o pasa ` vendidos ` al nombre ` animales_vendidos_periodo `. |
| 846 | ` costo_compra_vendidos=formato( ` | Asigna o pasa ` formato( ` al nombre ` costo_compra_vendidos `. |
| 847 | ` costo_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 848 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 850 | ` animales_sin_costo_compra=faltantes, ` | Asigna o pasa ` faltantes ` al nombre ` animales_sin_costo_compra `. |
| 852 | ` margen_estimado_periodo=( ` | Asigna o pasa ` ( ` al nombre ` margen_estimado_periodo `. |
| 853 | ` formato(margen) ` | Invoca ` formato ` con los argumentos indicados. |
| 854 | ` if margen is not None ` | Decide si ejecuta la rama según ` margen is not None `. |
| 855 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 856 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 858 | ` compras_colectivas_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` compras_colectivas_periodo `. |
| 859 | ` suma_compras_periodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 860 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 862 | ` costo_bajas_periodo=formato( ` | Asigna o pasa ` formato( ` al nombre ` costo_bajas_periodo `. |
| 863 | ` costo_bajas ` | Aporta un valor o parte de la instrucción iniciada en la línea 808. |
| 864 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 866 | ` valor_inventario_colectivo_actual=( ` | Asigna o pasa ` ( ` al nombre ` valor_inventario_colectivo_actual `. |
| 867 | ` formato(valor_restante) ` | Invoca ` formato ` con los argumentos indicados. |
| 868 | ` if valor_restante is not None ` | Decide si ejecuta la rama según ` valor_restante is not None `. |
| 869 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 870 | ` ), ` | Delimita la estructura de la instrucción de la línea 808. |
| 871 | ` ) ` | Delimita la estructura de la instrucción de la línea 808. |
