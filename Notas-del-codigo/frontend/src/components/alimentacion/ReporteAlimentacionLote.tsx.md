# frontend/src/components/alimentacion/ReporteAlimentacionLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/alimentacion/ReporteAlimentacionLote.tsx)

501 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` ArrowDownToLine, ` | Incluye ` ArrowDownToLine ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 12 | ` // MISMA DIRECCIÓN UTILIZADA POR LOS SERVICIOS DE BOVIMEC ` | Comentario que describe ` MISMA DIRECCIÓN UTILIZADA POR LOS SERVICIOS DE BOVIMEC `. |
| 13 | ` const API_URL = ""; ` | Declara ` API_URL ` y le asigna ` "" `. |
| 15 | ` interface Consumo { ` | Declara una interfaz con el nombre ` Consumo `. |
| 16 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 17 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 18 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 19 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 20 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 21 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` interface RespuestaConsumos { ` | Declara una interfaz con el nombre ` RespuestaConsumos `. |
| 24 | ` consumosLoteV2: Consumo[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Consumo[] `. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` interface ResumenAlimento { ` | Declara una interfaz con el nombre ` ResumenAlimento `. |
| 28 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 29 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 30 | ` registros: number; ` | Especifica el valor o tipo de ` registros ` mediante ` number `. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 34 | ` loteId: string; ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 38 | ` query HistorialConsumosPorLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` HistorialConsumosPorLote `. |
| 39 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 40 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 41 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 42 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 43 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 44 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 45 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 47 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` function formatearKg(valor: number): string { ` | Declara una función con el nombre ` formatearKg `. |
| 50 | `` return `${(valor / 100).toLocaleString("es-BO", { `` | Devuelve `` `${(valor / 100).toLocaleString("es-BO", { `` al llamador. |
| 51 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 52 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 53 | `` })} kg`; `` | Completa la declaración o expresión en ` formatearKg ` con el fragmento indicado. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` function convertirACentesimas(valor: string): number { ` | Declara una función con el nombre ` convertirACentesimas `. |
| 57 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 59 | ` return Number.isFinite(numero) ` | Devuelve ` Number.isFinite(numero) ` al llamador. |
| 60 | ` ? Math.round(numero * 100) ` | Invoca ` Math.round ` con los argumentos indicados. |
| 61 | ` : 0; ` | Continúa la expresión con ` : 0; `. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 65 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 66 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 67 | ` .find((cookie) => ` | Invoca ` .find ` con los argumentos indicados. |
| 68 | `` cookie.startsWith(`${nombre}=`) `` | Invoca ` cookie.startsWith ` con los argumentos indicados. |
| 69 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` return encontrada ` | Devuelve ` encontrada ` al llamador. |
| 72 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 73 | ` encontrada.substring(nombre.length + 1) ` | Invoca ` encontrada.substring ` con los argumentos indicados. |
| 74 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` // EVITAR INTENTAR INTERPRETAR HTML COMO JSON ` | Comentario que describe ` EVITAR INTENTAR INTERPRETAR HTML COMO JSON `. |
| 79 | ` async function leerJSON<T>( ` | Declara una función con el nombre ` leerJSON `. |
| 80 | ` respuesta: Response, ` | Especifica el valor o tipo de ` respuesta ` mediante ` Response `. |
| 81 | ` ruta: string ` | Especifica el valor o tipo de ` ruta ` mediante ` string `. |
| 82 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` leerJSON ` con el fragmento indicado. |
| 83 | ` const tipo = respuesta.headers.get("content-type") \|\| ""; ` | Invoca ` respuesta.headers.get ` con los argumentos indicados y guarda el resultado en ` tipo `. |
| 85 | ` if (!tipo.includes("application/json")) { ` | Decide si ejecuta la rama según ` (!tipo.includes("application/json")) `. |
| 86 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 87 | `` `La ruta ${ruta} no devolvió JSON ` + `` | Completa la declaración o expresión en ` leerJSON ` con el fragmento indicado. |
| 88 | `` `(HTTP ${respuesta.status}). ` + `` | Completa la declaración o expresión en ` leerJSON ` con el fragmento indicado. |
| 89 | ` "Comprueba que Django esté funcionando en localhost:8000." ` | Completa la declaración o expresión en ` leerJSON ` con el fragmento indicado. |
| 90 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` const datos: T = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 95 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 96 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 97 | `` `Error HTTP ${respuesta.status} en ${ruta}.` `` | Completa la declaración o expresión en ` leerJSON ` con el fragmento indicado. |
| 98 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` return datos; ` | Devuelve ` datos ` al llamador. |
| 102 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` // TOKEN CSRF DESDE DJANGO ` | Comentario que describe ` TOKEN CSRF DESDE DJANGO `. |
| 105 | ` async function obtenerCsrf( ` | Declara una función con el nombre ` obtenerCsrf `. |
| 106 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 107 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 108 | `` const ruta = `${API_URL}/api/auth/csrf/`; `` | Declara ` ruta ` y le asigna `` `${API_URL}/api/auth/csrf/` ``. |
| 110 | ` const respuesta = await fetch(ruta, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 111 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 112 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 113 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 114 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` const datos = await leerJSON<{ ` | Declara ` datos ` y le asigna ` await leerJSON<{ `. |
| 117 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 118 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 119 | ` token?: string; ` | Define la propiedad opcional ` token ` mediante ` string `. |
| 120 | ` }>(respuesta, ruta); ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 122 | ` const csrf = ` | Declara ` csrf ` con el tipo o valor que sigue. |
| 123 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 124 | ` datos.csrfToken \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 125 | ` datos.csrf_token \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 126 | ` datos.token \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 127 | ` ""; ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 129 | ` if (!csrf) { ` | Decide si ejecuta la rama según ` (!csrf) `. |
| 130 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 131 | ` "No se pudo obtener el token CSRF. " + ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 132 | ` "Comprueba la sesión del administrador." ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 133 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` return csrf; ` | Devuelve ` csrf ` al llamador. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` // CONSULTA REAL DE CONSUMOS ` | Comentario que describe ` CONSULTA REAL DE CONSUMOS `. |
| 140 | ` async function consultarConsumos( ` | Declara una función con el nombre ` consultarConsumos `. |
| 141 | ` loteId: string, ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 142 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 143 | ` ): Promise<Consumo[]> { ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 144 | ` const csrf = await obtenerCsrf(signal); ` | Invoca ` obtenerCsrf ` con los argumentos indicados y guarda el resultado en ` csrf `. |
| 146 | `` const ruta = `${API_URL}/graphql/`; `` | Declara ` ruta ` y le asigna `` `${API_URL}/graphql/` ``. |
| 148 | ` const respuesta = await fetch(ruta, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 149 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 150 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 151 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 152 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 153 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 154 | ` "X-CSRFToken": csrf, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrf `. |
| 155 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 157 | ` query: CONSULTA, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA `. |
| 158 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 159 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 160 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` const resultado = await leerJSON<{ ` | Declara ` resultado ` y le asigna ` await leerJSON<{ `. |
| 165 | ` data?: RespuestaConsumos; ` | Define la propiedad opcional ` data ` mediante ` RespuestaConsumos `. |
| 166 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 167 | ` }>(respuesta, ruta); ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 169 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 170 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 171 | ` resultado.errors ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 172 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 173 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 174 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 178 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 179 | ` "GraphQL no devolvió el historial." ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 180 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` return resultado.data.consumosLoteV2; ` | Devuelve ` resultado.data.consumosLoteV2 ` al llamador. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` function celdaCSV(valor: string): string { ` | Declara una función con el nombre ` celdaCSV `. |
| 187 | ` const seguro = /^[\s]*[=+\-@]/.test(valor) ` | Invoca ` .test ` con los argumentos indicados y guarda el resultado en ` seguro `. |
| 188 | `` ? `'${valor}` `` | Continúa la expresión con `` ? `'${valor}` ``. |
| 189 | ` : valor; ` | Continúa la expresión con ` : valor; `. |
| 191 | `` return `"${seguro.replace(/"/g, '""')}"`; `` | Devuelve `` `"${seguro.replace(/"/g, '""')}"` `` al llamador. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` export default function ReporteAlimentacionLote({ ` | Declara una función con el nombre ` ReporteAlimentacionLote `. |
| 195 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 196 | ` }: Props) { ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 197 | ` const [consumos, setConsumos] = useState<Consumo[]>([]); ` | Declara ` [consumos, setConsumos] ` y le asigna ` useState<Consumo[]>([]) `. |
| 199 | ` const [desde, setDesde] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [desde, setDesde] `. |
| 200 | ` const [hasta, setHasta] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [hasta, setHasta] `. |
| 202 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 203 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 204 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 206 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 207 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 209 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 210 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 211 | ` setConsumos([]); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 213 | ` consultarConsumos(loteId, controller.signal) ` | Invoca ` consultarConsumos ` con los argumentos indicados. |
| 214 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 215 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 216 | ` setConsumos(resultado); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 218 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 220 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 221 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 222 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 223 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 224 | ` : "No se pudieron cargar los consumos." ` | Continúa la expresión con ` : "No se pudieron cargar los consumos." `. |
| 225 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 229 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 230 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 235 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 237 | ` const fechasInvalidas = Boolean( ` | Invoca ` Boolean ` con los argumentos indicados y guarda el resultado en ` fechasInvalidas `. |
| 238 | ` desde && hasta && desde > hasta ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 239 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` const consumosFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` consumosFiltrados `. |
| 242 | ` if (fechasInvalidas) return []; ` | Decide si ejecuta la rama según ` (fechasInvalidas) return []; `. |
| 244 | ` return consumos ` | Devuelve ` consumos ` al llamador. |
| 245 | ` .filter((consumo) => { ` | Filtra los resultados con los criterios indicados. |
| 246 | ` const cumpleDesde = ` | Declara ` cumpleDesde ` con el tipo o valor que sigue. |
| 247 | ` !desde \|\| consumo.fecha >= desde; ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 249 | ` const cumpleHasta = ` | Declara ` cumpleHasta ` con el tipo o valor que sigue. |
| 250 | ` !hasta \|\| consumo.fecha <= hasta; ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 252 | ` return cumpleDesde && cumpleHasta; ` | Devuelve ` cumpleDesde && cumpleHasta ` al llamador. |
| 253 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` .sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 255 | ` b.fecha.localeCompare(a.fecha) \|\| ` | Invoca ` b.fecha.localeCompare ` con los argumentos indicados. |
| 256 | ` Number(b.id) - Number(a.id) ` | Invoca ` Number ` con los argumentos indicados. |
| 257 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` }, [consumos, desde, hasta, fechasInvalidas]); ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 260 | ` const resumen = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 261 | ` const agrupados = new Map<string, ResumenAlimento>(); ` | Declara ` agrupados ` y le asigna ` new Map<string, ResumenAlimento>() `. |
| 263 | ` for (const consumo of consumosFiltrados) { ` | Recorre los elementos según ` (const consumo of consumosFiltrados) `. |
| 264 | ` const anterior = agrupados.get( ` | Invoca ` agrupados.get ` con los argumentos indicados y guarda el resultado en ` anterior `. |
| 265 | ` consumo.alimentoNombre ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 266 | ` ) ?? { ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 267 | ` nombre: consumo.alimentoNombre, ` | Especifica el valor o tipo de ` nombre ` mediante ` consumo.alimentoNombre `. |
| 268 | ` cantidad: 0, ` | Especifica el valor o tipo de ` cantidad ` mediante ` 0 `. |
| 269 | ` registros: 0, ` | Especifica el valor o tipo de ` registros ` mediante ` 0 `. |
| 270 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` anterior.cantidad += convertirACentesimas( ` | Invoca ` convertirACentesimas ` con los argumentos indicados. |
| 273 | ` consumo.cantidadKg ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 274 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` anterior.registros += 1; ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 278 | ` agrupados.set( ` | Invoca ` agrupados.set ` con los argumentos indicados. |
| 279 | ` consumo.alimentoNombre, ` | Incluye ` consumo.alimentoNombre ` en la lista de elementos, argumentos o campos actual. |
| 280 | ` anterior ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 281 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` return Array.from(agrupados.values()).sort( ` | Devuelve ` Array.from(agrupados.values()).sort( ` al llamador. |
| 285 | ` (a, b) => ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 286 | ` a.nombre.localeCompare(b.nombre, "es") ` | Invoca ` a.nombre.localeCompare ` con los argumentos indicados. |
| 287 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` }, [consumosFiltrados]); ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 290 | ` const totalConsumido = resumen.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalConsumido `. |
| 291 | ` (total, alimento) => total + alimento.cantidad, ` | Incluye ` (total, alimento) => total + alimento.cantidad ` en la lista de elementos, argumentos o campos actual. |
| 292 | ` 0 ` | Completa la declaración o expresión en ` ReporteAlimentacionLote ` con el fragmento indicado. |
| 293 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` function exportarCSV() { ` | Declara una función con el nombre ` exportarCSV `. |
| 296 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 297 | ` !consumosFiltrados.length \|\| ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 298 | ` cargando \|\| ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 299 | ` error \|\| ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 300 | ` fechasInvalidas ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 301 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 303 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` const filas = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 306 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 308 | ` "Alimento", ` | Incluye ` "Alimento" ` en la lista de elementos, argumentos o campos actual. |
| 309 | ` "Cantidad (kg)", ` | Incluye ` "Cantidad (kg)" ` en la lista de elementos, argumentos o campos actual. |
| 310 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 311 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` ...consumosFiltrados.map((consumo) => [ ` | Transforma cada elemento mediante la función indicada. |
| 313 | ` consumo.fecha, ` | Incluye ` consumo.fecha ` en la lista de elementos, argumentos o campos actual. |
| 314 | ` consumo.alimentoNombre, ` | Incluye ` consumo.alimentoNombre ` en la lista de elementos, argumentos o campos actual. |
| 315 | ` Number(consumo.cantidadKg) ` | Invoca ` Number ` con los argumentos indicados. |
| 316 | ` .toFixed(2) ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 317 | ` .replace(".", ","), ` | Invoca ` .replace ` con los argumentos indicados. |
| 318 | ` consumo.observacion \|\| "", ` | Incluye ` consumo.observacion \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 319 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` const contenido = filas ` | Declara ` contenido ` y le asigna ` filas `. |
| 323 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 324 | ` fila.map(celdaCSV).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 325 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 326 | ` .join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 328 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 329 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 330 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 331 | ` type: "text/csv;charset=utf-8", ` | Especifica el valor o tipo de ` type ` mediante ` "text/csv;charset=utf-8" `. |
| 332 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 336 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 338 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 339 | `` enlace.download = `alimentacion-lote-${loteId}.csv`; `` | Asigna la propiedad ` enlace.download ` con `` `alimentacion-lote-${loteId}.csv` ``. |
| 341 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 342 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 343 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 345 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 346 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 348 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 349 | ` <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"> ` | Abre el elemento ` section `. |
| 351 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 352 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 353 | ` <div> ` | Agrupa elementos en un contenedor. |
| 354 | ` <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 355 | ` <Wheat ` | Aporta texto o contenido al elemento abierto. |
| 356 | ` size={21} ` | Configura el atributo ` size ` mediante ` {21} `. |
| 357 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 358 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` Reporte de alimentación del lote ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 360 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 362 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 363 | ` Historial de alimentos consumidos. ` | Aporta texto o contenido al elemento abierto. |
| 364 | ` </p> ` | Cierra el elemento ` p `. |
| 365 | ` </div> ` | Cierra el elemento ` div `. |
| 367 | ` <button ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 368 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 369 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 370 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 371 | ` className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50" `. |
| 372 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` <RefreshCw ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 374 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 375 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 376 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 377 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` Actualizar ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 380 | ` </button> ` | Cierra el elemento ` button `. |
| 381 | ` </div> ` | Cierra el elemento ` div `. |
| 383 | ` {/* FILTROS */} ` | Comentario que describe ` FILTROS `. |
| 384 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 385 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 386 | ` <span className="mb-2 flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 387 | ` <CalendarDays size={16} /> ` | Renderiza el componente ` CalendarDays `. |
| 388 | ` Desde ` | Aporta texto o contenido al elemento abierto. |
| 389 | ` </span> ` | Cierra el elemento ` span `. |
| 391 | ` <input ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 392 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 393 | ` value={desde} ` | Establece el valor mostrado o seleccionado mediante ` {desde} `. |
| 394 | ` onChange={(e) => setDesde(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setDesde(e.target.value)} `. |
| 395 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 396 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 397 | ` </label> ` | Cierra el elemento ` label `. |
| 399 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 400 | ` <span className="mb-2 flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 401 | ` <CalendarDays size={16} /> ` | Renderiza el componente ` CalendarDays `. |
| 402 | ` Hasta ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` </span> ` | Cierra el elemento ` span `. |
| 405 | ` <input ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 406 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 407 | ` value={hasta} ` | Establece el valor mostrado o seleccionado mediante ` {hasta} `. |
| 408 | ` onChange={(e) => setHasta(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setHasta(e.target.value)} `. |
| 409 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 410 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` </label> ` | Cierra el elemento ` label `. |
| 412 | ` </div> ` | Cierra el elemento ` div `. |
| 414 | ` {fechasInvalidas && ( ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 415 | ` <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700"> ` | Añade un párrafo. |
| 416 | ` La fecha inicial no puede superar la fecha final. ` | Aporta texto o contenido al elemento abierto. |
| 417 | ` </p> ` | Cierra el elemento ` p `. |
| 418 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 420 | ` {/* ERRORES */} ` | Comentario que describe ` ERRORES `. |
| 421 | ` {error && ( ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 422 | ` <div ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 423 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 424 | ` className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 425 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 426 | ` <AlertCircle ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 427 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 428 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 429 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` {error} ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 431 | ` </div> ` | Cierra el elemento ` div `. |
| 432 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` {/* ESTADÍSTICAS */} ` | Comentario que describe ` ESTADÍSTICAS `. |
| 435 | ` <div className="grid gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 436 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 437 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 438 | ` Total consumido ` | Aporta texto o contenido al elemento abierto. |
| 439 | ` </p> ` | Cierra el elemento ` p `. |
| 441 | ` <p className="mt-1 text-2xl font-bold text-emerald-700"> ` | Añade un párrafo. |
| 442 | ` {cargando \|\| error ` | Aporta texto o contenido al elemento abierto. |
| 443 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 444 | ` : formatearKg(totalConsumido)} ` | Invoca ` formatearKg ` con los argumentos indicados. |
| 445 | ` </p> ` | Cierra el elemento ` p `. |
| 446 | ` </div> ` | Cierra el elemento ` div `. |
| 448 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 449 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 450 | ` Movimientos ` | Aporta texto o contenido al elemento abierto. |
| 451 | ` </p> ` | Cierra el elemento ` p `. |
| 453 | ` <p className="mt-1 text-2xl font-bold"> ` | Añade un párrafo. |
| 454 | ` {cargando \|\| error ` | Aporta texto o contenido al elemento abierto. |
| 455 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 456 | ` : consumosFiltrados.length} ` | Continúa la expresión con ` : consumosFiltrados.length} `. |
| 457 | ` </p> ` | Cierra el elemento ` p `. |
| 458 | ` </div> ` | Cierra el elemento ` div `. |
| 460 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 461 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 462 | ` Tipos consumidos ` | Aporta texto o contenido al elemento abierto. |
| 463 | ` </p> ` | Cierra el elemento ` p `. |
| 465 | ` <p className="mt-1 text-2xl font-bold"> ` | Añade un párrafo. |
| 466 | ` {cargando \|\| error ` | Aporta texto o contenido al elemento abierto. |
| 467 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 468 | ` : resumen.length} ` | Continúa la expresión con ` : resumen.length} `. |
| 469 | ` </p> ` | Cierra el elemento ` p `. |
| 470 | ` </div> ` | Cierra el elemento ` div `. |
| 471 | ` </div> ` | Cierra el elemento ` div `. |
| 473 | ` {/* RESUMEN */} ` | Comentario que describe ` RESUMEN `. |
| 474 | ` {!cargando && !error && resumen.length > 0 && ( ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 475 | ` <div> ` | Agrupa elementos en un contenedor. |
| 476 | ` <h4 className="mb-3 font-bold"> ` | Abre el elemento ` h4 `. |
| 477 | ` Consumo por alimento ` | Aporta texto o contenido al elemento abierto. |
| 478 | ` </h4> ` | Cierra el elemento ` h4 `. |
| 480 | ` <div className="grid gap-2 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 481 | ` {resumen.map((alimento) => ( ` | Transforma cada elemento mediante la función indicada. |
| 482 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 483 | ` key={alimento.nombre} ` | Identifica el elemento dentro de la lista de React mediante ` {alimento.nombre} `. |
| 484 | ` className="flex items-center justify-between rounded-xl border p-4" ` | Aplica clases de estilo mediante ` "flex items-center justify-between rounded-xl border p-4" `. |
| 485 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` <div> ` | Agrupa elementos en un contenedor. |
| 487 | ` <p className="font-semibold"> ` | Añade un párrafo. |
| 488 | ` {alimento.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 489 | ` </p> ` | Cierra el elemento ` p `. |
| 491 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 492 | ` {alimento.registros} movimientos ` | Aporta texto o contenido al elemento abierto. |
| 493 | ` </p> ` | Cierra el elemento ` p `. |
| 494 | ` </div> ` | Cierra el elemento ` div `. |
| 496 | ` <span className="font-bold text-emerald-700"> ` | Agrupa contenido dentro de una línea. |
| 497 | ` {formatearKg(alimento.cantidad)} ` | Invoca ` formatearKg ` con los argumentos indicados. |
| 498 | ` </span> ` | Cierra el elemento ` span `. |
| 499 | ` </div> ` | Cierra el elemento ` div `. |
| 500 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 501 | ` </div> ` | Cierra el elemento ` div `. |
| 502 | ` </div> ` | Cierra el elemento ` div `. |
| 503 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` {/* HISTORIAL */} ` | Comentario que describe ` HISTORIAL `. |
| 506 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 507 | ` <h4 className="flex items-center gap-2 font-bold"> ` | Abre el elemento ` h4 `. |
| 508 | ` <ClipboardList ` | Aporta texto o contenido al elemento abierto. |
| 509 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 510 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 511 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 512 | ` Historial de consumos ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 513 | ` </h4> ` | Cierra el elemento ` h4 `. |
| 515 | ` <button ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 516 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 517 | ` onClick={exportarCSV} ` | Define la acción al pulsar mediante ` {exportarCSV} `. |
| 518 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 519 | ` cargando \|\| ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 520 | ` Boolean(error) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 521 | ` fechasInvalidas \|\| ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 522 | ` !consumosFiltrados.length ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 523 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` className="flex items-center gap-2 rounded-xl bg-yellow-300 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-yellow-300 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50" `. |
| 525 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` <ArrowDownToLine size={18} /> ` | Renderiza el componente ` ArrowDownToLine `. |
| 527 | ` Exportar a Excel (CSV) ` | Aporta texto o contenido al elemento abierto. |
| 528 | ` </button> ` | Cierra el elemento ` button `. |
| 529 | ` </div> ` | Cierra el elemento ` div `. |
| 531 | ` <div className="overflow-x-auto rounded-xl border border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 532 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 533 | ` <thead className="bg-slate-900 text-white"> ` | Agrupa las filas de encabezado. |
| 534 | ` <tr> ` | Define una fila de la tabla. |
| 535 | ` <th className="px-4 py-3">Fecha</th> ` | Define una celda de encabezado. |
| 536 | ` <th className="px-4 py-3">Alimento</th> ` | Define una celda de encabezado. |
| 537 | ` <th className="px-4 py-3">Cantidad</th> ` | Define una celda de encabezado. |
| 538 | ` <th className="px-4 py-3">Observación</th> ` | Define una celda de encabezado. |
| 539 | ` </tr> ` | Cierra el elemento ` tr `. |
| 540 | ` </thead> ` | Cierra el elemento ` thead `. |
| 542 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 543 | ` {consumosFiltrados.map((consumo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 544 | ` <tr key={consumo.id}> ` | Define una fila de la tabla. |
| 545 | ` <td className="whitespace-nowrap px-4 py-3"> ` | Define una celda de datos. |
| 546 | ` {consumo.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 547 | ` </td> ` | Cierra el elemento ` td `. |
| 549 | ` <td className="px-4 py-3 font-medium"> ` | Define una celda de datos. |
| 550 | ` {consumo.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 551 | ` </td> ` | Cierra el elemento ` td `. |
| 553 | ` <td className="whitespace-nowrap px-4 py-3"> ` | Define una celda de datos. |
| 554 | ` {formatearKg( ` | Invoca ` formatearKg ` con los argumentos indicados. |
| 555 | ` convertirACentesimas( ` | Invoca ` convertirACentesimas ` con los argumentos indicados. |
| 556 | ` consumo.cantidadKg ` | Aporta texto o contenido al elemento abierto. |
| 557 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 558 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 559 | ` </td> ` | Cierra el elemento ` td `. |
| 561 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 562 | ` {consumo.observacion \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 563 | ` </td> ` | Cierra el elemento ` td `. |
| 564 | ` </tr> ` | Cierra el elemento ` tr `. |
| 565 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 567 | ` {!consumosFiltrados.length && ( ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 568 | ` <tr> ` | Define una fila de la tabla. |
| 569 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 570 | ` colSpan={4} ` | Configura el atributo ` colSpan ` mediante ` {4} `. |
| 571 | ` className="px-4 py-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-4 py-8 text-center text-slate-500" `. |
| 572 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 573 | ` {cargando ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 574 | ` ? "Cargando consumos..." ` | Continúa la expresión con ` ? "Cargando consumos..." `. |
| 575 | ` : error ` | Continúa la expresión con ` : error `. |
| 576 | ` ? "No se pudo consultar el historial." ` | Continúa la expresión con ` ? "No se pudo consultar el historial." `. |
| 577 | ` : fechasInvalidas ` | Continúa la expresión con ` : fechasInvalidas `. |
| 578 | ` ? "Corrige el intervalo de fechas." ` | Continúa la expresión con ` ? "Corrige el intervalo de fechas." `. |
| 579 | ` : "No hay consumos registrados para este período."} ` | Continúa la expresión con ` : "No hay consumos registrados para este período."} `. |
| 580 | ` </td> ` | Cierra el elemento ` td `. |
| 581 | ` </tr> ` | Cierra el elemento ` tr `. |
| 582 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 583 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 584 | ` </table> ` | Cierra el elemento ` table `. |
| 585 | ` </div> ` | Cierra el elemento ` div `. |
| 587 | ` </section> ` | Cierra el elemento ` section `. |
| 588 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` } ` | Abre o cierra los delimitadores de la estructura. |
