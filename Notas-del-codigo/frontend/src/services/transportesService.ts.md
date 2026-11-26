# frontend/src/services/transportesService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/transportesService.ts)

788 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ====================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS - RUTAS ` | Comentario que describe ` TIPOS - RUTAS `. |
| 6 | ` // ====================================== ` | Comentario o separador visual del código. |
| 8 | ` export interface RutaTransporte { ` | Declara una interfaz con el nombre ` RutaTransporte `. |
| 9 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 10 | ` origen: string; ` | Especifica el valor o tipo de ` origen ` mediante ` string `. |
| 11 | ` destino: string; ` | Especifica el valor o tipo de ` destino ` mediante ` string `. |
| 12 | ` distanciaKm: string; ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` string `. |
| 13 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 14 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 16 | ` export interface NuevaRuta { ` | Declara una interfaz con el nombre ` NuevaRuta `. |
| 17 | ` origen: string; ` | Especifica el valor o tipo de ` origen ` mediante ` string `. |
| 18 | ` destino: string; ` | Especifica el valor o tipo de ` destino ` mediante ` string `. |
| 19 | ` distanciaKm: string \| number; ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` string \| number `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` export interface EditarRuta extends NuevaRuta { ` | Declara una interfaz con el nombre ` EditarRuta `. |
| 23 | ` rutaId: string \| number; ` | Especifica el valor o tipo de ` rutaId ` mediante ` string \| number `. |
| 24 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` export interface ResultadoRuta { ` | Declara una interfaz con el nombre ` ResultadoRuta `. |
| 28 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 29 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 30 | ` ruta: RutaTransporte \| null; ` | Especifica el valor o tipo de ` ruta ` mediante ` RutaTransporte \| null `. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` // ====================================== ` | Comentario o separador visual del código. |
| 34 | ` // TIPOS - TRANSPORTES ` | Comentario que describe ` TIPOS - TRANSPORTES `. |
| 35 | ` // ====================================== ` | Comentario o separador visual del código. |
| 37 | ` export interface Transporte { ` | Declara una interfaz con el nombre ` Transporte `. |
| 38 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 39 | ` ruta: RutaTransporte; ` | Especifica el valor o tipo de ` ruta ` mediante ` RutaTransporte `. |
| 40 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 41 | ` conductor: string; ` | Especifica el valor o tipo de ` conductor ` mediante ` string `. |
| 42 | ` transportista: string; ` | Especifica el valor o tipo de ` transportista ` mediante ` string `. |
| 43 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` export interface NuevoTransporte { ` | Declara una interfaz con el nombre ` NuevoTransporte `. |
| 47 | ` rutaId: string \| number; ` | Especifica el valor o tipo de ` rutaId ` mediante ` string \| number `. |
| 48 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 49 | ` conductor: string; ` | Especifica el valor o tipo de ` conductor ` mediante ` string `. |
| 50 | ` transportista: string; ` | Especifica el valor o tipo de ` transportista ` mediante ` string `. |
| 51 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` export interface ResultadoTransporte { ` | Declara una interfaz con el nombre ` ResultadoTransporte `. |
| 54 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 55 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 56 | ` transporte: Transporte \| null; ` | Especifica el valor o tipo de ` transporte ` mediante ` Transporte \| null `. |
| 57 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` export interface ResultadoCambioEstadoTransporte { ` | Declara una interfaz con el nombre ` ResultadoCambioEstadoTransporte `. |
| 60 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 61 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 62 | ` transporteId: string \| null; ` | Especifica el valor o tipo de ` transporteId ` mediante ` string \| null `. |
| 63 | ` estado: string \| null; ` | Especifica el valor o tipo de ` estado ` mediante ` string \| null `. |
| 64 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` // ====================================== ` | Comentario o separador visual del código. |
| 67 | ` // TIPOS - GANADO ` | Comentario que describe ` TIPOS - GANADO `. |
| 68 | ` // ====================================== ` | Comentario o separador visual del código. |
| 70 | ` export interface GanadoParaTransporte { ` | Declara una interfaz con el nombre ` GanadoParaTransporte `. |
| 71 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 72 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 73 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 74 | ` raza: string; ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 75 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` export interface GanadoAsignado { ` | Declara una interfaz con el nombre ` GanadoAsignado `. |
| 79 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 80 | ` transporteId: string; ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 81 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` export interface ResultadoAsignacionGanado { ` | Declara una interfaz con el nombre ` ResultadoAsignacionGanado `. |
| 85 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 86 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 87 | ` asignacion: GanadoAsignado \| null; ` | Especifica el valor o tipo de ` asignacion ` mediante ` GanadoAsignado \| null `. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` // ====================================== ` | Comentario o separador visual del código. |
| 91 | ` // TIPOS - COSTOS ` | Comentario que describe ` TIPOS - COSTOS `. |
| 92 | ` // ====================================== ` | Comentario o separador visual del código. |
| 94 | ` export interface CostoTransporte { ` | Declara una interfaz con el nombre ` CostoTransporte `. |
| 95 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 96 | ` transporteId?: string; ` | Define la propiedad opcional ` transporteId ` mediante ` string `. |
| 97 | ` tipoCosto: string; ` | Especifica el valor o tipo de ` tipoCosto ` mediante ` string `. |
| 98 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 99 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 100 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` export interface ResultadoCostoTransporte { ` | Declara una interfaz con el nombre ` ResultadoCostoTransporte `. |
| 103 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 104 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 105 | ` costo: CostoTransporte \| null; ` | Especifica el valor o tipo de ` costo ` mediante ` CostoTransporte \| null `. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` // ====================================== ` | Comentario o separador visual del código. |
| 109 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 110 | ` // ====================================== ` | Comentario o separador visual del código. |
| 112 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 113 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 114 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 118 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 120 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 121 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 123 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 124 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 132 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 133 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 134 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 135 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 136 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 138 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 139 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 144 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 145 | `` `Error al preparar CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 151 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 152 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` return token; ` | Devuelve ` token ` al llamador. |
| 156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 159 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 160 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 161 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 162 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 163 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 165 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 166 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 167 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 169 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 170 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 171 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 172 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 173 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 175 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 176 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 177 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 183 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 184 | `` `Error GraphQL HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 185 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 189 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 191 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 192 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 193 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 194 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 195 | ` .join(" \| ") ` | Invoca ` .join ` con los argumentos indicados. |
| 196 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 200 | ` throw new Error("GraphQL no devolvió datos."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió datos."); `. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 204 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` // ====================================== ` | Comentario o separador visual del código. |
| 207 | ` // RUTAS - LISTAR ` | Comentario que describe ` RUTAS - LISTAR `. |
| 208 | ` // ====================================== ` | Comentario o separador visual del código. |
| 210 | ` export async function listarRutasTransporte( ` | Declara una función con el nombre ` listarRutasTransporte `. |
| 211 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 212 | ` ): Promise<RutaTransporte[]> { ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 213 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 214 | ` rutas: RutaTransporte[]; ` | Especifica el valor o tipo de ` rutas ` mediante ` RutaTransporte[] `. |
| 215 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 216 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` query { ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 218 | ` rutas { ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 219 | ` id ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 220 | ` origen ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 221 | ` destino ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 222 | ` distanciaKm ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 223 | ` estado ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 226 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 228 | ` signal ` | Completa la declaración o expresión en ` listarRutasTransporte ` con el fragmento indicado. |
| 229 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` return resultado.rutas; ` | Devuelve ` resultado.rutas ` al llamador. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` // ====================================== ` | Comentario o separador visual del código. |
| 235 | ` // RUTAS - REGISTRAR ` | Comentario que describe ` RUTAS - REGISTRAR `. |
| 236 | ` // ====================================== ` | Comentario o separador visual del código. |
| 238 | ` export async function registrarRuta( ` | Declara una función con el nombre ` registrarRuta `. |
| 239 | ` datos: NuevaRuta ` | Especifica el valor o tipo de ` datos ` mediante ` NuevaRuta `. |
| 240 | ` ): Promise<ResultadoRuta> { ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 241 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 242 | ` registrarRuta: ResultadoRuta; ` | Especifica el valor o tipo de ` registrarRuta ` mediante ` ResultadoRuta `. |
| 243 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 244 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` mutation RegistrarRuta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarRuta `. |
| 246 | ` $origen: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $origen: String! `. |
| 247 | ` $destino: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $destino: String! `. |
| 248 | ` $distanciaKm: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $distanciaKm: String! `. |
| 249 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` registrarRuta( ` | Invoca ` registrarRuta ` con los argumentos indicados. |
| 251 | ` origen: $origen ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` origen: $origen `. |
| 252 | ` destino: $destino ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` destino: $destino `. |
| 253 | ` distanciaKm: $distanciaKm ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` distanciaKm: $distanciaKm `. |
| 254 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 256 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 257 | ` ruta { ` | Solicita el campo GraphQL ` ruta ` y abre su selección de campos internos. |
| 258 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 259 | ` origen ` | Solicita los campos GraphQL ` origen ` para esta respuesta. |
| 260 | ` destino ` | Solicita los campos GraphQL ` destino ` para esta respuesta. |
| 261 | ` distanciaKm ` | Solicita los campos GraphQL ` distanciaKm ` para esta respuesta. |
| 262 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 263 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 266 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` origen: datos.origen, ` | Especifica el valor o tipo de ` origen ` mediante ` datos.origen `. |
| 269 | ` destino: datos.destino, ` | Especifica el valor o tipo de ` destino ` mediante ` datos.destino `. |
| 270 | ` distanciaKm: String(datos.distanciaKm), ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` String(datos.distanciaKm) `. |
| 271 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` return resultado.registrarRuta; ` | Devuelve ` resultado.registrarRuta ` al llamador. |
| 275 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` // ====================================== ` | Comentario o separador visual del código. |
| 278 | ` // RUTAS - ACTUALIZAR ` | Comentario que describe ` RUTAS - ACTUALIZAR `. |
| 279 | ` // ====================================== ` | Comentario o separador visual del código. |
| 281 | ` export async function actualizarRuta( ` | Declara una función con el nombre ` actualizarRuta `. |
| 282 | ` datos: EditarRuta ` | Especifica el valor o tipo de ` datos ` mediante ` EditarRuta `. |
| 283 | ` ): Promise<ResultadoRuta> { ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 284 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 285 | ` actualizarRuta: ResultadoRuta; ` | Especifica el valor o tipo de ` actualizarRuta ` mediante ` ResultadoRuta `. |
| 286 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 287 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` mutation ActualizarRuta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarRuta `. |
| 289 | ` $rutaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $rutaId: ID! `. |
| 290 | ` $origen: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $origen: String! `. |
| 291 | ` $destino: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $destino: String! `. |
| 292 | ` $distanciaKm: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $distanciaKm: String! `. |
| 293 | ` $estado: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $estado: String! `. |
| 294 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` actualizarRuta( ` | Invoca ` actualizarRuta ` con los argumentos indicados. |
| 296 | ` rutaId: $rutaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` rutaId: $rutaId `. |
| 297 | ` origen: $origen ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` origen: $origen `. |
| 298 | ` destino: $destino ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` destino: $destino `. |
| 299 | ` distanciaKm: $distanciaKm ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` distanciaKm: $distanciaKm `. |
| 300 | ` estado: $estado ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` estado: $estado `. |
| 301 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 303 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 304 | ` ruta { ` | Solicita el campo GraphQL ` ruta ` y abre su selección de campos internos. |
| 305 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 306 | ` origen ` | Solicita los campos GraphQL ` origen ` para esta respuesta. |
| 307 | ` destino ` | Solicita los campos GraphQL ` destino ` para esta respuesta. |
| 308 | ` distanciaKm ` | Solicita los campos GraphQL ` distanciaKm ` para esta respuesta. |
| 309 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 313 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 314 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` rutaId: String(datos.rutaId), ` | Especifica el valor o tipo de ` rutaId ` mediante ` String(datos.rutaId) `. |
| 316 | ` origen: datos.origen, ` | Especifica el valor o tipo de ` origen ` mediante ` datos.origen `. |
| 317 | ` destino: datos.destino, ` | Especifica el valor o tipo de ` destino ` mediante ` datos.destino `. |
| 318 | ` distanciaKm: String(datos.distanciaKm), ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` String(datos.distanciaKm) `. |
| 319 | ` estado: datos.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` datos.estado `. |
| 320 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` return resultado.actualizarRuta; ` | Devuelve ` resultado.actualizarRuta ` al llamador. |
| 324 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 326 | ` // ====================================== ` | Comentario o separador visual del código. |
| 327 | ` // TRANSPORTES - LISTAR ` | Comentario que describe ` TRANSPORTES - LISTAR `. |
| 328 | ` // ====================================== ` | Comentario o separador visual del código. |
| 330 | ` export async function listarTransportes( ` | Declara una función con el nombre ` listarTransportes `. |
| 331 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 332 | ` ): Promise<Transporte[]> { ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 333 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 334 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 335 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 336 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` query { ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 338 | ` transportes { ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 339 | ` id ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 340 | ` fecha ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 341 | ` conductor ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 342 | ` transportista ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 343 | ` estado ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 344 | ` ruta { ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 345 | ` id ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 346 | ` origen ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 347 | ` destino ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 348 | ` distanciaKm ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 349 | ` estado ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 353 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 354 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 355 | ` signal ` | Completa la declaración o expresión en ` listarTransportes ` con el fragmento indicado. |
| 356 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` return resultado.transportes; ` | Devuelve ` resultado.transportes ` al llamador. |
| 359 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` // ====================================== ` | Comentario o separador visual del código. |
| 362 | ` // TRANSPORTES - REGISTRAR ` | Comentario que describe ` TRANSPORTES - REGISTRAR `. |
| 363 | ` // ====================================== ` | Comentario o separador visual del código. |
| 365 | ` export async function crearTransporte( ` | Declara una función con el nombre ` crearTransporte `. |
| 366 | ` datos: NuevoTransporte ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoTransporte `. |
| 367 | ` ): Promise<ResultadoTransporte> { ` | Completa la declaración o expresión en ` crearTransporte ` con el fragmento indicado. |
| 368 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 369 | ` registrarTransporte: ResultadoTransporte; ` | Especifica el valor o tipo de ` registrarTransporte ` mediante ` ResultadoTransporte `. |
| 370 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 371 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` mutation RegistrarTransporte( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarTransporte `. |
| 373 | ` $rutaId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $rutaId: ID! `. |
| 374 | ` $fecha: DateTime! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: DateTime! `. |
| 375 | ` $conductor: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $conductor: String! `. |
| 376 | ` $transportista: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transportista: String! `. |
| 377 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` registrarTransporte( ` | Invoca ` registrarTransporte ` con los argumentos indicados. |
| 379 | ` rutaId: $rutaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` rutaId: $rutaId `. |
| 380 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 381 | ` conductor: $conductor ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` conductor: $conductor `. |
| 382 | ` transportista: $transportista ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transportista: $transportista `. |
| 383 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 384 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 385 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 386 | ` transporte { ` | Solicita el campo GraphQL ` transporte ` y abre su selección de campos internos. |
| 387 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 388 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 389 | ` conductor ` | Solicita los campos GraphQL ` conductor ` para esta respuesta. |
| 390 | ` transportista ` | Solicita los campos GraphQL ` transportista ` para esta respuesta. |
| 391 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 392 | ` ruta { ` | Solicita el campo GraphQL ` ruta ` y abre su selección de campos internos. |
| 393 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 394 | ` origen ` | Solicita los campos GraphQL ` origen ` para esta respuesta. |
| 395 | ` destino ` | Solicita los campos GraphQL ` destino ` para esta respuesta. |
| 396 | ` distanciaKm ` | Solicita los campos GraphQL ` distanciaKm ` para esta respuesta. |
| 397 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 398 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 399 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 400 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 402 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` rutaId: String(datos.rutaId), ` | Especifica el valor o tipo de ` rutaId ` mediante ` String(datos.rutaId) `. |
| 405 | ` fecha: datos.fecha, ` | Especifica el valor o tipo de ` fecha ` mediante ` datos.fecha `. |
| 406 | ` conductor: datos.conductor, ` | Especifica el valor o tipo de ` conductor ` mediante ` datos.conductor `. |
| 407 | ` transportista: datos.transportista, ` | Especifica el valor o tipo de ` transportista ` mediante ` datos.transportista `. |
| 408 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` return resultado.registrarTransporte; ` | Devuelve ` resultado.registrarTransporte ` al llamador. |
| 412 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 414 | ` // ====================================== ` | Comentario o separador visual del código. |
| 415 | ` // TRANSPORTES - CAMBIAR ESTADO ` | Comentario que describe ` TRANSPORTES - CAMBIAR ESTADO `. |
| 416 | ` // ====================================== ` | Comentario o separador visual del código. |
| 418 | ` export async function cambiarEstadoTransporte( ` | Declara una función con el nombre ` cambiarEstadoTransporte `. |
| 419 | ` transporteId: string, ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 420 | ` nuevoEstado: string ` | Especifica el valor o tipo de ` nuevoEstado ` mediante ` string `. |
| 421 | ` ): Promise<ResultadoCambioEstadoTransporte> { ` | Completa la declaración o expresión en ` cambiarEstadoTransporte ` con el fragmento indicado. |
| 422 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 423 | ` cambiarEstadoTransporte: ` | Especifica el valor o tipo de ` cambiarEstadoTransporte ` con el contenido que sigue. |
| 424 | ` ResultadoCambioEstadoTransporte; ` | Completa la declaración o expresión en ` cambiarEstadoTransporte ` con el fragmento indicado. |
| 425 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 426 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` mutation CambiarEstadoTransporte( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CambiarEstadoTransporte `. |
| 428 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 429 | ` $nuevoEstado: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $nuevoEstado: String! `. |
| 430 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` cambiarEstadoTransporte( ` | Invoca ` cambiarEstadoTransporte ` con los argumentos indicados. |
| 432 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 433 | ` nuevoEstado: $nuevoEstado ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` nuevoEstado: $nuevoEstado `. |
| 434 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 436 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 437 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 438 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 439 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 440 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 441 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 442 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` transporteId, ` | Incluye ` transporteId ` en la lista de elementos, argumentos o campos actual. |
| 444 | ` nuevoEstado, ` | Incluye ` nuevoEstado ` en la lista de elementos, argumentos o campos actual. |
| 445 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 448 | ` return resultado.cambiarEstadoTransporte; ` | Devuelve ` resultado.cambiarEstadoTransporte ` al llamador. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` // ====================================== ` | Comentario o separador visual del código. |
| 452 | ` // GANADO - LISTAR ` | Comentario que describe ` GANADO - LISTAR `. |
| 453 | ` // ====================================== ` | Comentario o separador visual del código. |
| 455 | ` export async function listarGanadoParaTransporte(): ` | Declara una función con el nombre ` listarGanadoParaTransporte `. |
| 456 | ` Promise<GanadoParaTransporte[]> { ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 457 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 458 | ` ganadoAdministrativo: GanadoParaTransporte[]; ` | Especifica el valor o tipo de ` ganadoAdministrativo ` mediante ` GanadoParaTransporte[] `. |
| 459 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 460 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` query { ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 462 | ` ganadoAdministrativo { ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 463 | ` id ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 464 | ` codigo ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 465 | ` nombreIdentificador ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 466 | ` raza ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 467 | ` estado ` | Completa la declaración o expresión en ` listarGanadoParaTransporte ` con el fragmento indicado. |
| 468 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 470 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 471 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` return resultado.ganadoAdministrativo; ` | Devuelve ` resultado.ganadoAdministrativo ` al llamador. |
| 474 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` // ====================================== ` | Comentario o separador visual del código. |
| 477 | ` // GANADO - CONSULTAR ASIGNACIONES ` | Comentario que describe ` GANADO - CONSULTAR ASIGNACIONES `. |
| 478 | ` // ====================================== ` | Comentario o separador visual del código. |
| 480 | ` export async function consultarGanadoAsignado( ` | Declara una función con el nombre ` consultarGanadoAsignado `. |
| 481 | ` transporteId: string ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 482 | ` ): Promise<GanadoAsignado[]> { ` | Completa la declaración o expresión en ` consultarGanadoAsignado ` con el fragmento indicado. |
| 483 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 484 | ` ganadoAsignadoTransporte: GanadoAsignado[]; ` | Especifica el valor o tipo de ` ganadoAsignadoTransporte ` mediante ` GanadoAsignado[] `. |
| 485 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 486 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` query ConsultarGanadoAsignado( ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConsultarGanadoAsignado `. |
| 488 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 489 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 490 | ` ganadoAsignadoTransporte( ` | Invoca ` ganadoAsignadoTransporte ` con los argumentos indicados. |
| 491 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 492 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 493 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 494 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 495 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 496 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 498 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` { transporteId } ` | Completa la declaración o expresión en ` consultarGanadoAsignado ` con el fragmento indicado. |
| 500 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` return resultado.ganadoAsignadoTransporte; ` | Devuelve ` resultado.ganadoAsignadoTransporte ` al llamador. |
| 503 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` // ====================================== ` | Comentario o separador visual del código. |
| 506 | ` // GANADO - ASIGNAR A TRANSPORTE ` | Comentario que describe ` GANADO - ASIGNAR A TRANSPORTE `. |
| 507 | ` // ====================================== ` | Comentario o separador visual del código. |
| 509 | ` export async function registrarAsignacionGanado( ` | Declara una función con el nombre ` registrarAsignacionGanado `. |
| 510 | ` transporteId: string, ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 511 | ` ganadoId: string ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 512 | ` ): Promise<ResultadoAsignacionGanado> { ` | Completa la declaración o expresión en ` registrarAsignacionGanado ` con el fragmento indicado. |
| 513 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 514 | ` asignarGanadoTransporte: ` | Especifica el valor o tipo de ` asignarGanadoTransporte ` con el contenido que sigue. |
| 515 | ` ResultadoAsignacionGanado; ` | Completa la declaración o expresión en ` registrarAsignacionGanado ` con el fragmento indicado. |
| 516 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 517 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 518 | ` mutation AsignarGanado( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` AsignarGanado `. |
| 519 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 520 | ` $ganadoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: ID! `. |
| 521 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 522 | ` asignarGanadoTransporte( ` | Invoca ` asignarGanadoTransporte ` con los argumentos indicados. |
| 523 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 524 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 525 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 527 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 528 | ` asignacion { ` | Solicita el campo GraphQL ` asignacion ` y abre su selección de campos internos. |
| 529 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 530 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 531 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 532 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 535 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 536 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` transporteId, ` | Incluye ` transporteId ` en la lista de elementos, argumentos o campos actual. |
| 538 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 539 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 540 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` if (resultado.asignarGanadoTransporte.exito) { ` | Decide si ejecuta la rama según ` (resultado.asignarGanadoTransporte.exito) `. |
| 542 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 543 | ` new Event("bovimec:resumen-transporte-actualizado") ` | Invoca ` Event ` con los argumentos indicados. |
| 544 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 545 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 547 | ` return resultado.asignarGanadoTransporte; ` | Devuelve ` resultado.asignarGanadoTransporte ` al llamador. |
| 548 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` // ====================================== ` | Comentario o separador visual del código. |
| 551 | ` // COSTOS - LISTAR ` | Comentario que describe ` COSTOS - LISTAR `. |
| 552 | ` // ====================================== ` | Comentario o separador visual del código. |
| 554 | ` export async function listarCostosTransporte( ` | Declara una función con el nombre ` listarCostosTransporte `. |
| 555 | ` transporteId: string ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 556 | ` ): Promise<CostoTransporte[]> { ` | Completa la declaración o expresión en ` listarCostosTransporte ` con el fragmento indicado. |
| 557 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 558 | ` costosTransporte: CostoTransporte[]; ` | Especifica el valor o tipo de ` costosTransporte ` mediante ` CostoTransporte[] `. |
| 559 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 560 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 561 | ` query ListarCostos( ` | Declara una operación GraphQL de tipo ` query ` llamada ` ListarCostos `. |
| 562 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 563 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 564 | ` costosTransporte( ` | Invoca ` costosTransporte ` con los argumentos indicados. |
| 565 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 566 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 567 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 568 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 569 | ` tipoCosto ` | Solicita los campos GraphQL ` tipoCosto ` para esta respuesta. |
| 570 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 571 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 572 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 573 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 574 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 575 | ` { transporteId } ` | Completa la declaración o expresión en ` listarCostosTransporte ` con el fragmento indicado. |
| 576 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 578 | ` return resultado.costosTransporte; ` | Devuelve ` resultado.costosTransporte ` al llamador. |
| 579 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` // ====================================== ` | Comentario o separador visual del código. |
| 582 | ` // COSTOS - TOTAL ` | Comentario que describe ` COSTOS - TOTAL `. |
| 583 | ` // ====================================== ` | Comentario o separador visual del código. |
| 585 | ` export async function obtenerTotalCostosTransporte( ` | Declara una función con el nombre ` obtenerTotalCostosTransporte `. |
| 586 | ` transporteId: string ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 587 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` obtenerTotalCostosTransporte ` con el fragmento indicado. |
| 588 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 589 | ` totalCostosTransporte: string; ` | Especifica el valor o tipo de ` totalCostosTransporte ` mediante ` string `. |
| 590 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 591 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 592 | ` query TotalCostos( ` | Declara una operación GraphQL de tipo ` query ` llamada ` TotalCostos `. |
| 593 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 594 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 595 | ` totalCostosTransporte( ` | Invoca ` totalCostosTransporte ` con los argumentos indicados. |
| 596 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 597 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 599 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 600 | ` { transporteId } ` | Completa la declaración o expresión en ` obtenerTotalCostosTransporte ` con el fragmento indicado. |
| 601 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 603 | ` return resultado.totalCostosTransporte; ` | Devuelve ` resultado.totalCostosTransporte ` al llamador. |
| 604 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 606 | ` // ====================================== ` | Comentario o separador visual del código. |
| 607 | ` // COSTOS - REGISTRAR ` | Comentario que describe ` COSTOS - REGISTRAR `. |
| 608 | ` // ====================================== ` | Comentario o separador visual del código. |
| 610 | ` export async function crearCostoTransporte( ` | Declara una función con el nombre ` crearCostoTransporte `. |
| 611 | ` transporteId: string, ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 612 | ` tipoCosto: string, ` | Especifica el valor o tipo de ` tipoCosto ` mediante ` string `. |
| 613 | ` monto: string, ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 614 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 615 | ` ): Promise<ResultadoCostoTransporte> { ` | Completa la declaración o expresión en ` crearCostoTransporte ` con el fragmento indicado. |
| 616 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 617 | ` registrarCostoTransporte: ` | Especifica el valor o tipo de ` registrarCostoTransporte ` con el contenido que sigue. |
| 618 | ` ResultadoCostoTransporte; ` | Completa la declaración o expresión en ` crearCostoTransporte ` con el fragmento indicado. |
| 619 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 620 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 621 | ` mutation RegistrarCosto( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarCosto `. |
| 622 | ` $transporteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $transporteId: ID! `. |
| 623 | ` $tipoCosto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $tipoCosto: String! `. |
| 624 | ` $monto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $monto: String! `. |
| 625 | ` $descripcion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $descripcion: String! `. |
| 626 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` registrarCostoTransporte( ` | Invoca ` registrarCostoTransporte ` con los argumentos indicados. |
| 628 | ` transporteId: $transporteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` transporteId: $transporteId `. |
| 629 | ` tipoCosto: $tipoCosto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` tipoCosto: $tipoCosto `. |
| 630 | ` monto: $monto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` monto: $monto `. |
| 631 | ` descripcion: $descripcion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` descripcion: $descripcion `. |
| 632 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 633 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 634 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 635 | ` costo { ` | Solicita el campo GraphQL ` costo ` y abre su selección de campos internos. |
| 636 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 637 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 638 | ` tipoCosto ` | Solicita los campos GraphQL ` tipoCosto ` para esta respuesta. |
| 639 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 640 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 641 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 642 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 643 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 644 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 645 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 646 | ` transporteId, ` | Incluye ` transporteId ` en la lista de elementos, argumentos o campos actual. |
| 647 | ` tipoCosto, ` | Incluye ` tipoCosto ` en la lista de elementos, argumentos o campos actual. |
| 648 | ` monto, ` | Incluye ` monto ` en la lista de elementos, argumentos o campos actual. |
| 649 | ` descripcion, ` | Incluye ` descripcion ` en la lista de elementos, argumentos o campos actual. |
| 650 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 653 | ` if (resultado.registrarCostoTransporte.exito) { ` | Decide si ejecuta la rama según ` (resultado.registrarCostoTransporte.exito) `. |
| 654 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 655 | ` new Event("bovimec:resumen-transporte-actualizado") ` | Invoca ` Event ` con los argumentos indicados. |
| 656 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 657 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 659 | ` return resultado.registrarCostoTransporte; ` | Devuelve ` resultado.registrarCostoTransporte ` al llamador. |
| 661 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 663 | ` // ====================================== ` | Comentario o separador visual del código. |
| 664 | ` // COSTOS - EDITAR ` | Comentario que describe ` COSTOS - EDITAR `. |
| 665 | ` // ====================================== ` | Comentario o separador visual del código. |
| 667 | ` export async function editarCostoTransporte( ` | Declara una función con el nombre ` editarCostoTransporte `. |
| 668 | ` costoId: string, ` | Especifica el valor o tipo de ` costoId ` mediante ` string `. |
| 669 | ` tipoCosto: string, ` | Especifica el valor o tipo de ` tipoCosto ` mediante ` string `. |
| 670 | ` monto: string, ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 671 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 672 | ` ): Promise<ResultadoCostoTransporte> { ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 673 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 674 | ` editarCostoTransporte: ` | Especifica el valor o tipo de ` editarCostoTransporte ` con el contenido que sigue. |
| 675 | ` ResultadoCostoTransporte; ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 676 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 677 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 678 | ` mutation EditarCosto( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` EditarCosto `. |
| 679 | ` $costoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $costoId: ID! `. |
| 680 | ` $tipoCosto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $tipoCosto: String! `. |
| 681 | ` $monto: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $monto: String! `. |
| 682 | ` $descripcion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $descripcion: String! `. |
| 683 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 684 | ` editarCostoTransporte( ` | Invoca ` editarCostoTransporte ` con los argumentos indicados. |
| 685 | ` costoId: $costoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` costoId: $costoId `. |
| 686 | ` tipoCosto: $tipoCosto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` tipoCosto: $tipoCosto `. |
| 687 | ` monto: $monto ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` monto: $monto `. |
| 688 | ` descripcion: $descripcion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` descripcion: $descripcion `. |
| 689 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 690 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 691 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 692 | ` costo { ` | Solicita el campo GraphQL ` costo ` y abre su selección de campos internos. |
| 693 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 694 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 695 | ` tipoCosto ` | Solicita los campos GraphQL ` tipoCosto ` para esta respuesta. |
| 696 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 697 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 698 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 701 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 702 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 703 | ` costoId, ` | Incluye ` costoId ` en la lista de elementos, argumentos o campos actual. |
| 704 | ` tipoCosto, ` | Incluye ` tipoCosto ` en la lista de elementos, argumentos o campos actual. |
| 705 | ` monto, ` | Incluye ` monto ` en la lista de elementos, argumentos o campos actual. |
| 706 | ` descripcion, ` | Incluye ` descripcion ` en la lista de elementos, argumentos o campos actual. |
| 707 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 708 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 710 | ` if (resultado.editarCostoTransporte.exito) { ` | Decide si ejecuta la rama según ` (resultado.editarCostoTransporte.exito) `. |
| 711 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 712 | ` new Event("bovimec:resumen-transporte-actualizado") ` | Invoca ` Event ` con los argumentos indicados. |
| 713 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 714 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 716 | ` return resultado.editarCostoTransporte; ` | Devuelve ` resultado.editarCostoTransporte ` al llamador. |
| 717 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` // ====================================== ` | Comentario o separador visual del código. |
| 720 | ` // COSTOS - ELIMINAR ` | Comentario que describe ` COSTOS - ELIMINAR `. |
| 721 | ` // ====================================== ` | Comentario o separador visual del código. |
| 723 | ` export async function eliminarCostoTransporte( ` | Declara una función con el nombre ` eliminarCostoTransporte `. |
| 724 | ` costoId: string ` | Especifica el valor o tipo de ` costoId ` mediante ` string `. |
| 725 | ` ): Promise<ResultadoCostoTransporte> { ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 726 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 727 | ` eliminarCostoTransporte: ` | Especifica el valor o tipo de ` eliminarCostoTransporte ` con el contenido que sigue. |
| 728 | ` ResultadoCostoTransporte; ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 729 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 730 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 731 | ` mutation EliminarCosto( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` EliminarCosto `. |
| 732 | ` $costoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $costoId: ID! `. |
| 733 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 734 | ` eliminarCostoTransporte( ` | Invoca ` eliminarCostoTransporte ` con los argumentos indicados. |
| 735 | ` costoId: $costoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` costoId: $costoId `. |
| 736 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 738 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 739 | ` costo { ` | Solicita el campo GraphQL ` costo ` y abre su selección de campos internos. |
| 740 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 741 | ` transporteId ` | Solicita los campos GraphQL ` transporteId ` para esta respuesta. |
| 742 | ` tipoCosto ` | Solicita los campos GraphQL ` tipoCosto ` para esta respuesta. |
| 743 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 744 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 745 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 746 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 747 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 748 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 749 | ` { costoId } ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 750 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 752 | ` if (resultado.eliminarCostoTransporte.exito) { ` | Decide si ejecuta la rama según ` (resultado.eliminarCostoTransporte.exito) `. |
| 753 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 754 | ` new Event("bovimec:resumen-transporte-actualizado") ` | Invoca ` Event ` con los argumentos indicados. |
| 755 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 756 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 758 | ` return resultado.eliminarCostoTransporte; ` | Devuelve ` resultado.eliminarCostoTransporte ` al llamador. |
| 759 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 760 | ` // ====================================== ` | Comentario o separador visual del código. |
| 761 | ` // TRANSPORTES - RESÚMENES AGRUPADOS ` | Comentario que describe ` TRANSPORTES - RESÚMENES AGRUPADOS `. |
| 762 | ` // PASO 95 ` | Comentario que describe ` PASO 95 `. |
| 763 | ` // ====================================== ` | Comentario o separador visual del código. |
| 765 | ` export interface ResumenTransporte { ` | Declara una interfaz con el nombre ` ResumenTransporte `. |
| 766 | ` transporteId: string; ` | Especifica el valor o tipo de ` transporteId ` mediante ` string `. |
| 767 | ` cantidadGanado: number; ` | Especifica el valor o tipo de ` cantidadGanado ` mediante ` number `. |
| 768 | ` costoTotal: string; ` | Especifica el valor o tipo de ` costoTotal ` mediante ` string `. |
| 769 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 771 | ` // ====================================== ` | Comentario o separador visual del código. |
| 772 | ` // CONSULTAR VARIOS TRANSPORTES ` | Comentario que describe ` CONSULTAR VARIOS TRANSPORTES `. |
| 773 | ` // EN UNA SOLA OPERACIÓN GRAPHQL ` | Comentario que describe ` EN UNA SOLA OPERACIÓN GRAPHQL `. |
| 774 | ` // ====================================== ` | Comentario o separador visual del código. |
| 776 | ` export async function listarResumenesTransportes( ` | Declara una función con el nombre ` listarResumenesTransportes `. |
| 777 | ` transporteIds: string[] ` | Especifica el valor o tipo de ` transporteIds ` mediante ` string[] `. |
| 778 | ` ): Promise<ResumenTransporte[]> { ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 779 | ` // Eliminar identificadores repetidos o vacíos. ` | Comentario que describe ` Eliminar identificadores repetidos o vacíos. `. |
| 780 | ` const ids = [ ` | Declara ` ids ` y le asigna ` [ `. |
| 781 | ` ...new Set( ` | Invoca ` Set ` con los argumentos indicados. |
| 782 | ` transporteIds ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 783 | ` .map((id) => String(id).trim()) ` | Transforma cada elemento mediante la función indicada. |
| 784 | ` .filter((id) => id.length > 0) ` | Filtra los resultados con los criterios indicados. |
| 785 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 786 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 788 | ` // No realizar consultas si no hay transportes. ` | Comentario que describe ` No realizar consultas si no hay transportes. `. |
| 789 | ` if (ids.length === 0) { ` | Decide si ejecuta la rama según ` (ids.length === 0) `. |
| 790 | ` return []; ` | Devuelve ` [] ` al llamador. |
| 791 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 793 | ` // La tabla utiliza cinco transportes por página. ` | Comentario que describe ` La tabla utiliza cinco transportes por página. `. |
| 794 | ` // Limitamos cada operación para evitar consultas ` | Comentario que describe ` Limitamos cada operación para evitar consultas `. |
| 795 | ` // GraphQL excesivamente grandes. ` | Comentario que describe ` GraphQL excesivamente grandes. `. |
| 796 | ` const TAMANO_LOTE = 10; ` | Declara ` TAMANO_LOTE ` y le asigna ` 10 `. |
| 798 | ` const resumenes: ResumenTransporte[] = []; ` | Declara ` resumenes ` y le asigna ` [] `. |
| 800 | ` for ( ` | Recorre los elementos según ` ( `. |
| 801 | ` let inicio = 0; ` | Declara ` inicio ` y le asigna ` 0 `. |
| 802 | ` inicio < ids.length; ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 803 | ` inicio += TAMANO_LOTE ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 804 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 805 | ` const lote = ids.slice( ` | Invoca ` ids.slice ` con los argumentos indicados y guarda el resultado en ` lote `. |
| 806 | ` inicio, ` | Incluye ` inicio ` en la lista de elementos, argumentos o campos actual. |
| 807 | ` inicio + TAMANO_LOTE ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 808 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 810 | ` // Crear variables GraphQL: ` | Comentario que describe ` Crear variables GraphQL: `. |
| 811 | ` // $transporte0, $transporte1, etc. ` | Comentario que describe ` $transporte0, $transporte1, etc. `. |
| 812 | ` const definiciones = lote ` | Declara ` definiciones ` y le asigna ` lote `. |
| 813 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 814 | ` (_, indice) => ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 815 | `` `$transporte${indice}: ID!` `` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 816 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` .join(", "); ` | Invoca ` .join ` con los argumentos indicados. |
| 819 | ` // Crear alias independientes por transporte. ` | Comentario que describe ` Crear alias independientes por transporte. `. |
| 820 | ` // Ejemplo: ` | Comentario que describe ` Ejemplo: `. |
| 821 | ` // ganado0: ganadoAsignadoTransporte(...) ` | Comentario que describe ` ganado0: ganadoAsignadoTransporte(...) `. |
| 822 | ` // costo0: totalCostosTransporte(...) ` | Comentario que describe ` costo0: totalCostosTransporte(...) `. |
| 823 | ` const campos = lote ` | Declara ` campos ` y le asigna ` lote `. |
| 824 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 825 | `` (_, indice) => ` `` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 826 | ` ganado${indice}: ganadoAsignadoTransporte( ` | Invoca ` ganadoAsignadoTransporte ` con los argumentos indicados. |
| 827 | ` transporteId: $transporte${indice} ` | Especifica el valor o tipo de ` transporteId ` mediante ` $transporte${indice} `. |
| 828 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 829 | ` id ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 830 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 832 | ` costo${indice}: totalCostosTransporte( ` | Invoca ` totalCostosTransporte ` con los argumentos indicados. |
| 833 | ` transporteId: $transporte${indice} ` | Especifica el valor o tipo de ` transporteId ` mediante ` $transporte${indice} `. |
| 834 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 835 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 836 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` .join("\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 839 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 840 | ` query ResumenesTransportes(${definiciones}) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ResumenesTransportes `. |
| 841 | ` ${campos} ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 842 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 843 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 845 | ` // Los identificadores se envían como variables, ` | Comentario que describe ` Los identificadores se envían como variables, `. |
| 846 | ` // sin insertarlos directamente en la consulta. ` | Comentario que describe ` sin insertarlos directamente en la consulta. `. |
| 847 | ` const variables: Record<string, unknown> = {}; ` | Declara ` variables ` y le asigna ` {} `. |
| 849 | ` lote.forEach((id, indice) => { ` | Invoca ` lote.forEach ` con los argumentos indicados. |
| 850 | `` variables[`transporte${indice}`] = id; `` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 851 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 853 | ` // Reutilizar el cliente GraphQL existente: ` | Comentario que describe ` Reutilizar el cliente GraphQL existente: `. |
| 854 | ` // mantiene cookies, CSRF y errores. ` | Comentario que describe ` mantiene cookies, CSRF y errores. `. |
| 855 | ` const resultado = await graphql< ` | Declara ` resultado ` y le asigna ` await graphql< `. |
| 856 | ` Record<string, unknown> ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 857 | ` >(consulta, variables); ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 859 | ` lote.forEach((id, indice) => { ` | Invoca ` lote.forEach ` con los argumentos indicados. |
| 860 | `` const ganado = resultado[`ganado${indice}`]; `` | Declara ` ganado ` y le asigna `` resultado[`ganado${indice}`] ``. |
| 861 | `` const costo = resultado[`costo${indice}`]; `` | Declara ` costo ` y le asigna `` resultado[`costo${indice}`] ``. |
| 863 | ` if (!Array.isArray(ganado)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(ganado)) `. |
| 864 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 865 | `` `Ganado inválido del transporte #${id}` `` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 866 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 867 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 869 | ` const numeroCosto = Number(costo); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numeroCosto `. |
| 871 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 872 | ` (typeof costo !== "string" && ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 873 | ` typeof costo !== "number") \|\| ` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 874 | ` !Number.isFinite(numeroCosto) ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 875 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 876 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 877 | `` `Costo inválido del transporte #${id}` `` | Completa la declaración o expresión en ` listarResumenesTransportes ` con el fragmento indicado. |
| 878 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 879 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 881 | ` resumenes.push({ ` | Invoca ` resumenes.push ` con los argumentos indicados. |
| 882 | ` transporteId: id, ` | Especifica el valor o tipo de ` transporteId ` mediante ` id `. |
| 883 | ` cantidadGanado: ganado.length, ` | Especifica el valor o tipo de ` cantidadGanado ` mediante ` ganado.length `. |
| 884 | ` costoTotal: numeroCosto.toFixed(2), ` | Especifica el valor o tipo de ` costoTotal ` mediante ` numeroCosto.toFixed(2) `. |
| 885 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 886 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 887 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 889 | ` return resumenes; ` | Devuelve ` resumenes ` al llamador. |
| 890 | ` } ` | Abre o cierra los delimitadores de la estructura. |
