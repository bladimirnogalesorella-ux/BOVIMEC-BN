# frontend/src/components/lotes/IngresosLoteV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/IngresosLoteV2.tsx)

1.316 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 8 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 9 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Banknote, ` | Incluye ` Banknote ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Download, ` | Incluye ` Download ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` MoreHorizontal, ` | Incluye ` MoreHorizontal ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` PiggyBank, ` | Incluye ` PiggyBank ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 23 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 25 | ` type Props = { loteId: number }; ` | Declara un tipo con el nombre ` Props `. |
| 27 | ` type Categoria = "GANADO" \| "SUBPRODUCTOS" \| "OTROS"; ` | Declara un tipo con el nombre ` Categoria `. |
| 29 | ` type Venta = { ` | Declara un tipo con el nombre ` Venta `. |
| 30 | ` detalleId: string; ` | Especifica el valor o tipo de ` detalleId ` mediante ` string `. |
| 31 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 32 | ` fechaVenta: string; ` | Especifica el valor o tipo de ` fechaVenta ` mediante ` string `. |
| 33 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 34 | ` ganadoNombre: string \| null; ` | Especifica el valor o tipo de ` ganadoNombre ` mediante ` string \| null `. |
| 35 | ` precioVenta: string; ` | Especifica el valor o tipo de ` precioVenta ` mediante ` string `. |
| 36 | ` cobrado: string; ` | Especifica el valor o tipo de ` cobrado ` mediante ` string `. |
| 37 | ` pendiente: string; ` | Especifica el valor o tipo de ` pendiente ` mediante ` string `. |
| 38 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` type Cobro = { ` | Declara un tipo con el nombre ` Cobro `. |
| 41 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 42 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 43 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 44 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 45 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 46 | ` medio: string; ` | Especifica el valor o tipo de ` medio ` mediante ` string `. |
| 47 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 48 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` type VentaColectiva = { ` | Declara un tipo con el nombre ` VentaColectiva `. |
| 51 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 52 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 53 | ` fechaVenta: string; ` | Especifica el valor o tipo de ` fechaVenta ` mediante ` string `. |
| 54 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 55 | ` pendiente: string; ` | Especifica el valor o tipo de ` pendiente ` mediante ` string `. |
| 56 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` type ResultadoCobro = { ` | Declara un tipo con el nombre ` ResultadoCobro `. |
| 59 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 60 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 61 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` type ResumenVentas = { ` | Declara un tipo con el nombre ` ResumenVentas `. |
| 64 | ` totalVendido: string; ` | Especifica el valor o tipo de ` totalVendido ` mediante ` string `. |
| 65 | ` vendidoPeriodo: string; ` | Especifica el valor o tipo de ` vendidoPeriodo ` mediante ` string `. |
| 66 | ` cobradoAcumulado: string; ` | Especifica el valor o tipo de ` cobradoAcumulado ` mediante ` string `. |
| 67 | ` pendienteActual: string; ` | Especifica el valor o tipo de ` pendienteActual ` mediante ` string `. |
| 68 | ` cobradoPeriodo: string; ` | Especifica el valor o tipo de ` cobradoPeriodo ` mediante ` string `. |
| 69 | ` ventas: Venta[]; ` | Especifica el valor o tipo de ` ventas ` mediante ` Venta[] `. |
| 70 | ` cobros: Cobro[]; ` | Especifica el valor o tipo de ` cobros ` mediante ` Cobro[] `. |
| 71 | ` ventasColectivas: VentaColectiva[]; ` | Especifica el valor o tipo de ` ventasColectivas ` mediante ` VentaColectiva[] `. |
| 72 | ` cobrosColectivos: Cobro[]; ` | Especifica el valor o tipo de ` cobrosColectivos ` mediante ` Cobro[] `. |
| 73 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` type IngresoAdicional = { ` | Declara un tipo con el nombre ` IngresoAdicional `. |
| 76 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 77 | ` categoria: string; ` | Especifica el valor o tipo de ` categoria ` mediante ` string `. |
| 78 | ` concepto: string; ` | Especifica el valor o tipo de ` concepto ` mediante ` string `. |
| 79 | ` cantidad: string; ` | Especifica el valor o tipo de ` cantidad ` mediante ` string `. |
| 80 | ` unidad: string; ` | Especifica el valor o tipo de ` unidad ` mediante ` string `. |
| 81 | ` precioUnitario: string; ` | Especifica el valor o tipo de ` precioUnitario ` mediante ` string `. |
| 82 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 83 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 84 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 85 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` type Respuesta<T> = { ` | Declara un tipo con el nombre ` Respuesta `. |
| 88 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 89 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 90 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 94 | `` const CONSULTA_VENTAS = ` `` | Declara ` CONSULTA_VENTAS ` y le asigna `` ` ``. |
| 95 | ` query IngresosVentasLote( ` | Declara una operación GraphQL de tipo ` query ` llamada ` IngresosVentasLote `. |
| 96 | ` $loteId: ID!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID!, `. |
| 97 | ` $inicio: Date!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date!, `. |
| 98 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 99 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` resumenIngresosLoteV2( ` | Invoca ` resumenIngresosLoteV2 ` con los argumentos indicados. |
| 101 | ` loteId: $loteId, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId, `. |
| 102 | ` fechaInicio: $inicio, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio, `. |
| 103 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 104 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` totalVendido ` | Solicita los campos GraphQL ` totalVendido ` para esta respuesta. |
| 106 | ` vendidoPeriodo ` | Solicita los campos GraphQL ` vendidoPeriodo ` para esta respuesta. |
| 107 | ` cobradoAcumulado ` | Solicita los campos GraphQL ` cobradoAcumulado ` para esta respuesta. |
| 108 | ` pendienteActual ` | Solicita los campos GraphQL ` pendienteActual ` para esta respuesta. |
| 109 | ` cobradoPeriodo ` | Solicita los campos GraphQL ` cobradoPeriodo ` para esta respuesta. |
| 110 | ` ventas { ` | Solicita el campo GraphQL ` ventas ` y abre su selección de campos internos. |
| 111 | ` detalleId ` | Solicita los campos GraphQL ` detalleId ` para esta respuesta. |
| 112 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 113 | ` fechaVenta ` | Solicita los campos GraphQL ` fechaVenta ` para esta respuesta. |
| 114 | ` ganadoCodigo ` | Solicita los campos GraphQL ` ganadoCodigo ` para esta respuesta. |
| 115 | ` ganadoNombre ` | Solicita los campos GraphQL ` ganadoNombre ` para esta respuesta. |
| 116 | ` precioVenta ` | Solicita los campos GraphQL ` precioVenta ` para esta respuesta. |
| 117 | ` cobrado ` | Solicita los campos GraphQL ` cobrado ` para esta respuesta. |
| 118 | ` pendiente ` | Solicita los campos GraphQL ` pendiente ` para esta respuesta. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` cobros { ` | Solicita el campo GraphQL ` cobros ` y abre su selección de campos internos. |
| 121 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 122 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 123 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 124 | ` ganadoCodigo ` | Solicita los campos GraphQL ` ganadoCodigo ` para esta respuesta. |
| 125 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 126 | ` medio ` | Solicita los campos GraphQL ` medio ` para esta respuesta. |
| 127 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` ventasColectivas { ` | Solicita el campo GraphQL ` ventasColectivas ` y abre su selección de campos internos. |
| 130 | ` ventaId numeroVenta fechaVenta cantidad pendiente ` | Solicita los campos GraphQL ` ventaId numeroVenta fechaVenta cantidad pendiente ` para esta respuesta. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` cobrosColectivos { ` | Solicita el campo GraphQL ` cobrosColectivos ` y abre su selección de campos internos. |
| 133 | ` id fecha numeroVenta ganadoCodigo monto medio observacion ` | Solicita los campos GraphQL ` id fecha numeroVenta ganadoCodigo monto medio observacion ` para esta respuesta. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 137 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 139 | `` const CONSULTA_ADICIONALES = ` `` | Declara ` CONSULTA_ADICIONALES ` y le asigna `` ` ``. |
| 140 | ` query IngresosAdicionalesLote( ` | Declara una operación GraphQL de tipo ` query ` llamada ` IngresosAdicionalesLote `. |
| 141 | ` $loteId: ID!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID!, `. |
| 142 | ` $inicio: Date!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date!, `. |
| 143 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 144 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` ingresosAdicionalesLoteV2( ` | Invoca ` ingresosAdicionalesLoteV2 ` con los argumentos indicados. |
| 146 | ` loteId: $loteId, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId, `. |
| 147 | ` fechaInicio: $inicio, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio, `. |
| 148 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 149 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 151 | ` categoria ` | Solicita los campos GraphQL ` categoria ` para esta respuesta. |
| 152 | ` concepto ` | Solicita los campos GraphQL ` concepto ` para esta respuesta. |
| 153 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 154 | ` unidad ` | Solicita los campos GraphQL ` unidad ` para esta respuesta. |
| 155 | ` precioUnitario ` | Solicita los campos GraphQL ` precioUnitario ` para esta respuesta. |
| 156 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 157 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 158 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 163 | `` const MUTACION_COBRO = ` `` | Declara ` MUTACION_COBRO ` y le asigna `` ` ``. |
| 164 | ` mutation CobroVentaLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CobroVentaLote `. |
| 165 | ` $loteId: ID!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID!, `. |
| 166 | ` $detalleId: ID!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $detalleId: ID!, `. |
| 167 | ` $fecha: Date!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date!, `. |
| 168 | ` $monto: String!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $monto: String!, `. |
| 169 | ` $medio: String!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medio: String!, `. |
| 170 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 171 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` cobro: registrarCobroDetalleV2( ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cobro: registrarCobroDetalleV2( `. |
| 173 | ` loteId: $loteId, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId, `. |
| 174 | ` detalleId: $detalleId, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` detalleId: $detalleId, `. |
| 175 | ` fecha: $fecha, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha, `. |
| 176 | ` monto: $monto, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` monto: $monto, `. |
| 177 | ` medio: $medio, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medio: $medio, `. |
| 178 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 179 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 181 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 182 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 184 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 186 | `` const MUTACION_COBRO_COLECTIVO = ` `` | Declara ` MUTACION_COBRO_COLECTIVO ` y le asigna `` ` ``. |
| 187 | ` mutation CobroColectivoLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CobroColectivoLote `. |
| 188 | ` $loteId: ID!, $ventaId: ID!, $fecha: Date!, $monto: String!, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID!, $ventaId: ID!, $fecha: Date!, $monto: String!, `. |
| 189 | ` $medio: String!, $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medio: String!, $observacion: String! `. |
| 190 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` cobro: registrarCobroVentaCabezasV2( ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cobro: registrarCobroVentaCabezasV2( `. |
| 192 | ` loteId: $loteId, ventaId: $ventaId, fecha: $fecha, monto: $monto, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId, ventaId: $ventaId, fecha: $fecha, monto: $monto, `. |
| 193 | ` medio: $medio, observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medio: $medio, observacion: $observacion `. |
| 194 | ` ) { exito mensaje } ` | Completa la declaración o expresión en ` Respuesta ` con el fragmento indicado. |
| 195 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 198 | `` const MUTACION_ADICIONAL = ` `` | Declara ` MUTACION_ADICIONAL ` y le asigna `` ` ``. |
| 199 | ` mutation NuevoIngresoAdicional( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` NuevoIngresoAdicional `. |
| 200 | ` $datos: NuevoIngresoAdicionalLoteV2Input! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevoIngresoAdicionalLoteV2Input! `. |
| 201 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` registrarIngresoAdicionalLoteV2( ` | Invoca ` registrarIngresoAdicionalLoteV2 ` con los argumentos indicados. |
| 203 | ` datos: $datos ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: $datos `. |
| 204 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 206 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 207 | ` ingresoId ` | Solicita los campos GraphQL ` ingresoId ` para esta respuesta. |
| 208 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 210 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` function fechaBolivia(): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 213 | ` const partes = new Intl.DateTimeFormat( ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 214 | ` "en-US", ` | Incluye ` "en-US" ` en la lista de elementos, argumentos o campos actual. |
| 215 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 217 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 218 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 219 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` ).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 223 | ` const obtener = (tipo: string) => ` | Declara ` obtener ` y le asigna ` (tipo: string) => `. |
| 224 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 225 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` fechaBolivia ` con el fragmento indicado. |
| 226 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` fechaBolivia ` con el fragmento indicado. |
| 228 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 229 | ` obtener("year"), ` | Invoca ` obtener ` con los argumentos indicados. |
| 230 | ` obtener("month"), ` | Invoca ` obtener ` con los argumentos indicados. |
| 231 | ` obtener("day"), ` | Invoca ` obtener ` con los argumentos indicados. |
| 232 | ` ].join("-"); ` | Invoca ` .join ` con los argumentos indicados. |
| 233 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 236 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 237 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 238 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 239 | ` .find((parte) => ` | Invoca ` .find ` con los argumentos indicados. |
| 240 | `` parte.startsWith(`${nombre}=`) `` | Invoca ` parte.startsWith ` con los argumentos indicados. |
| 241 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` return encontrada ` | Devuelve ` encontrada ` al llamador. |
| 244 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 245 | ` encontrada.slice(nombre.length + 1) ` | Invoca ` encontrada.slice ` con los argumentos indicados. |
| 246 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 251 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 252 | ` variables: Record<string, unknown>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 253 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 254 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 255 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 256 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 257 | ` { credentials: "include", signal } ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 258 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 261 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 262 | ` "No se pudo preparar la sesión." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 263 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` const datosCsrf = ` | Declara ` datosCsrf ` con el tipo o valor que sigue. |
| 267 | ` (await csrfRespuesta.json()) as { ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 268 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 269 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 270 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 273 | ` cookie("csrftoken") \|\| ` | Invoca ` cookie ` con los argumentos indicados. |
| 274 | ` datosCsrf.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 275 | ` datosCsrf.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 276 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 278 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 279 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 280 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 281 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 285 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 286 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 288 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 289 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 290 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 291 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 292 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 293 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 295 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 296 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 297 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 302 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 303 | `` `Error HTTP ${respuesta.status}.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 304 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 308 | ` (await respuesta.json()) as Respuesta<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 310 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 311 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 312 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 313 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 314 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 315 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 319 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 320 | ` "GraphQL no devolvió información." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 321 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 325 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` // Dinero exacto con máximo dos decimales. ` | Comentario que describe ` Dinero exacto con máximo dos decimales. `. |
| 328 | ` function centavos(valor: string): number \| null { ` | Declara una función con el nombre ` centavos `. |
| 329 | ` const texto = valor ` | Declara ` texto ` y le asigna ` valor `. |
| 330 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 331 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 333 | ` const coincide = texto.match( ` | Invoca ` texto.match ` con los argumentos indicados y guarda el resultado en ` coincide `. |
| 334 | ` /^(0\|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/ ` | Invoca ` . ` con los argumentos indicados. |
| 335 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` if (!coincide) return null; ` | Decide si ejecuta la rama según ` (!coincide) return null; `. |
| 339 | ` const valorEntero = Number(coincide[1]); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` valorEntero `. |
| 341 | ` const decimal = Number( ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` decimal `. |
| 342 | ` (coincide[2] ?? "").padEnd(2, "0") ` | Invoca ` .padEnd ` con los argumentos indicados. |
| 343 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 346 | ` valorEntero * 100 + decimal; ` | Completa la declaración o expresión en ` centavos ` con el fragmento indicado. |
| 348 | ` return Number.isSafeInteger(resultado) ` | Devuelve ` Number.isSafeInteger(resultado) ` al llamador. |
| 349 | ` ? resultado ` | Continúa la expresión con ` ? resultado `. |
| 350 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 351 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` function milesimas(valor: string): number \| null { ` | Declara una función con el nombre ` milesimas `. |
| 354 | ` const texto = valor ` | Declara ` texto ` y le asigna ` valor `. |
| 355 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 356 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 358 | ` const coincide = texto.match( ` | Invoca ` texto.match ` con los argumentos indicados y guarda el resultado en ` coincide `. |
| 359 | ` /^(0\|[1-9]\d{0,8})(?:\.(\d{1,3}))?$/ ` | Invoca ` . ` con los argumentos indicados. |
| 360 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` if (!coincide) return null; ` | Decide si ejecuta la rama según ` (!coincide) return null; `. |
| 364 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 365 | ` Number(coincide[1]) * 1000 + ` | Invoca ` Number ` con los argumentos indicados. |
| 366 | ` Number( ` | Invoca ` Number ` con los argumentos indicados. |
| 367 | ` (coincide[2] ?? "").padEnd(3, "0") ` | Invoca ` .padEnd ` con los argumentos indicados. |
| 368 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` return Number.isSafeInteger(resultado) ` | Devuelve ` Number.isSafeInteger(resultado) ` al llamador. |
| 371 | ` ? resultado ` | Continúa la expresión con ` ? resultado `. |
| 372 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 373 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` function formatoBs(valor: number): string { ` | Declara una función con el nombre ` formatoBs `. |
| 376 | `` return `Bs ${valor.toLocaleString( `` | Devuelve `` `Bs ${valor.toLocaleString( `` al llamador. |
| 377 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 378 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 380 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 381 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 382 | `` )}`; `` | Abre o cierra los delimitadores de la estructura. |
| 383 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` function dinero(valor: string): string { ` | Declara una función con el nombre ` dinero `. |
| 386 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 388 | ` return Number.isFinite(numero) ` | Devuelve ` Number.isFinite(numero) ` al llamador. |
| 389 | ` ? formatoBs(numero) ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 390 | ` : "Bs —"; ` | Continúa la expresión con ` : "Bs —"; `. |
| 391 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 393 | ` export default function IngresosLoteV2({ ` | Declara una función con el nombre ` IngresosLoteV2 `. |
| 394 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 395 | ` }: Props) { ` | Completa la declaración o expresión en ` IngresosLoteV2 ` con el fragmento indicado. |
| 396 | ` const hoy = fechaBolivia(); ` | Invoca ` fechaBolivia ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 398 | ` const [inicio, setInicio] = useState( ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [inicio, setInicio] `. |
| 399 | `` `${hoy.slice(0, 7)}-01` `` | Invoca ` hoy.slice ` con los argumentos indicados. |
| 400 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 402 | ` const [fin, setFin] = useState(hoy); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fin, setFin] `. |
| 404 | ` const [ventas, setVentas] = ` | Declara ` [ventas, setVentas] ` con el tipo o valor que sigue. |
| 405 | ` useState<ResumenVentas \| null>(null); ` | Completa la declaración o expresión en ` IngresosLoteV2 ` con el fragmento indicado. |
| 407 | ` const [adicionales, setAdicionales] = ` | Declara ` [adicionales, setAdicionales] ` con el tipo o valor que sigue. |
| 408 | ` useState<IngresoAdicional[]>([]); ` | Completa la declaración o expresión en ` IngresosLoteV2 ` con el fragmento indicado. |
| 410 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 411 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 413 | ` const [errorVentas, setErrorVentas] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorVentas, setErrorVentas] `. |
| 414 | ` const [errorExtras, setErrorExtras] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorExtras, setErrorExtras] `. |
| 415 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 416 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 418 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 419 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 421 | ` const [abierto, setAbierto] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [abierto, setAbierto] `. |
| 423 | ` const [categoria, setCategoria] = ` | Declara ` [categoria, setCategoria] ` con el tipo o valor que sigue. |
| 424 | ` useState<Categoria>("SUBPRODUCTOS"); ` | Completa la declaración o expresión en ` IngresosLoteV2 ` con el fragmento indicado. |
| 426 | ` const [seleccionVenta, setSeleccionVenta] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [seleccionVenta, setSeleccionVenta] `. |
| 427 | ` const [concepto, setConcepto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [concepto, setConcepto] `. |
| 428 | ` const [cantidad, setCantidad] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 429 | ` const [unidad, setUnidad] = useState("KG"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [unidad, setUnidad] `. |
| 431 | ` const [precioUnitario, setPrecioUnitario] = ` | Declara ` [precioUnitario, setPrecioUnitario] ` con el tipo o valor que sigue. |
| 432 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 434 | ` const [monto, setMonto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [monto, setMonto] `. |
| 436 | ` const [medio, setMedio] = ` | Declara ` [medio, setMedio] ` con el tipo o valor que sigue. |
| 437 | ` useState("EFECTIVO"); ` | Declara un estado de React y la función para actualizarlo. |
| 439 | ` const [fecha, setFecha] = useState(hoy); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fecha, setFecha] `. |
| 441 | ` const [observacion, setObservacion] = ` | Declara ` [observacion, setObservacion] ` con el tipo o valor que sigue. |
| 442 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 444 | ` // ========================================== ` | Comentario o separador visual del código. |
| 445 | ` // CONSULTAR VENTAS E INGRESOS EXTRA ` | Comentario que describe ` CONSULTAR VENTAS E INGRESOS EXTRA `. |
| 446 | ` // ========================================== ` | Comentario o separador visual del código. |
| 448 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 449 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 451 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 452 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 453 | ` setErrorVentas(""); ` | Invoca ` setErrorVentas ` con los argumentos indicados. |
| 454 | ` setErrorExtras(""); ` | Invoca ` setErrorExtras ` con los argumentos indicados. |
| 455 | ` setVentas(null); ` | Invoca ` setVentas ` con los argumentos indicados. |
| 456 | ` setAdicionales([]); ` | Invoca ` setAdicionales ` con los argumentos indicados. |
| 458 | ` if (!inicio \|\| !fin \|\| inicio > fin \|\| fin > fechaBolivia()) { ` | Decide si ejecuta la rama según ` (!inicio \|\| !fin \|\| inicio > fin \|\| fin > fechaBolivia()) `. |
| 459 | ` setErrorVentas( ` | Invoca ` setErrorVentas ` con los argumentos indicados. |
| 460 | ` "El rango de fechas no es válido." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 461 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 463 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 464 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` const variables = { ` | Declara ` variables ` y le asigna ` { `. |
| 467 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 468 | ` inicio, ` | Incluye ` inicio ` en la lista de elementos, argumentos o campos actual. |
| 469 | ` fin, ` | Incluye ` fin ` en la lista de elementos, argumentos o campos actual. |
| 470 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` const resultados = await Promise.allSettled([ ` | Invoca ` Promise.allSettled ` con los argumentos indicados y guarda el resultado en ` resultados `. |
| 473 | ` graphql<{ ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 474 | ` resumenIngresosLoteV2: ResumenVentas; ` | Especifica el valor o tipo de ` resumenIngresosLoteV2 ` mediante ` ResumenVentas `. |
| 475 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` CONSULTA_VENTAS, ` | Incluye ` CONSULTA_VENTAS ` en la lista de elementos, argumentos o campos actual. |
| 477 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 478 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 479 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` graphql<{ ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 482 | ` ingresosAdicionalesLoteV2: ` | Especifica el valor o tipo de ` ingresosAdicionalesLoteV2 ` con el contenido que sigue. |
| 483 | ` IngresoAdicional[]; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 484 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 485 | ` CONSULTA_ADICIONALES, ` | Incluye ` CONSULTA_ADICIONALES ` en la lista de elementos, argumentos o campos actual. |
| 486 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 487 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 488 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 489 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 493 | ` const [resultadoVentas, resultadoExtras] = ` | Declara ` [resultadoVentas, resultadoExtras] ` con el tipo o valor que sigue. |
| 494 | ` resultados; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 496 | ` if (resultadoVentas.status === "fulfilled") { ` | Decide si ejecuta la rama según ` (resultadoVentas.status === "fulfilled") `. |
| 497 | ` setVentas( ` | Invoca ` setVentas ` con los argumentos indicados. |
| 498 | ` resultadoVentas.value.resumenIngresosLoteV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 499 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 501 | ` setErrorVentas( ` | Invoca ` setErrorVentas ` con los argumentos indicados. |
| 502 | ` resultadoVentas.reason instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 503 | ` ? resultadoVentas.reason.message ` | Continúa la expresión con ` ? resultadoVentas.reason.message `. |
| 504 | ` : "No se pudieron consultar las ventas." ` | Continúa la expresión con ` : "No se pudieron consultar las ventas." `. |
| 505 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 506 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` if (resultadoExtras.status === "fulfilled") { ` | Decide si ejecuta la rama según ` (resultadoExtras.status === "fulfilled") `. |
| 509 | ` setAdicionales( ` | Invoca ` setAdicionales ` con los argumentos indicados. |
| 510 | ` resultadoExtras.value ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 511 | ` .ingresosAdicionalesLoteV2 ` | Continúa la expresión con ` .ingresosAdicionalesLoteV2 `. |
| 512 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 514 | ` setErrorExtras( ` | Invoca ` setErrorExtras ` con los argumentos indicados. |
| 515 | ` resultadoExtras.reason instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 516 | ` ? resultadoExtras.reason.message ` | Continúa la expresión con ` ? resultadoExtras.reason.message `. |
| 517 | ` : "No se pudieron consultar los ingresos adicionales." ` | Continúa la expresión con ` : "No se pudieron consultar los ingresos adicionales." `. |
| 518 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 519 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 522 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 526 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 527 | ` }, [loteId, inicio, fin, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 529 | ` const pendientes = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` pendientes `. |
| 530 | ` () => [ ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` ...(ventas?.ventas ?? []).map((venta) => ({ ` | Invoca ` ... ` con los argumentos indicados. |
| 532 | ` ...venta, ` | Continúa la expresión con ` ...venta, `. |
| 533 | `` clave: `detalle-${venta.detalleId}`, `` | Especifica el valor o tipo de ` clave ` mediante `` `detalle-${venta.detalleId}` ``. |
| 534 | ` individual: true as const, ` | Especifica el valor o tipo de ` individual ` mediante ` true as const `. |
| 535 | ` referencia: venta.ganadoCodigo, ` | Especifica el valor o tipo de ` referencia ` mediante ` venta.ganadoCodigo `. |
| 536 | ` })), ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` ...(ventas?.ventasColectivas ?? []).map((venta) => ({ ` | Invoca ` ... ` con los argumentos indicados. |
| 538 | ` ...venta, ` | Continúa la expresión con ` ...venta, `. |
| 539 | `` clave: `colectiva-${venta.ventaId}`, `` | Especifica el valor o tipo de ` clave ` mediante `` `colectiva-${venta.ventaId}` ``. |
| 540 | ` individual: false as const, ` | Especifica el valor o tipo de ` individual ` mediante ` false as const `. |
| 541 | `` referencia: `${venta.cantidad} cabezas`, `` | Especifica el valor o tipo de ` referencia ` mediante `` `${venta.cantidad} cabezas` ``. |
| 542 | ` })), ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` ].filter((venta) => (centavos(venta.pendiente) ?? 0) > 0), ` | Filtra los resultados con los criterios indicados. |
| 544 | ` [ventas] ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 545 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 547 | ` const ventaSeleccionada = pendientes.find( ` | Invoca ` pendientes.find ` con los argumentos indicados y guarda el resultado en ` ventaSeleccionada `. |
| 548 | ` (venta) => venta.clave === seleccionVenta ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 549 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` const cobrosDelPeriodo = [ ` | Declara ` cobrosDelPeriodo ` y le asigna ` [ `. |
| 551 | `` ...(ventas?.cobros ?? []).map((cobro) => ({ ...cobro, clave: `detalle-${cobro.id}` })), `` | Invoca ` ... ` con los argumentos indicados. |
| 552 | `` ...(ventas?.cobrosColectivos ?? []).map((cobro) => ({ ...cobro, clave: `colectivo-${cobro.id}` })), `` | Invoca ` ... ` con los argumentos indicados. |
| 553 | ` ].sort((a, b) => b.fecha.localeCompare(a.fecha)); ` | Ordena la colección de acuerdo con el criterio indicado. |
| 555 | ` const centavosExtras = adicionales.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` centavosExtras `. |
| 556 | ` (total, item) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 557 | ` total + (centavos(item.total) ?? 0), ` | Invoca ` centavos ` con los argumentos indicados. |
| 558 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 559 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 561 | ` const centavosCobros = ` | Declara ` centavosCobros ` con el tipo o valor que sigue. |
| 562 | ` centavos(ventas?.cobradoPeriodo ?? "") ?? 0; ` | Invoca ` centavos ` con los argumentos indicados. |
| 564 | ` const totalIngresado = ` | Declara ` totalIngresado ` con el tipo o valor que sigue. |
| 565 | ` centavosExtras + centavosCobros; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 567 | ` // Total calculado sin errores de punto flotante. ` | Comentario que describe ` Total calculado sin errores de punto flotante. `. |
| 568 | ` const totalSubproducto = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalSubproducto `. |
| 569 | ` const cant = milesimas(cantidad); ` | Invoca ` milesimas ` con los argumentos indicados y guarda el resultado en ` cant `. |
| 570 | ` const precio = centavos(precioUnitario); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` precio `. |
| 572 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 573 | ` cant === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 574 | ` precio === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 575 | ` cant <= 0 \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 576 | ` precio <= 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 577 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 578 | ` return null; ` | Devuelve ` null ` al llamador. |
| 579 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` return Math.floor( ` | Devuelve ` Math.floor( ` al llamador. |
| 582 | ` (cant * precio + 500) / 1000 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 583 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` }, [cantidad, precioUnitario]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 586 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 587 | ` setCategoria("SUBPRODUCTOS"); ` | Invoca ` setCategoria ` con los argumentos indicados. |
| 588 | ` setSeleccionVenta(""); ` | Invoca ` setSeleccionVenta ` con los argumentos indicados. |
| 589 | ` setConcepto(""); ` | Invoca ` setConcepto ` con los argumentos indicados. |
| 590 | ` setCantidad(""); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 591 | ` setUnidad("KG"); ` | Invoca ` setUnidad ` con los argumentos indicados. |
| 592 | ` setPrecioUnitario(""); ` | Invoca ` setPrecioUnitario ` con los argumentos indicados. |
| 593 | ` setMonto(""); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 594 | ` setMedio("EFECTIVO"); ` | Invoca ` setMedio ` con los argumentos indicados. |
| 595 | ` setFecha(fechaBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 596 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 597 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 598 | ` setAbierto(true); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 599 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 601 | ` // ========================================== ` | Comentario o separador visual del código. |
| 602 | ` // REGISTRAR INGRESO ` | Comentario que describe ` REGISTRAR INGRESO `. |
| 603 | ` // ========================================== ` | Comentario o separador visual del código. |
| 605 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 606 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 607 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 608 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 610 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 612 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 614 | ` if (!fecha \|\| fecha > fechaBolivia()) { ` | Decide si ejecuta la rama según ` (!fecha \|\| fecha > fechaBolivia()) `. |
| 615 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 616 | ` "Selecciona una fecha válida, no futura." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 617 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 619 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 621 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 623 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 624 | ` let respuestaGuardado: { ` | Declara ` respuestaGuardado ` con el tipo o valor que sigue. |
| 625 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 626 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 627 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 629 | ` if (categoria === "GANADO") { ` | Decide si ejecuta la rama según ` (categoria === "GANADO") `. |
| 630 | ` if (!ventaSeleccionada) { ` | Decide si ejecuta la rama según ` (!ventaSeleccionada) `. |
| 631 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 632 | ` "Selecciona una venta pendiente." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 633 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 636 | ` const importe = centavos(monto); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` importe `. |
| 638 | ` const saldo = centavos( ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` saldo `. |
| 639 | ` ventaSeleccionada.pendiente ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 640 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 642 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 643 | ` importe === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 644 | ` importe <= 0 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 645 | ` saldo === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 646 | ` importe > saldo ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 647 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 648 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 649 | ` "El abono debe ser positivo y no " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 650 | ` "superar el saldo pendiente." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 651 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 654 | ` if (fecha < ventaSeleccionada.fechaVenta) { ` | Decide si ejecuta la rama según ` (fecha < ventaSeleccionada.fechaVenta) `. |
| 655 | ` throw new Error("La fecha de cobro no puede ser anterior a la venta."); ` | Interrumpe la operación con ` new Error("La fecha de cobro no puede ser anterior a la venta."); `. |
| 656 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` const individual = ventaSeleccionada.individual; ` | Declara ` individual ` y le asigna ` ventaSeleccionada.individual `. |
| 659 | ` const resultado = await graphql<{ cobro: ResultadoCobro }>( ` | Declara ` resultado ` y le asigna ` await graphql<{ cobro: ResultadoCobro }>( `. |
| 660 | ` individual ? MUTACION_COBRO : MUTACION_COBRO_COLECTIVO, ` | Incluye ` individual ? MUTACION_COBRO : MUTACION_COBRO_COLECTIVO ` en la lista de elementos, argumentos o campos actual. |
| 661 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 662 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 663 | ` ...(individual ` | Invoca ` ... ` con los argumentos indicados. |
| 664 | ` ? { detalleId: ventaSeleccionada.detalleId } ` | Continúa la expresión con ` ? { detalleId: ventaSeleccionada.detalleId } `. |
| 665 | ` : { ventaId: ventaSeleccionada.ventaId }), ` | Continúa la expresión con ` : { ventaId: ventaSeleccionada.ventaId }), `. |
| 666 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 667 | ` monto: (importe / 100).toFixed(2), ` | Especifica el valor o tipo de ` monto ` mediante ` (importe / 100).toFixed(2) `. |
| 668 | ` medio, ` | Incluye ` medio ` en la lista de elementos, argumentos o campos actual. |
| 669 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 670 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 671 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` respuestaGuardado = resultado.cobro; ` | Asigna o pasa ` resultado.cobro; ` al nombre ` respuestaGuardado `. |
| 674 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 675 | ` if (!concepto.trim()) { ` | Decide si ejecuta la rama según ` (!concepto.trim()) `. |
| 676 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 677 | ` "Ingresa el concepto del ingreso." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 678 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 679 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 681 | ` let cantidadFinal: string; ` | Declara ` cantidadFinal ` con el tipo o valor que sigue. |
| 682 | ` let unidadFinal: string; ` | Declara ` unidadFinal ` con el tipo o valor que sigue. |
| 683 | ` let precioFinal: string; ` | Declara ` precioFinal ` con el tipo o valor que sigue. |
| 685 | ` if (categoria === "SUBPRODUCTOS") { ` | Decide si ejecuta la rama según ` (categoria === "SUBPRODUCTOS") `. |
| 686 | ` const cant = milesimas(cantidad); ` | Invoca ` milesimas ` con los argumentos indicados y guarda el resultado en ` cant `. |
| 687 | ` const precio = centavos(precioUnitario); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` precio `. |
| 689 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 690 | ` cant === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 691 | ` cant <= 0 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 692 | ` precio === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 693 | ` precio <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 694 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 695 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 696 | ` "Ingresa peso y precio válidos." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 697 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 698 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 701 | ` totalSubproducto === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 702 | ` totalSubproducto <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 703 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 704 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 705 | ` "El total debe ser mayor a cero." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 706 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 707 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 709 | ` cantidadFinal = ` | Inicia el valor de ` cantidadFinal `. |
| 710 | ` (cant / 1000).toFixed(3); ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 712 | ` unidadFinal = unidad; ` | Asigna o pasa ` unidad; ` al nombre ` unidadFinal `. |
| 714 | ` precioFinal = ` | Inicia el valor de ` precioFinal `. |
| 715 | ` (precio / 100).toFixed(2); ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 716 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 717 | ` const importe = centavos(monto); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` importe `. |
| 719 | ` if (importe === null \|\| importe <= 0) { ` | Decide si ejecuta la rama según ` (importe === null \|\| importe <= 0) `. |
| 720 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 721 | ` "Ingresa un importe válido." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 722 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 723 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 725 | ` cantidadFinal = "1.000"; ` | Asigna o pasa ` "1.000"; ` al nombre ` cantidadFinal `. |
| 726 | ` unidadFinal = "UNIDAD"; ` | Asigna o pasa ` "UNIDAD"; ` al nombre ` unidadFinal `. |
| 727 | ` precioFinal = ` | Inicia el valor de ` precioFinal `. |
| 728 | ` (importe / 100).toFixed(2); ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 729 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 731 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 732 | ` registrarIngresoAdicionalLoteV2: { ` | Especifica el valor o tipo de ` registrarIngresoAdicionalLoteV2 ` mediante ` { `. |
| 733 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 734 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 735 | ` ingresoId: string \| null; ` | Especifica el valor o tipo de ` ingresoId ` mediante ` string \| null `. |
| 736 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 738 | ` MUTACION_ADICIONAL, ` | Incluye ` MUTACION_ADICIONAL ` en la lista de elementos, argumentos o campos actual. |
| 739 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 740 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 741 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 742 | ` categoria, ` | Incluye ` categoria ` en la lista de elementos, argumentos o campos actual. |
| 743 | ` concepto: concepto.trim(), ` | Especifica el valor o tipo de ` concepto ` mediante ` concepto.trim() `. |
| 744 | ` cantidad: cantidadFinal, ` | Especifica el valor o tipo de ` cantidad ` mediante ` cantidadFinal `. |
| 745 | ` unidad: unidadFinal, ` | Especifica el valor o tipo de ` unidad ` mediante ` unidadFinal `. |
| 746 | ` precioUnitario: precioFinal, ` | Especifica el valor o tipo de ` precioUnitario ` mediante ` precioFinal `. |
| 747 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 748 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 749 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 750 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 751 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 753 | ` respuestaGuardado = ` | Inicia el valor de ` respuestaGuardado `. |
| 754 | ` resultado.registrarIngresoAdicionalLoteV2; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 755 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 757 | ` if (!respuestaGuardado.exito) { ` | Decide si ejecuta la rama según ` (!respuestaGuardado.exito) `. |
| 758 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 759 | ` respuestaGuardado.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 760 | ` "No se pudo guardar el ingreso." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 761 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 764 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 765 | ` setMensaje(respuestaGuardado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 766 | ` if (!inicio \|\| fecha < inicio) setInicio(fecha); ` | Decide si ejecuta la rama según ` (!inicio \|\| fecha < inicio) setInicio(fecha); `. |
| 767 | ` if (!fin \|\| fecha > fin) setFin(fecha); ` | Decide si ejecuta la rama según ` (!fin \|\| fecha > fin) setFin(fecha); `. |
| 768 | ` setRecarga((anterior) => anterior + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 769 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 770 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 771 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 772 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 773 | ` : "No se pudo registrar el ingreso." ` | Continúa la expresión con ` : "No se pudo registrar el ingreso." `. |
| 774 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 775 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 776 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 777 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 778 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 780 | ` // ========================================== ` | Comentario o separador visual del código. |
| 781 | ` // EXPORTAR INGRESOS EN CSV ` | Comentario que describe ` EXPORTAR INGRESOS EN CSV `. |
| 782 | ` // ========================================== ` | Comentario o separador visual del código. |
| 784 | ` function exportarCsv() { ` | Declara una función con el nombre ` exportarCsv `. |
| 785 | ` const escapar = (texto: string) => { ` | Declara ` escapar ` y le asigna ` (texto: string) => { `. |
| 786 | ` const seguro = /^[=+\-@\t\r]/.test(texto) ` | Invoca ` .test ` con los argumentos indicados y guarda el resultado en ` seguro `. |
| 787 | `` ? `'${texto}` `` | Continúa la expresión con `` ? `'${texto}` ``. |
| 788 | ` : texto; ` | Continúa la expresión con ` : texto; `. |
| 790 | `` return `"${seguro.replace(/"/g, '""')}"`; `` | Devuelve `` `"${seguro.replace(/"/g, '""')}"` `` al llamador. |
| 791 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 793 | ` const filas = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 794 | ` ["Tipo", "Fecha", "Concepto", "Monto Bs"], ` | Incluye ` ["Tipo", "Fecha", "Concepto", "Monto Bs"] ` en la lista de elementos, argumentos o campos actual. |
| 795 | ` ...cobrosDelPeriodo.map((cobro) => [ ` | Transforma cada elemento mediante la función indicada. |
| 796 | ` "Cobro de venta", ` | Incluye ` "Cobro de venta" ` en la lista de elementos, argumentos o campos actual. |
| 797 | ` cobro.fecha, ` | Incluye ` cobro.fecha ` en la lista de elementos, argumentos o campos actual. |
| 798 | `` `Venta ${cobro.numeroVenta}`, `` | Incluye `` `Venta ${cobro.numeroVenta}` `` en la lista de elementos, argumentos o campos actual. |
| 799 | ` cobro.monto, ` | Incluye ` cobro.monto ` en la lista de elementos, argumentos o campos actual. |
| 800 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 801 | ` ...adicionales.map((ingreso) => [ ` | Transforma cada elemento mediante la función indicada. |
| 802 | ` ingreso.categoria, ` | Incluye ` ingreso.categoria ` en la lista de elementos, argumentos o campos actual. |
| 803 | ` ingreso.fecha, ` | Incluye ` ingreso.fecha ` en la lista de elementos, argumentos o campos actual. |
| 804 | ` ingreso.concepto, ` | Incluye ` ingreso.concepto ` en la lista de elementos, argumentos o campos actual. |
| 805 | ` ingreso.total, ` | Incluye ` ingreso.total ` en la lista de elementos, argumentos o campos actual. |
| 806 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 807 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 809 | ` const contenido = ` | Declara ` contenido ` con el tipo o valor que sigue. |
| 810 | ` "\uFEFF" + ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 811 | ` filas ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 812 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 813 | ` fila.map(escapar).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 814 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 815 | ` .join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 817 | ` const url = URL.createObjectURL( ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 818 | ` new Blob([contenido], { ` | Invoca ` Blob ` con los argumentos indicados. |
| 819 | ` type: "text/csv;charset=utf-8", ` | Especifica el valor o tipo de ` type ` mediante ` "text/csv;charset=utf-8" `. |
| 820 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 821 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 823 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 825 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 826 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 827 | `` `ingresos-lote-${loteId}.csv`; `` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 829 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 830 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 831 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 833 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 834 | ` "w-full rounded-2xl border border-slate-200 " + ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 835 | ` "bg-[#f5f6f8] p-4 text-base text-slate-900 " + ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 836 | ` "outline-none focus:border-[#1c2c50] " + ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 837 | ` "focus:ring-2 focus:ring-slate-200"; ` | Especifica el valor o tipo de ` focus ` mediante ` ring-2 focus:ring-slate-200" `. |
| 839 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 840 | ` <div className="space-y-5 px-4 py-6 pb-12 sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 841 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 842 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 843 | ` <div> ` | Agrupa elementos en un contenedor. |
| 844 | ` <h2 className="text-2xl font-extrabold"> ` | Muestra el encabezado de una sección. |
| 845 | ` Ingresos del lote ` | Aporta texto o contenido al elemento abierto. |
| 846 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 848 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 849 | ` Cobros de ventas e ingresos adicionales ` | Aporta texto o contenido al elemento abierto. |
| 850 | ` </p> ` | Cierra el elemento ` p `. |
| 851 | ` </div> ` | Cierra el elemento ` div `. |
| 853 | ` <button ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 854 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 855 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 856 | ` className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold" `. |
| 857 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 858 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 859 | ` Nuevo ingreso ` | Aporta texto o contenido al elemento abierto. |
| 860 | ` </button> ` | Cierra el elemento ` button `. |
| 861 | ` </div> ` | Cierra el elemento ` div `. |
| 863 | ` {/* BALANCE DEL PERÍODO */} ` | Comentario que describe ` BALANCE DEL PERÍODO `. |
| 864 | ` <section className="rounded-3xl bg-[#1c2c50] p-6 text-white"> ` | Abre el elemento ` section `. |
| 865 | ` <p className="text-sm text-slate-200"> ` | Añade un párrafo. |
| 866 | ` Entradas de dinero del período ` | Aporta texto o contenido al elemento abierto. |
| 867 | ` </p> ` | Cierra el elemento ` p `. |
| 869 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 870 | ` {cargando \|\| errorVentas \|\| errorExtras ` | Aporta texto o contenido al elemento abierto. |
| 871 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 872 | ` : formatoBs(totalIngresado / 100)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 873 | ` </p> ` | Cierra el elemento ` p `. |
| 875 | ` <p className="mt-2 text-xs text-slate-300"> ` | Añade un párrafo. |
| 876 | ` Cobros de ventas + ingresos adicionales ` | Aporta texto o contenido al elemento abierto. |
| 877 | ` </p> ` | Cierra el elemento ` p `. |
| 878 | ` </section> ` | Cierra el elemento ` section `. |
| 880 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 881 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 882 | ` <p className="text-sm text-slate-500">Ventas confirmadas del período</p> ` | Añade un párrafo. |
| 883 | ` <p className="mt-2 text-xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 884 | ` {ventas ? dinero(ventas.vendidoPeriodo) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 885 | ` </p> ` | Cierra el elemento ` p `. |
| 886 | ` </div> ` | Cierra el elemento ` div `. |
| 887 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 888 | ` <p className="text-sm text-slate-500">Saldo pendiente de cobro</p> ` | Añade un párrafo. |
| 889 | ` <p className="mt-2 text-xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 890 | ` {ventas ? dinero(ventas.pendienteActual) : "—"} ` | Invoca ` dinero ` con los argumentos indicados. |
| 891 | ` </p> ` | Cierra el elemento ` p `. |
| 892 | ` </div> ` | Cierra el elemento ` div `. |
| 893 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 894 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 895 | ` Cobros del período ` | Aporta texto o contenido al elemento abierto. |
| 896 | ` </p> ` | Cierra el elemento ` p `. |
| 898 | ` <p className="mt-2 text-xl font-extrabold text-emerald-700"> ` | Añade un párrafo. |
| 899 | ` {ventas ` | Aporta texto o contenido al elemento abierto. |
| 900 | ` ? dinero(ventas.cobradoPeriodo) ` | Invoca ` dinero ` con los argumentos indicados. |
| 901 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 902 | ` </p> ` | Cierra el elemento ` p `. |
| 903 | ` </div> ` | Cierra el elemento ` div `. |
| 905 | ` <div className="rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 906 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 907 | ` Ingresos adicionales ` | Aporta texto o contenido al elemento abierto. |
| 908 | ` </p> ` | Cierra el elemento ` p `. |
| 910 | ` <p className="mt-2 text-xl font-extrabold text-emerald-700"> ` | Añade un párrafo. |
| 911 | ` {errorExtras \|\| cargando ` | Aporta texto o contenido al elemento abierto. |
| 912 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 913 | ` : formatoBs(centavosExtras / 100)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 914 | ` </p> ` | Cierra el elemento ` p `. |
| 915 | ` </div> ` | Cierra el elemento ` div `. |
| 916 | ` </div> ` | Cierra el elemento ` div `. |
| 918 | ` {/* FECHAS */} ` | Comentario que describe ` FECHAS `. |
| 919 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 920 | ` <label className="text-sm font-semibold"> ` | Etiqueta un campo. |
| 921 | ` Desde ` | Aporta texto o contenido al elemento abierto. |
| 922 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 923 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 924 | ` value={inicio} ` | Establece el valor mostrado o seleccionado mediante ` {inicio} `. |
| 925 | ` max={hoy} ` | Configura el atributo ` max ` mediante ` {hoy} `. |
| 926 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 927 | ` setInicio(evento.target.value) ` | Invoca ` setInicio ` con los argumentos indicados. |
| 928 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 929 | `` className={`${campo} mt-2`} `` | Aplica clases de estilo mediante `` {`${campo} mt-2`} ``. |
| 930 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 931 | ` </label> ` | Cierra el elemento ` label `. |
| 933 | ` <label className="text-sm font-semibold"> ` | Etiqueta un campo. |
| 934 | ` Hasta ` | Aporta texto o contenido al elemento abierto. |
| 935 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 936 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 937 | ` value={fin} ` | Establece el valor mostrado o seleccionado mediante ` {fin} `. |
| 938 | ` max={hoy} ` | Configura el atributo ` max ` mediante ` {hoy} `. |
| 939 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 940 | ` setFin(evento.target.value) ` | Invoca ` setFin ` con los argumentos indicados. |
| 941 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 942 | `` className={`${campo} mt-2`} `` | Aplica clases de estilo mediante `` {`${campo} mt-2`} ``. |
| 943 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 944 | ` </label> ` | Cierra el elemento ` label `. |
| 945 | ` </div> ` | Cierra el elemento ` div `. |
| 947 | ` <div className="flex gap-3"> ` | Agrupa elementos en un contenedor. |
| 948 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 949 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 950 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 951 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 952 | ` setRecarga((anterior) => anterior + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 953 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 954 | ` className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50" `. |
| 955 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 956 | ` <RefreshCw ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 957 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 958 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 959 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 960 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 961 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 962 | ` Actualizar ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 963 | ` </button> ` | Cierra el elemento ` button `. |
| 965 | ` <button ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 966 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 967 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 968 | ` cargando \|\| ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 969 | ` Boolean(errorVentas) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 970 | ` Boolean(errorExtras) ` | Invoca ` Boolean ` con los argumentos indicados. |
| 971 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 972 | ` onClick={exportarCsv} ` | Define la acción al pulsar mediante ` {exportarCsv} `. |
| 973 | ` className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50" `. |
| 974 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 975 | ` <Download size={17} /> ` | Renderiza el componente ` Download `. |
| 976 | ` CSV ` | Aporta texto o contenido al elemento abierto. |
| 977 | ` </button> ` | Cierra el elemento ` button `. |
| 978 | ` </div> ` | Cierra el elemento ` div `. |
| 980 | ` {mensaje && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 981 | ` <p ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 982 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 983 | ` className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" `. |
| 984 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 985 | ` <CheckCircle2 size={18} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 986 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 987 | ` </p> ` | Cierra el elemento ` p `. |
| 988 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 990 | ` {[errorVentas, errorExtras] ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 991 | ` .filter(Boolean) ` | Filtra los resultados con los criterios indicados. |
| 992 | ` .map((error) => ( ` | Transforma cada elemento mediante la función indicada. |
| 993 | ` <p ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 994 | ` key={error} ` | Identifica el elemento dentro de la lista de React mediante ` {error} `. |
| 995 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 996 | ` className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 997 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 998 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 999 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 1000 | ` </p> ` | Cierra el elemento ` p `. |
| 1001 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1003 | ` {cargando ? ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1004 | ` <p className="flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1005 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 1006 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 1007 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1008 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1009 | ` Consultando ingresos... ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1010 | ` </p> ` | Cierra el elemento ` p `. |
| 1011 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1012 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1013 | ` {/* INGRESOS EXTRA */} ` | Comentario que describe ` INGRESOS EXTRA `. |
| 1014 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1015 | ` <h3 className="text-lg font-extrabold"> ` | Abre el elemento ` h3 `. |
| 1016 | ` Subproductos y otros ingresos ` | Aporta texto o contenido al elemento abierto. |
| 1017 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1019 | ` {adicionales.length === 0 ? ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1020 | ` <div className="rounded-2xl bg-white p-8 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1021 | ` Sin ingresos adicionales en este período. ` | Aporta texto o contenido al elemento abierto. |
| 1022 | ` </div> ` | Cierra el elemento ` div `. |
| 1023 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1024 | ` adicionales.map((ingreso) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1025 | ` <article ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1026 | ` key={ingreso.id} ` | Identifica el elemento dentro de la lista de React mediante ` {ingreso.id} `. |
| 1027 | ` className="rounded-2xl bg-white p-4 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4 shadow-sm" `. |
| 1028 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1029 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1030 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1031 | ` <p className="font-bold"> ` | Añade un párrafo. |
| 1032 | ` {ingreso.concepto} ` | Aporta texto o contenido al elemento abierto. |
| 1033 | ` </p> ` | Cierra el elemento ` p `. |
| 1035 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1036 | ` {ingreso.categoria === "SUBPRODUCTOS" ` | Aporta texto o contenido al elemento abierto. |
| 1037 | ` ? "Subproductos" ` | Continúa la expresión con ` ? "Subproductos" `. |
| 1038 | ` : "Otros"} ` | Continúa la expresión con ` : "Otros"} `. |
| 1039 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 1040 | ` {ingreso.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1041 | ` </p> ` | Cierra el elemento ` p `. |
| 1043 | ` {ingreso.categoria === "SUBPRODUCTOS" && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1044 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1045 | ` {ingreso.cantidad} {ingreso.unidad} ` | Aporta texto o contenido al elemento abierto. |
| 1046 | ` {" × "} ` | Aporta texto o contenido al elemento abierto. |
| 1047 | ` {dinero(ingreso.precioUnitario)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1048 | ` </p> ` | Cierra el elemento ` p `. |
| 1049 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1051 | ` {ingreso.observacion && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1052 | ` <p className="mt-2 text-sm text-slate-600"> ` | Añade un párrafo. |
| 1053 | ` {ingreso.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 1054 | ` </p> ` | Cierra el elemento ` p `. |
| 1055 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1056 | ` </div> ` | Cierra el elemento ` div `. |
| 1058 | ` <strong className="text-emerald-700"> ` | Abre el elemento ` strong `. |
| 1059 | ` {dinero(ingreso.total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1060 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1061 | ` </div> ` | Cierra el elemento ` div `. |
| 1062 | ` </article> ` | Cierra el elemento ` article `. |
| 1063 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 1064 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1065 | ` </section> ` | Cierra el elemento ` section `. |
| 1067 | ` {/* COBROS DE VENTAS */} ` | Comentario que describe ` COBROS DE VENTAS `. |
| 1068 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1069 | ` <h3 className="text-lg font-extrabold"> ` | Abre el elemento ` h3 `. |
| 1070 | ` Cobros de ventas ` | Aporta texto o contenido al elemento abierto. |
| 1071 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1073 | ` {cobrosDelPeriodo.length === 0 ? ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1074 | ` <div className="rounded-2xl bg-white p-8 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1075 | ` Sin cobros en este período. ` | Aporta texto o contenido al elemento abierto. |
| 1076 | ` </div> ` | Cierra el elemento ` div `. |
| 1077 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1078 | ` cobrosDelPeriodo.map((cobro) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1079 | ` <article ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1080 | ` key={cobro.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {cobro.clave} `. |
| 1081 | ` className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm" `. |
| 1082 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1083 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1084 | ` <p className="font-bold"> ` | Añade un párrafo. |
| 1085 | ` Venta {cobro.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 1086 | ` </p> ` | Cierra el elemento ` p `. |
| 1088 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1089 | ` {cobro.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1090 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 1091 | ` {cobro.medio} ` | Aporta texto o contenido al elemento abierto. |
| 1092 | ` </p> ` | Cierra el elemento ` p `. |
| 1093 | ` </div> ` | Cierra el elemento ` div `. |
| 1095 | ` <strong className="text-emerald-700"> ` | Abre el elemento ` strong `. |
| 1096 | ` {dinero(cobro.monto)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1097 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1098 | ` </article> ` | Cierra el elemento ` article `. |
| 1099 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 1100 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1101 | ` </section> ` | Cierra el elemento ` section `. |
| 1102 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1103 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1105 | ` {/* FORMULARIO EMERGENTE */} ` | Comentario que describe ` FORMULARIO EMERGENTE `. |
| 1106 | ` {abierto && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1107 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 1109 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1110 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1111 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 1112 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1113 | ` if (!guardando) setAbierto(false); ` | Decide si ejecuta la rama según ` (!guardando) setAbierto(false); `. |
| 1114 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1115 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 1116 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1118 | ` <section ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1119 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1120 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1121 | ` aria-labelledby="titulo-nuevo-ingreso" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-nuevo-ingreso" `. |
| 1122 | ` className="relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl" `. |
| 1123 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1124 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 1125 | ` <div className="border-b px-5 pb-5 pt-4"> ` | Agrupa elementos en un contenedor. |
| 1126 | ` <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 1128 | ` <div className="flex items-center gap-4"> ` | Agrupa elementos en un contenedor. |
| 1129 | ` <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600"> ` | Agrupa elementos en un contenedor. |
| 1130 | ` <PiggyBank size={28} /> ` | Renderiza el componente ` PiggyBank `. |
| 1131 | ` </div> ` | Cierra el elemento ` div `. |
| 1133 | ` <div className="flex-1"> ` | Agrupa elementos en un contenedor. |
| 1134 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 1135 | ` id="titulo-nuevo-ingreso" ` | Configura el atributo ` id ` mediante ` "titulo-nuevo-ingreso" `. |
| 1136 | ` className="text-2xl font-extrabold" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold" `. |
| 1137 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1138 | ` Nuevo Ingreso ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1139 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1141 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1142 | ` Registra subproductos y otros ingresos ` | Aporta texto o contenido al elemento abierto. |
| 1143 | ` </p> ` | Cierra el elemento ` p `. |
| 1144 | ` </div> ` | Cierra el elemento ` div `. |
| 1146 | ` <button ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1147 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1148 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1149 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1150 | ` onClick={() => setAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setAbierto(false)} `. |
| 1151 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1152 | ` <X size={24} /> ` | Renderiza el componente ` X `. |
| 1153 | ` </button> ` | Cierra el elemento ` button `. |
| 1154 | ` </div> ` | Cierra el elemento ` div `. |
| 1155 | ` </div> ` | Cierra el elemento ` div `. |
| 1157 | ` <form ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1158 | ` onSubmit={(evento) => ` | Define la acción al enviar el formulario mediante ` {(evento) => `. |
| 1159 | ` void guardar(evento) ` | Invoca ` guardar ` con los argumentos indicados. |
| 1160 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1161 | ` className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-6 overflow-y-auto p-5" `. |
| 1162 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1164 | ` {/* CATEGORÍAS */} ` | Comentario que describe ` CATEGORÍAS `. |
| 1165 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1166 | ` <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold"> ` | Abre el elemento ` h3 `. |
| 1167 | ` Categoría ` | Aporta texto o contenido al elemento abierto. |
| 1168 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1170 | ` <div className="grid grid-cols-3 gap-2"> ` | Agrupa elementos en un contenedor. |
| 1171 | ` {([ ` | Abre o cierra los delimitadores de la estructura. |
| 1172 | ` ["GANADO", "Cobro de venta", Banknote], ` | Aporta texto o contenido al elemento abierto. |
| 1173 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1174 | ` "SUBPRODUCTOS", ` | Aporta texto o contenido al elemento abierto. |
| 1175 | ` "Subproductos", ` | Aporta texto o contenido al elemento abierto. |
| 1176 | ` Package, ` | Aporta texto o contenido al elemento abierto. |
| 1177 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1178 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1179 | ` "OTROS", ` | Aporta texto o contenido al elemento abierto. |
| 1180 | ` "Otros ingresos", ` | Aporta texto o contenido al elemento abierto. |
| 1181 | ` MoreHorizontal, ` | Aporta texto o contenido al elemento abierto. |
| 1182 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1183 | ` ] as const).map( ` | Transforma cada elemento mediante la función indicada. |
| 1184 | ` ([id, nombre, Icono]) => ( ` | Aporta texto o contenido al elemento abierto. |
| 1185 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1186 | ` key={id} ` | Identifica el elemento dentro de la lista de React mediante ` {id} `. |
| 1187 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1188 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1189 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1190 | ` setCategoria(id); ` | Invoca ` setCategoria ` con los argumentos indicados. |
| 1191 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 1192 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1193 | `` className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-2 text-xs ${ `` | Aplica clases de estilo mediante `` {`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-2 text-xs ${ ``. |
| 1194 | ` categoria === id ` | Aporta texto o contenido al elemento abierto. |
| 1195 | ` ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]" ` | Continúa la expresión con ` ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]" `. |
| 1196 | ` : "border-slate-200 bg-[#f5f6f8] text-slate-500" ` | Continúa la expresión con ` : "border-slate-200 bg-[#f5f6f8] text-slate-500" `. |
| 1197 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1198 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1199 | ` <Icono size={24} /> ` | Renderiza el componente ` Icono `. |
| 1200 | ` {nombre} ` | Aporta texto o contenido al elemento abierto. |
| 1201 | ` </button> ` | Cierra el elemento ` button `. |
| 1202 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1203 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1204 | ` </div> ` | Cierra el elemento ` div `. |
| 1205 | ` </section> ` | Cierra el elemento ` section `. |
| 1209 | ` {/* CAMPOS PARA VENTA */} ` | Comentario que describe ` CAMPOS PARA VENTA `. |
| 1210 | ` {categoria === "GANADO" && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1211 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1212 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 1213 | ` Registra un abono de una venta existente. ` | Aporta texto o contenido al elemento abierto. |
| 1214 | ` No se crea una segunda venta. ` | Aporta texto o contenido al elemento abierto. |
| 1215 | ` </p> ` | Cierra el elemento ` p `. |
| 1217 | ` <select ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1218 | ` required ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1219 | ` value={seleccionVenta} ` | Establece el valor mostrado o seleccionado mediante ` {seleccionVenta} `. |
| 1220 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1221 | ` cargando \|\| ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1222 | ` Boolean(errorVentas) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 1223 | ` pendientes.length === 0 \|\| ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1224 | ` guardando ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1226 | ` onChange={(evento) => { ` | Define la acción al cambiar el valor mediante ` {(evento) => { `. |
| 1227 | ` setSeleccionVenta(evento.target.value); ` | Invoca ` setSeleccionVenta ` con los argumentos indicados. |
| 1228 | ` setMonto(""); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 1229 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1230 | `` className={`${campo} disabled:cursor-not-allowed disabled:opacity-60`} `` | Aplica clases de estilo mediante `` {`${campo} disabled:cursor-not-allowed disabled:opacity-60`} ``. |
| 1231 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1232 | ` <option value=""> ` | Define una opción seleccionable. |
| 1233 | ` Seleccionar venta pendiente ` | Aporta texto o contenido al elemento abierto. |
| 1234 | ` </option> ` | Cierra el elemento ` option `. |
| 1236 | ` {pendientes.map((venta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1237 | ` <option ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1238 | ` key={venta.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {venta.clave} `. |
| 1239 | ` value={venta.clave} ` | Establece el valor mostrado o seleccionado mediante ` {venta.clave} `. |
| 1240 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1241 | ` {venta.numeroVenta} ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1242 | ` {" · "} ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1243 | ` {venta.referencia} ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1244 | ` {" · "} ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1245 | ` {dinero(venta.pendiente)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1246 | ` </option> ` | Cierra el elemento ` option `. |
| 1247 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1248 | ` </select> ` | Cierra el elemento ` select `. |
| 1250 | ` {ventaSeleccionada && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1251 | ` <p className="text-sm text-orange-700"> ` | Añade un párrafo. |
| 1252 | ` Pendiente:{" "} ` | Especifica el valor o tipo de ` Pendiente ` mediante ` {" "} `. |
| 1253 | ` <strong> ` | Abre el elemento ` strong `. |
| 1254 | ` {dinero( ` | Invoca ` dinero ` con los argumentos indicados. |
| 1255 | ` ventaSeleccionada.pendiente ` | Aporta texto o contenido al elemento abierto. |
| 1256 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1257 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1258 | ` </p> ` | Cierra el elemento ` p `. |
| 1259 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1261 | ` <input ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1262 | ` required ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1263 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1264 | ` placeholder="Monto del abono (Bs)" ` | Asigna o pasa ` "Monto del abono (Bs)" ` al nombre ` placeholder `. |
| 1265 | ` value={monto} ` | Establece el valor mostrado o seleccionado mediante ` {monto} `. |
| 1266 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1267 | ` !ventaSeleccionada \|\| guardando ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1268 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1269 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1270 | ` setMonto(evento.target.value) ` | Invoca ` setMonto ` con los argumentos indicados. |
| 1271 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1272 | `` className={`${campo} disabled:cursor-not-allowed disabled:opacity-60`} `` | Aplica clases de estilo mediante `` {`${campo} disabled:cursor-not-allowed disabled:opacity-60`} ``. |
| 1273 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1275 | ` <select ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1276 | ` value={medio} ` | Establece el valor mostrado o seleccionado mediante ` {medio} `. |
| 1277 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1278 | ` setMedio(evento.target.value) ` | Invoca ` setMedio ` con los argumentos indicados. |
| 1279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1280 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1281 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1282 | ` <option value="EFECTIVO"> ` | Define una opción seleccionable. |
| 1283 | ` Efectivo ` | Aporta texto o contenido al elemento abierto. |
| 1284 | ` </option> ` | Cierra el elemento ` option `. |
| 1285 | ` <option value="QR">QR</option> ` | Define una opción seleccionable. |
| 1286 | ` <option value="TRANSFERENCIA"> ` | Define una opción seleccionable. |
| 1287 | ` Transferencia ` | Aporta texto o contenido al elemento abierto. |
| 1288 | ` </option> ` | Cierra el elemento ` option `. |
| 1289 | ` <option value="OTRO">Otro</option> ` | Define una opción seleccionable. |
| 1290 | ` </select> ` | Cierra el elemento ` select `. |
| 1292 | ` {cargando && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1293 | ` <p ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1294 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 1295 | ` className="text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "text-sm text-slate-500" `. |
| 1296 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1297 | ` Consultando ventas pendientes... ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1298 | ` </p> ` | Cierra el elemento ` p `. |
| 1299 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1301 | ` {!cargando && errorVentas && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1302 | ` <p ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1303 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1304 | ` className="text-sm text-red-700" ` | Aplica clases de estilo mediante ` "text-sm text-red-700" `. |
| 1305 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1306 | ` No se pudo cargar la información ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1307 | ` de ventas. Utilizá Actualizar ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1308 | ` para volver a consultar. ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1309 | ` </p> ` | Cierra el elemento ` p `. |
| 1310 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1312 | ` {!cargando && ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1313 | ` !errorVentas && ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1314 | ` ventas !== null && ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1315 | ` pendientes.length === 0 && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1316 | ` <Link ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1317 | `` to={`/lotes/${loteId}?tab=ventas`} `` | Indica la ruta de destino mediante `` {`/lotes/${loteId}?tab=ventas`} ``. |
| 1318 | ` className="block text-sm font-semibold text-emerald-700 underline" ` | Aplica clases de estilo mediante ` "block text-sm font-semibold text-emerald-700 underline" `. |
| 1319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1320 | ` No hay ventas individuales con ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1321 | ` saldo pendiente. Ir a Ventas ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1322 | ` </Link> ` | Cierra el elemento ` Link `. |
| 1323 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1324 | ` </section> ` | Cierra el elemento ` section `. |
| 1325 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1327 | ` {/* SUBPRODUCTOS */} ` | Comentario que describe ` SUBPRODUCTOS `. |
| 1328 | ` {categoria === "SUBPRODUCTOS" && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1329 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1330 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1331 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1332 | ` maxLength={160} ` | Configura el atributo ` maxLength ` mediante ` {160} `. |
| 1333 | ` placeholder="Nombre del subproducto" ` | Configura el atributo ` placeholder ` mediante ` "Nombre del subproducto" `. |
| 1334 | ` value={concepto} ` | Establece el valor mostrado o seleccionado mediante ` {concepto} `. |
| 1335 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1336 | ` setConcepto(evento.target.value) ` | Invoca ` setConcepto ` con los argumentos indicados. |
| 1337 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1338 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1339 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1341 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1342 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1343 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1344 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 1345 | ` placeholder="Peso" ` | Configura el atributo ` placeholder ` mediante ` "Peso" `. |
| 1346 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 1347 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1348 | ` setCantidad(evento.target.value) ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 1349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1350 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1351 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1353 | ` <select ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1354 | ` value={unidad} ` | Establece el valor mostrado o seleccionado mediante ` {unidad} `. |
| 1355 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1356 | ` setUnidad(evento.target.value) ` | Invoca ` setUnidad ` con los argumentos indicados. |
| 1357 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1358 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1359 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1360 | ` <option value="KG"> ` | Define una opción seleccionable. |
| 1361 | ` Kilogramos ` | Aporta texto o contenido al elemento abierto. |
| 1362 | ` </option> ` | Cierra el elemento ` option `. |
| 1363 | ` <option value="LB"> ` | Define una opción seleccionable. |
| 1364 | ` Libras ` | Aporta texto o contenido al elemento abierto. |
| 1365 | ` </option> ` | Cierra el elemento ` option `. |
| 1366 | ` </select> ` | Cierra el elemento ` select `. |
| 1367 | ` </div> ` | Cierra el elemento ` div `. |
| 1369 | ` <input ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1370 | ` required ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1371 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1372 | `` placeholder={`Precio por ${ `` | Asigna o pasa `` {`Precio por ${ `` al nombre ` placeholder `. |
| 1373 | ` unidad === "KG" ? "kg" : "libra" ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1374 | `` } (Bs)`} `` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1375 | ` value={precioUnitario} ` | Establece el valor mostrado o seleccionado mediante ` {precioUnitario} `. |
| 1376 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1377 | ` setPrecioUnitario( ` | Invoca ` setPrecioUnitario ` con los argumentos indicados. |
| 1378 | ` evento.target.value ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1379 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1380 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1381 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1382 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1384 | ` <div className="rounded-2xl bg-slate-100 p-4"> ` | Agrupa elementos en un contenedor. |
| 1385 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1386 | ` Total calculado ` | Aporta texto o contenido al elemento abierto. |
| 1387 | ` </p> ` | Cierra el elemento ` p `. |
| 1389 | ` <p className="mt-1 text-xl font-extrabold"> ` | Añade un párrafo. |
| 1390 | ` {totalSubproducto === null ` | Aporta texto o contenido al elemento abierto. |
| 1391 | ` ? "Bs —" ` | Continúa la expresión con ` ? "Bs —" `. |
| 1392 | ` : formatoBs( ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 1393 | ` totalSubproducto / 100 ` | Aporta texto o contenido al elemento abierto. |
| 1394 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1395 | ` </p> ` | Cierra el elemento ` p `. |
| 1396 | ` </div> ` | Cierra el elemento ` div `. |
| 1397 | ` </section> ` | Cierra el elemento ` section `. |
| 1398 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1400 | ` {/* OTROS INGRESOS */} ` | Comentario que describe ` OTROS INGRESOS `. |
| 1401 | ` {categoria === "OTROS" && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1402 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1403 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1404 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1405 | ` maxLength={160} ` | Configura el atributo ` maxLength ` mediante ` {160} `. |
| 1406 | ` placeholder="Concepto del ingreso" ` | Configura el atributo ` placeholder ` mediante ` "Concepto del ingreso" `. |
| 1407 | ` value={concepto} ` | Establece el valor mostrado o seleccionado mediante ` {concepto} `. |
| 1408 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1409 | ` setConcepto(evento.target.value) ` | Invoca ` setConcepto ` con los argumentos indicados. |
| 1410 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1411 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1412 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1414 | ` <input ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1415 | ` required ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1416 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1417 | ` placeholder="Importe total (Bs)" ` | Asigna o pasa ` "Importe total (Bs)" ` al nombre ` placeholder `. |
| 1418 | ` value={monto} ` | Establece el valor mostrado o seleccionado mediante ` {monto} `. |
| 1419 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1420 | ` setMonto(evento.target.value) ` | Invoca ` setMonto ` con los argumentos indicados. |
| 1421 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1422 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1423 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1424 | ` </section> ` | Cierra el elemento ` section `. |
| 1425 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1427 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 1428 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1429 | ` <span className="flex items-center gap-2 text-sm font-bold"> ` | Agrupa contenido dentro de una línea. |
| 1430 | ` <CalendarDays size={18} /> ` | Renderiza el componente ` CalendarDays `. |
| 1431 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1432 | ` </span> ` | Cierra el elemento ` span `. |
| 1434 | ` <input ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1435 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1436 | ` required ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1437 | ` max={fechaBolivia()} ` | Asigna o pasa ` {fechaBolivia()} ` al nombre ` max `. |
| 1438 | ` min={categoria === "GANADO" ? ventaSeleccionada?.fechaVenta : undefined} ` | Asigna o pasa ` {categoria === "GANADO" ? ventaSeleccionada?.fechaVenta : undefined} ` al nombre ` min `. |
| 1439 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1440 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1441 | ` setFecha(evento.target.value) ` | Invoca ` setFecha ` con los argumentos indicados. |
| 1442 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1443 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1444 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1445 | ` </label> ` | Cierra el elemento ` label `. |
| 1447 | ` {/* OBSERVACIÓN */} ` | Comentario que describe ` OBSERVACIÓN `. |
| 1448 | ` <textarea ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1449 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 1450 | ` maxLength={1500} ` | Asigna o pasa ` {1500} ` al nombre ` maxLength `. |
| 1451 | ` placeholder="Descripción u observación (opcional)" ` | Asigna o pasa ` "Descripción u observación (opcional)" ` al nombre ` placeholder `. |
| 1452 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1453 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1454 | ` setObservacion(evento.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 1455 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1456 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1457 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1459 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1460 | ` <p ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1461 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1462 | ` className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 1463 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1464 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 1465 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1466 | ` </p> ` | Cierra el elemento ` p `. |
| 1467 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1469 | ` <button ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1470 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1471 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1472 | ` guardando \|\| ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1473 | ` (categoria === "GANADO" && ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1474 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1475 | ` cargando \|\| ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1476 | ` Boolean(errorVentas) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 1477 | ` !ventaSeleccionada ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1478 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 1479 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1480 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-4 font-extrabold text-slate-950 disabled:cursor-not-allowed disa… ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-4 font-extrabold text-slate-950 disabled:cursor-not-al… `. |
| 1481 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1482 | ` {guardando ? ( ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1483 | ` <LoaderCircle ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 1484 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 1485 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1486 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1487 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1488 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 1489 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1491 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 1492 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1493 | ` : "Agregar ingreso"} ` | Continúa la expresión con ` : "Agregar ingreso"} `. |
| 1494 | ` </button> ` | Cierra el elemento ` button `. |
| 1495 | ` </form> ` | Cierra el elemento ` form `. |
| 1496 | ` </section> ` | Cierra el elemento ` section `. |
| 1497 | ` </div> ` | Cierra el elemento ` div `. |
| 1498 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1499 | ` </div> ` | Cierra el elemento ` div `. |
| 1500 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1501 | ` } ` | Abre o cierra los delimitadores de la estructura. |
