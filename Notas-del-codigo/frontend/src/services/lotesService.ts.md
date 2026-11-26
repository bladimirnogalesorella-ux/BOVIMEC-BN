# frontend/src/services/lotesService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/lotesService.ts)

429 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS DE LOTES ` | Comentario que describe ` TIPOS DE LOTES `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export interface LoteAdministrativo { ` | Declara una interfaz con el nombre ` LoteAdministrativo `. |
| 9 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 10 | ` machosIniciales: number; ` | Especifica el valor o tipo de ` machosIniciales ` mediante ` number `. |
| 11 | ` hembrasIniciales: number; ` | Especifica el valor o tipo de ` hembrasIniciales ` mediante ` number `. |
| 12 | ` fechaInicio: string \| null; ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string \| null `. |
| 13 | ` archivadoEn: string \| null; ` | Especifica el valor o tipo de ` archivadoEn ` mediante ` string \| null `. |
| 14 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 15 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 16 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 17 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 18 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 19 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 20 | ` fechaCreacion: string; ` | Especifica el valor o tipo de ` fechaCreacion ` mediante ` string `. |
| 21 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` // ========================================== ` | Comentario o separador visual del código. |
| 24 | ` // TIPOS DE ANIMALES ASIGNADOS A UN LOTE ` | Comentario que describe ` TIPOS DE ANIMALES ASIGNADOS A UN LOTE `. |
| 25 | ` // ========================================== ` | Comentario o separador visual del código. |
| 27 | ` export interface AnimalDeLote { ` | Declara una interfaz con el nombre ` AnimalDeLote `. |
| 28 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 29 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 30 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 31 | ` raza: string; ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 32 | ` sexo: string; ` | Especifica el valor o tipo de ` sexo ` mediante ` string `. |
| 33 | ` fechaNacimiento: string \| null; ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` string \| null `. |
| 34 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 35 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 36 | ` publicado: boolean; ` | Especifica el valor o tipo de ` publicado ` mediante ` boolean `. |
| 37 | ` loteActual: string \| null; ` | Especifica el valor o tipo de ` loteActual ` mediante ` string \| null `. |
| 38 | ` fechaRegistro: string; ` | Especifica el valor o tipo de ` fechaRegistro ` mediante ` string `. |
| 39 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` export interface DetalleLoteAdministrativo { ` | Declara una interfaz con el nombre ` DetalleLoteAdministrativo `. |
| 42 | ` lote: LoteAdministrativo; ` | Especifica el valor o tipo de ` lote ` mediante ` LoteAdministrativo `. |
| 43 | ` animales: AnimalDeLote[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalDeLote[] `. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` // ========================================== ` | Comentario o separador visual del código. |
| 47 | ` // TIPOS PARA CREAR LOTES ` | Comentario que describe ` TIPOS PARA CREAR LOTES `. |
| 48 | ` // ========================================== ` | Comentario o separador visual del código. |
| 50 | ` export interface RegistroLoteDatos { ` | Declara una interfaz con el nombre ` RegistroLoteDatos `. |
| 51 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 52 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 53 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 54 | ` estado: "ACTIVO" \| "INACTIVO"; ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" \| "INACTIVO" `. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` export interface RegistroLoteResultado { ` | Declara una interfaz con el nombre ` RegistroLoteResultado `. |
| 58 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 59 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 60 | ` loteId: number \| null; ` | Especifica el valor o tipo de ` loteId ` mediante ` number \| null `. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` // ========================================== ` | Comentario o separador visual del código. |
| 64 | ` // TIPOS PARA EDITAR LOTES ` | Comentario que describe ` TIPOS PARA EDITAR LOTES `. |
| 65 | ` // ========================================== ` | Comentario o separador visual del código. |
| 67 | ` export interface EditarLoteDatos { ` | Declara una interfaz con el nombre ` EditarLoteDatos `. |
| 68 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 69 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 70 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 71 | ` estado: "ACTIVO" \| "INACTIVO"; ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" \| "INACTIVO" `. |
| 72 | ` machosIniciales?: number; ` | Define la propiedad opcional ` machosIniciales ` mediante ` number `. |
| 73 | ` hembrasIniciales?: number; ` | Define la propiedad opcional ` hembrasIniciales ` mediante ` number `. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` export interface EditarLoteResultado { ` | Declara una interfaz con el nombre ` EditarLoteResultado `. |
| 77 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 78 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 79 | ` loteId: number \| null; ` | Especifica el valor o tipo de ` loteId ` mediante ` number \| null `. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` // ========================================== ` | Comentario o separador visual del código. |
| 83 | ` // RESPUESTAS GRAPHQL ` | Comentario que describe ` RESPUESTAS GRAPHQL `. |
| 84 | ` // ========================================== ` | Comentario o separador visual del código. |
| 86 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 87 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 88 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 89 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 90 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` // ========================================== ` | Comentario o separador visual del código. |
| 94 | ` // OBTENER COOKIE ` | Comentario que describe ` OBTENER COOKIE `. |
| 95 | ` // ========================================== ` | Comentario o separador visual del código. |
| 97 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 98 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 100 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 101 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 103 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 104 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` // ========================================== ` | Comentario o separador visual del código. |
| 112 | ` // PREPARAR SEGURIDAD CSRF ` | Comentario que describe ` PREPARAR SEGURIDAD CSRF `. |
| 113 | ` // ========================================== ` | Comentario o separador visual del código. |
| 115 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 116 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 117 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 118 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 119 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 120 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 122 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 123 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 128 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 129 | `` `No se pudo preparar la seguridad CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 130 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` return obtenerCookie("csrftoken"); ` | Devuelve ` obtenerCookie("csrftoken") ` al llamador. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` // ========================================== ` | Comentario o separador visual del código. |
| 137 | ` // EJECUTAR CONSULTAS Y MUTACIONES GRAPHQL ` | Comentario que describe ` EJECUTAR CONSULTAS Y MUTACIONES GRAPHQL `. |
| 138 | ` // ========================================== ` | Comentario o separador visual del código. |
| 140 | ` export async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 141 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 142 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 143 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 144 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 145 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 147 | ` if (!csrfToken) { ` | Decide si ejecuta la rama según ` (!csrfToken) `. |
| 148 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 149 | ` "No se encontró el token CSRF. Comprueba la configuración de Django." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 150 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 154 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 155 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 157 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 158 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 159 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 160 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 161 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 163 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 164 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 165 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 167 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 171 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 172 | `` `Error del servidor: ${respuesta.status}` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 173 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 177 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 179 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 180 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 181 | ` resultado.errors[0].message ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 182 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 186 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 187 | ` "El servidor no devolvió información GraphQL." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 188 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` // ========================================== ` | Comentario o separador visual del código. |
| 195 | ` // OBTENER LISTADO ADMINISTRATIVO DE LOTES ` | Comentario que describe ` OBTENER LISTADO ADMINISTRATIVO DE LOTES `. |
| 196 | ` // ========================================== ` | Comentario o separador visual del código. |
| 198 | ` export async function obtenerLotesAdministrativos( ` | Declara una función con el nombre ` obtenerLotesAdministrativos `. |
| 199 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 200 | ` ): Promise<LoteAdministrativo[]> { ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 201 | ` // Consulta principal de lotes. ` | Comentario que describe ` Consulta principal de lotes. `. |
| 202 | ` // totalAnimales son fichas individuales; ` | Comentario que describe ` totalAnimales son fichas individuales; `. |
| 203 | ` // cantidadInicial son cabezas declaradas. ` | Comentario que describe ` cantidadInicial son cabezas declaradas. `. |
| 205 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 206 | ` query { ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 207 | ` lotesAdministrativos { ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 208 | ` id ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 209 | ` codigo ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 210 | ` nombre ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 211 | ` descripcion ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 212 | ` estado ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 213 | ` cantidadInicial ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 214 | ` machosIniciales ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 215 | ` hembrasIniciales ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 216 | ` fechaInicio ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 217 | ` archivadoEn ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 218 | ` totalAnimales ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 219 | ` fechaCreacion ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 222 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 225 | ` lotesAdministrativos: LoteAdministrativo[]; ` | Especifica el valor o tipo de ` lotesAdministrativos ` mediante ` LoteAdministrativo[] `. |
| 226 | ` }>(consulta, undefined, signal); ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 228 | ` if (!Array.isArray(resultado.lotesAdministrativos)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(resultado.lotesAdministrativos)) `. |
| 229 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 230 | ` "Django no devolvió el listado de lotes." ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 231 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` const lotes = resultado.lotesAdministrativos; ` | Declara ` lotes ` y le asigna ` resultado.lotesAdministrativos `. |
| 236 | ` // Verificar los lotes que llegan sin cantidad inicial, ` | Comentario que describe ` Verificar los lotes que llegan sin cantidad inicial, `. |
| 237 | ` // aunque pueden tener animales declarados en PostgreSQL. ` | Comentario que describe ` aunque pueden tener animales declarados en PostgreSQL. `. |
| 239 | ` const porVerificar = lotes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` porVerificar `. |
| 240 | ` (lote) => ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 241 | ` (lote.cantidadInicial === 0 \|\| ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 242 | ` lote.cantidadInicial == null) && ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 243 | ` /^\d+$/.test(String(lote.id)) ` | Invoca ` .test ` con los argumentos indicados. |
| 244 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` if (porVerificar.length === 0) { ` | Decide si ejecuta la rama según ` (porVerificar.length === 0) `. |
| 247 | ` return lotes; ` | Devuelve ` lotes ` al llamador. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` // Consultar los conteos de todos esos lotes ` | Comentario que describe ` Consultar los conteos de todos esos lotes `. |
| 251 | ` // mediante una sola operación GraphQL. ` | Comentario que describe ` mediante una sola operación GraphQL. `. |
| 253 | ` const campos = porVerificar ` | Declara ` campos ` y le asigna ` porVerificar `. |
| 254 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 255 | ` (lote, indice) => ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 256 | `` `l${indice}: estadoGanadoLoteV2(loteId: ${JSON.stringify( `` | Invoca ` estadoGanadoLoteV2 ` con los argumentos indicados. |
| 257 | ` String(lote.id) ` | Invoca ` String ` con los argumentos indicados. |
| 258 | `` )}) { cantidadInicial }` `` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 259 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` .join("\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 262 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 263 | ` const estados = await ejecutarGraphQL< ` | Declara ` estados ` y le asigna ` await ejecutarGraphQL< `. |
| 264 | ` Record< ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 265 | ` string, ` | Incluye ` string ` en la lista de elementos, argumentos o campos actual. |
| 266 | ` { cantidadInicial: number \| null } \| null ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 267 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` >( ` | Abre o cierra los delimitadores de la estructura. |
| 269 | `` `query ConteosInicialesLotes { ${campos} }`, `` | Incluye `` `query ConteosInicialesLotes { ${campos} }` `` en la lista de elementos, argumentos o campos actual. |
| 270 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 271 | ` signal ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 272 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` const conteos = new Map<string, number>(); ` | Declara ` conteos ` y le asigna ` new Map<string, number>() `. |
| 276 | ` porVerificar.forEach((lote, indice) => { ` | Invoca ` porVerificar.forEach ` con los argumentos indicados. |
| 277 | ` const cantidad = ` | Declara ` cantidad ` con el tipo o valor que sigue. |
| 278 | `` estados[`l${indice}`]?.cantidadInicial; `` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 280 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 281 | ` typeof cantidad === "number" && ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 282 | ` Number.isSafeInteger(cantidad) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 283 | ` cantidad > 0 ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 284 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` conteos.set(String(lote.id), cantidad); ` | Invoca ` conteos.set ` con los argumentos indicados. |
| 286 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` return lotes.map((lote) => { ` | Devuelve ` lotes.map((lote) => { ` al llamador. |
| 290 | ` const cantidad = conteos.get(String(lote.id)); ` | Invoca ` conteos.get ` con los argumentos indicados y guarda el resultado en ` cantidad `. |
| 292 | ` return cantidad === undefined ` | Devuelve ` cantidad === undefined ` al llamador. |
| 293 | ` ? lote ` | Continúa la expresión con ` ? lote `. |
| 294 | ` : { ` | Continúa la expresión con ` : { `. |
| 295 | ` ...lote, ` | Continúa la expresión con ` ...lote, `. |
| 296 | ` cantidadInicial: cantidad, ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` cantidad `. |
| 297 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 300 | ` if (signal?.aborted) { ` | Decide si ejecuta la rama según ` (signal?.aborted) `. |
| 301 | ` throw fallo; ` | Interrumpe la operación con ` fallo; `. |
| 302 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` console.warn( ` | Invoca ` console.warn ` con los argumentos indicados. |
| 305 | ` "No se pudo verificar la cantidad inicial:", ` | Incluye ` "No se pudo verificar la cantidad inicial:" ` en la lista de elementos, argumentos o campos actual. |
| 306 | ` fallo ` | Completa la declaración o expresión en ` obtenerLotesAdministrativos ` con el fragmento indicado. |
| 307 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` return lotes; ` | Devuelve ` lotes ` al llamador. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` // ========================================== ` | Comentario o separador visual del código. |
| 314 | ` // NUEVO: OBTENER DETALLE DE UN LOTE ` | Comentario que describe ` NUEVO: OBTENER DETALLE DE UN LOTE `. |
| 315 | ` // ========================================== ` | Comentario o separador visual del código. |
| 317 | ` export async function obtenerDetalleLoteAdministrativo( ` | Declara una función con el nombre ` obtenerDetalleLoteAdministrativo `. |
| 318 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 319 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 320 | ` ): Promise<DetalleLoteAdministrativo \| null> { ` | Completa la declaración o expresión en ` obtenerDetalleLoteAdministrativo ` con el fragmento indicado. |
| 321 | ` if (!Number.isSafeInteger(loteId) \|\| loteId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(loteId) \|\| loteId <= 0) `. |
| 322 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 323 | ` "El identificador del lote no es válido." ` | Completa la declaración o expresión en ` obtenerDetalleLoteAdministrativo ` con el fragmento indicado. |
| 324 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 327 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 328 | ` query DetalleLote($loteId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleLote `. |
| 329 | ` detalleLoteAdministrativo(loteId: $loteId) { ` | Solicita el campo GraphQL ` detalleLoteAdministrativo ` y abre su selección de campos internos. |
| 330 | ` lote { ` | Solicita el campo GraphQL ` lote ` y abre su selección de campos internos. |
| 331 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 332 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 333 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 334 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 335 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 336 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 337 | ` machosIniciales ` | Solicita los campos GraphQL ` machosIniciales ` para esta respuesta. |
| 338 | ` hembrasIniciales ` | Solicita los campos GraphQL ` hembrasIniciales ` para esta respuesta. |
| 339 | ` fechaInicio ` | Solicita los campos GraphQL ` fechaInicio ` para esta respuesta. |
| 340 | ` archivadoEn ` | Solicita los campos GraphQL ` archivadoEn ` para esta respuesta. |
| 341 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 342 | ` fechaCreacion ` | Solicita los campos GraphQL ` fechaCreacion ` para esta respuesta. |
| 343 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 345 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 346 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 347 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 348 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 349 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 350 | ` fechaNacimiento ` | Solicita los campos GraphQL ` fechaNacimiento ` para esta respuesta. |
| 351 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 352 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 353 | ` publicado ` | Solicita los campos GraphQL ` publicado ` para esta respuesta. |
| 354 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 355 | ` fechaRegistro ` | Solicita los campos GraphQL ` fechaRegistro ` para esta respuesta. |
| 356 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 359 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 362 | ` detalleLoteAdministrativo: ` | Especifica el valor o tipo de ` detalleLoteAdministrativo ` con el contenido que sigue. |
| 363 | ` DetalleLoteAdministrativo \| null; ` | Completa la declaración o expresión en ` obtenerDetalleLoteAdministrativo ` con el fragmento indicado. |
| 364 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 366 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 368 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 369 | ` signal ` | Completa la declaración o expresión en ` obtenerDetalleLoteAdministrativo ` con el fragmento indicado. |
| 370 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` return resultado.detalleLoteAdministrativo; ` | Devuelve ` resultado.detalleLoteAdministrativo ` al llamador. |
| 373 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` // ========================================== ` | Comentario o separador visual del código. |
| 376 | ` // CREAR UN NUEVO LOTE ` | Comentario que describe ` CREAR UN NUEVO LOTE `. |
| 377 | ` // ========================================== ` | Comentario o separador visual del código. |
| 379 | ` export async function crearLote( ` | Declara una función con el nombre ` crearLote `. |
| 380 | ` datos: RegistroLoteDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroLoteDatos `. |
| 381 | ` ): Promise<RegistroLoteResultado> { ` | Completa la declaración o expresión en ` crearLote ` con el fragmento indicado. |
| 382 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 383 | ` mutation CrearLote($datos: RegistroLoteInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearLote `. |
| 384 | ` crearLote(datos: $datos) { ` | Solicita el campo GraphQL ` crearLote ` y abre su selección de campos internos. |
| 385 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 386 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 387 | ` loteId ` | Solicita los campos GraphQL ` loteId ` para esta respuesta. |
| 388 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 390 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 393 | ` crearLote: RegistroLoteResultado; ` | Especifica el valor o tipo de ` crearLote ` mediante ` RegistroLoteResultado `. |
| 394 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 395 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 396 | ` { datos } ` | Completa la declaración o expresión en ` crearLote ` con el fragmento indicado. |
| 397 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 399 | ` if (!resultado.crearLote) { ` | Decide si ejecuta la rama según ` (!resultado.crearLote) `. |
| 400 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 401 | ` "El servidor no devolvió el resultado del registro." ` | Completa la declaración o expresión en ` crearLote ` con el fragmento indicado. |
| 402 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 405 | ` return resultado.crearLote; ` | Devuelve ` resultado.crearLote ` al llamador. |
| 406 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` // ========================================== ` | Comentario o separador visual del código. |
| 409 | ` // ACTUALIZAR UN LOTE EXISTENTE ` | Comentario que describe ` ACTUALIZAR UN LOTE EXISTENTE `. |
| 410 | ` // ========================================== ` | Comentario o separador visual del código. |
| 412 | ` export async function actualizarLote( ` | Declara una función con el nombre ` actualizarLote `. |
| 413 | ` datos: EditarLoteDatos ` | Especifica el valor o tipo de ` datos ` mediante ` EditarLoteDatos `. |
| 414 | ` ): Promise<EditarLoteResultado> { ` | Completa la declaración o expresión en ` actualizarLote ` con el fragmento indicado. |
| 415 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 416 | ` mutation ActualizarLote($datos: EditarLoteInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarLote `. |
| 417 | ` actualizarLote(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarLote ` y abre su selección de campos internos. |
| 418 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 419 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 420 | ` loteId ` | Solicita los campos GraphQL ` loteId ` para esta respuesta. |
| 421 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 423 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 426 | ` actualizarLote: EditarLoteResultado; ` | Especifica el valor o tipo de ` actualizarLote ` mediante ` EditarLoteResultado `. |
| 427 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 428 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 429 | ` { datos } ` | Completa la declaración o expresión en ` actualizarLote ` con el fragmento indicado. |
| 430 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 432 | ` if (!resultado.actualizarLote) { ` | Decide si ejecuta la rama según ` (!resultado.actualizarLote) `. |
| 433 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 434 | ` "El servidor no devolvió el resultado de la edición." ` | Completa la declaración o expresión en ` actualizarLote ` con el fragmento indicado. |
| 435 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` return resultado.actualizarLote; ` | Devuelve ` resultado.actualizarLote ` al llamador. |
| 439 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` export async function archivarLote(loteId: number): Promise<void> { ` | Declara una función con el nombre ` archivarLote `. |
| 442 | `` const resultado = await ejecutarGraphQL<{ archivarLote: EditarLoteResultado }>(` `` | Declara ` resultado ` y le asigna `` await ejecutarGraphQL<{ archivarLote: EditarLoteResultado }>(` ``. |
| 443 | ` mutation ArchivarLote($loteId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ArchivarLote `. |
| 444 | ` archivarLote(loteId: $loteId) { exito mensaje } ` | Solicita el campo GraphQL ` archivarLote ` y abre su selección de campos internos. |
| 445 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 446 | `` `, { loteId }); `` | Completa la declaración o expresión en ` archivarLote ` con el fragmento indicado. |
| 448 | ` if (!resultado.archivarLote.exito) { ` | Solicita el campo GraphQL ` if ` y abre su selección de campos internos. |
| 449 | ` throw new Error(resultado.archivarLote.mensaje); ` | Interrumpe la operación con ` new Error(resultado.archivarLote.mensaje); `. |
| 450 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` // =========================================== ` | Comentario o separador visual del código. |
| 453 | ` // BOVIMEC-V2 \| CONTEO REAL POR LOTE ` | Comentario que describe ` BOVIMEC-V2 \| CONTEO REAL POR LOTE `. |
| 454 | ` // =========================================== ` | Comentario o separador visual del código. |
| 456 | ` export interface ResumenCabezasLoteV2 { ` | Declara una interfaz con el nombre ` ResumenCabezasLoteV2 `. |
| 457 | ` cantidadInicial: number; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadInicial: number; `. |
| 458 | ` bajas: number; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` bajas: number; `. |
| 459 | ` ventasConfirmadas: number; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventasConfirmadas: number; `. |
| 460 | ` ventasPendientes: number; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventasPendientes: number; `. |
| 461 | ` cabezasActuales: number; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cabezasActuales: number; `. |
| 462 | ` modoCompatible: boolean; ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` modoCompatible: boolean; `. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 465 | ` export async function obtenerResumenCabezasLoteV2( ` | Declara una función con el nombre ` obtenerResumenCabezasLoteV2 `. |
| 466 | ` loteId: string \| number, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: string \| number, `. |
| 467 | ` signal?: AbortSignal ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` signal?: AbortSignal `. |
| 468 | ` ): Promise<ResumenCabezasLoteV2> { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ): Promise<ResumenCabezasLoteV2> { `. |
| 470 | ` const id = String(loteId); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` id `. |
| 472 | ` if (!/^[1-9]\d*$/.test(id)) { ` | Solicita el campo GraphQL ` if ` y abre su selección de campos internos. |
| 473 | ` throw new Error("ID de lote inválido."); ` | Interrumpe la operación con ` new Error("ID de lote inválido."); `. |
| 474 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 476 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 477 | ` query ConteoRealLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConteoRealLote `. |
| 478 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 479 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 480 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 481 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 482 | ` ventasPendientes ` | Solicita los campos GraphQL ` ventasPendientes ` para esta respuesta. |
| 483 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 484 | ` modoCompatible ` | Solicita los campos GraphQL ` modoCompatible ` para esta respuesta. |
| 485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 487 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 489 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 490 | ` resumenCabezasLoteV2: ResumenCabezasLoteV2; ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` ResumenCabezasLoteV2 `. |
| 491 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 492 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 493 | ` { loteId: id }, ` | Incluye ` { loteId: id } ` en la lista de elementos, argumentos o campos actual. |
| 494 | ` signal ` | Completa la declaración o expresión en ` obtenerResumenCabezasLoteV2 ` con el fragmento indicado. |
| 495 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` const resumen = resultado.resumenCabezasLoteV2; ` | Declara ` resumen ` y le asigna ` resultado.resumenCabezasLoteV2 `. |
| 499 | ` if (!resumen) { ` | Decide si ejecuta la rama según ` (!resumen) `. |
| 500 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 501 | ` "No se recibió el inventario del lote." ` | Completa la declaración o expresión en ` obtenerResumenCabezasLoteV2 ` con el fragmento indicado. |
| 502 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 503 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` return resumen; ` | Devuelve ` resumen ` al llamador. |
| 506 | ` } ` | Abre o cierra los delimitadores de la estructura. |
