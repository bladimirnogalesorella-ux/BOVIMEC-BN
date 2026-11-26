# frontend/src/components/lotes/BalanceMensualReporteV2.ts

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/BalanceMensualReporteV2.ts)

377 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` export type TablaBalanceMensualV2 = { ` | Declara un tipo con el nombre ` TablaBalanceMensualV2 `. |
| 3 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 4 | ` columnas: string[]; ` | Especifica el valor o tipo de ` columnas ` mediante ` string[] `. |
| 5 | ` filas: string[][]; ` | Especifica el valor o tipo de ` filas ` mediante ` string[][] `. |
| 6 | ` nota?: string; ` | Define la propiedad opcional ` nota ` mediante ` string `. |
| 7 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 9 | ` type BalanceMes = { ` | Declara un tipo con el nombre ` BalanceMes `. |
| 10 | ` ventasPeriodo: string; ` | Especifica el valor o tipo de ` ventasPeriodo ` mediante ` string `. |
| 11 | ` cobrosPeriodo: string; ` | Especifica el valor o tipo de ` cobrosPeriodo ` mediante ` string `. |
| 12 | ` gastosPeriodo: string; ` | Especifica el valor o tipo de ` gastosPeriodo ` mediante ` string `. |
| 13 | ` costoCompraVendidos: string; ` | Especifica el valor o tipo de ` costoCompraVendidos ` mediante ` string `. |
| 14 | ` flujoOperativoParcial: string; ` | Especifica el valor o tipo de ` flujoOperativoParcial ` mediante ` string `. |
| 15 | ` margenEstimadoPeriodo: string \| null; ` | Especifica el valor o tipo de ` margenEstimadoPeriodo ` mediante ` string \| null `. |
| 16 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 18 | ` type CompraMes = { ` | Declara un tipo con el nombre ` CompraMes `. |
| 19 | ` mes: string; ` | Especifica el valor o tipo de ` mes ` mediante ` string `. |
| 20 | ` operaciones: number; ` | Especifica el valor o tipo de ` operaciones ` mediante ` number `. |
| 21 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 22 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 23 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` type CostosMes = { ` | Declara un tipo con el nombre ` CostosMes `. |
| 26 | ` mes: string; ` | Especifica el valor o tipo de ` mes ` mediante ` string `. |
| 27 | ` comprasColectivas: string; ` | Especifica el valor o tipo de ` comprasColectivas ` mediante ` string `. |
| 28 | ` gastosOperativos: string; ` | Especifica el valor o tipo de ` gastosOperativos ` mediante ` string `. |
| 29 | ` gastosDirectos: string; ` | Especifica el valor o tipo de ` gastosDirectos ` mediante ` string `. |
| 30 | ` gastosAnimales: string; ` | Especifica el valor o tipo de ` gastosAnimales ` mediante ` string `. |
| 31 | ` gastosReclasificados: string; ` | Especifica el valor o tipo de ` gastosReclasificados ` mediante ` string `. |
| 32 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` type IngresoExtra = { ` | Declara un tipo con el nombre ` IngresoExtra `. |
| 35 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 36 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` type Mes = { ` | Declara un tipo con el nombre ` Mes `. |
| 39 | ` etiqueta: string; ` | Especifica el valor o tipo de ` etiqueta ` mediante ` string `. |
| 40 | ` desde: string; ` | Especifica el valor o tipo de ` desde ` mediante ` string `. |
| 41 | ` hasta: string; ` | Especifica el valor o tipo de ` hasta ` mediante ` string `. |
| 42 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` function comprobarMonto( ` | Declara una función con el nombre ` comprobarMonto `. |
| 45 | ` valor: string, ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 46 | ` campo: string ` | Especifica el valor o tipo de ` campo ` mediante ` string `. |
| 47 | ` ): string { ` | Completa la declaración o expresión en ` comprobarMonto ` con el fragmento indicado. |
| 48 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 49 | ` typeof valor !== "string" \|\| ` | Completa la declaración o expresión en ` comprobarMonto ` con el fragmento indicado. |
| 50 | ` valor.trim() === "" \|\| ` | Quita los espacios al inicio y al final del texto. |
| 51 | ` !/^-?\d+(\.\d{1,2})?$/.test(valor) ` | Invoca ` .test ` con los argumentos indicados. |
| 52 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 54 | `` `Importe inválido en ${campo}.` `` | Completa la declaración o expresión en ` comprobarMonto ` con el fragmento indicado. |
| 55 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 60 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 61 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 62 | `` `El importe de ${campo} está fuera de rango.` `` | Completa la declaración o expresión en ` comprobarMonto ` con el fragmento indicado. |
| 63 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` return numero.toFixed(2); ` | Devuelve ` numero.toFixed(2) ` al llamador. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` function obtenerPeriodos( ` | Declara una función con el nombre ` obtenerPeriodos `. |
| 70 | ` hoy: string ` | Especifica el valor o tipo de ` hoy ` mediante ` string `. |
| 71 | ` ): Mes[] { ` | Completa la declaración o expresión en ` obtenerPeriodos ` con el fragmento indicado. |
| 72 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 73 | ` !/^\d{4}-\d{2}-\d{2}$/.test(hoy) ` | Invoca ` .test ` con los argumentos indicados. |
| 74 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 76 | ` "La fecha actual de Bolivia es inválida." ` | Completa la declaración o expresión en ` obtenerPeriodos ` con el fragmento indicado. |
| 77 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` const [anio, mes, dia] = ` | Declara ` [anio, mes, dia] ` con el tipo o valor que sigue. |
| 81 | ` hoy.split("-").map(Number); ` | Divide el texto según el separador indicado. |
| 83 | ` const fechaComprobada = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaComprobada `. |
| 84 | ` Date.UTC(anio, mes - 1, dia) ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 85 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 88 | ` fechaComprobada.getUTCFullYear() !== anio \|\| ` | Invoca ` fechaComprobada.getUTCFullYear ` con los argumentos indicados. |
| 89 | ` fechaComprobada.getUTCMonth() + 1 !== mes \|\| ` | Invoca ` fechaComprobada.getUTCMonth ` con los argumentos indicados. |
| 90 | ` fechaComprobada.getUTCDate() !== dia ` | Invoca ` fechaComprobada.getUTCDate ` con los argumentos indicados. |
| 91 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 93 | ` "La fecha actual de Bolivia no existe." ` | Completa la declaración o expresión en ` obtenerPeriodos ` con el fragmento indicado. |
| 94 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` return Array.from( ` | Devuelve ` Array.from( ` al llamador. |
| 98 | ` { length: 12 }, ` | Incluye ` { length: 12 } ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` (_, indice): Mes => { ` | Completa la declaración o expresión en ` obtenerPeriodos ` con el fragmento indicado. |
| 100 | ` const fecha = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 101 | ` Date.UTC( ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 102 | ` anio, ` | Incluye ` anio ` en la lista de elementos, argumentos o campos actual. |
| 103 | ` mes - 1 - 11 + indice, ` | Incluye ` mes - 1 - 11 + indice ` en la lista de elementos, argumentos o campos actual. |
| 104 | ` 1 ` | Completa la declaración o expresión en ` obtenerPeriodos ` con el fragmento indicado. |
| 105 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` const y = fecha.getUTCFullYear(); ` | Invoca ` fecha.getUTCFullYear ` con los argumentos indicados y guarda el resultado en ` y `. |
| 109 | ` const m = fecha.getUTCMonth() + 1; ` | Invoca ` fecha.getUTCMonth ` con los argumentos indicados y guarda el resultado en ` m `. |
| 111 | ` const etiqueta = ` | Declara ` etiqueta ` con el tipo o valor que sigue. |
| 112 | `` `${y}-${String(m).padStart(2, "0")}`; `` | Invoca ` String ` con los argumentos indicados. |
| 114 | ` const ultimoDia = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` ultimoDia `. |
| 115 | ` Date.UTC(y, m, 0) ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 116 | ` ).getUTCDate(); ` | Invoca ` .getUTCDate ` con los argumentos indicados. |
| 118 | ` const finMes = ` | Declara ` finMes ` con el tipo o valor que sigue. |
| 119 | `` `${etiqueta}-${String(ultimoDia).padStart(2, "0")}`; `` | Invoca ` String ` con los argumentos indicados. |
| 121 | ` return { ` | Devuelve ` { ` al llamador. |
| 122 | ` etiqueta, ` | Incluye ` etiqueta ` en la lista de elementos, argumentos o campos actual. |
| 123 | `` desde: `${etiqueta}-01`, `` | Especifica el valor o tipo de ` desde ` mediante `` `${etiqueta}-01` ``. |
| 124 | ` hasta: finMes > hoy ? hoy : finMes, ` | Especifica el valor o tipo de ` hasta ` mediante ` finMes > hoy ? hoy : finMes `. |
| 125 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` export async function prepararBalanceMensualV2( ` | Declara una función con el nombre ` prepararBalanceMensualV2 `. |
| 131 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 132 | ` gql: <T>( ` | Especifica el valor o tipo de ` gql ` mediante ` <T>( `. |
| 133 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 134 | ` variables?: Record<string, unknown> ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 135 | ` ) => Promise<T>, ` | Incluye ` ) => Promise<T> ` en la lista de elementos, argumentos o campos actual. |
| 136 | ` hoyBolivia: () => string ` | Especifica el valor o tipo de ` hoyBolivia ` mediante ` () => string `. |
| 137 | ` ): Promise<TablaBalanceMensualV2> { ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 139 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 140 | ` !Number.isSafeInteger(loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 141 | ` loteId <= 0 ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 142 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 144 | ` "El identificador del lote no es válido." ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 145 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` const periodos = obtenerPeriodos( ` | Invoca ` obtenerPeriodos ` con los argumentos indicados y guarda el resultado en ` periodos `. |
| 149 | ` hoyBolivia() ` | Invoca ` hoyBolivia ` con los argumentos indicados. |
| 150 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` // Se conservan las consultas originales ` | Comentario que describe ` Se conservan las consultas originales `. |
| 153 | ` // de balance e ingresos por cada mes. ` | Comentario que describe ` de balance e ingresos por cada mes. `. |
| 154 | ` const subconsultas = periodos.map( ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` subconsultas `. |
| 155 | `` (periodo, indice) => ` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 156 | ` b${indice}: balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 157 | ` loteId: $loteId ` | Especifica el valor o tipo de ` loteId ` mediante ` $loteId `. |
| 158 | ` fechaInicio: "${periodo.desde}" ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` "${periodo.desde}" `. |
| 159 | ` fechaFin: "${periodo.hasta}" ` | Especifica el valor o tipo de ` fechaFin ` mediante ` "${periodo.hasta}" `. |
| 160 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` ventasPeriodo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 162 | ` cobrosPeriodo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 163 | ` gastosPeriodo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 164 | ` costoCompraVendidos ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 165 | ` flujoOperativoParcial ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 166 | ` margenEstimadoPeriodo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 167 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` e${indice}: ingresosAdicionalesLoteV2( ` | Invoca ` ingresosAdicionalesLoteV2 ` con los argumentos indicados. |
| 170 | ` loteId: $loteId ` | Especifica el valor o tipo de ` loteId ` mediante ` $loteId `. |
| 171 | ` fechaInicio: "${periodo.desde}" ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` "${periodo.desde}" `. |
| 172 | ` fechaFin: "${periodo.hasta}" ` | Especifica el valor o tipo de ` fechaFin ` mediante ` "${periodo.hasta}" `. |
| 173 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` total ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 175 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 176 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` ).join("\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 179 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 180 | ` query BalanceMensualLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` BalanceMensualLote `. |
| 181 | ` ${subconsultas} ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 183 | ` comprasCabezasResumenMensualV2( ` | Invoca ` comprasCabezasResumenMensualV2 ` con los argumentos indicados. |
| 184 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 185 | ` fechaInicio: "${periodos[0].desde}" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: "${periodos[0].desde}" `. |
| 186 | ` fechaFin: "${periodos[11].hasta}" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: "${periodos[11].hasta}" `. |
| 187 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` mes ` | Solicita los campos GraphQL ` mes ` para esta respuesta. |
| 189 | ` operaciones ` | Solicita los campos GraphQL ` operaciones ` para esta respuesta. |
| 190 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 191 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` resumenCostosMensualV2( ` | Invoca ` resumenCostosMensualV2 ` con los argumentos indicados. |
| 195 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 196 | ` fechaInicio: "${periodos[0].desde}" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: "${periodos[0].desde}" `. |
| 197 | ` fechaFin: "${periodos[11].hasta}" ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: "${periodos[11].hasta}" `. |
| 198 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` mes ` | Solicita los campos GraphQL ` mes ` para esta respuesta. |
| 200 | ` comprasColectivas ` | Solicita los campos GraphQL ` comprasColectivas ` para esta respuesta. |
| 201 | ` gastosOperativos ` | Solicita los campos GraphQL ` gastosOperativos ` para esta respuesta. |
| 202 | ` gastosDirectos ` | Solicita los campos GraphQL ` gastosDirectos ` para esta respuesta. |
| 203 | ` gastosAnimales ` | Solicita los campos GraphQL ` gastosAnimales ` para esta respuesta. |
| 204 | ` gastosReclasificados ` | Solicita los campos GraphQL ` gastosReclasificados ` para esta respuesta. |
| 205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 207 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` const datos = await gql< ` | Declara ` datos ` y le asigna ` await gql< `. |
| 210 | ` Record<string, unknown> ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 211 | ` >( ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 213 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 214 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 215 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 218 | ` const compras = ` | Declara ` compras ` con el tipo o valor que sigue. |
| 219 | ` datos.comprasCabezasResumenMensualV2; ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 221 | ` const costos = ` | Declara ` costos ` con el tipo o valor que sigue. |
| 222 | ` datos.resumenCostosMensualV2; ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 224 | ` if (!Array.isArray(compras)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(compras)) `. |
| 225 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 226 | ` "No llegaron las compras colectivas mensuales." ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 227 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` if (!Array.isArray(costos)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(costos)) `. |
| 231 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 232 | ` "No llegó el resumen mensual de costos." ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 233 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` const comprasPorMes = ` | Declara ` comprasPorMes ` con el tipo o valor que sigue. |
| 237 | ` new Map<string, CompraMes>(); ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 239 | ` for (const compra of compras as CompraMes[]) { ` | Recorre los elementos según ` (const compra of compras as CompraMes[]) `. |
| 240 | ` if (comprasPorMes.has(compra.mes)) { ` | Decide si ejecuta la rama según ` (comprasPorMes.has(compra.mes)) `. |
| 241 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 242 | `` `Compras duplicadas para ${compra.mes}.` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 243 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 247 | ` compra.total, ` | Incluye ` compra.total ` en la lista de elementos, argumentos o campos actual. |
| 248 | `` `compras de ${compra.mes}` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 249 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` comprasPorMes.set( ` | Invoca ` comprasPorMes.set ` con los argumentos indicados. |
| 252 | ` compra.mes, ` | Incluye ` compra.mes ` en la lista de elementos, argumentos o campos actual. |
| 253 | ` compra ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 254 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` const costosPorMes = ` | Declara ` costosPorMes ` con el tipo o valor que sigue. |
| 258 | ` new Map<string, CostosMes>(); ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 260 | ` for (const costo of costos as CostosMes[]) { ` | Recorre los elementos según ` (const costo of costos as CostosMes[]) `. |
| 261 | ` if (costosPorMes.has(costo.mes)) { ` | Decide si ejecuta la rama según ` (costosPorMes.has(costo.mes)) `. |
| 262 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 263 | `` `Costos duplicados para ${costo.mes}.` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 264 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 268 | ` costo.comprasColectivas, ` | Incluye ` costo.comprasColectivas ` en la lista de elementos, argumentos o campos actual. |
| 269 | `` `adquisiciones de ${costo.mes}` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 270 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 273 | ` costo.gastosOperativos, ` | Incluye ` costo.gastosOperativos ` en la lista de elementos, argumentos o campos actual. |
| 274 | `` `gastos operativos de ${costo.mes}` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 275 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 278 | ` costo.gastosReclasificados, ` | Incluye ` costo.gastosReclasificados ` en la lista de elementos, argumentos o campos actual. |
| 279 | `` `reclasificaciones de ${costo.mes}` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 280 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` costosPorMes.set( ` | Invoca ` costosPorMes.set ` con los argumentos indicados. |
| 283 | ` costo.mes, ` | Incluye ` costo.mes ` en la lista de elementos, argumentos o campos actual. |
| 284 | ` costo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 285 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` const filas = periodos.map( ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` filas `. |
| 289 | ` (periodo, indice): string[] => { ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 290 | `` const balance = datos[`b${indice}`] as `` | Declara ` balance ` y le asigna `` datos[`b${indice}`] as ``. |
| 291 | ` \| BalanceMes ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 292 | ` \| null ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 293 | ` \| undefined; ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 295 | `` const extras = datos[`e${indice}`] as `` | Declara ` extras ` y le asigna `` datos[`e${indice}`] as ``. |
| 296 | ` \| IngresoExtra[] ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 297 | ` \| null ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 298 | ` \| undefined; ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 300 | ` const costo = costosPorMes.get( ` | Invoca ` costosPorMes.get ` con los argumentos indicados y guarda el resultado en ` costo `. |
| 301 | ` periodo.etiqueta ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 302 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 305 | ` !balance \|\| ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 306 | ` !Array.isArray(extras) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 307 | ` !costo ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 308 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 310 | `` `Faltan datos del período ${periodo.etiqueta}.` `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 311 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 314 | ` const comprasOriginales = ` | Declara ` comprasOriginales ` con el tipo o valor que sigue. |
| 315 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 316 | ` comprasPorMes.get( ` | Invoca ` comprasPorMes.get ` con los argumentos indicados. |
| 317 | ` periodo.etiqueta ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 318 | ` )?.total ?? "0.00", ` | Incluye ` )?.total ?? "0.00" ` en la lista de elementos, argumentos o campos actual. |
| 319 | ` "compras colectivas" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 320 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` const comprasCostos = ` | Declara ` comprasCostos ` con el tipo o valor que sigue. |
| 323 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 324 | ` costo.comprasColectivas, ` | Incluye ` costo.comprasColectivas ` en la lista de elementos, argumentos o campos actual. |
| 325 | ` "compras en resumen de costos" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 326 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` if (comprasOriginales !== comprasCostos) { ` | Decide si ejecuta la rama según ` (comprasOriginales !== comprasCostos) `. |
| 329 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 330 | `` `Las compras del mes ${periodo.etiqueta} ` + `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 331 | ` "no coinciden entre los reportes." ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 332 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` const gastosBalance = ` | Declara ` gastosBalance ` con el tipo o valor que sigue. |
| 336 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 337 | ` balance.gastosPeriodo, ` | Incluye ` balance.gastosPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 338 | ` "gastos del balance" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 339 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` const gastosMensuales = ` | Declara ` gastosMensuales ` con el tipo o valor que sigue. |
| 342 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 343 | ` costo.gastosOperativos, ` | Incluye ` costo.gastosOperativos ` en la lista de elementos, argumentos o campos actual. |
| 344 | ` "gastos del resumen mensual" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 345 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 347 | ` if (gastosBalance !== gastosMensuales) { ` | Decide si ejecuta la rama según ` (gastosBalance !== gastosMensuales) `. |
| 348 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 349 | `` `Diferencia en gastos operativos ` + `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 350 | `` `del mes ${periodo.etiqueta}. ` + `` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 351 | ` "Revisá las distribuciones del lote." ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 352 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` const ingresosAdicionales = ` | Declara ` ingresosAdicionales ` con el tipo o valor que sigue. |
| 356 | ` extras.reduce( ` | Acumula los elementos en un resultado. |
| 357 | ` (total, ingreso) => ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 358 | ` total + Number( ` | Invoca ` Number ` con los argumentos indicados. |
| 359 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 360 | ` ingreso.total, ` | Incluye ` ingreso.total ` en la lista de elementos, argumentos o campos actual. |
| 361 | ` "ingreso adicional" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 362 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` 0 ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 365 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 368 | ` periodo.etiqueta, ` | Incluye ` periodo.etiqueta ` en la lista de elementos, argumentos o campos actual. |
| 370 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 371 | ` balance.ventasPeriodo, ` | Incluye ` balance.ventasPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 372 | ` "ventas" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 373 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 376 | ` balance.cobrosPeriodo, ` | Incluye ` balance.cobrosPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 377 | ` "cobros" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 378 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` ingresosAdicionales.toFixed(2), ` | Invoca ` ingresosAdicionales.toFixed ` con los argumentos indicados. |
| 382 | ` comprasCostos, ` | Incluye ` comprasCostos ` en la lista de elementos, argumentos o campos actual. |
| 384 | ` gastosMensuales, ` | Incluye ` gastosMensuales ` en la lista de elementos, argumentos o campos actual. |
| 386 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 387 | ` costo.gastosReclasificados, ` | Incluye ` costo.gastosReclasificados ` en la lista de elementos, argumentos o campos actual. |
| 388 | ` "gastos reclasificados" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 389 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 392 | ` balance.costoCompraVendidos, ` | Incluye ` balance.costoCompraVendidos ` en la lista de elementos, argumentos o campos actual. |
| 393 | ` "costo del ganado vendido" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 394 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 396 | ` comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 397 | ` balance.flujoOperativoParcial, ` | Incluye ` balance.flujoOperativoParcial ` en la lista de elementos, argumentos o campos actual. |
| 398 | ` "flujo parcial" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 399 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` balance.margenEstimadoPeriodo === null ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 402 | ` ? "No calculable" ` | Continúa la expresión con ` ? "No calculable" `. |
| 403 | ` : comprobarMonto( ` | Invoca ` comprobarMonto ` con los argumentos indicados. |
| 404 | ` balance.margenEstimadoPeriodo, ` | Incluye ` balance.margenEstimadoPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 405 | ` "margen estimado" ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 406 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` filas.reverse(); ` | Invoca ` filas.reverse ` con los argumentos indicados. |
| 413 | ` return { ` | Devuelve ` { ` al llamador. |
| 414 | ` titulo: "Balance mensual gerencial del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Balance mensual gerencial del lote" `. |
| 416 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 417 | ` "Mes", ` | Incluye ` "Mes" ` en la lista de elementos, argumentos o campos actual. |
| 418 | ` "Ventas Bs", ` | Incluye ` "Ventas Bs" ` en la lista de elementos, argumentos o campos actual. |
| 419 | ` "Cobros Bs", ` | Incluye ` "Cobros Bs" ` en la lista de elementos, argumentos o campos actual. |
| 420 | ` "Otros ingresos Bs", ` | Incluye ` "Otros ingresos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 421 | ` "Compras colectivas Bs", ` | Incluye ` "Compras colectivas Bs" ` en la lista de elementos, argumentos o campos actual. |
| 422 | ` "Gastos operativos Bs", ` | Incluye ` "Gastos operativos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 423 | ` "Reclasificado Bs", ` | Incluye ` "Reclasificado Bs" ` en la lista de elementos, argumentos o campos actual. |
| 424 | ` "Costo vendidos Bs", ` | Incluye ` "Costo vendidos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 425 | ` "Flujo parcial Bs", ` | Incluye ` "Flujo parcial Bs" ` en la lista de elementos, argumentos o campos actual. |
| 426 | ` "Margen estimado Bs", ` | Incluye ` "Margen estimado Bs" ` en la lista de elementos, argumentos o campos actual. |
| 427 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 431 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 432 | ` "Últimos 12 meses. Los importes provienen " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 433 | ` "de las consultas económicas de Django. " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 434 | ` "Las reclasificaciones son informativas: " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 435 | ` "no se suman nuevamente como gastos. " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 436 | ` "Las compras colectivas son adquisiciones " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 437 | ` "de ganado y no representan por sí mismas " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 438 | ` "pérdidas del período. " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 439 | ` "El flujo parcial no constituye un flujo " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 440 | ` "de caja auditado. Los ingresos adicionales " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 441 | ` "se muestran por separado y no se incorporan " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 442 | ` "automáticamente al margen estimado. " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 443 | ` "Este reporte no representa utilidad neta " + ` | Completa la declaración o expresión en ` prepararBalanceMensualV2 ` con el fragmento indicado. |
| 444 | ` "ni balance general contable.", ` | Incluye ` "ni balance general contable." ` en la lista de elementos, argumentos o campos actual. |
| 445 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` } ` | Abre o cierra los delimitadores de la estructura. |
