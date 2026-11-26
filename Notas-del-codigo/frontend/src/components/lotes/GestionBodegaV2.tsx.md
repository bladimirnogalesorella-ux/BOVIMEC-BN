# frontend/src/components/lotes/GestionBodegaV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/GestionBodegaV2.tsx)

524 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` } from "react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 8 | ` import { useParams } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 10 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 11 | ` Archive, ` | Incluye ` Archive ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ArrowDownToLine, ` | Incluye ` ArrowDownToLine ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 20 | ` // ============================================ ` | Comentario o separador visual del código. |
| 21 | ` // BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 22 | ` // GESTIÓN → BODEGA ` | Comentario que describe ` GESTIÓN → BODEGA `. |
| 23 | ` // ============================================ ` | Comentario o separador visual del código. |
| 25 | ` type Alimento = { ` | Declara un tipo con el nombre ` Alimento `. |
| 26 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 27 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 28 | ` stockKg: string; ` | Especifica el valor o tipo de ` stockKg ` mediante ` string `. |
| 29 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` type Entrada = { ` | Declara un tipo con el nombre ` Entrada `. |
| 32 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 33 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 34 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 35 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 36 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 37 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` type Consumo = { ` | Declara un tipo con el nombre ` Consumo `. |
| 40 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 41 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 42 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 43 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 44 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 45 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` type DatosBodega = { ` | Declara un tipo con el nombre ` DatosBodega `. |
| 48 | ` inventarioAlimentosV2: Alimento[]; ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` Alimento[] `. |
| 49 | ` entradasAlimentoV2: Entrada[]; ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` Entrada[] `. |
| 50 | ` consumosLoteV2: Consumo[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Consumo[] `. |
| 51 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` type RespuestaGraphQL = { ` | Declara un tipo con el nombre ` RespuestaGraphQL `. |
| 54 | ` data?: DatosBodega \| null; ` | Define la propiedad opcional ` data ` mediante ` DatosBodega \| null `. |
| 55 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 56 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 57 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 60 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 61 | ` query BodegaLoteV2($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` BodegaLoteV2 `. |
| 62 | ` inventarioAlimentosV2 { ` | Solicita el campo GraphQL ` inventarioAlimentosV2 ` y abre su selección de campos internos. |
| 63 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 64 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 65 | ` stockKg ` | Solicita los campos GraphQL ` stockKg ` para esta respuesta. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` entradasAlimentoV2 { ` | Solicita el campo GraphQL ` entradasAlimentoV2 ` y abre su selección de campos internos. |
| 69 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 70 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 71 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 72 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 73 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 77 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 78 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 79 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 80 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 81 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` // ============================================ ` | Comentario o separador visual del código. |
| 87 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 88 | ` // ============================================ ` | Comentario o separador visual del código. |
| 90 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 91 | ` const elemento = document.cookie ` | Declara ` elemento ` y le asigna ` document.cookie `. |
| 92 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 93 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 94 | ` .find((parte) => ` | Invoca ` .find ` con los argumentos indicados. |
| 95 | `` parte.startsWith(`${nombre}=`) `` | Invoca ` parte.startsWith ` con los argumentos indicados. |
| 96 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` return elemento ` | Devuelve ` elemento ` al llamador. |
| 99 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 100 | ` elemento.substring(nombre.length + 1) ` | Invoca ` elemento.substring ` con los argumentos indicados. |
| 101 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` function numeroValido(valor: string): number { ` | Declara una función con el nombre ` numeroValido `. |
| 107 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 109 | ` if (!Number.isFinite(numero) \|\| numero < 0) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero) \|\| numero < 0) `. |
| 110 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 111 | ` "El inventario contiene una cantidad inválida." ` | Completa la declaración o expresión en ` numeroValido ` con el fragmento indicado. |
| 112 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` return numero; ` | Devuelve ` numero ` al llamador. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` function formatoKg(numero: number): string { ` | Declara una función con el nombre ` formatoKg `. |
| 119 | `` return `${numero.toLocaleString("es-BO", { `` | Devuelve `` `${numero.toLocaleString("es-BO", { `` al llamador. |
| 120 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 121 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 122 | `` })} kg`; `` | Completa la declaración o expresión en ` formatoKg ` con el fragmento indicado. |
| 123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` function claveAlimento(nombre: string): string { ` | Declara una función con el nombre ` claveAlimento `. |
| 126 | ` return nombre ` | Devuelve ` nombre ` al llamador. |
| 127 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 128 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 129 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 130 | ` .toLowerCase(); ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` // ============================================ ` | Comentario o separador visual del código. |
| 134 | ` // CONSULTAR POSTGRESQL POR GRAPHQL ` | Comentario que describe ` CONSULTAR POSTGRESQL POR GRAPHQL `. |
| 135 | ` // ============================================ ` | Comentario o separador visual del código. |
| 137 | ` async function consultarBodega( ` | Declara una función con el nombre ` consultarBodega `. |
| 138 | ` loteId: string, ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 139 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 140 | ` ): Promise<DatosBodega> { ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 141 | ` const respuestaCsrf = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuestaCsrf `. |
| 142 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 143 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 145 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` if (!respuestaCsrf.ok) { ` | Decide si ejecuta la rama según ` (!respuestaCsrf.ok) `. |
| 150 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 151 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 152 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` const datosCsrf = ` | Declara ` datosCsrf ` con el tipo o valor que sigue. |
| 156 | ` (await respuestaCsrf.json()) as { ` | Invoca ` respuestaCsrf.json ` con los argumentos indicados. |
| 157 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 158 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 159 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 162 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 163 | ` datosCsrf.csrfToken \|\| ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 164 | ` datosCsrf.csrf_token \|\| ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 165 | ` ""; ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 167 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 168 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 169 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 171 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 172 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 173 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 174 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 175 | ` ...(token ` | Invoca ` ... ` con los argumentos indicados. |
| 176 | ` ? { "X-CSRFToken": token } ` | Continúa la expresión con ` ? { "X-CSRFToken": token } `. |
| 177 | ` : {}), ` | Continúa la expresión con ` : {}), `. |
| 178 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 180 | ` query: CONSULTA, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA `. |
| 181 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 182 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 183 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 188 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 189 | `` `No se pudo consultar Bodega. HTTP ${respuesta.status}.` `` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 190 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 194 | ` (await respuesta.json()) as RespuestaGraphQL; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 196 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 197 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 198 | ` resultado.errors ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 199 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 200 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 201 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` const datos = resultado.data; ` | Declara ` datos ` y le asigna ` resultado.data `. |
| 206 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 207 | ` !datos \|\| ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 208 | ` !Array.isArray(datos.inventarioAlimentosV2) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 209 | ` !Array.isArray(datos.entradasAlimentoV2) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 210 | ` !Array.isArray(datos.consumosLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 211 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 213 | ` "El servidor no devolvió los datos completos de Bodega." ` | Completa la declaración o expresión en ` consultarBodega ` con el fragmento indicado. |
| 214 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` return datos; ` | Devuelve ` datos ` al llamador. |
| 218 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` // ============================================ ` | Comentario o separador visual del código. |
| 221 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 222 | ` // ============================================ ` | Comentario o separador visual del código. |
| 224 | ` export default function GestionBodegaV2() { ` | Declara una función con el nombre ` GestionBodegaV2 `. |
| 225 | ` const { loteId } = useParams(); ` | Invoca ` useParams ` con los argumentos indicados y guarda el resultado en ` { loteId } `. |
| 227 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 228 | ` useState<DatosBodega \| null>(null); ` | Completa la declaración o expresión en ` GestionBodegaV2 ` con el fragmento indicado. |
| 230 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 231 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 233 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 235 | ` const [busqueda, setBusqueda] = ` | Declara ` [busqueda, setBusqueda] ` con el tipo o valor que sigue. |
| 236 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 238 | ` const [recarga, setRecarga] = ` | Declara ` [recarga, setRecarga] ` con el tipo o valor que sigue. |
| 239 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 241 | ` // ========================================== ` | Comentario o separador visual del código. |
| 242 | ` // CONSULTAR INFORMACIÓN ` | Comentario que describe ` CONSULTAR INFORMACIÓN `. |
| 243 | ` // ========================================== ` | Comentario o separador visual del código. |
| 245 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 246 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 248 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 249 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 250 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 251 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 253 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 254 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 255 | ` !loteId \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 256 | ` !/^[1-9]\d*$/.test(loteId) ` | Invoca ` .test ` con los argumentos indicados. |
| 257 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 259 | ` "No se identificó correctamente el lote." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 260 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` const resultado = await consultarBodega( ` | Invoca ` consultarBodega ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 264 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 265 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 266 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 269 | ` setDatos(resultado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 270 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 272 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 273 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 274 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 275 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 276 | ` : "No se pudo consultar la bodega." ` | Continúa la expresión con ` : "No se pudo consultar la bodega." `. |
| 277 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 280 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 281 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 288 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 289 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 291 | ` // ========================================== ` | Comentario o separador visual del código. |
| 292 | ` // INVENTARIO Y CONSUMOS ` | Comentario que describe ` INVENTARIO Y CONSUMOS `. |
| 293 | ` // ========================================== ` | Comentario o separador visual del código. |
| 295 | ` const resumen = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 296 | ` if (!datos) { ` | Decide si ejecuta la rama según ` (!datos) `. |
| 297 | ` return { ` | Devuelve ` { ` al llamador. |
| 298 | ` alimentos: [] as Array<{ ` | Especifica el valor o tipo de ` alimentos ` mediante ` [] as Array<{ `. |
| 299 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 300 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 301 | ` stockKg: number; ` | Especifica el valor o tipo de ` stockKg ` mediante ` number `. |
| 302 | ` consumidoKg: number; ` | Especifica el valor o tipo de ` consumidoKg ` mediante ` number `. |
| 303 | ` }>, ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` stockTotal: 0, ` | Especifica el valor o tipo de ` stockTotal ` mediante ` 0 `. |
| 305 | ` consumidoTotal: 0, ` | Especifica el valor o tipo de ` consumidoTotal ` mediante ` 0 `. |
| 306 | ` entradasTotal: 0, ` | Especifica el valor o tipo de ` entradasTotal ` mediante ` 0 `. |
| 307 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` const consumos = new Map<string, number>(); ` | Declara ` consumos ` y le asigna ` new Map<string, number>() `. |
| 312 | ` for (const consumo of datos.consumosLoteV2) { ` | Recorre los elementos según ` (const consumo of datos.consumosLoteV2) `. |
| 313 | ` const clave = claveAlimento( ` | Invoca ` claveAlimento ` con los argumentos indicados y guarda el resultado en ` clave `. |
| 314 | ` consumo.alimentoNombre ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 315 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` const anterior = consumos.get(clave) ?? 0; ` | Invoca ` consumos.get ` con los argumentos indicados y guarda el resultado en ` anterior `. |
| 319 | ` consumos.set( ` | Invoca ` consumos.set ` con los argumentos indicados. |
| 320 | ` clave, ` | Incluye ` clave ` en la lista de elementos, argumentos o campos actual. |
| 321 | ` anterior + numeroValido(consumo.cantidadKg) ` | Invoca ` numeroValido ` con los argumentos indicados. |
| 322 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` const alimentos = datos.inventarioAlimentosV2.map( ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` alimentos `. |
| 326 | ` (alimento) => ({ ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 327 | ` id: alimento.id, ` | Especifica el valor o tipo de ` id ` mediante ` alimento.id `. |
| 328 | ` nombre: alimento.nombre, ` | Especifica el valor o tipo de ` nombre ` mediante ` alimento.nombre `. |
| 329 | ` stockKg: numeroValido(alimento.stockKg), ` | Especifica el valor o tipo de ` stockKg ` mediante ` numeroValido(alimento.stockKg) `. |
| 330 | ` consumidoKg: ` | Especifica el valor o tipo de ` consumidoKg ` con el contenido que sigue. |
| 331 | ` consumos.get(claveAlimento(alimento.nombre)) ?? ` | Invoca ` consumos.get ` con los argumentos indicados. |
| 332 | ` 0, ` | Incluye ` 0 ` en la lista de elementos, argumentos o campos actual. |
| 333 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` const stockTotal = alimentos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` stockTotal `. |
| 337 | ` (total, alimento) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 338 | ` total + alimento.stockKg, ` | Incluye ` total + alimento.stockKg ` en la lista de elementos, argumentos o campos actual. |
| 339 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 340 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` const consumidoTotal = ` | Declara ` consumidoTotal ` con el tipo o valor que sigue. |
| 343 | ` datos.consumosLoteV2.reduce( ` | Acumula los elementos en un resultado. |
| 344 | ` (total, consumo) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 345 | ` total + numeroValido(consumo.cantidadKg), ` | Invoca ` numeroValido ` con los argumentos indicados. |
| 346 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 347 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` const entradasTotal = ` | Declara ` entradasTotal ` con el tipo o valor que sigue. |
| 350 | ` datos.entradasAlimentoV2.reduce( ` | Acumula los elementos en un resultado. |
| 351 | ` (total, entrada) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 352 | ` total + numeroValido(entrada.cantidadKg), ` | Invoca ` numeroValido ` con los argumentos indicados. |
| 353 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 354 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` return { ` | Devuelve ` { ` al llamador. |
| 357 | ` alimentos, ` | Incluye ` alimentos ` en la lista de elementos, argumentos o campos actual. |
| 358 | ` stockTotal, ` | Incluye ` stockTotal ` en la lista de elementos, argumentos o campos actual. |
| 359 | ` consumidoTotal, ` | Incluye ` consumidoTotal ` en la lista de elementos, argumentos o campos actual. |
| 360 | ` entradasTotal, ` | Incluye ` entradasTotal ` en la lista de elementos, argumentos o campos actual. |
| 361 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` }, [datos]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 364 | ` const alimentosFiltrados = resumen.alimentos.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` alimentosFiltrados `. |
| 365 | ` (alimento) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 366 | ` alimento.nombre ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 367 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 368 | ` .includes(busqueda.trim().toLowerCase()) ` | Invoca ` .includes ` con los argumentos indicados. |
| 369 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 371 | ` const sinRegistros = ` | Declara ` sinRegistros ` con el tipo o valor que sigue. |
| 372 | ` !cargando && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 373 | ` !error && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 374 | ` datos !== null && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 375 | ` datos.inventarioAlimentosV2.length === 0; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 377 | ` // ========================================== ` | Comentario o separador visual del código. |
| 378 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 379 | ` // ========================================== ` | Comentario o separador visual del código. |
| 381 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 382 | ` <div className="space-y-6 pb-12"> ` | Agrupa elementos en un contenedor. |
| 384 | ` {/* CABECERA COMO LA REFERENCIA */} ` | Comentario que describe ` CABECERA COMO LA REFERENCIA `. |
| 385 | ` <header> ` | Identifica el encabezado de la página o sección. |
| 386 | ` <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 387 | ` <span className="h-8 w-1 rounded-full bg-[#1c2c50]" /> ` | Agrupa contenido dentro de una línea. |
| 389 | ` <Archive ` | Aporta texto o contenido al elemento abierto. |
| 390 | ` size={27} ` | Configura el atributo ` size ` mediante ` {27} `. |
| 391 | ` className="text-[#1c2c50]" ` | Aplica clases de estilo mediante ` "text-[#1c2c50]" `. |
| 392 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` Bodega / Stock de insumos ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 395 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 397 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 398 | ` Existencias registradas y consumos de ` | Aporta texto o contenido al elemento abierto. |
| 399 | ` alimentación de esta producción ` | Aporta texto o contenido al elemento abierto. |
| 400 | ` </p> ` | Cierra el elemento ` p `. |
| 401 | ` </header> ` | Cierra el elemento ` header `. |
| 403 | ` {/* ERROR REAL */} ` | Comentario que describe ` ERROR REAL `. |
| 404 | ` {error && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 405 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 406 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 407 | ` className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 408 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` <AlertCircle ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 410 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 411 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 412 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 414 | ` </div> ` | Cierra el elemento ` div `. |
| 415 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` {/* CARGANDO */} ` | Comentario que describe ` CARGANDO `. |
| 418 | ` {cargando && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 419 | ` <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 420 | ` <RefreshCw ` | Aporta texto o contenido al elemento abierto. |
| 421 | ` size={35} ` | Configura el atributo ` size ` mediante ` {35} `. |
| 422 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 423 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` <p>Consultando existencias...</p> ` | Añade un párrafo. |
| 426 | ` </div> ` | Cierra el elemento ` div `. |
| 427 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` {/* ESTADO VACÍO IGUAL A LA REFERENCIA */} ` | Comentario que describe ` ESTADO VACÍO IGUAL A LA REFERENCIA `. |
| 430 | ` {sinRegistros && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 431 | ` <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 px-8 text-center"> ` | Agrupa elementos en un contenedor. |
| 432 | ` <Archive ` | Aporta texto o contenido al elemento abierto. |
| 433 | ` size={72} ` | Configura el atributo ` size ` mediante ` {72} `. |
| 434 | ` strokeWidth={1.6} ` | Configura el atributo ` strokeWidth ` mediante ` {1.6} `. |
| 435 | ` className="text-slate-400" ` | Aplica clases de estilo mediante ` "text-slate-400" `. |
| 436 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` <p className="text-lg text-slate-400"> ` | Añade un párrafo. |
| 439 | ` No hay insumos registrados ` | Aporta texto o contenido al elemento abierto. |
| 440 | ` </p> ` | Cierra el elemento ` p `. |
| 442 | ` <p className="max-w-sm text-sm leading-6 text-slate-400"> ` | Añade un párrafo. |
| 443 | ` Registra entradas de alimentos en el ` | Aporta texto o contenido al elemento abierto. |
| 444 | ` inventario de la finca para consultar ` | Aporta texto o contenido al elemento abierto. |
| 445 | ` sus existencias aquí. ` | Aporta texto o contenido al elemento abierto. |
| 446 | ` </p> ` | Cierra el elemento ` p `. |
| 447 | ` </div> ` | Cierra el elemento ` div `. |
| 448 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` {/* CONTENIDO DE BODEGA */} ` | Comentario que describe ` CONTENIDO DE BODEGA `. |
| 451 | ` {!cargando && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 452 | ` !error && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 453 | ` datos && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 454 | ` !sinRegistros && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 455 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` {/* RESUMEN */} ` | Comentario que describe ` RESUMEN `. |
| 457 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 458 | ` <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 459 | ` <Package ` | Aporta texto o contenido al elemento abierto. |
| 460 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 461 | ` className="text-teal-600" ` | Aplica clases de estilo mediante ` "text-teal-600" `. |
| 462 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 464 | ` <p className="mt-3 text-xl font-extrabold text-teal-700"> ` | Añade un párrafo. |
| 465 | ` {formatoKg(resumen.stockTotal)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 466 | ` </p> ` | Cierra el elemento ` p `. |
| 468 | ` <p className="mt-1 text-xs text-slate-600"> ` | Añade un párrafo. |
| 469 | ` Stock general de la finca ` | Aporta texto o contenido al elemento abierto. |
| 470 | ` </p> ` | Cierra el elemento ` p `. |
| 471 | ` </div> ` | Cierra el elemento ` div `. |
| 473 | ` <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 474 | ` <Wheat ` | Aporta texto o contenido al elemento abierto. |
| 475 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 476 | ` className="text-blue-600" ` | Aplica clases de estilo mediante ` "text-blue-600" `. |
| 477 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` <p className="mt-3 text-xl font-extrabold text-blue-700"> ` | Añade un párrafo. |
| 480 | ` {formatoKg(resumen.consumidoTotal)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 481 | ` </p> ` | Cierra el elemento ` p `. |
| 483 | ` <p className="mt-1 text-xs text-slate-600"> ` | Añade un párrafo. |
| 484 | ` Consumido por este lote ` | Aporta texto o contenido al elemento abierto. |
| 485 | ` </p> ` | Cierra el elemento ` p `. |
| 486 | ` </div> ` | Cierra el elemento ` div `. |
| 487 | ` </div> ` | Cierra el elemento ` div `. |
| 489 | ` {/* BUSCADOR Y ACTUALIZAR */} ` | Comentario que describe ` BUSCADOR Y ACTUALIZAR `. |
| 490 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 491 | ` <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3"> ` | Etiqueta un campo. |
| 492 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 493 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 494 | ` className="shrink-0 text-slate-400" ` | Aplica clases de estilo mediante ` "shrink-0 text-slate-400" `. |
| 495 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` <input ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 498 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 499 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 500 | ` setBusqueda(evento.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 501 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` placeholder="Buscar insumo" ` | Asigna o pasa ` "Buscar insumo" ` al nombre ` placeholder `. |
| 503 | ` aria-label="Buscar insumo" ` | Proporciona un nombre accesible mediante ` "Buscar insumo" `. |
| 504 | ` className="min-w-0 flex-1 bg-transparent text-sm outline-none" ` | Aplica clases de estilo mediante ` "min-w-0 flex-1 bg-transparent text-sm outline-none" `. |
| 505 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 506 | ` </label> ` | Cierra el elemento ` label `. |
| 508 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 509 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 510 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 511 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 512 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 bg-white p-3 text-slate-700" `. |
| 514 | ` title="Actualizar existencias" ` | Asigna o pasa ` "Actualizar existencias" ` al nombre ` title `. |
| 515 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 516 | ` <RefreshCw size={20} /> ` | Renderiza el componente ` RefreshCw `. |
| 517 | ` </button> ` | Cierra el elemento ` button `. |
| 518 | ` </div> ` | Cierra el elemento ` div `. |
| 520 | ` {/* LISTADO DE INSUMOS */} ` | Comentario que describe ` LISTADO DE INSUMOS `. |
| 521 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 522 | ` {alimentosFiltrados.map((alimento) => ( ` | Transforma cada elemento mediante la función indicada. |
| 523 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 524 | ` key={alimento.id} ` | Identifica el elemento dentro de la lista de React mediante ` {alimento.id} `. |
| 525 | ` className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-3xl border border-slate-100 bg-white p-5 shadow-sm" `. |
| 526 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 527 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 528 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 529 | ` <div className="rounded-xl bg-emerald-50 p-3"> ` | Agrupa elementos en un contenedor. |
| 530 | ` <Wheat ` | Aporta texto o contenido al elemento abierto. |
| 531 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 532 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 533 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` </div> ` | Cierra el elemento ` div `. |
| 536 | ` <div> ` | Agrupa elementos en un contenedor. |
| 537 | ` <h3 className="font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 538 | ` {alimento.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 539 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 541 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 542 | ` Alimento registrado ` | Aporta texto o contenido al elemento abierto. |
| 543 | ` </p> ` | Cierra el elemento ` p `. |
| 544 | ` </div> ` | Cierra el elemento ` div `. |
| 545 | ` </div> ` | Cierra el elemento ` div `. |
| 547 | ` <span ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 548 | `` className={`rounded-full px-3 py-1 text-xs font-bold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-bold ${ ``. |
| 549 | ` alimento.stockKg > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 550 | ` ? "bg-emerald-50 text-emerald-700" ` | Continúa la expresión con ` ? "bg-emerald-50 text-emerald-700" `. |
| 551 | ` : "bg-amber-50 text-amber-700" ` | Continúa la expresión con ` : "bg-amber-50 text-amber-700" `. |
| 552 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 553 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` {alimento.stockKg > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 555 | ` ? "Con stock" ` | Continúa la expresión con ` ? "Con stock" `. |
| 556 | ` : "Sin stock"} ` | Continúa la expresión con ` : "Sin stock"} `. |
| 557 | ` </span> ` | Cierra el elemento ` span `. |
| 558 | ` </div> ` | Cierra el elemento ` div `. |
| 560 | ` <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4"> ` | Agrupa elementos en un contenedor. |
| 561 | ` <div> ` | Agrupa elementos en un contenedor. |
| 562 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 563 | ` Existencia general ` | Aporta texto o contenido al elemento abierto. |
| 564 | ` </p> ` | Cierra el elemento ` p `. |
| 566 | ` <p className="mt-1 text-lg font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 567 | ` {formatoKg(alimento.stockKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 568 | ` </p> ` | Cierra el elemento ` p `. |
| 569 | ` </div> ` | Cierra el elemento ` div `. |
| 571 | ` <div> ` | Agrupa elementos en un contenedor. |
| 572 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 573 | ` Consumo de este lote ` | Aporta texto o contenido al elemento abierto. |
| 574 | ` </p> ` | Cierra el elemento ` p `. |
| 576 | ` <p className="mt-1 text-lg font-extrabold text-teal-700"> ` | Añade un párrafo. |
| 577 | ` {formatoKg(alimento.consumidoKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 578 | ` </p> ` | Cierra el elemento ` p `. |
| 579 | ` </div> ` | Cierra el elemento ` div `. |
| 580 | ` </div> ` | Cierra el elemento ` div `. |
| 581 | ` </article> ` | Cierra el elemento ` article `. |
| 582 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` {alimentosFiltrados.length === 0 && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 585 | ` <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500"> ` | Añade un párrafo. |
| 586 | ` No se encontraron insumos con ese nombre. ` | Aporta texto o contenido al elemento abierto. |
| 587 | ` </p> ` | Cierra el elemento ` p `. |
| 588 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` </div> ` | Cierra el elemento ` div `. |
| 591 | ` {/* ENTRADAS DE INVENTARIO */} ` | Comentario que describe ` ENTRADAS DE INVENTARIO `. |
| 592 | ` <div className="rounded-2xl bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 593 | ` <h3 className="flex items-center gap-2 font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 594 | ` <ArrowDownToLine ` | Aporta texto o contenido al elemento abierto. |
| 595 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 596 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 597 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 599 | ` Entradas de alimentos ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 600 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 602 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 603 | ` Total de entradas registradas en la finca: ` | Aporta texto o contenido al elemento abierto. |
| 604 | ` </p> ` | Cierra el elemento ` p `. |
| 606 | ` <p className="mt-2 text-xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 607 | ` {formatoKg(resumen.entradasTotal)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 608 | ` </p> ` | Cierra el elemento ` p `. |
| 610 | ` <p className="mt-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 611 | ` Las entradas y el stock son globales. ` | Aporta texto o contenido al elemento abierto. |
| 612 | ` El consumo indicado arriba corresponde ` | Aporta texto o contenido al elemento abierto. |
| 613 | ` únicamente al lote seleccionado. ` | Aporta texto o contenido al elemento abierto. |
| 614 | ` </p> ` | Cierra el elemento ` p `. |
| 615 | ` </div> ` | Cierra el elemento ` div `. |
| 616 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 617 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` </div> ` | Cierra el elemento ` div `. |
| 619 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 620 | ` } ` | Abre o cierra los delimitadores de la estructura. |
