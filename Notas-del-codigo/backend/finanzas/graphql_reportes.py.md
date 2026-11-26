# backend/finanzas/graphql_reportes.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/graphql_reportes.py)

55 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import strawberry ` | Importa ` strawberry `. |
| 3 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 5 | ` from finanzas.graphql import exigir_administrador ` | Importa ` exigir_administrador ` desde ` finanzas.graphql `. |
| 7 | ` from finanzas.services.reportes_gastos import ( ` | Importa ` obtener_resumen_gastos_mensual ` desde ` finanzas.services.reportes_gastos `. |
| 8 | ` obtener_resumen_gastos_mensual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 12 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenCategoriaGastoTipo `. |
| 13 | ` class ResumenCategoriaGastoTipo: ` | Define la clase ` ResumenCategoriaGastoTipo `. |
| 14 | ` categoria_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` categoria_id `. |
| 15 | ` categoria_nombre: str ` | Declara el tipo ` str ` para ` categoria_nombre `. |
| 16 | ` cantidad_gastos: int ` | Declara el tipo ` int ` para ` cantidad_gastos `. |
| 17 | ` monto_total: str ` | Declara el tipo ` str ` para ` monto_total `. |
| 20 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenGastosMensualTipo `. |
| 21 | ` class ResumenGastosMensualTipo: ` | Define la clase ` ResumenGastosMensualTipo `. |
| 22 | ` anio: int ` | Declara el tipo ` int ` para ` anio `. |
| 23 | ` mes: int ` | Declara el tipo ` int ` para ` mes `. |
| 24 | ` cantidad_gastos: int ` | Declara el tipo ` int ` para ` cantidad_gastos `. |
| 25 | ` monto_total: str ` | Declara el tipo ` str ` para ` monto_total `. |
| 26 | ` monto_asignado: str ` | Declara el tipo ` str ` para ` monto_asignado `. |
| 27 | ` monto_sin_asignar: str ` | Declara el tipo ` str ` para ` monto_sin_asignar `. |
| 28 | ` categorias: list[ResumenCategoriaGastoTipo] ` | Declara el tipo ` list[ResumenCategoriaGastoTipo] ` para ` categorias `. |
| 31 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasReportesGastos `. |
| 32 | ` class ConsultasReportesGastos: ` | Define la clase ` ConsultasReportesGastos `. |
| 34 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` resumen_gastos_mensual `. |
| 35 | ` def resumen_gastos_mensual( ` | Define la función ` resumen_gastos_mensual ` con los parámetros ` self, info, anio, mes `. |
| 36 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 38 | ` anio: int, ` | Especifica el valor o tipo de ` anio ` mediante ` int `. |
| 39 | ` mes: int, ` | Especifica el valor o tipo de ` mes ` mediante ` int `. |
| 40 | ` ) -> ResumenGastosMensualTipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 42 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 44 | ` resumen = obtener_resumen_gastos_mensual( ` | Asigna el resultado de ` obtener_resumen_gastos_mensual ` a ` resumen `. |
| 45 | ` anio=anio, ` | Asigna o pasa ` anio ` al nombre ` anio `. |
| 46 | ` mes=mes, ` | Asigna o pasa ` mes ` al nombre ` mes `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 49 | ` categorias = [ ` | Asigna ` [ResumenCategoriaGastoTipo(categoria_id=strawberry.ID(str(item.categoria_id)), categoria_nombre=item.categoria_nombre, cantidad_gastos… ` a ` categorias `. |
| 50 | ` ResumenCategoriaGastoTipo( ` | Invoca ` ResumenCategoriaGastoTipo ` con los argumentos indicados. |
| 51 | ` categoria_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` categoria_id `. |
| 52 | ` str(item.categoria_id) ` | Invoca ` str ` con los argumentos indicados. |
| 53 | ` ), ` | Delimita la estructura de la instrucción de la línea 49. |
| 54 | ` categoria_nombre=item.categoria_nombre, ` | Asigna o pasa ` item.categoria_nombre ` al nombre ` categoria_nombre `. |
| 55 | ` cantidad_gastos=item.cantidad_gastos, ` | Asigna o pasa ` item.cantidad_gastos ` al nombre ` cantidad_gastos `. |
| 56 | ` monto_total=f"{item.monto_total:.2f}", ` | Asigna o pasa ` f"{item.monto_total:.2f}" ` al nombre ` monto_total `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 58 | ` for item in resumen.categorias ` | Recorre los elementos según ` item in resumen.categorias `. |
| 59 | ` ] ` | Delimita la estructura de la instrucción de la línea 49. |
| 61 | ` return ResumenGastosMensualTipo( ` | Devuelve el resultado de ` ResumenGastosMensualTipo ` al llamador. |
| 62 | ` anio=resumen.anio, ` | Asigna o pasa ` resumen.anio ` al nombre ` anio `. |
| 63 | ` mes=resumen.mes, ` | Asigna o pasa ` resumen.mes ` al nombre ` mes `. |
| 64 | ` cantidad_gastos=resumen.cantidad_gastos, ` | Asigna o pasa ` resumen.cantidad_gastos ` al nombre ` cantidad_gastos `. |
| 65 | ` monto_total=f"{resumen.monto_total:.2f}", ` | Asigna o pasa ` f"{resumen.monto_total:.2f}" ` al nombre ` monto_total `. |
| 66 | ` monto_asignado=f"{resumen.monto_asignado:.2f}", ` | Asigna o pasa ` f"{resumen.monto_asignado:.2f}" ` al nombre ` monto_asignado `. |
| 67 | ` monto_sin_asignar=f"{resumen.monto_sin_asignar:.2f}", ` | Asigna o pasa ` f"{resumen.monto_sin_asignar:.2f}" ` al nombre ` monto_sin_asignar `. |
| 68 | ` categorias=categorias, ` | Asigna o pasa ` categorias ` al nombre ` categorias `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
