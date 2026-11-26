# frontend/src/components/lotes/BalanceEconomicoLoteV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/BalanceEconomicoLoteV2.tsx)

677 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` ArrowDownCircle, ` | Incluye ` ArrowDownCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` ArrowUpCircle, ` | Incluye ` ArrowUpCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` TrendingUp, ` | Incluye ` TrendingUp ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 15 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 17 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 18 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 19 | ` fechaInicio?: string; ` | Define la propiedad opcional ` fechaInicio ` mediante ` string `. |
| 20 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` type Balance = { ` | Declara un tipo con el nombre ` Balance `. |
| 23 | ` ventasPeriodo: string; ` | Especifica el valor o tipo de ` ventasPeriodo ` mediante ` string `. |
| 24 | ` cobrosPeriodo: string; ` | Especifica el valor o tipo de ` cobrosPeriodo ` mediante ` string `. |
| 25 | ` gastosPeriodo: string; ` | Especifica el valor o tipo de ` gastosPeriodo ` mediante ` string `. |
| 26 | ` gastosDirectosPeriodo: string; ` | Especifica el valor o tipo de ` gastosDirectosPeriodo ` mediante ` string `. |
| 27 | ` gastosAnimalesPeriodo: string; ` | Especifica el valor o tipo de ` gastosAnimalesPeriodo ` mediante ` string `. |
| 28 | ` flujoOperativoParcial: string; ` | Especifica el valor o tipo de ` flujoOperativoParcial ` mediante ` string `. |
| 29 | ` saldoPendienteActual: string; ` | Especifica el valor o tipo de ` saldoPendienteActual ` mediante ` string `. |
| 30 | ` animalesVendidosPeriodo: number; ` | Especifica el valor o tipo de ` animalesVendidosPeriodo ` mediante ` number `. |
| 31 | ` costoCompraVendidos: string; ` | Especifica el valor o tipo de ` costoCompraVendidos ` mediante ` string `. |
| 32 | ` animalesSinCostoCompra: number; ` | Especifica el valor o tipo de ` animalesSinCostoCompra ` mediante ` number `. |
| 33 | ` margenEstimadoPeriodo: string \| null; ` | Especifica el valor o tipo de ` margenEstimadoPeriodo ` mediante ` string \| null `. |
| 34 | ` comprasColectivasPeriodo: string; ` | Especifica el valor o tipo de ` comprasColectivasPeriodo ` mediante ` string `. |
| 35 | ` costoBajasPeriodo: string; ` | Especifica el valor o tipo de ` costoBajasPeriodo ` mediante ` string `. |
| 36 | ` valorInventarioColectivoActual: string \| null; ` | Especifica el valor o tipo de ` valorInventarioColectivoActual ` mediante ` string \| null `. |
| 37 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` type DatosGraphQL = { ` | Declara un tipo con el nombre ` DatosGraphQL `. |
| 40 | ` balanceEconomicoLoteV2: Balance \| null; ` | Especifica el valor o tipo de ` balanceEconomicoLoteV2 ` mediante ` Balance \| null `. |
| 41 | ` ingresosAdicionalesLoteV2: { ` | Especifica el valor o tipo de ` ingresosAdicionalesLoteV2 ` mediante ` { `. |
| 42 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 43 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` type Resumen = { ` | Declara un tipo con el nombre ` Resumen `. |
| 47 | ` balance: Balance; ` | Especifica el valor o tipo de ` balance ` mediante ` Balance `. |
| 48 | ` ventas: number; ` | Especifica el valor o tipo de ` ventas ` mediante ` number `. |
| 49 | ` cobros: number; ` | Especifica el valor o tipo de ` cobros ` mediante ` number `. |
| 50 | ` compras: number; ` | Especifica el valor o tipo de ` compras ` mediante ` number `. |
| 51 | ` gastos: number; ` | Especifica el valor o tipo de ` gastos ` mediante ` number `. |
| 52 | ` adicionales: number; ` | Especifica el valor o tipo de ` adicionales ` mediante ` number `. |
| 53 | ` saldoRegistrado: number; ` | Especifica el valor o tipo de ` saldoRegistrado ` mediante ` number `. |
| 54 | ` costoVendido: number; ` | Especifica el valor o tipo de ` costoVendido ` mediante ` number `. |
| 55 | ` costoBajas: number; ` | Especifica el valor o tipo de ` costoBajas ` mediante ` number `. |
| 56 | ` inventario: number \| null; ` | Especifica el valor o tipo de ` inventario ` mediante ` number \| null `. |
| 57 | ` margen: number \| null; ` | Especifica el valor o tipo de ` margen ` mediante ` number \| null `. |
| 58 | ` pendiente: number; ` | Especifica el valor o tipo de ` pendiente ` mediante ` number `. |
| 59 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` // ======================================= ` | Comentario o separador visual del código. |
| 62 | ` // CONSULTA GRAPHQL ` | Comentario que describe ` CONSULTA GRAPHQL `. |
| 63 | ` // ======================================= ` | Comentario o separador visual del código. |
| 65 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 66 | ` query BalanceGestionLoteV2( ` | Declara una operación GraphQL de tipo ` query ` llamada ` BalanceGestionLoteV2 `. |
| 67 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 68 | ` $inicio: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date! `. |
| 69 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 70 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 72 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 73 | ` fechaInicio: $inicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio `. |
| 74 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 75 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` ventasPeriodo ` | Solicita los campos GraphQL ` ventasPeriodo ` para esta respuesta. |
| 77 | ` cobrosPeriodo ` | Solicita los campos GraphQL ` cobrosPeriodo ` para esta respuesta. |
| 78 | ` gastosPeriodo ` | Solicita los campos GraphQL ` gastosPeriodo ` para esta respuesta. |
| 79 | ` gastosDirectosPeriodo ` | Solicita los campos GraphQL ` gastosDirectosPeriodo ` para esta respuesta. |
| 80 | ` gastosAnimalesPeriodo ` | Solicita los campos GraphQL ` gastosAnimalesPeriodo ` para esta respuesta. |
| 81 | ` flujoOperativoParcial ` | Solicita los campos GraphQL ` flujoOperativoParcial ` para esta respuesta. |
| 82 | ` saldoPendienteActual ` | Solicita los campos GraphQL ` saldoPendienteActual ` para esta respuesta. |
| 83 | ` animalesVendidosPeriodo ` | Solicita los campos GraphQL ` animalesVendidosPeriodo ` para esta respuesta. |
| 84 | ` costoCompraVendidos ` | Solicita los campos GraphQL ` costoCompraVendidos ` para esta respuesta. |
| 85 | ` animalesSinCostoCompra ` | Solicita los campos GraphQL ` animalesSinCostoCompra ` para esta respuesta. |
| 86 | ` margenEstimadoPeriodo ` | Solicita los campos GraphQL ` margenEstimadoPeriodo ` para esta respuesta. |
| 87 | ` comprasColectivasPeriodo ` | Solicita los campos GraphQL ` comprasColectivasPeriodo ` para esta respuesta. |
| 88 | ` costoBajasPeriodo ` | Solicita los campos GraphQL ` costoBajasPeriodo ` para esta respuesta. |
| 89 | ` valorInventarioColectivoActual ` | Solicita los campos GraphQL ` valorInventarioColectivoActual ` para esta respuesta. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` ingresosAdicionalesLoteV2( ` | Invoca ` ingresosAdicionalesLoteV2 ` con los argumentos indicados. |
| 93 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 94 | ` fechaInicio: $inicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio `. |
| 95 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 96 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 98 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` // ======================================= ` | Comentario o separador visual del código. |
| 103 | ` // FECHA BOLIVIA ` | Comentario que describe ` FECHA BOLIVIA `. |
| 104 | ` // ======================================= ` | Comentario o separador visual del código. |
| 106 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 107 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 108 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 109 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 110 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 111 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 112 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 114 | ` const obtener = (tipo: string) => ` | Declara ` obtener ` y le asigna ` (tipo: string) => `. |
| 115 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 116 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 117 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 119 | `` return `${obtener("year")}-${obtener("month")}-${obtener("day")}`; `` | Devuelve `` `${obtener("year")}-${obtener("month")}-${obtener("day")}` `` al llamador. |
| 120 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` // ======================================= ` | Comentario o separador visual del código. |
| 123 | ` // COOKIE CSRF ` | Comentario que describe ` COOKIE CSRF `. |
| 124 | ` // ======================================= ` | Comentario o separador visual del código. |
| 126 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 127 | ` const item = document.cookie ` | Declara ` item ` y le asigna ` document.cookie `. |
| 128 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 129 | ` .map((p) => p.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 130 | ` .find((p) => ` | Invoca ` .find ` con los argumentos indicados. |
| 131 | `` p.startsWith(`${nombre}=`) `` | Invoca ` p.startsWith ` con los argumentos indicados. |
| 132 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` return item ` | Devuelve ` item ` al llamador. |
| 135 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 136 | ` item.slice(nombre.length + 1) ` | Invoca ` item.slice ` con los argumentos indicados. |
| 137 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` // ======================================= ` | Comentario o separador visual del código. |
| 142 | ` // MANEJO SEGURO DE IMPORTES ` | Comentario que describe ` MANEJO SEGURO DE IMPORTES `. |
| 143 | ` // ======================================= ` | Comentario o separador visual del código. |
| 145 | ` function aCentavos(valor: string): number { ` | Declara una función con el nombre ` aCentavos `. |
| 146 | ` const encontrado = valor ` | Declara ` encontrado ` y le asigna ` valor `. |
| 147 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 148 | ` .match( ` | Invoca ` .match ` con los argumentos indicados. |
| 149 | ` /^(-?)(\d+)(?:\.(\d{1,2}))?$/ ` | Invoca ` . ` con los argumentos indicados. |
| 150 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` if (!encontrado) { ` | Decide si ejecuta la rama según ` (!encontrado) `. |
| 153 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 154 | `` `Importe inválido: ${valor}` `` | Completa la declaración o expresión en ` aCentavos ` con el fragmento indicado. |
| 155 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` const entero = Number(encontrado[2]); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` entero `. |
| 160 | ` const decimal = Number( ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` decimal `. |
| 161 | ` (encontrado[3] ?? "").padEnd(2, "0") ` | Invoca ` .padEnd ` con los argumentos indicados. |
| 162 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` const centavos = ` | Declara ` centavos ` con el tipo o valor que sigue. |
| 165 | ` entero * 100 + decimal; ` | Completa la declaración o expresión en ` aCentavos ` con el fragmento indicado. |
| 167 | ` if (!Number.isSafeInteger(centavos)) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(centavos)) `. |
| 168 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 169 | ` "El importe supera el límite seguro." ` | Completa la declaración o expresión en ` aCentavos ` con el fragmento indicado. |
| 170 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` return encontrado[1] === "-" ` | Devuelve ` encontrado[1] === "-" ` al llamador. |
| 174 | ` ? -centavos ` | Continúa la expresión con ` ? -centavos `. |
| 175 | ` : centavos; ` | Continúa la expresión con ` : centavos; `. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` function bs(centavos: number): string { ` | Declara una función con el nombre ` bs `. |
| 179 | `` return `Bs ${(centavos / 100).toLocaleString("es-BO", { `` | Devuelve `` `Bs ${(centavos / 100).toLocaleString("es-BO", { `` al llamador. |
| 180 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 181 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 182 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` // ======================================= ` | Comentario o separador visual del código. |
| 186 | ` // CONSULTAR EL BALANCE ` | Comentario que describe ` CONSULTAR EL BALANCE `. |
| 187 | ` // ======================================= ` | Comentario o separador visual del código. |
| 189 | ` async function consultar( ` | Declara una función con el nombre ` consultar `. |
| 190 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 191 | ` inicio: string, ` | Especifica el valor o tipo de ` inicio ` mediante ` string `. |
| 192 | ` fin: string, ` | Especifica el valor o tipo de ` fin ` mediante ` string `. |
| 193 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 194 | ` ): Promise<Resumen> { ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 195 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 196 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 197 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 199 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 200 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 204 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 205 | ` "No se pudo preparar la sesión Django." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 206 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` const csrf = ` | Declara ` csrf ` con el tipo o valor que sigue. |
| 210 | ` (await csrfRespuesta.json()) as { ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 211 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 212 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 213 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 216 | ` cookie("csrftoken") \|\| ` | Invoca ` cookie ` con los argumentos indicados. |
| 217 | ` csrf.csrfToken \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 218 | ` csrf.csrf_token \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 219 | ` ""; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 221 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 222 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 223 | ` "Falta el token CSRF." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 228 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 229 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 231 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 232 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 233 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 234 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 235 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 236 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 238 | ` query: CONSULTA, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA `. |
| 239 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 240 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 241 | ` inicio, ` | Incluye ` inicio ` en la lista de elementos, argumentos o campos actual. |
| 242 | ` fin, ` | Incluye ` fin ` en la lista de elementos, argumentos o campos actual. |
| 243 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 249 | ` !(respuesta.headers.get("content-type") ?? "") ` | Invoca ` respuesta.headers.get ` con los argumentos indicados. |
| 250 | ` .includes("json") ` | Invoca ` .includes ` con los argumentos indicados. |
| 251 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 253 | `` `Django no devolvió JSON. HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 254 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` const json = ` | Declara ` json ` con el tipo o valor que sigue. |
| 258 | ` (await respuesta.json()) as { ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 259 | ` data?: DatosGraphQL \| null; ` | Define la propiedad opcional ` data ` mediante ` DatosGraphQL \| null `. |
| 260 | ` errors?: { ` | Define la propiedad opcional ` errors ` mediante ` { `. |
| 261 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 262 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` if (json.errors?.length) { ` | Decide si ejecuta la rama según ` (json.errors?.length) `. |
| 266 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 267 | ` json.errors ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 268 | ` .map((e) => e.message) ` | Transforma cada elemento mediante la función indicada. |
| 269 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 270 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` const balance = ` | Declara ` balance ` con el tipo o valor que sigue. |
| 274 | ` json.data?.balanceEconomicoLoteV2; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 276 | ` const adicionales = ` | Declara ` adicionales ` con el tipo o valor que sigue. |
| 277 | ` json.data?.ingresosAdicionalesLoteV2; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 279 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 280 | ` !respuesta.ok \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 281 | ` !balance \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 282 | ` !Array.isArray(adicionales) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 283 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 285 | ` "No se recibió el balance completo." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 286 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` // ===================================== ` | Comentario o separador visual del código. |
| 290 | ` // VENTAS Y COBROS ` | Comentario que describe ` VENTAS Y COBROS `. |
| 291 | ` // ===================================== ` | Comentario o separador visual del código. |
| 293 | ` const ventas = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` ventas `. |
| 294 | ` balance.ventasPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 295 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 297 | ` const cobros = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` cobros `. |
| 298 | ` balance.cobrosPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 299 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` const pendiente = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` pendiente `. |
| 302 | ` balance.saldoPendienteActual ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 303 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` // ===================================== ` | Comentario o separador visual del código. |
| 306 | ` // COMPRAS Y GASTOS ` | Comentario que describe ` COMPRAS Y GASTOS `. |
| 307 | ` // ===================================== ` | Comentario o separador visual del código. |
| 309 | ` const compras = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` compras `. |
| 310 | ` balance.comprasColectivasPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 311 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` const gastos = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` gastos `. |
| 314 | ` balance.gastosPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 315 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` const costoVendido = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` costoVendido `. |
| 318 | ` balance.costoCompraVendidos ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 319 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` const costoBajas = aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` costoBajas `. |
| 322 | ` balance.costoBajasPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 323 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` // ===================================== ` | Comentario o separador visual del código. |
| 326 | ` // INGRESOS ADICIONALES ` | Comentario que describe ` INGRESOS ADICIONALES `. |
| 327 | ` // ===================================== ` | Comentario o separador visual del código. |
| 329 | ` const adicionalesTotal = ` | Declara ` adicionalesTotal ` con el tipo o valor que sigue. |
| 330 | ` adicionales.reduce( ` | Acumula los elementos en un resultado. |
| 331 | ` (suma, ingreso) => ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 332 | ` suma + aCentavos(ingreso.total), ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 333 | ` 0 ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 334 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` // ===================================== ` | Comentario o separador visual del código. |
| 337 | ` // SALDO DE MOVIMIENTOS REGISTRADOS ` | Comentario que describe ` SALDO DE MOVIMIENTOS REGISTRADOS `. |
| 338 | ` // ` | Comentario o separador visual del código. |
| 339 | ` // NO ES GANANCIA. ` | Comentario que describe ` NO ES GANANCIA. `. |
| 340 | ` // ` | Comentario o separador visual del código. |
| 341 | ` // Las compras colectivas ya fueron ` | Comentario que describe ` Las compras colectivas ya fueron `. |
| 342 | ` // excluidas de gastosPeriodo. ` | Comentario que describe ` excluidas de gastosPeriodo. `. |
| 343 | ` // ===================================== ` | Comentario o separador visual del código. |
| 345 | ` const saldoRegistrado = ` | Declara ` saldoRegistrado ` con el tipo o valor que sigue. |
| 346 | ` cobros + ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 347 | ` adicionalesTotal - ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 348 | ` compras - ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 349 | ` gastos; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 351 | ` // ===================================== ` | Comentario o separador visual del código. |
| 352 | ` // VALOR INVENTARIO ` | Comentario que describe ` VALOR INVENTARIO `. |
| 353 | ` // ===================================== ` | Comentario o separador visual del código. |
| 355 | ` const inventario = ` | Declara ` inventario ` con el tipo o valor que sigue. |
| 356 | ` balance.valorInventarioColectivoActual === null ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 357 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 358 | ` : aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 359 | ` balance.valorInventarioColectivoActual ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 360 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` // ===================================== ` | Comentario o separador visual del código. |
| 363 | ` // MARGEN DEL BACKEND ` | Comentario que describe ` MARGEN DEL BACKEND `. |
| 364 | ` // ===================================== ` | Comentario o separador visual del código. |
| 366 | ` const margen = ` | Declara ` margen ` con el tipo o valor que sigue. |
| 367 | ` balance.margenEstimadoPeriodo === null ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 368 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 369 | ` : aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 370 | ` balance.margenEstimadoPeriodo ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 371 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 374 | ` ![ ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 375 | ` ventas, ` | Incluye ` ventas ` en la lista de elementos, argumentos o campos actual. |
| 376 | ` cobros, ` | Incluye ` cobros ` en la lista de elementos, argumentos o campos actual. |
| 377 | ` compras, ` | Incluye ` compras ` en la lista de elementos, argumentos o campos actual. |
| 378 | ` gastos, ` | Incluye ` gastos ` en la lista de elementos, argumentos o campos actual. |
| 379 | ` adicionalesTotal, ` | Incluye ` adicionalesTotal ` en la lista de elementos, argumentos o campos actual. |
| 380 | ` saldoRegistrado, ` | Incluye ` saldoRegistrado ` en la lista de elementos, argumentos o campos actual. |
| 381 | ` pendiente, ` | Incluye ` pendiente ` en la lista de elementos, argumentos o campos actual. |
| 382 | ` costoVendido, ` | Incluye ` costoVendido ` en la lista de elementos, argumentos o campos actual. |
| 383 | ` costoBajas, ` | Incluye ` costoBajas ` en la lista de elementos, argumentos o campos actual. |
| 384 | ` ].every(Number.isSafeInteger) ` | Invoca ` .every ` con los argumentos indicados. |
| 385 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 386 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 387 | ` "El resumen supera el rango numérico seguro." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 388 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` return { ` | Devuelve ` { ` al llamador. |
| 392 | ` balance, ` | Incluye ` balance ` en la lista de elementos, argumentos o campos actual. |
| 393 | ` ventas, ` | Incluye ` ventas ` en la lista de elementos, argumentos o campos actual. |
| 394 | ` cobros, ` | Incluye ` cobros ` en la lista de elementos, argumentos o campos actual. |
| 395 | ` compras, ` | Incluye ` compras ` en la lista de elementos, argumentos o campos actual. |
| 396 | ` gastos, ` | Incluye ` gastos ` en la lista de elementos, argumentos o campos actual. |
| 397 | ` adicionales: adicionalesTotal, ` | Especifica el valor o tipo de ` adicionales ` mediante ` adicionalesTotal `. |
| 398 | ` saldoRegistrado, ` | Incluye ` saldoRegistrado ` en la lista de elementos, argumentos o campos actual. |
| 399 | ` pendiente, ` | Incluye ` pendiente ` en la lista de elementos, argumentos o campos actual. |
| 400 | ` costoVendido, ` | Incluye ` costoVendido ` en la lista de elementos, argumentos o campos actual. |
| 401 | ` costoBajas, ` | Incluye ` costoBajas ` en la lista de elementos, argumentos o campos actual. |
| 402 | ` margen, ` | Incluye ` margen ` en la lista de elementos, argumentos o campos actual. |
| 403 | ` inventario, ` | Incluye ` inventario ` en la lista de elementos, argumentos o campos actual. |
| 404 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 405 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` // ======================================= ` | Comentario o separador visual del código. |
| 408 | ` // TARJETA DE INDICADORES ` | Comentario que describe ` TARJETA DE INDICADORES `. |
| 409 | ` // ======================================= ` | Comentario o separador visual del código. |
| 411 | ` function Indicador({ ` | Declara una función con el nombre ` Indicador `. |
| 412 | ` titulo, ` | Incluye ` titulo ` en la lista de elementos, argumentos o campos actual. |
| 413 | ` valor, ` | Incluye ` valor ` en la lista de elementos, argumentos o campos actual. |
| 414 | ` descripcion, ` | Incluye ` descripcion ` en la lista de elementos, argumentos o campos actual. |
| 415 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 417 | ` valor: string; ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 418 | ` descripcion?: string; ` | Define la propiedad opcional ` descripcion ` mediante ` string `. |
| 419 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 420 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 421 | ` <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 422 | ` <p className="text-xs font-semibold text-slate-500"> ` | Añade un párrafo. |
| 423 | ` {titulo} ` | Aporta texto o contenido al elemento abierto. |
| 424 | ` </p> ` | Cierra el elemento ` p `. |
| 426 | ` <p className="mt-2 text-xl font-black text-slate-900"> ` | Añade un párrafo. |
| 427 | ` {valor} ` | Aporta texto o contenido al elemento abierto. |
| 428 | ` </p> ` | Cierra el elemento ` p `. |
| 430 | ` {descripcion && ( ` | Completa la declaración o expresión en ` Indicador ` con el fragmento indicado. |
| 431 | ` <p className="mt-1 text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 432 | ` {descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 433 | ` </p> ` | Cierra el elemento ` p `. |
| 434 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` </div> ` | Cierra el elemento ` div `. |
| 436 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 437 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` // ======================================= ` | Comentario o separador visual del código. |
| 440 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 441 | ` // ======================================= ` | Comentario o separador visual del código. |
| 443 | ` export default function BalanceEconomicoLoteV2({ ` | Declara una función con el nombre ` BalanceEconomicoLoteV2 `. |
| 444 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 445 | ` fechaInicio, ` | Incluye ` fechaInicio ` en la lista de elementos, argumentos o campos actual. |
| 446 | ` }: Props) { ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 447 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 448 | ` useState<Resumen \| null>(null); ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 450 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 451 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 453 | ` const [error, setError] = ` | Declara ` [error, setError] ` con el tipo o valor que sigue. |
| 454 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 456 | ` const [recarga, setRecarga] = ` | Declara ` [recarga, setRecarga] ` con el tipo o valor que sigue. |
| 457 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 459 | ` const inicio = ` | Declara ` inicio ` con el tipo o valor que sigue. |
| 460 | ` fechaInicio \|\| "2000-01-01"; ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 462 | ` const fin = hoyBolivia(); ` | Invoca ` hoyBolivia ` con los argumentos indicados y guarda el resultado en ` fin `. |
| 464 | ` // ===================================== ` | Comentario o separador visual del código. |
| 465 | ` // ESCUCHAR CAMBIOS DEL LOTE ` | Comentario que describe ` ESCUCHAR CAMBIOS DEL LOTE `. |
| 466 | ` // ===================================== ` | Comentario o separador visual del código. |
| 468 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 469 | ` const actualizar = (evento: Event) => { ` | Declara ` actualizar ` y le asigna ` (evento: Event) => { `. |
| 470 | ` const actualizado = ( ` | Declara ` actualizado ` y le asigna ` ( `. |
| 471 | ` evento as CustomEvent<{ ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 472 | ` loteId?: string \| number; ` | Define la propiedad opcional ` loteId ` mediante ` string \| number `. |
| 473 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 474 | ` ).detail?.loteId; ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 476 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 477 | ` !actualizado \|\| ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 478 | ` String(actualizado) === String(loteId) ` | Invoca ` String ` con los argumentos indicados. |
| 479 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 480 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 481 | ` (valor) => valor + 1 ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 482 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 484 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` window.addEventListener( ` | Asocia la función indicada a un evento. |
| 487 | ` "bovimec:lote-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` lote-actualizado" `. |
| 488 | ` actualizar ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 489 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` return () => ` | Devuelve ` () => ` al llamador. |
| 492 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 493 | ` "bovimec:lote-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` lote-actualizado" `. |
| 494 | ` actualizar ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 495 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 496 | ` }, [loteId]); ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 498 | ` // ===================================== ` | Comentario o separador visual del código. |
| 499 | ` // CARGAR INFORMACIÓN ` | Comentario que describe ` CARGAR INFORMACIÓN `. |
| 500 | ` // ===================================== ` | Comentario o separador visual del código. |
| 502 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 503 | ` const controlador = ` | Declara ` controlador ` con el tipo o valor que sigue. |
| 504 | ` new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados. |
| 506 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 507 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 509 | ` void consultar( ` | Invoca ` consultar ` con los argumentos indicados. |
| 510 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 511 | ` inicio, ` | Incluye ` inicio ` en la lista de elementos, argumentos o campos actual. |
| 512 | ` fin, ` | Incluye ` fin ` en la lista de elementos, argumentos o campos actual. |
| 513 | ` controlador.signal ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 514 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 515 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 516 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 517 | ` setDatos(resultado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 518 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 519 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 521 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 522 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 524 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 525 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 526 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 527 | ` : "No se pudo cargar el balance." ` | Continúa la expresión con ` : "No se pudo cargar el balance." `. |
| 528 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 530 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 532 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 533 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 534 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 535 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` return () => ` | Devuelve ` () => ` al llamador. |
| 538 | ` controlador.abort(); ` | Invoca ` controlador.abort ` con los argumentos indicados. |
| 539 | ` }, [loteId, inicio, fin, recarga]); ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 541 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 542 | ` <section className="space-y-4"> ` | Abre el elemento ` section `. |
| 544 | ` {/* RESUMEN PRINCIPAL */} ` | Comentario que describe ` RESUMEN PRINCIPAL `. |
| 546 | ` <div className="rounded-[30px] bg-gradient-to-br from-[#1d2d50] to-[#324c78] p-6 text-white shadow-lg"> ` | Agrupa elementos en un contenedor. |
| 548 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 549 | ` <div> ` | Agrupa elementos en un contenedor. |
| 550 | ` <p className="text-sm text-slate-200"> ` | Añade un párrafo. |
| 551 | ` Resumen económico del lote ` | Aporta texto o contenido al elemento abierto. |
| 552 | ` </p> ` | Cierra el elemento ` p `. |
| 554 | ` <p className="mt-1 text-xs text-slate-300"> ` | Añade un párrafo. |
| 555 | ` Período: {inicio} al {fin} ` | Especifica el valor o tipo de ` Período ` mediante ` {inicio} al {fin} `. |
| 556 | ` </p> ` | Cierra el elemento ` p `. |
| 557 | ` </div> ` | Cierra el elemento ` div `. |
| 559 | ` <button ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 560 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 561 | ` title="Actualizar balance" ` | Asigna o pasa ` "Actualizar balance" ` al nombre ` title `. |
| 562 | ` aria-label="Actualizar balance" ` | Proporciona un nombre accesible mediante ` "Actualizar balance" `. |
| 563 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 564 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 565 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 566 | ` (valor) => valor + 1 ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 567 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 569 | ` className="rounded-xl bg-white/10 p-2 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-white/10 p-2 disabled:opacity-50" `. |
| 570 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` <RefreshCw ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 572 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 573 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 574 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 575 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 577 | ` </button> ` | Cierra el elemento ` button `. |
| 578 | ` </div> ` | Cierra el elemento ` div `. |
| 580 | ` <p className="mt-5 text-sm text-slate-200"> ` | Añade un párrafo. |
| 581 | ` Saldo de entradas y salidas registradas ` | Aporta texto o contenido al elemento abierto. |
| 582 | ` </p> ` | Cierra el elemento ` p `. |
| 584 | ` <h2 className="mt-1 text-4xl font-black text-[#ffff65]"> ` | Muestra el encabezado de una sección. |
| 585 | ` {datos ` | Aporta texto o contenido al elemento abierto. |
| 586 | ` ? bs(datos.saldoRegistrado) ` | Invoca ` bs ` con los argumentos indicados. |
| 587 | ` : "Bs —"} ` | Continúa la expresión con ` : "Bs —"} `. |
| 588 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 590 | ` <p className="mt-2 text-xs leading-5 text-slate-300"> ` | Añade un párrafo. |
| 591 | ` Cobros + ingresos adicionales − compras ` | Aporta texto o contenido al elemento abierto. |
| 592 | ` colectivas − gastos operativos. ` | Aporta texto o contenido al elemento abierto. |
| 593 | ` No es la ganancia neta ni verifica ` | Aporta texto o contenido al elemento abierto. |
| 594 | ` por sí solo que las compras hayan ` | Aporta texto o contenido al elemento abierto. |
| 595 | ` sido pagadas. ` | Aporta texto o contenido al elemento abierto. |
| 596 | ` </p> ` | Cierra el elemento ` p `. |
| 598 | ` <div className="mt-5 grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 600 | ` <div className="rounded-2xl bg-white/10 p-3"> ` | Agrupa elementos en un contenedor. |
| 601 | ` <p className="flex items-center gap-2 text-sm text-emerald-200"> ` | Añade un párrafo. |
| 602 | ` <ArrowUpCircle size={18} /> ` | Renderiza el componente ` ArrowUpCircle `. |
| 603 | ` Entradas registradas ` | Aporta texto o contenido al elemento abierto. |
| 604 | ` </p> ` | Cierra el elemento ` p `. |
| 606 | ` <p className="mt-1 font-bold"> ` | Añade un párrafo. |
| 607 | ` {datos ` | Aporta texto o contenido al elemento abierto. |
| 608 | ` ? bs( ` | Invoca ` bs ` con los argumentos indicados. |
| 609 | ` datos.cobros + ` | Aporta texto o contenido al elemento abierto. |
| 610 | ` datos.adicionales ` | Aporta texto o contenido al elemento abierto. |
| 611 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 612 | ` : "Bs —"} ` | Continúa la expresión con ` : "Bs —"} `. |
| 613 | ` </p> ` | Cierra el elemento ` p `. |
| 614 | ` </div> ` | Cierra el elemento ` div `. |
| 616 | ` <div className="rounded-2xl bg-white/10 p-3"> ` | Agrupa elementos en un contenedor. |
| 617 | ` <p className="flex items-center gap-2 text-sm text-orange-200"> ` | Añade un párrafo. |
| 618 | ` <ArrowDownCircle size={18} /> ` | Renderiza el componente ` ArrowDownCircle `. |
| 619 | ` Salidas registradas ` | Aporta texto o contenido al elemento abierto. |
| 620 | ` </p> ` | Cierra el elemento ` p `. |
| 622 | ` <p className="mt-1 font-bold"> ` | Añade un párrafo. |
| 623 | ` {datos ` | Aporta texto o contenido al elemento abierto. |
| 624 | ` ? bs( ` | Invoca ` bs ` con los argumentos indicados. |
| 625 | ` datos.compras + ` | Aporta texto o contenido al elemento abierto. |
| 626 | ` datos.gastos ` | Aporta texto o contenido al elemento abierto. |
| 627 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 628 | ` : "Bs —"} ` | Continúa la expresión con ` : "Bs —"} `. |
| 629 | ` </p> ` | Cierra el elemento ` p `. |
| 630 | ` </div> ` | Cierra el elemento ` div `. |
| 631 | ` </div> ` | Cierra el elemento ` div `. |
| 633 | ` {cargando && ( ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 634 | ` <p className="mt-3 flex items-center gap-2 text-sm text-slate-200"> ` | Añade un párrafo. |
| 635 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 636 | ` size={16} ` | Configura el atributo ` size ` mediante ` {16} `. |
| 637 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 638 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 639 | ` Cargando... ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 640 | ` </p> ` | Cierra el elemento ` p `. |
| 641 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 643 | ` {error && ( ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 644 | ` <p ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 645 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 646 | ` className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 647 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 648 | ` <AlertCircle ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 649 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 650 | ` className="mr-2 inline" ` | Aplica clases de estilo mediante ` "mr-2 inline" `. |
| 651 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` {error} ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 653 | ` </p> ` | Cierra el elemento ` p `. |
| 654 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 655 | ` </div> ` | Cierra el elemento ` div `. |
| 657 | ` {datos && ( ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 658 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 660 | ` {/* INDICADORES ECONÓMICOS */} ` | Comentario que describe ` INDICADORES ECONÓMICOS `. |
| 662 | ` <div className="grid grid-cols-2 gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 664 | ` <Indicador ` | Aporta texto o contenido al elemento abierto. |
| 665 | ` titulo="Ventas confirmadas" ` | Configura el atributo ` titulo ` mediante ` "Ventas confirmadas" `. |
| 666 | ` valor={bs(datos.ventas)} ` | Configura el atributo ` valor ` mediante ` {bs(datos.ventas)} `. |
| 667 | `` descripcion={`${datos.balance.animalesVendidosPeriodo} cabezas vendidas en el período`} `` | Configura el atributo ` descripcion ` mediante `` {`${datos.balance.animalesVendidosPeriodo} cabezas vendidas en el período`} ``. |
| 668 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 670 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 671 | ` titulo="Cobros realizados" ` | Asigna o pasa ` "Cobros realizados" ` al nombre ` titulo `. |
| 672 | ` valor={bs(datos.cobros)} ` | Asigna o pasa ` {bs(datos.cobros)} ` al nombre ` valor `. |
| 673 | ` descripcion="Por fecha efectiva de cobro" ` | Asigna o pasa ` "Por fecha efectiva de cobro" ` al nombre ` descripcion `. |
| 674 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 676 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 677 | ` titulo="Pendiente de cobro" ` | Asigna o pasa ` "Pendiente de cobro" ` al nombre ` titulo `. |
| 678 | ` valor={bs(datos.pendiente)} ` | Asigna o pasa ` {bs(datos.pendiente)} ` al nombre ` valor `. |
| 679 | ` descripcion="Saldo histórico actual del lote" ` | Asigna o pasa ` "Saldo histórico actual del lote" ` al nombre ` descripcion `. |
| 680 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 682 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 683 | ` titulo="Compras colectivas" ` | Asigna o pasa ` "Compras colectivas" ` al nombre ` titulo `. |
| 684 | ` valor={bs(datos.compras)} ` | Asigna o pasa ` {bs(datos.compras)} ` al nombre ` valor `. |
| 685 | ` descripcion="Adquisición de ganado, no gasto operativo" ` | Asigna o pasa ` "Adquisición de ganado, no gasto operativo" ` al nombre ` descripcion `. |
| 686 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 688 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 689 | ` titulo="Gastos operativos" ` | Asigna o pasa ` "Gastos operativos" ` al nombre ` titulo `. |
| 690 | ` valor={bs(datos.gastos)} ` | Asigna o pasa ` {bs(datos.gastos)} ` al nombre ` valor `. |
| 691 | ` descripcion="Excluye compras colectivas reclasificadas" ` | Asigna o pasa ` "Excluye compras colectivas reclasificadas" ` al nombre ` descripcion `. |
| 692 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 694 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 695 | ` titulo="Ingresos adicionales" ` | Asigna o pasa ` "Ingresos adicionales" ` al nombre ` titulo `. |
| 696 | ` valor={bs(datos.adicionales)} ` | Asigna o pasa ` {bs(datos.adicionales)} ` al nombre ` valor `. |
| 697 | ` descripcion="Separados de las ventas de ganado" ` | Asigna o pasa ` "Separados de las ventas de ganado" ` al nombre ` descripcion `. |
| 698 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` </div> ` | Cierra el elemento ` div `. |
| 701 | ` {/* MARGEN ESTIMADO */} ` | Comentario que describe ` MARGEN ESTIMADO `. |
| 703 | ` <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 705 | ` <div className="flex items-center gap-2 text-emerald-800"> ` | Agrupa elementos en un contenedor. |
| 706 | ` <TrendingUp size={20} /> ` | Renderiza el componente ` TrendingUp `. |
| 708 | ` <h3 className="font-extrabold"> ` | Abre el elemento ` h3 `. |
| 709 | ` Margen económico estimado ` | Aporta texto o contenido al elemento abierto. |
| 710 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 711 | ` </div> ` | Cierra el elemento ` div `. |
| 713 | ` <p className="mt-2 text-3xl font-black text-emerald-900"> ` | Añade un párrafo. |
| 714 | ` {datos.margen === null ` | Aporta texto o contenido al elemento abierto. |
| 715 | ` ? "Sin calcular" ` | Continúa la expresión con ` ? "Sin calcular" `. |
| 716 | ` : bs(datos.margen)} ` | Invoca ` bs ` con los argumentos indicados. |
| 717 | ` </p> ` | Cierra el elemento ` p `. |
| 719 | ` <p className="mt-2 text-xs leading-5 text-emerald-800"> ` | Añade un párrafo. |
| 720 | ` Ventas − costo de ganado vendido ` | Aporta texto o contenido al elemento abierto. |
| 721 | ` − costo de bajas − gastos operativos. ` | Aporta texto o contenido al elemento abierto. |
| 722 | ` No incluye ingresos adicionales, ` | Aporta texto o contenido al elemento abierto. |
| 723 | ` impuestos u otros ajustes ` | Aporta texto o contenido al elemento abierto. |
| 724 | ` no incorporados al modelo. ` | Aporta texto o contenido al elemento abierto. |
| 725 | ` </p> ` | Cierra el elemento ` p `. |
| 727 | ` {datos.balance.animalesSinCostoCompra > 0 && ( ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 728 | ` <p className="mt-2 text-sm font-semibold text-amber-800"> ` | Añade un párrafo. |
| 729 | ` Faltan costos para{" "} ` | Aporta texto o contenido al elemento abierto. |
| 730 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 731 | ` datos.balance ` | Aporta texto o contenido al elemento abierto. |
| 732 | ` .animalesSinCostoCompra ` | Continúa la expresión con ` .animalesSinCostoCompra `. |
| 733 | ` }{" "} ` | Aporta texto o contenido al elemento abierto. |
| 734 | ` animales vendidos. ` | Aporta texto o contenido al elemento abierto. |
| 735 | ` </p> ` | Cierra el elemento ` p `. |
| 736 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` </div> ` | Cierra el elemento ` div `. |
| 739 | ` {/* COSTOS E INVENTARIO */} ` | Comentario que describe ` COSTOS E INVENTARIO `. |
| 741 | ` <div className="grid grid-cols-2 gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 743 | ` <Indicador ` | Aporta texto o contenido al elemento abierto. |
| 744 | ` titulo="Costo de ganado vendido" ` | Configura el atributo ` titulo ` mediante ` "Costo de ganado vendido" `. |
| 745 | ` valor={bs(datos.costoVendido)} ` | Configura el atributo ` valor ` mediante ` {bs(datos.costoVendido)} `. |
| 746 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 748 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 749 | ` titulo="Costo de bajas" ` | Asigna o pasa ` "Costo de bajas" ` al nombre ` titulo `. |
| 750 | ` valor={bs(datos.costoBajas)} ` | Asigna o pasa ` {bs(datos.costoBajas)} ` al nombre ` valor `. |
| 751 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 753 | ` <Indicador ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 754 | ` titulo="Inventario colectivo actual" ` | Asigna o pasa ` "Inventario colectivo actual" ` al nombre ` titulo `. |
| 755 | ` valor={ ` | Asigna o pasa ` { ` al nombre ` valor `. |
| 756 | ` datos.inventario === null ` | Completa la declaración o expresión en ` BalanceEconomicoLoteV2 ` con el fragmento indicado. |
| 757 | ` ? "Sin valoración" ` | Continúa la expresión con ` ? "Sin valoración" `. |
| 758 | ` : bs(datos.inventario) ` | Invoca ` bs ` con los argumentos indicados. |
| 759 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 760 | ` descripcion="Valor actual, no exclusivamente del período filtrado" ` | Asigna o pasa ` "Valor actual, no exclusivamente del período filtrado" ` al nombre ` descripcion `. |
| 761 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` </div> ` | Cierra el elemento ` div `. |
| 764 | ` {/* EXPLICACIÓN */} ` | Comentario que describe ` EXPLICACIÓN `. |
| 766 | ` <div className="rounded-2xl border bg-white p-4 text-xs leading-6 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 768 | ` <p className="flex items-center gap-2 font-semibold text-slate-700"> ` | Añade un párrafo. |
| 769 | ` <Beef size={17} /> ` | Renderiza el componente ` Beef `. |
| 770 | ` Ganado y capital del lote ` | Aporta texto o contenido al elemento abierto. |
| 771 | ` </p> ` | Cierra el elemento ` p `. |
| 773 | ` <p className="mt-1"> ` | Añade un párrafo. |
| 774 | ` La compra de animales es adquisición ` | Aporta texto o contenido al elemento abierto. |
| 775 | ` de inventario. Al venderlos, su costo ` | Aporta texto o contenido al elemento abierto. |
| 776 | ` pasa al resultado; los animales ` | Aporta texto o contenido al elemento abierto. |
| 777 | ` restantes conservan su valor. ` | Aporta texto o contenido al elemento abierto. |
| 778 | ` Por eso el margen es diferente ` | Aporta texto o contenido al elemento abierto. |
| 779 | ` del saldo de movimientos. ` | Aporta texto o contenido al elemento abierto. |
| 780 | ` </p> ` | Cierra el elemento ` p `. |
| 782 | ` <p className="mt-2 flex items-center gap-2"> ` | Añade un párrafo. |
| 783 | ` <Package size={16} /> ` | Renderiza el componente ` Package `. |
| 784 | ` Los valores provienen del balance ` | Aporta texto o contenido al elemento abierto. |
| 785 | ` económico del backend, no de ` | Aporta texto o contenido al elemento abierto. |
| 786 | ` las descripciones de los gastos. ` | Aporta texto o contenido al elemento abierto. |
| 787 | ` </p> ` | Cierra el elemento ` p `. |
| 789 | ` <p className="mt-2 flex items-center gap-2"> ` | Añade un párrafo. |
| 790 | ` <Wallet size={16} /> ` | Renderiza el componente ` Wallet `. |
| 791 | ` El registro original de la compra ` | Aporta texto o contenido al elemento abierto. |
| 792 | ` histórica se conserva para auditoría. ` | Aporta texto o contenido al elemento abierto. |
| 793 | ` </p> ` | Cierra el elemento ` p `. |
| 794 | ` </div> ` | Cierra el elemento ` div `. |
| 795 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 796 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 797 | ` </section> ` | Cierra el elemento ` section `. |
| 798 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 799 | ` } ` | Abre o cierra los delimitadores de la estructura. |
