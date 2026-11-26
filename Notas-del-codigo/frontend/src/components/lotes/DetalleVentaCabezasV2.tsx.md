# frontend/src/components/lotes/DetalleVentaCabezasV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/DetalleVentaCabezasV2.tsx)

491 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Printer, ` | Incluye ` Printer ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 12 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 14 | ` type Cobro = { ` | Declara un tipo con el nombre ` Cobro `. |
| 15 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 16 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 17 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 18 | ` medio: string; ` | Especifica el valor o tipo de ` medio ` mediante ` string `. |
| 19 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 20 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` type Entrega = { ` | Declara un tipo con el nombre ` Entrega `. |
| 23 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 24 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 25 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 26 | ` lugar: string; ` | Especifica el valor o tipo de ` lugar ` mediante ` string `. |
| 27 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 28 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` type Historial = { ` | Declara un tipo con el nombre ` Historial `. |
| 31 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 32 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 33 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 34 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 35 | ` comprador: string; ` | Especifica el valor o tipo de ` comprador ` mediante ` string `. |
| 37 | ` cantidadVendida: number; ` | Especifica el valor o tipo de ` cantidadVendida ` mediante ` number `. |
| 38 | ` totalVenta: string; ` | Especifica el valor o tipo de ` totalVenta ` mediante ` string `. |
| 39 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 41 | ` cobrado: string; ` | Especifica el valor o tipo de ` cobrado ` mediante ` string `. |
| 42 | ` pendienteCobro: string; ` | Especifica el valor o tipo de ` pendienteCobro ` mediante ` string `. |
| 44 | ` cantidadEntregada: number; ` | Especifica el valor o tipo de ` cantidadEntregada ` mediante ` number `. |
| 45 | ` cantidadPendienteEntrega: number; ` | Especifica el valor o tipo de ` cantidadPendienteEntrega ` mediante ` number `. |
| 47 | ` cobros: Cobro[]; ` | Especifica el valor o tipo de ` cobros ` mediante ` Cobro[] `. |
| 48 | ` entregas: Entrega[]; ` | Especifica el valor o tipo de ` entregas ` mediante ` Entrega[] `. |
| 49 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 52 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 53 | ` onClose: () => void; ` | Especifica el valor o tipo de ` onClose ` mediante ` () => void `. |
| 54 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 56 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 57 | ` query HistorialVentaCabezas($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` HistorialVentaCabezas `. |
| 58 | ` historialVentaCabezasV2(ventaId: $ventaId) { ` | Solicita el campo GraphQL ` historialVentaCabezasV2 ` y abre su selección de campos internos. |
| 59 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 60 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 61 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 62 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 63 | ` comprador ` | Solicita los campos GraphQL ` comprador ` para esta respuesta. |
| 65 | ` cantidadVendida ` | Solicita los campos GraphQL ` cantidadVendida ` para esta respuesta. |
| 66 | ` totalVenta ` | Solicita los campos GraphQL ` totalVenta ` para esta respuesta. |
| 67 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 69 | ` cobrado ` | Solicita los campos GraphQL ` cobrado ` para esta respuesta. |
| 70 | ` pendienteCobro ` | Solicita los campos GraphQL ` pendienteCobro ` para esta respuesta. |
| 72 | ` cantidadEntregada ` | Solicita los campos GraphQL ` cantidadEntregada ` para esta respuesta. |
| 73 | ` cantidadPendienteEntrega ` | Solicita los campos GraphQL ` cantidadPendienteEntrega ` para esta respuesta. |
| 75 | ` cobros { ` | Solicita el campo GraphQL ` cobros ` y abre su selección de campos internos. |
| 76 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 77 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 78 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 79 | ` medio ` | Solicita los campos GraphQL ` medio ` para esta respuesta. |
| 80 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` entregas { ` | Solicita el campo GraphQL ` entregas ` y abre su selección de campos internos. |
| 84 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 85 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 86 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 87 | ` lugar ` | Solicita los campos GraphQL ` lugar ` para esta respuesta. |
| 88 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` function dinero(valor: string): string { ` | Declara una función con el nombre ` dinero `. |
| 95 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 97 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 98 | ` return "—"; ` | Devuelve ` "—" ` al llamador. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | `` return `Bs ${numero.toLocaleString("es-BO", { `` | Devuelve `` `Bs ${numero.toLocaleString("es-BO", { `` al llamador. |
| 102 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 103 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 104 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` function fechaLegible(valor: string): string { ` | Declara una función con el nombre ` fechaLegible `. |
| 108 | ` const fecha = valor.slice(0, 10); ` | Invoca ` valor.slice ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 110 | ` if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) `. |
| 111 | ` return valor; ` | Devuelve ` valor ` al llamador. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` const [anio, mes, dia] = fecha.split("-"); ` | Divide el texto según el separador indicado y guarda el resultado en ` [anio, mes, dia] `. |
| 116 | `` return `${dia}/${mes}/${anio}`; `` | Devuelve `` `${dia}/${mes}/${anio}` `` al llamador. |
| 117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` function csrfCookie(): string { ` | Declara una función con el nombre ` csrfCookie `. |
| 120 | ` const entrada = document.cookie ` | Declara ` entrada ` y le asigna ` document.cookie `. |
| 121 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 122 | ` .map((s) => s.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 123 | ` .find((s) => s.startsWith("csrftoken=")); ` | Invoca ` .find ` con los argumentos indicados. |
| 125 | ` return entrada ` | Devuelve ` entrada ` al llamador. |
| 126 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 127 | ` entrada.slice("csrftoken=".length) ` | Invoca ` entrada.slice ` con los argumentos indicados. |
| 128 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` async function obtenerHistorial( ` | Declara una función con el nombre ` obtenerHistorial `. |
| 133 | ` ventaId: string, ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 134 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 135 | ` ): Promise<Historial> { ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 136 | ` const inicio = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` inicio `. |
| 137 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 138 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 140 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 141 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` if (!inicio.ok) { ` | Decide si ejecuta la rama según ` (!inicio.ok) `. |
| 145 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 146 | ` "No se pudo preparar la sesión." ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 147 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` const csrf = (await inicio.json()) as { ` | Invoca ` inicio.json ` con los argumentos indicados y guarda el resultado en ` csrf `. |
| 151 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 152 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 153 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 156 | ` csrfCookie() \|\| ` | Invoca ` csrfCookie ` con los argumentos indicados. |
| 157 | ` csrf.csrfToken \|\| ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 158 | ` csrf.csrf_token \|\| ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 159 | ` ""; ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 161 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 162 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 163 | ` "Falta el token CSRF." ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 164 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 168 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 169 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 171 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 172 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 174 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 175 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 176 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 177 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 180 | ` query: CONSULTA, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA `. |
| 181 | ` variables: { ventaId }, ` | Especifica el valor o tipo de ` variables ` mediante ` { ventaId } `. |
| 182 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` const tipo = ` | Declara ` tipo ` con el tipo o valor que sigue. |
| 187 | ` respuesta.headers.get("content-type") \|\| ""; ` | Invoca ` respuesta.headers.get ` con los argumentos indicados. |
| 189 | ` if (!tipo.includes("application/json")) { ` | Decide si ejecuta la rama según ` (!tipo.includes("application/json")) `. |
| 190 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 191 | `` `GraphQL no devolvió JSON (HTTP ${respuesta.status}).` `` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 192 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` const json = (await respuesta.json()) as { ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` json `. |
| 196 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 197 | ` historialVentaCabezasV2: Historial; ` | Especifica el valor o tipo de ` historialVentaCabezasV2 ` mediante ` Historial `. |
| 198 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 201 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 202 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` if (json.errors?.length) { ` | Decide si ejecuta la rama según ` (json.errors?.length) `. |
| 206 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 207 | ` json.errors ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 208 | ` .map((e) => e.message) ` | Transforma cada elemento mediante la función indicada. |
| 209 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 210 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 214 | ` !respuesta.ok \|\| ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 215 | ` !json.data?.historialVentaCabezasV2 ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 216 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 218 | ` "No fue posible cargar el detalle de esta venta." ` | Completa la declaración o expresión en ` obtenerHistorial ` con el fragmento indicado. |
| 219 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` return json.data.historialVentaCabezasV2; ` | Devuelve ` json.data.historialVentaCabezasV2 ` al llamador. |
| 223 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` // ========================================= ` | Comentario o separador visual del código. |
| 226 | ` // DETALLE DE VENTA Y COMPROBANTE ` | Comentario que describe ` DETALLE DE VENTA Y COMPROBANTE `. |
| 227 | ` // ========================================= ` | Comentario o separador visual del código. |
| 229 | ` export default function DetalleVentaCabezasV2({ ` | Declara una función con el nombre ` DetalleVentaCabezasV2 `. |
| 230 | ` ventaId, ` | Incluye ` ventaId ` en la lista de elementos, argumentos o campos actual. |
| 231 | ` onClose, ` | Incluye ` onClose ` en la lista de elementos, argumentos o campos actual. |
| 232 | ` }: Props) { ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 233 | ` const [detalle, setDetalle] = ` | Declara ` [detalle, setDetalle] ` con el tipo o valor que sigue. |
| 234 | ` useState<Historial \| null>(null); ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 236 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 237 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 238 | ` const [actualizacion, setActualizacion] = ` | Declara ` [actualizacion, setActualizacion] ` con el tipo o valor que sigue. |
| 239 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 241 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 242 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 244 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 245 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 246 | ` setDetalle(null); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 248 | ` void obtenerHistorial( ` | Invoca ` obtenerHistorial ` con los argumentos indicados. |
| 249 | ` ventaId, ` | Incluye ` ventaId ` en la lista de elementos, argumentos o campos actual. |
| 250 | ` controlador.signal ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 251 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` .then((valor) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 253 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 254 | ` setDetalle(valor); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 255 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 258 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 259 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 260 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 261 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 262 | ` : "Error al cargar el detalle." ` | Continúa la expresión con ` : "Error al cargar el detalle." `. |
| 263 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 267 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 268 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 269 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 273 | ` }, [ventaId, actualizacion]); ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 275 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 276 | ` <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 278 | ` {/* ESTILO SOLO PARA IMPRESIÓN */} ` | Comentario que describe ` ESTILO SOLO PARA IMPRESIÓN `. |
| 280 | ` <style> ` | Abre el elemento ` style `. |
| 281 | `` {` `` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` @media print { ` | Aporta texto o contenido al elemento abierto. |
| 283 | ` @page { ` | Aporta texto o contenido al elemento abierto. |
| 284 | ` margin: 14mm; ` | Especifica el valor o tipo de ` margin ` mediante ` 14mm `. |
| 285 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` body * { ` | Aporta texto o contenido al elemento abierto. |
| 288 | ` visibility: hidden !important; ` | Especifica el valor o tipo de ` visibility ` mediante ` hidden !important `. |
| 289 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` #bovimec-comprobante, ` | Comentario que describe ` bovimec-comprobante, `. |
| 292 | ` #bovimec-comprobante * { ` | Comentario que describe ` bovimec-comprobante * { `. |
| 293 | ` visibility: visible !important; ` | Especifica el valor o tipo de ` visibility ` mediante ` visible !important `. |
| 294 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` #bovimec-comprobante { ` | Comentario que describe ` bovimec-comprobante { `. |
| 297 | ` position: absolute !important; ` | Especifica el valor o tipo de ` position ` mediante ` absolute !important `. |
| 298 | ` left: 0 !important; ` | Especifica el valor o tipo de ` left ` mediante ` 0 !important `. |
| 299 | ` top: 0 !important; ` | Especifica el valor o tipo de ` top ` mediante ` 0 !important `. |
| 300 | ` width: 100% !important; ` | Especifica el valor o tipo de ` width ` mediante ` 100% !important `. |
| 301 | ` max-height: none !important; ` | Especifica el valor o tipo de ` max-height ` mediante ` none !important `. |
| 302 | ` overflow: visible !important; ` | Especifica el valor o tipo de ` overflow ` mediante ` visible !important `. |
| 303 | ` border: 0 !important; ` | Especifica el valor o tipo de ` border ` mediante ` 0 !important `. |
| 304 | ` box-shadow: none !important; ` | Especifica el valor o tipo de ` box-shadow ` mediante ` none !important `. |
| 305 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` #bovimec-comprobante .no-imprimir { ` | Comentario que describe ` bovimec-comprobante .no-imprimir { `. |
| 308 | ` display: none !important; ` | Especifica el valor o tipo de ` display ` mediante ` none !important `. |
| 309 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | `` `} `` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` </style> ` | Cierra el elemento ` style `. |
| 314 | ` <section ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 315 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 316 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 317 | ` aria-labelledby="bovimec-detalle-titulo" ` | Configura el atributo ` aria-labelledby ` mediante ` "bovimec-detalle-titulo" `. |
| 318 | ` className="max-h-[96dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "max-h-[96dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl" `. |
| 319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 322 | ` <header className="no-imprimir mb-4 flex items-center justify-between gap-3"> ` | Identifica el encabezado de la página o sección. |
| 323 | ` <h3 ` | Aporta texto o contenido al elemento abierto. |
| 324 | ` id="bovimec-detalle-titulo" ` | Configura el atributo ` id ` mediante ` "bovimec-detalle-titulo" `. |
| 325 | ` className="text-xl font-extrabold text-slate-900" ` | Aplica clases de estilo mediante ` "text-xl font-extrabold text-slate-900" `. |
| 326 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` Detalle de venta ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 328 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 330 | ` <button ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 331 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 332 | ` onClick={onClose} ` | Define la acción al pulsar mediante ` {onClose} `. |
| 333 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 334 | ` className="rounded-xl border p-2" ` | Aplica clases de estilo mediante ` "rounded-xl border p-2" `. |
| 335 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` <X size={20} /> ` | Renderiza el componente ` X `. |
| 337 | ` </button> ` | Cierra el elemento ` button `. |
| 338 | ` </header> ` | Cierra el elemento ` header `. |
| 340 | ` {cargando && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 341 | ` <p className="flex items-center gap-2 p-5 text-sm text-slate-500"> ` | Añade un párrafo. |
| 342 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 343 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 344 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 345 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` Cargando historial... ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 347 | ` </p> ` | Cierra el elemento ` p `. |
| 348 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 350 | ` {error && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 351 | ` <p ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 352 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 353 | ` className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 354 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 356 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 357 | ` </p> ` | Cierra el elemento ` p `. |
| 358 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` {/* COMPROBANTE */} ` | Comentario que describe ` COMPROBANTE `. |
| 362 | ` {detalle && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 363 | ` <article ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 364 | ` id="bovimec-comprobante" ` | Asigna o pasa ` "bovimec-comprobante" ` al nombre ` id `. |
| 365 | ` className="space-y-5 rounded-2xl border border-slate-200 p-5 text-slate-900" ` | Aplica clases de estilo mediante ` "space-y-5 rounded-2xl border border-slate-200 p-5 text-slate-900" `. |
| 366 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 368 | ` <div className="border-b pb-4 text-center"> ` | Agrupa elementos en un contenedor. |
| 369 | ` <h4 className="text-2xl font-black"> ` | Abre el elemento ` h4 `. |
| 370 | ` BoviMec-V2 ` | Aporta texto o contenido al elemento abierto. |
| 371 | ` </h4> ` | Cierra el elemento ` h4 `. |
| 373 | ` <p className="text-xs uppercase tracking-wide text-slate-500"> ` | Añade un párrafo. |
| 374 | ` Comprobante informativo de venta ` | Aporta texto o contenido al elemento abierto. |
| 375 | ` </p> ` | Cierra el elemento ` p `. |
| 377 | ` <p className="mt-2 text-sm font-bold"> ` | Añade un párrafo. |
| 378 | ` {detalle.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 379 | ` </p> ` | Cierra el elemento ` p `. |
| 381 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 382 | ` {fechaLegible(detalle.fecha)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 383 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 384 | ` {detalle.estado} ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` </p> ` | Cierra el elemento ` p `. |
| 386 | ` </div> ` | Cierra el elemento ` div `. |
| 388 | ` {/* INFORMACIÓN GENERAL */} ` | Comentario que describe ` INFORMACIÓN GENERAL `. |
| 390 | ` <div className="space-y-1 text-sm"> ` | Agrupa elementos en un contenedor. |
| 391 | ` <p> ` | Añade un párrafo. |
| 392 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 393 | ` Comprador: ` | Especifica el valor o tipo de ` Comprador ` con el contenido que sigue. |
| 394 | ` </span>{" "} ` | Cierra el elemento ` span `. |
| 395 | ` <strong> ` | Abre el elemento ` strong `. |
| 396 | ` {detalle.comprador} ` | Aporta texto o contenido al elemento abierto. |
| 397 | ` </strong> ` | Cierra el elemento ` strong `. |
| 398 | ` </p> ` | Cierra el elemento ` p `. |
| 400 | ` <p> ` | Añade un párrafo. |
| 401 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 402 | ` Cantidad: ` | Especifica el valor o tipo de ` Cantidad ` con el contenido que sigue. |
| 403 | ` </span>{" "} ` | Cierra el elemento ` span `. |
| 404 | ` <strong> ` | Abre el elemento ` strong `. |
| 405 | ` {detalle.cantidadVendida} bovinos ` | Aporta texto o contenido al elemento abierto. |
| 406 | ` </strong> ` | Cierra el elemento ` strong `. |
| 407 | ` </p> ` | Cierra el elemento ` p `. |
| 409 | ` <p> ` | Añade un párrafo. |
| 410 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 411 | ` Total vendido: ` | Aporta texto o contenido al elemento abierto. |
| 412 | ` </span>{" "} ` | Cierra el elemento ` span `. |
| 413 | ` <strong> ` | Abre el elemento ` strong `. |
| 414 | ` {dinero(detalle.totalVenta)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 415 | ` </strong> ` | Cierra el elemento ` strong `. |
| 416 | ` </p> ` | Cierra el elemento ` p `. |
| 418 | ` {detalle.observacion && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 419 | ` <p className="whitespace-pre-wrap break-words"> ` | Añade un párrafo. |
| 420 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 421 | ` Observaciones: ` | Especifica el valor o tipo de ` Observaciones ` con el contenido que sigue. |
| 422 | ` </span>{" "} ` | Cierra el elemento ` span `. |
| 423 | ` {detalle.observacion} ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 424 | ` </p> ` | Cierra el elemento ` p `. |
| 425 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 426 | ` </div> ` | Cierra el elemento ` div `. |
| 428 | ` {/* BALANCE */} ` | Comentario que describe ` BALANCE `. |
| 430 | ` <div className="grid grid-cols-2 gap-2 text-sm"> ` | Agrupa elementos en un contenedor. |
| 431 | ` <div className="rounded-xl bg-emerald-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 432 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 433 | ` Cobrado ` | Aporta texto o contenido al elemento abierto. |
| 434 | ` </p> ` | Cierra el elemento ` p `. |
| 436 | ` <strong> ` | Abre el elemento ` strong `. |
| 437 | ` {dinero(detalle.cobrado)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 438 | ` </strong> ` | Cierra el elemento ` strong `. |
| 439 | ` </div> ` | Cierra el elemento ` div `. |
| 441 | ` <div className="rounded-xl bg-amber-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 442 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 443 | ` Por cobrar ` | Aporta texto o contenido al elemento abierto. |
| 444 | ` </p> ` | Cierra el elemento ` p `. |
| 446 | ` <strong> ` | Abre el elemento ` strong `. |
| 447 | ` {dinero(detalle.pendienteCobro)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 448 | ` </strong> ` | Cierra el elemento ` strong `. |
| 449 | ` </div> ` | Cierra el elemento ` div `. |
| 451 | ` <div className="rounded-xl bg-slate-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 452 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 453 | ` Entregados ` | Aporta texto o contenido al elemento abierto. |
| 454 | ` </p> ` | Cierra el elemento ` p `. |
| 456 | ` <strong> ` | Abre el elemento ` strong `. |
| 457 | ` {detalle.cantidadEntregada} ` | Aporta texto o contenido al elemento abierto. |
| 458 | ` </strong> ` | Cierra el elemento ` strong `. |
| 459 | ` </div> ` | Cierra el elemento ` div `. |
| 461 | ` <div className="rounded-xl bg-slate-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 462 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 463 | ` Por entregar ` | Aporta texto o contenido al elemento abierto. |
| 464 | ` </p> ` | Cierra el elemento ` p `. |
| 466 | ` <strong> ` | Abre el elemento ` strong `. |
| 467 | ` {detalle.cantidadPendienteEntrega} ` | Aporta texto o contenido al elemento abierto. |
| 468 | ` </strong> ` | Cierra el elemento ` strong `. |
| 469 | ` </div> ` | Cierra el elemento ` div `. |
| 470 | ` </div> ` | Cierra el elemento ` div `. |
| 472 | ` {/* HISTORIAL DE PAGOS */} ` | Comentario que describe ` HISTORIAL DE PAGOS `. |
| 474 | ` <section> ` | Abre el elemento ` section `. |
| 475 | ` <h5 className="mb-2 font-extrabold"> ` | Abre el elemento ` h5 `. |
| 476 | ` Historial de cobros ` | Aporta texto o contenido al elemento abierto. |
| 477 | ` </h5> ` | Cierra el elemento ` h5 `. |
| 479 | ` {detalle.cobros.length === 0 ? ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 480 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 481 | ` Sin pagos registrados. ` | Aporta texto o contenido al elemento abierto. |
| 482 | ` </p> ` | Cierra el elemento ` p `. |
| 483 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 484 | ` detalle.cobros.map((cobro) => ( ` | Transforma cada elemento mediante la función indicada. |
| 485 | ` <div ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 486 | ` key={cobro.id} ` | Identifica el elemento dentro de la lista de React mediante ` {cobro.id} `. |
| 487 | ` className="flex justify-between gap-4 border-t py-2 text-sm" ` | Aplica clases de estilo mediante ` "flex justify-between gap-4 border-t py-2 text-sm" `. |
| 488 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 489 | ` <div> ` | Agrupa elementos en un contenedor. |
| 490 | ` <p> ` | Añade un párrafo. |
| 491 | ` {fechaLegible(cobro.fecha)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 492 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 493 | ` {cobro.medio} ` | Aporta texto o contenido al elemento abierto. |
| 494 | ` </p> ` | Cierra el elemento ` p `. |
| 496 | ` {cobro.observacion && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 497 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 498 | ` {cobro.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 499 | ` </p> ` | Cierra el elemento ` p `. |
| 500 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 501 | ` </div> ` | Cierra el elemento ` div `. |
| 503 | ` <strong className="whitespace-nowrap"> ` | Abre el elemento ` strong `. |
| 504 | ` {dinero(cobro.monto)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 505 | ` </strong> ` | Cierra el elemento ` strong `. |
| 506 | ` </div> ` | Cierra el elemento ` div `. |
| 507 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 509 | ` </section> ` | Cierra el elemento ` section `. |
| 511 | ` {/* HISTORIAL DE ENTREGAS */} ` | Comentario que describe ` HISTORIAL DE ENTREGAS `. |
| 513 | ` <section> ` | Abre el elemento ` section `. |
| 514 | ` <h5 className="mb-2 font-extrabold"> ` | Abre el elemento ` h5 `. |
| 515 | ` Historial de entregas ` | Aporta texto o contenido al elemento abierto. |
| 516 | ` </h5> ` | Cierra el elemento ` h5 `. |
| 518 | ` {detalle.entregas.length === 0 ? ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 519 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 520 | ` Sin entregas registradas. ` | Aporta texto o contenido al elemento abierto. |
| 521 | ` </p> ` | Cierra el elemento ` p `. |
| 522 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` detalle.entregas.map((entrega) => ( ` | Transforma cada elemento mediante la función indicada. |
| 524 | ` <div ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 525 | ` key={entrega.id} ` | Identifica el elemento dentro de la lista de React mediante ` {entrega.id} `. |
| 526 | ` className="flex justify-between gap-4 border-t py-2 text-sm" ` | Aplica clases de estilo mediante ` "flex justify-between gap-4 border-t py-2 text-sm" `. |
| 527 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 528 | ` <div> ` | Agrupa elementos en un contenedor. |
| 529 | ` <p> ` | Añade un párrafo. |
| 530 | ` {fechaLegible(entrega.fecha)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 531 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 532 | ` {entrega.lugar \|\| ` | Aporta texto o contenido al elemento abierto. |
| 533 | ` "Sin lugar indicado"} ` | Aporta texto o contenido al elemento abierto. |
| 534 | ` </p> ` | Cierra el elemento ` p `. |
| 536 | ` {entrega.observacion && ( ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 537 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 538 | ` {entrega.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 539 | ` </p> ` | Cierra el elemento ` p `. |
| 540 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` </div> ` | Cierra el elemento ` div `. |
| 543 | ` <strong className="whitespace-nowrap"> ` | Abre el elemento ` strong `. |
| 544 | ` {entrega.cantidad} bovinos ` | Aporta texto o contenido al elemento abierto. |
| 545 | ` </strong> ` | Cierra el elemento ` strong `. |
| 546 | ` </div> ` | Cierra el elemento ` div `. |
| 547 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 548 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 549 | ` </section> ` | Cierra el elemento ` section `. |
| 551 | ` <p className="border-t pt-3 text-xs text-slate-500"> ` | Añade un párrafo. |
| 552 | ` Documento informativo. No sustituye ` | Aporta texto o contenido al elemento abierto. |
| 553 | ` una factura fiscal ni certifica un ` | Aporta texto o contenido al elemento abierto. |
| 554 | ` pago que no esté registrado. ` | Aporta texto o contenido al elemento abierto. |
| 555 | ` </p> ` | Cierra el elemento ` p `. |
| 557 | ` {/* BOTONES */} ` | Comentario que describe ` BOTONES `. |
| 559 | ` <div className="no-imprimir flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 561 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 562 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 563 | ` onClick={() => window.print()} ` | Define la acción al pulsar mediante ` {() => window.print()} `. |
| 564 | ` className="inline-flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 text-sm font-bold text-slate-950" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 text-sm font-bold text-slate-950" `. |
| 565 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 566 | ` <Printer size={18} /> ` | Renderiza el componente ` Printer `. |
| 567 | ` Imprimir comprobante ` | Aporta texto o contenido al elemento abierto. |
| 568 | ` </button> ` | Cierra el elemento ` button `. |
| 570 | ` <button ` | Completa la declaración o expresión en ` DetalleVentaCabezasV2 ` con el fragmento indicado. |
| 571 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 572 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 573 | ` setActualizacion((n) => n + 1) ` | Invoca ` setActualizacion ` con los argumentos indicados. |
| 574 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 575 | ` className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold" `. |
| 576 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 577 | ` <RefreshCw size={18} /> ` | Renderiza el componente ` RefreshCw `. |
| 578 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 579 | ` </button> ` | Cierra el elemento ` button `. |
| 581 | ` </div> ` | Cierra el elemento ` div `. |
| 582 | ` </article> ` | Cierra el elemento ` article `. |
| 583 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` </section> ` | Cierra el elemento ` section `. |
| 585 | ` </div> ` | Cierra el elemento ` div `. |
| 586 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 587 | ` } ` | Abre o cierra los delimitadores de la estructura. |
