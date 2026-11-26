# backend/ganado/reportes_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/reportes_graphql_v2.py)

185 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.db.models import Count, OuterRef, Subquery, Sum ` | Importa ` Count, OuterRef, Subquery, Sum ` desde ` django.db.models `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from ganado.models import ( ` | Importa ` Ganado, Lote, Pesaje, BajaGanado, TratamientoGanado ` desde ` ganado.models `. |
| 14 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` Pesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 17 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 18 | ` TratamientoGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 20 | ` from alimentacion.models import ConsumoAlimento ` | Importa ` ConsumoAlimento ` desde ` alimentacion.models `. |
| 23 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsumoPorAlimentoReporteV2 `. |
| 24 | ` class ConsumoPorAlimentoReporteV2: ` | Define la clase ` ConsumoPorAlimentoReporteV2 `. |
| 25 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 26 | ` cantidad_kg: str ` | Declara el tipo ` str ` para ` cantidad_kg `. |
| 27 | ` movimientos: int ` | Declara el tipo ` int ` para ` movimientos `. |
| 30 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` TratamientoPorTipoReporteV2 `. |
| 31 | ` class TratamientoPorTipoReporteV2: ` | Define la clase ` TratamientoPorTipoReporteV2 `. |
| 32 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 33 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 36 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ReporteOperativoLoteV2 `. |
| 37 | ` class ReporteOperativoLoteV2: ` | Define la clase ` ReporteOperativoLoteV2 `. |
| 38 | ` lote_codigo: str ` | Declara el tipo ` str ` para ` lote_codigo `. |
| 39 | ` lote_nombre: str ` | Declara el tipo ` str ` para ` lote_nombre `. |
| 41 | ` animales_actuales: int ` | Declara el tipo ` int ` para ` animales_actuales `. |
| 42 | ` disponibles: int ` | Declara el tipo ` int ` para ` disponibles `. |
| 43 | ` reservados: int ` | Declara el tipo ` int ` para ` reservados `. |
| 44 | ` no_disponibles: int ` | Declara el tipo ` int ` para ` no_disponibles `. |
| 46 | ` animales_con_peso: int ` | Declara el tipo ` int ` para ` animales_con_peso `. |
| 47 | ` promedio_ultimo_peso_kg: str \| None ` | Declara el tipo ` str \| None ` para ` promedio_ultimo_peso_kg `. |
| 49 | ` consumo_periodo_kg: str ` | Declara el tipo ` str ` para ` consumo_periodo_kg `. |
| 50 | ` movimientos_alimentacion: int ` | Declara el tipo ` int ` para ` movimientos_alimentacion `. |
| 51 | ` bajas_periodo: int ` | Declara el tipo ` int ` para ` bajas_periodo `. |
| 52 | ` tratamientos_periodo: int ` | Declara el tipo ` int ` para ` tratamientos_periodo `. |
| 53 | ` vacunas_periodo: int ` | Declara el tipo ` int ` para ` vacunas_periodo `. |
| 55 | ` consumos_por_alimento: list[ConsumoPorAlimentoReporteV2] ` | Declara el tipo ` list[ConsumoPorAlimentoReporteV2] ` para ` consumos_por_alimento `. |
| 56 | ` tratamientos_por_tipo: list[TratamientoPorTipoReporteV2] ` | Declara el tipo ` list[TratamientoPorTipoReporteV2] ` para ` tratamientos_por_tipo `. |
| 59 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasReportesV2 `. |
| 60 | ` class ConsultasReportesV2: ` | Define la clase ` ConsultasReportesV2 `. |
| 62 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` reporte_operativo_lote_v2 `. |
| 63 | ` def reporte_operativo_lote_v2( ` | Define la función ` reporte_operativo_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 64 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 66 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 67 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 68 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 69 | ` ) -> ReporteOperativoLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 71 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 73 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 74 | ` pk_lote = int(str(lote_id)) ` | Asigna ` int(str(lote_id)) ` a ` pk_lote `. |
| 75 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 76 | ` raise GraphQLError("ID de lote no válido.") ` | Lanza la excepción ` GraphQLError('ID de lote no válido.') `. |
| 78 | ` if pk_lote <= 0: ` | Ejecuta esta rama si se cumple ` pk_lote <= 0 `. |
| 79 | ` raise GraphQLError("ID de lote no válido.") ` | Lanza la excepción ` GraphQLError('ID de lote no válido.') `. |
| 81 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 82 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 83 | ` "La fecha inicial no puede superar la final." ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 86 | ` if fecha_fin > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha_fin > timezone.localdate() `. |
| 87 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 88 | ` "No se permiten fechas futuras." ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 91 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=pk_lote).first ` a ` lote `. |
| 92 | ` pk=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` pk `. |
| 93 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 95 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 96 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 98 | ` # Animales que actualmente pertenecen al lote. ` | Comentario que describe ` Animales que actualmente pertenecen al lote. `. |
| 99 | ` # Estos indicadores son actuales, no históricos. ` | Comentario que describe ` Estos indicadores son actuales, no históricos. `. |
| 101 | ` animales = Ganado.objects.filter( ` | Asigna el resultado de ` Ganado.objects.filter ` a ` animales `. |
| 102 | ` lote_actual_id=pk_lote ` | Asigna o pasa ` pk_lote ` al nombre ` lote_actual_id `. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 105 | ` total_animales = animales.count() ` | Asigna ` animales.count() ` a ` total_animales `. |
| 107 | ` disponibles = animales.filter( ` | Asigna el resultado de ` animales.filter(estado='DISPONIBLE').count ` a ` disponibles `. |
| 108 | ` estado='DISPONIBLE' ` | Asigna o pasa ` 'DISPONIBLE' ` al nombre ` estado `. |
| 109 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 111 | ` reservados = animales.filter( ` | Asigna el resultado de ` animales.filter(estado='RESERVADO').count ` a ` reservados `. |
| 112 | ` estado='RESERVADO' ` | Asigna o pasa ` 'RESERVADO' ` al nombre ` estado `. |
| 113 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 115 | ` no_disponibles = animales.filter( ` | Asigna el resultado de ` animales.filter(estado='NO_DISPONIBLE').count ` a ` no_disponibles `. |
| 116 | ` estado='NO_DISPONIBLE' ` | Asigna o pasa ` 'NO_DISPONIBLE' ` al nombre ` estado `. |
| 117 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 119 | ` # Último pesaje conocido de cada animal actual. ` | Comentario que describe ` Último pesaje conocido de cada animal actual. `. |
| 120 | ` # No se suman todos los pesajes históricos. ` | Comentario que describe ` No se suman todos los pesajes históricos. `. |
| 122 | ` ultimo_pesaje = ( ` | Asigna ` Pesaje.objects.filter(ganado_id=OuterRef('pk')).order_by('-fecha_pesaje', '-id').values('peso')[:1] ` a ` ultimo_pesaje `. |
| 123 | ` Pesaje.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` .filter(ganado_id=OuterRef("pk")) ` | Filtra los resultados con los criterios indicados. |
| 125 | ` .order_by("-fecha_pesaje", "-id") ` | Ordena la consulta por los campos indicados. |
| 126 | ` .values("peso")[:1] ` | Invoca ` .values ` con los argumentos indicados. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 129 | ` animales_pesados = list( ` | Asigna el resultado de ` list ` a ` animales_pesados `. |
| 130 | ` animales.annotate( ` | Añade un cálculo a cada resultado. |
| 131 | ` ultimo_peso=Subquery(ultimo_pesaje) ` | Asigna o pasa ` Subquery(ultimo_pesaje) ` al nombre ` ultimo_peso `. |
| 132 | ` ).values_list("ultimo_peso", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 135 | ` pesos = [ ` | Asigna ` [peso for peso in animales_pesados if peso is not None] ` a ` pesos `. |
| 136 | ` peso ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` for peso in animales_pesados ` | Recorre los elementos según ` peso in animales_pesados `. |
| 138 | ` if peso is not None ` | Decide si ejecuta la rama según ` peso is not None `. |
| 139 | ` ] ` | Delimita la estructura de la instrucción de la línea 135. |
| 141 | ` promedio_peso = None ` | Asigna ` None ` a ` promedio_peso `. |
| 143 | ` if pesos: ` | Ejecuta esta rama si se cumple ` pesos `. |
| 144 | ` promedio = sum( ` | Asigna ` sum(pesos, Decimal('0.00')) / Decimal(len(pesos)) ` a ` promedio `. |
| 145 | ` pesos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 147 | ` ) / Decimal(len(pesos)) ` | Invoca ` Decimal ` con los argumentos indicados. |
| 149 | ` promedio_peso = f"{promedio:.2f}" ` | Asigna ` f'{promedio:.2f}' ` a ` promedio_peso `. |
| 151 | ` # Consumo real en el período seleccionado. ` | Comentario que describe ` Consumo real en el período seleccionado. `. |
| 153 | ` consumos = ConsumoAlimento.objects.filter( ` | Asigna el resultado de ` ConsumoAlimento.objects.filter ` a ` consumos `. |
| 154 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 155 | ` fecha__range=(fecha_inicio, fecha_fin), ` | Asigna o pasa ` (fecha_inicio, fecha_fin) ` al nombre ` fecha__range `. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 158 | ` consumo_total = ( ` | Asigna ` consumos.aggregate(total=Sum('cantidad_kg'))['total'] or Decimal('0.00') ` a ` consumo_total `. |
| 159 | ` consumos.aggregate( ` | Calcula un resumen agregado de los registros. |
| 160 | ` total=Sum("cantidad_kg") ` | Asigna o pasa ` Sum("cantidad_kg") ` al nombre ` total `. |
| 161 | ` )["total"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 162 | ` or Decimal("0.00") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 165 | ` movimientos_alimentacion = consumos.count() ` | Asigna ` consumos.count() ` a ` movimientos_alimentacion `. |
| 167 | ` consumo_agrupado = ( ` | Asigna el resultado de ` consumos.values('alimento__nombre').annotate(total=Sum('cantidad_kg'), cantidad=Count('id')).order_by ` a ` consumo_agrupado `. |
| 168 | ` consumos ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` .values("alimento__nombre") ` | Invoca ` .values ` con los argumentos indicados. |
| 170 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 171 | ` total=Sum("cantidad_kg"), ` | Asigna o pasa ` Sum("cantidad_kg") ` al nombre ` total `. |
| 172 | ` cantidad=Count("id"), ` | Asigna o pasa ` Count("id") ` al nombre ` cantidad `. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 174 | ` .order_by("alimento__nombre") ` | Ordena la consulta por los campos indicados. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 177 | ` detalle_consumos = [ ` | Asigna ` [ConsumoPorAlimentoReporteV2(nombre=registro['alimento__nombre'], cantidad_kg=f"{registro['total']:.2f}", movimientos=registro['cantid… ` a ` detalle_consumos `. |
| 178 | ` ConsumoPorAlimentoReporteV2( ` | Invoca ` ConsumoPorAlimentoReporteV2 ` con los argumentos indicados. |
| 179 | ` nombre=registro["alimento__nombre"], ` | Asigna o pasa ` registro["alimento__nombre"] ` al nombre ` nombre `. |
| 180 | ` cantidad_kg=f"{registro['total']:.2f}", ` | Asigna o pasa ` f"{registro['total']:.2f}" ` al nombre ` cantidad_kg `. |
| 181 | ` movimientos=registro["cantidad"], ` | Asigna o pasa ` registro["cantidad"] ` al nombre ` movimientos `. |
| 182 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 183 | ` for registro in consumo_agrupado ` | Recorre los elementos según ` registro in consumo_agrupado `. |
| 184 | ` ] ` | Delimita la estructura de la instrucción de la línea 177. |
| 186 | ` # Bajas históricas del lote en el período. ` | Comentario que describe ` Bajas históricas del lote en el período. `. |
| 188 | ` bajas_total = BajaGanado.objects.filter( ` | Asigna el resultado de ` BajaGanado.objects.filter(lote_id=pk_lote, fecha__range=(fecha_inicio, fecha_fin)).count ` a ` bajas_total `. |
| 189 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 190 | ` fecha__range=(fecha_inicio, fecha_fin), ` | Asigna o pasa ` (fecha_inicio, fecha_fin) ` al nombre ` fecha__range `. |
| 191 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 193 | ` # Tratamientos registrados en el período. ` | Comentario que describe ` Tratamientos registrados en el período. `. |
| 195 | ` tratamientos = TratamientoGanado.objects.filter( ` | Asigna el resultado de ` TratamientoGanado.objects.filter ` a ` tratamientos `. |
| 196 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 197 | ` fecha__range=(fecha_inicio, fecha_fin), ` | Asigna o pasa ` (fecha_inicio, fecha_fin) ` al nombre ` fecha__range `. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 200 | ` tratamientos_total = tratamientos.count() ` | Asigna ` tratamientos.count() ` a ` tratamientos_total `. |
| 202 | ` vacunas_total = tratamientos.filter( ` | Asigna el resultado de ` tratamientos.filter(tipo=TratamientoGanado.Tipo.VACUNA).count ` a ` vacunas_total `. |
| 203 | ` tipo=TratamientoGanado.Tipo.VACUNA ` | Asigna o pasa ` TratamientoGanado.Tipo.VACUNA ` al nombre ` tipo `. |
| 204 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 206 | ` tipos_tratamiento = ( ` | Asigna el resultado de ` tratamientos.values('tipo').annotate(cantidad=Count('id')).order_by ` a ` tipos_tratamiento `. |
| 207 | ` tratamientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 206. |
| 208 | ` .values("tipo") ` | Invoca ` .values ` con los argumentos indicados. |
| 209 | ` .annotate(cantidad=Count("id")) ` | Añade un cálculo a cada resultado. |
| 210 | ` .order_by("tipo") ` | Ordena la consulta por los campos indicados. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 213 | ` detalle_tratamientos = [ ` | Asigna ` [TratamientoPorTipoReporteV2(tipo=registro['tipo'], cantidad=registro['cantidad']) for registro in tipos_tratamiento] ` a ` detalle_tratamientos `. |
| 214 | ` TratamientoPorTipoReporteV2( ` | Invoca ` TratamientoPorTipoReporteV2 ` con los argumentos indicados. |
| 215 | ` tipo=registro["tipo"], ` | Asigna o pasa ` registro["tipo"] ` al nombre ` tipo `. |
| 216 | ` cantidad=registro["cantidad"], ` | Asigna o pasa ` registro["cantidad"] ` al nombre ` cantidad `. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 218 | ` for registro in tipos_tratamiento ` | Recorre los elementos según ` registro in tipos_tratamiento `. |
| 219 | ` ] ` | Delimita la estructura de la instrucción de la línea 213. |
| 221 | ` return ReporteOperativoLoteV2( ` | Devuelve el resultado de ` ReporteOperativoLoteV2 ` al llamador. |
| 222 | ` lote_codigo=lote.codigo, ` | Asigna o pasa ` lote.codigo ` al nombre ` lote_codigo `. |
| 223 | ` lote_nombre=lote.nombre, ` | Asigna o pasa ` lote.nombre ` al nombre ` lote_nombre `. |
| 224 | ` animales_actuales=total_animales, ` | Asigna o pasa ` total_animales ` al nombre ` animales_actuales `. |
| 225 | ` disponibles=disponibles, ` | Asigna o pasa ` disponibles ` al nombre ` disponibles `. |
| 226 | ` reservados=reservados, ` | Asigna o pasa ` reservados ` al nombre ` reservados `. |
| 227 | ` no_disponibles=no_disponibles, ` | Asigna o pasa ` no_disponibles ` al nombre ` no_disponibles `. |
| 228 | ` animales_con_peso=len(pesos), ` | Asigna o pasa ` len(pesos) ` al nombre ` animales_con_peso `. |
| 229 | ` promedio_ultimo_peso_kg=promedio_peso, ` | Asigna o pasa ` promedio_peso ` al nombre ` promedio_ultimo_peso_kg `. |
| 230 | ` consumo_periodo_kg=f"{consumo_total:.2f}", ` | Asigna o pasa ` f"{consumo_total:.2f}" ` al nombre ` consumo_periodo_kg `. |
| 231 | ` movimientos_alimentacion=movimientos_alimentacion, ` | Asigna o pasa ` movimientos_alimentacion ` al nombre ` movimientos_alimentacion `. |
| 232 | ` bajas_periodo=bajas_total, ` | Asigna o pasa ` bajas_total ` al nombre ` bajas_periodo `. |
| 233 | ` tratamientos_periodo=tratamientos_total, ` | Asigna o pasa ` tratamientos_total ` al nombre ` tratamientos_periodo `. |
| 234 | ` vacunas_periodo=vacunas_total, ` | Asigna o pasa ` vacunas_total ` al nombre ` vacunas_periodo `. |
| 235 | ` consumos_por_alimento=detalle_consumos, ` | Asigna o pasa ` detalle_consumos ` al nombre ` consumos_por_alimento `. |
| 236 | ` tratamientos_por_tipo=detalle_tratamientos, ` | Asigna o pasa ` detalle_tratamientos ` al nombre ` tratamientos_por_tipo `. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
