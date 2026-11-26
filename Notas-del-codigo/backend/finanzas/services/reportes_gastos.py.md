# backend/finanzas/services/reportes_gastos.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/finanzas/services/reportes_gastos.py)

161 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from calendar import monthrange ` | Importa ` monthrange ` desde ` calendar `. |
| 3 | ` from dataclasses import dataclass ` | Importa ` dataclass ` desde ` dataclasses `. |
| 4 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 5 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db.models import Count, Sum ` | Importa ` Count, Sum ` desde ` django.db.models `. |
| 10 | ` from finanzas.modelos_gastos import ( ` | Importa ` GastoOperativo, DistribucionGasto ` desde ` finanzas.modelos_gastos `. |
| 11 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 16 | ` # ========================================== ` | Comentario o separador visual del código. |
| 17 | ` # ESTRUCTURAS DEL REPORTE ` | Comentario que describe ` ESTRUCTURAS DEL REPORTE `. |
| 18 | ` # ========================================== ` | Comentario o separador visual del código. |
| 20 | ` @dataclass(frozen=True) ` | Aplica ` dataclass(frozen=True) ` como decorador a ` ResumenCategoria `. |
| 21 | ` class ResumenCategoria: ` | Define la clase ` ResumenCategoria `. |
| 22 | ` categoria_id: int ` | Declara el tipo ` int ` para ` categoria_id `. |
| 23 | ` categoria_nombre: str ` | Declara el tipo ` str ` para ` categoria_nombre `. |
| 24 | ` cantidad_gastos: int ` | Declara el tipo ` int ` para ` cantidad_gastos `. |
| 25 | ` monto_total: Decimal ` | Declara el tipo ` Decimal ` para ` monto_total `. |
| 28 | ` @dataclass(frozen=True) ` | Aplica ` dataclass(frozen=True) ` como decorador a ` ResumenGastosMensual `. |
| 29 | ` class ResumenGastosMensual: ` | Define la clase ` ResumenGastosMensual `. |
| 30 | ` anio: int ` | Declara el tipo ` int ` para ` anio `. |
| 31 | ` mes: int ` | Declara el tipo ` int ` para ` mes `. |
| 32 | ` cantidad_gastos: int ` | Declara el tipo ` int ` para ` cantidad_gastos `. |
| 33 | ` monto_total: Decimal ` | Declara el tipo ` Decimal ` para ` monto_total `. |
| 34 | ` monto_asignado: Decimal ` | Declara el tipo ` Decimal ` para ` monto_asignado `. |
| 35 | ` monto_sin_asignar: Decimal ` | Declara el tipo ` Decimal ` para ` monto_sin_asignar `. |
| 36 | ` categorias: list[ResumenCategoria] ` | Declara el tipo ` list[ResumenCategoria] ` para ` categorias `. |
| 39 | ` # ========================================== ` | Comentario o separador visual del código. |
| 40 | ` # VALIDAR PERÍODO ` | Comentario que describe ` VALIDAR PERÍODO `. |
| 41 | ` # ========================================== ` | Comentario o separador visual del código. |
| 43 | ` def validar_periodo( ` | Define la función ` validar_periodo ` con los parámetros ` anio, mes `. |
| 44 | ` anio: int, ` | Especifica el valor o tipo de ` anio ` mediante ` int `. |
| 45 | ` mes: int, ` | Especifica el valor o tipo de ` mes ` mediante ` int `. |
| 46 | ` ) -> tuple[date, date]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 48 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(anio, bool) or not isinstance(anio, int) or anio < 1 or (anio > 9999) `. |
| 49 | ` isinstance(anio, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 50 | ` or not isinstance(anio, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 51 | ` or anio < 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 52 | ` or anio > 9999 ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 53 | ` ): ` | Delimita la estructura de la instrucción de la línea 48. |
| 54 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 55 | ` "El año indicado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 58 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(mes, bool) or not isinstance(mes, int) or mes < 1 or (mes > 12) `. |
| 59 | ` isinstance(mes, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 60 | ` or not isinstance(mes, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 61 | ` or mes < 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 62 | ` or mes > 12 ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 63 | ` ): ` | Delimita la estructura de la instrucción de la línea 58. |
| 64 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 65 | ` "El mes debe estar entre 1 y 12." ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` ultimo_dia = monthrange(anio, mes)[1] ` | Asigna ` monthrange(anio, mes)[1] ` a ` ultimo_dia `. |
| 70 | ` inicio = date(anio, mes, 1) ` | Asigna ` date(anio, mes, 1) ` a ` inicio `. |
| 71 | ` fin = date(anio, mes, ultimo_dia) ` | Asigna ` date(anio, mes, ultimo_dia) ` a ` fin `. |
| 73 | ` return inicio, fin ` | Devuelve ` (inicio, fin) ` al llamador. |
| 76 | ` # ========================================== ` | Comentario o separador visual del código. |
| 77 | ` # CALCULAR REPORTE MENSUAL ` | Comentario que describe ` CALCULAR REPORTE MENSUAL `. |
| 78 | ` # ========================================== ` | Comentario o separador visual del código. |
| 80 | ` def obtener_resumen_gastos_mensual( ` | Define la función ` obtener_resumen_gastos_mensual ` con los parámetros ` anio, mes `. |
| 81 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` anio: int, ` | Especifica el valor o tipo de ` anio ` mediante ` int `. |
| 83 | ` mes: int, ` | Especifica el valor o tipo de ` mes ` mediante ` int `. |
| 84 | ` ) -> ResumenGastosMensual: ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 86 | ` fecha_inicio, fecha_fin = validar_periodo( ` | Asigna el resultado de ` validar_periodo ` a ` (fecha_inicio, fecha_fin) `. |
| 87 | ` anio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` mes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 91 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 92 | ` # GASTOS DEL MES ` | Comentario que describe ` GASTOS DEL MES `. |
| 93 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 95 | ` gastos = GastoOperativo.objects.filter( ` | Asigna el resultado de ` GastoOperativo.objects.filter ` a ` gastos `. |
| 96 | ` fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` fecha_gasto__range `. |
| 97 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 102 | ` resumen_gastos = gastos.aggregate( ` | Asigna el resultado de ` gastos.aggregate ` a ` resumen_gastos `. |
| 103 | ` cantidad=Count("id"), ` | Asigna o pasa ` Count("id") ` al nombre ` cantidad `. |
| 104 | ` total=Sum("monto"), ` | Asigna o pasa ` Sum("monto") ` al nombre ` total `. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 107 | ` cantidad_gastos = ( ` | Asigna ` resumen_gastos['cantidad'] or 0 ` a ` cantidad_gastos `. |
| 108 | ` resumen_gastos["cantidad"] or 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 111 | ` monto_total = ( ` | Asigna ` resumen_gastos['total'] or Decimal('0.00') ` a ` monto_total `. |
| 112 | ` resumen_gastos["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 116 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 117 | ` # DINERO DISTRIBUIDO ` | Comentario que describe ` DINERO DISTRIBUIDO `. |
| 118 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 119 | ` # Consultamos las distribuciones aparte ` | Comentario que describe ` Consultamos las distribuciones aparte `. |
| 120 | ` # para no multiplicar el monto original ` | Comentario que describe ` para no multiplicar el monto original `. |
| 121 | ` # de los gastos mediante joins. ` | Comentario que describe ` de los gastos mediante joins. `. |
| 122 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 124 | ` distribuciones = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter ` a ` distribuciones `. |
| 125 | ` DistribucionGasto.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 126 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 127 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 128 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 133 | ` resultado_distribuciones = ( ` | Asigna el resultado de ` distribuciones.aggregate ` a ` resultado_distribuciones `. |
| 134 | ` distribuciones.aggregate( ` | Calcula un resumen agregado de los registros. |
| 135 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 136 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 139 | ` monto_asignado = ( ` | Asigna ` resultado_distribuciones['total'] or Decimal('0.00') ` a ` monto_asignado `. |
| 140 | ` resultado_distribuciones["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 141 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 142 | ` ) ` | Delimita la estructura de la instrucción de la línea 139. |
| 144 | ` monto_sin_asignar = ( ` | Asigna ` monto_total - monto_asignado ` a ` monto_sin_asignar `. |
| 145 | ` monto_total - monto_asignado ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 148 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 149 | ` # GASTOS POR CATEGORÍA ` | Comentario que describe ` GASTOS POR CATEGORÍA `. |
| 150 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 152 | ` agrupados = ( ` | Asigna el resultado de ` gastos.order_by().values('categoria_id', 'categoria__nombre').annotate(cantidad=Count('id'), total=Sum('monto')).order_by ` a ` agrupados `. |
| 153 | ` gastos ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` .order_by() ` | Ordena la consulta por los campos indicados. |
| 155 | ` .values( ` | Invoca ` .values ` con los argumentos indicados. |
| 156 | ` "categoria_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 157 | ` "categoria__nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 159 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 160 | ` cantidad=Count("id"), ` | Asigna o pasa ` Count("id") ` al nombre ` cantidad `. |
| 161 | ` total=Sum("monto"), ` | Asigna o pasa ` Sum("monto") ` al nombre ` total `. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 163 | ` .order_by( ` | Ordena la consulta por los campos indicados. |
| 164 | ` "categoria__nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 165 | ` "categoria_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 166 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 167 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 169 | ` categorias = [ ` | Asigna ` [ResumenCategoria(categoria_id=fila['categoria_id'], categoria_nombre=fila['categoria__nombre'], cantidad_gastos=fila['cantidad'], mon… ` a ` categorias `. |
| 170 | ` ResumenCategoria( ` | Invoca ` ResumenCategoria ` con los argumentos indicados. |
| 171 | ` categoria_id=fila["categoria_id"], ` | Asigna o pasa ` fila["categoria_id"] ` al nombre ` categoria_id `. |
| 172 | ` categoria_nombre=( ` | Asigna o pasa ` ( ` al nombre ` categoria_nombre `. |
| 173 | ` fila["categoria__nombre"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 174 | ` ), ` | Delimita la estructura de la instrucción de la línea 169. |
| 175 | ` cantidad_gastos=fila["cantidad"], ` | Asigna o pasa ` fila["cantidad"] ` al nombre ` cantidad_gastos `. |
| 176 | ` monto_total=( ` | Asigna o pasa ` ( ` al nombre ` monto_total `. |
| 177 | ` fila["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 178 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 179 | ` ), ` | Delimita la estructura de la instrucción de la línea 169. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 181 | ` for fila in agrupados ` | Recorre los elementos según ` fila in agrupados `. |
| 182 | ` ] ` | Delimita la estructura de la instrucción de la línea 169. |
| 184 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 185 | ` # RETORNAR REPORTE ` | Comentario que describe ` RETORNAR REPORTE `. |
| 186 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 188 | ` return ResumenGastosMensual( ` | Devuelve el resultado de ` ResumenGastosMensual ` al llamador. |
| 189 | ` anio=anio, ` | Asigna o pasa ` anio ` al nombre ` anio `. |
| 190 | ` mes=mes, ` | Asigna o pasa ` mes ` al nombre ` mes `. |
| 191 | ` cantidad_gastos=cantidad_gastos, ` | Asigna o pasa ` cantidad_gastos ` al nombre ` cantidad_gastos `. |
| 192 | ` monto_total=monto_total, ` | Asigna o pasa ` monto_total ` al nombre ` monto_total `. |
| 193 | ` monto_asignado=monto_asignado, ` | Asigna o pasa ` monto_asignado ` al nombre ` monto_asignado `. |
| 194 | ` monto_sin_asignar=monto_sin_asignar, ` | Asigna o pasa ` monto_sin_asignar ` al nombre ` monto_sin_asignar `. |
| 195 | ` categorias=categorias, ` | Asigna o pasa ` categorias ` al nombre ` categorias `. |
| 196 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
