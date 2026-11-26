# frontend/src/services/compradoresService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/compradoresService.ts)

242 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS DE COMPRADORES ` | Comentario que describe ` TIPOS DE COMPRADORES `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export type EstadoComprador = "ACTIVO" \| "INACTIVO"; ` | Declara un tipo con el nombre ` EstadoComprador `. |
| 10 | ` export interface CompradorAdministrativo { ` | Declara una interfaz con el nombre ` CompradorAdministrativo `. |
| 11 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 12 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 13 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 14 | ` ciNit: string \| null; ` | Especifica el valor o tipo de ` ciNit ` mediante ` string \| null `. |
| 15 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 16 | ` email: string; ` | Especifica el valor o tipo de ` email ` mediante ` string `. |
| 17 | ` direccion: string; ` | Especifica el valor o tipo de ` direccion ` mediante ` string `. |
| 18 | ` estado: EstadoComprador; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoComprador `. |
| 19 | ` fechaRegistro: string; ` | Especifica el valor o tipo de ` fechaRegistro ` mediante ` string `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` export interface RegistroCompradorDatos { ` | Declara una interfaz con el nombre ` RegistroCompradorDatos `. |
| 23 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 24 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 25 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 26 | ` ciNit?: string \| null; ` | Define la propiedad opcional ` ciNit ` mediante ` string \| null `. |
| 27 | ` email?: string; ` | Define la propiedad opcional ` email ` mediante ` string `. |
| 28 | ` direccion?: string; ` | Define la propiedad opcional ` direccion ` mediante ` string `. |
| 29 | ` estado?: EstadoComprador; ` | Define la propiedad opcional ` estado ` mediante ` EstadoComprador `. |
| 30 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 32 | ` export interface EditarCompradorDatos ` | Declara una interfaz con el nombre ` EditarCompradorDatos `. |
| 33 | ` extends RegistroCompradorDatos { ` | Completa la declaración o expresión en ` EditarCompradorDatos ` con el fragmento indicado. |
| 34 | ` compradorId: number; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` export interface CompradorResultado { ` | Declara una interfaz con el nombre ` CompradorResultado `. |
| 38 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 39 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 40 | ` compradorId: number \| null; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number \| null `. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 44 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 45 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 46 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 47 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` // ========================================== ` | Comentario o separador visual del código. |
| 51 | ` // OBTENER COOKIE ` | Comentario que describe ` OBTENER COOKIE `. |
| 52 | ` // ========================================== ` | Comentario o separador visual del código. |
| 54 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 55 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 57 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 58 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 60 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 61 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` // ========================================== ` | Comentario o separador visual del código. |
| 69 | ` // PREPARAR CSRF ` | Comentario que describe ` PREPARAR CSRF `. |
| 70 | ` // ========================================== ` | Comentario o separador visual del código. |
| 72 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 73 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 74 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 75 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 76 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 77 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 79 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 80 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 85 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 86 | `` `No se pudo preparar CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 87 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 92 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 93 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 94 | ` "No se encontró el token de seguridad CSRF." ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 95 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` return token; ` | Devuelve ` token ` al llamador. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` // ========================================== ` | Comentario o separador visual del código. |
| 102 | ` // EJECUTAR GRAPHQL ` | Comentario que describe ` EJECUTAR GRAPHQL `. |
| 103 | ` // ========================================== ` | Comentario o separador visual del código. |
| 105 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 106 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 107 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 108 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 109 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 110 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 112 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 113 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 114 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 116 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 117 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 118 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 119 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 120 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 122 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 123 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 124 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 130 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 131 | `` `Error del servidor: ${respuesta.status}` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 132 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 136 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 138 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 139 | ` throw new Error(resultado.errors[0].message); ` | Interrumpe la operación con ` new Error(resultado.errors[0].message); `. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 143 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 144 | ` "GraphQL no devolvió información." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 145 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` // ========================================== ` | Comentario o separador visual del código. |
| 152 | ` // LISTAR COMPRADORES ` | Comentario que describe ` LISTAR COMPRADORES `. |
| 153 | ` // ========================================== ` | Comentario o separador visual del código. |
| 155 | ` export async function obtenerCompradoresAdministrativos( ` | Declara una función con el nombre ` obtenerCompradoresAdministrativos `. |
| 156 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 157 | ` ): Promise<CompradorAdministrativo[]> { ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 158 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 159 | ` query { ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 160 | ` compradoresAdministrativos { ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 161 | ` id ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 162 | ` nombres ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 163 | ` apellidos ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 164 | ` ciNit ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 165 | ` telefono ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 166 | ` email ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 167 | ` direccion ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 168 | ` estado ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 169 | ` fechaRegistro ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 170 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 172 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 175 | ` compradoresAdministrativos: CompradorAdministrativo[]; ` | Especifica el valor o tipo de ` compradoresAdministrativos ` mediante ` CompradorAdministrativo[] `. |
| 176 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 178 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 179 | ` signal ` | Completa la declaración o expresión en ` obtenerCompradoresAdministrativos ` con el fragmento indicado. |
| 180 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` return resultado.compradoresAdministrativos; ` | Devuelve ` resultado.compradoresAdministrativos ` al llamador. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` // ========================================== ` | Comentario o separador visual del código. |
| 186 | ` // CONSULTAR DETALLE DE UN COMPRADOR ` | Comentario que describe ` CONSULTAR DETALLE DE UN COMPRADOR `. |
| 187 | ` // ========================================== ` | Comentario o separador visual del código. |
| 189 | ` export async function obtenerDetalleComprador( ` | Declara una función con el nombre ` obtenerDetalleComprador `. |
| 190 | ` compradorId: number, ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 191 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 192 | ` ): Promise<CompradorAdministrativo \| null> { ` | Completa la declaración o expresión en ` obtenerDetalleComprador ` con el fragmento indicado. |
| 193 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 194 | ` query DetalleComprador($compradorId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleComprador `. |
| 195 | ` detalleCompradorAdministrativo( ` | Invoca ` detalleCompradorAdministrativo ` con los argumentos indicados. |
| 196 | ` compradorId: $compradorId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` compradorId: $compradorId `. |
| 197 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 199 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 200 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 201 | ` ciNit ` | Solicita los campos GraphQL ` ciNit ` para esta respuesta. |
| 202 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 203 | ` email ` | Solicita los campos GraphQL ` email ` para esta respuesta. |
| 204 | ` direccion ` | Solicita los campos GraphQL ` direccion ` para esta respuesta. |
| 205 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 206 | ` fechaRegistro ` | Solicita los campos GraphQL ` fechaRegistro ` para esta respuesta. |
| 207 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 212 | ` detalleCompradorAdministrativo: ` | Especifica el valor o tipo de ` detalleCompradorAdministrativo ` con el contenido que sigue. |
| 213 | ` CompradorAdministrativo \| null; ` | Completa la declaración o expresión en ` obtenerDetalleComprador ` con el fragmento indicado. |
| 214 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 216 | ` { compradorId }, ` | Incluye ` { compradorId } ` en la lista de elementos, argumentos o campos actual. |
| 217 | ` signal ` | Completa la declaración o expresión en ` obtenerDetalleComprador ` con el fragmento indicado. |
| 218 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` return resultado.detalleCompradorAdministrativo; ` | Devuelve ` resultado.detalleCompradorAdministrativo ` al llamador. |
| 221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` // ========================================== ` | Comentario o separador visual del código. |
| 224 | ` // REGISTRAR COMPRADOR ` | Comentario que describe ` REGISTRAR COMPRADOR `. |
| 225 | ` // ========================================== ` | Comentario o separador visual del código. |
| 227 | ` export async function crearComprador( ` | Declara una función con el nombre ` crearComprador `. |
| 228 | ` datos: RegistroCompradorDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroCompradorDatos `. |
| 229 | ` ): Promise<CompradorResultado> { ` | Completa la declaración o expresión en ` crearComprador ` con el fragmento indicado. |
| 230 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 231 | ` mutation CrearComprador($datos: RegistroCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearComprador `. |
| 232 | ` crearComprador(datos: $datos) { ` | Solicita el campo GraphQL ` crearComprador ` y abre su selección de campos internos. |
| 233 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 234 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 235 | ` compradorId ` | Solicita los campos GraphQL ` compradorId ` para esta respuesta. |
| 236 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 238 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 241 | ` crearComprador: CompradorResultado; ` | Especifica el valor o tipo de ` crearComprador ` mediante ` CompradorResultado `. |
| 242 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 244 | ` { datos } ` | Completa la declaración o expresión en ` crearComprador ` con el fragmento indicado. |
| 245 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` if (!resultado.crearComprador) { ` | Decide si ejecuta la rama según ` (!resultado.crearComprador) `. |
| 248 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 249 | ` "El servidor no devolvió el resultado del registro." ` | Completa la declaración o expresión en ` crearComprador ` con el fragmento indicado. |
| 250 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` return resultado.crearComprador; ` | Devuelve ` resultado.crearComprador ` al llamador. |
| 254 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` // ========================================== ` | Comentario o separador visual del código. |
| 257 | ` // EDITAR COMPRADOR ` | Comentario que describe ` EDITAR COMPRADOR `. |
| 258 | ` // ========================================== ` | Comentario o separador visual del código. |
| 260 | ` export async function actualizarComprador( ` | Declara una función con el nombre ` actualizarComprador `. |
| 261 | ` datos: EditarCompradorDatos ` | Especifica el valor o tipo de ` datos ` mediante ` EditarCompradorDatos `. |
| 262 | ` ): Promise<CompradorResultado> { ` | Completa la declaración o expresión en ` actualizarComprador ` con el fragmento indicado. |
| 263 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 264 | ` mutation ActualizarComprador($datos: EditarCompradorInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarComprador `. |
| 265 | ` actualizarComprador(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarComprador ` y abre su selección de campos internos. |
| 266 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 267 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 268 | ` compradorId ` | Solicita los campos GraphQL ` compradorId ` para esta respuesta. |
| 269 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 271 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 274 | ` actualizarComprador: CompradorResultado; ` | Especifica el valor o tipo de ` actualizarComprador ` mediante ` CompradorResultado `. |
| 275 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 277 | ` { datos } ` | Completa la declaración o expresión en ` actualizarComprador ` con el fragmento indicado. |
| 278 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` if (!resultado.actualizarComprador) { ` | Decide si ejecuta la rama según ` (!resultado.actualizarComprador) `. |
| 281 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 282 | ` "El servidor no devolvió el resultado de la edición." ` | Completa la declaración o expresión en ` actualizarComprador ` con el fragmento indicado. |
| 283 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` return resultado.actualizarComprador; ` | Devuelve ` resultado.actualizarComprador ` al llamador. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
