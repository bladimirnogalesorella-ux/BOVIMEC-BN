# frontend/src/services/reservasService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/reservasService.ts)

275 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // BOVIMEC - TIPOS DE RESERVAS ` | Comentario que describe ` BOVIMEC - TIPOS DE RESERVAS `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export type EstadoReserva = ` | Declara un tipo con el nombre ` EstadoReserva `. |
| 9 | ` \| "ACTIVA" ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 10 | ` \| "VENCIDA" ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 11 | ` \| "CANCELADA" ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 12 | ` \| "CONCRETADA"; ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 14 | ` export interface CompradorReserva { ` | Declara una interfaz con el nombre ` CompradorReserva `. |
| 15 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 16 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 17 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 18 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 19 | ` email: string; ` | Especifica el valor o tipo de ` email ` mediante ` string `. |
| 20 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 21 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` export interface ReservaAdministrativa { ` | Declara una interfaz con el nombre ` ReservaAdministrativa `. |
| 24 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 25 | ` comprador: CompradorReserva; ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorReserva `. |
| 26 | ` fechaReserva: string; ` | Especifica el valor o tipo de ` fechaReserva ` mediante ` string `. |
| 27 | ` fechaVencimiento: string; ` | Especifica el valor o tipo de ` fechaVencimiento ` mediante ` string `. |
| 28 | ` estado: EstadoReserva; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoReserva `. |
| 29 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 30 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` export interface AnimalReservado { ` | Declara una interfaz con el nombre ` AnimalReservado `. |
| 34 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 35 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 36 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 37 | ` raza: string; ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 38 | ` sexo: string; ` | Especifica el valor o tipo de ` sexo ` mediante ` string `. |
| 39 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 40 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 41 | ` publicado: boolean; ` | Especifica el valor o tipo de ` publicado ` mediante ` boolean `. |
| 42 | ` loteActual: string \| null; ` | Especifica el valor o tipo de ` loteActual ` mediante ` string \| null `. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` export interface DetalleReservaAdministrativa { ` | Declara una interfaz con el nombre ` DetalleReservaAdministrativa `. |
| 46 | ` reserva: ReservaAdministrativa; ` | Especifica el valor o tipo de ` reserva ` mediante ` ReservaAdministrativa `. |
| 47 | ` animales: AnimalReservado[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalReservado[] `. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` export interface CrearReservaDatos { ` | Declara una interfaz con el nombre ` CrearReservaDatos `. |
| 51 | ` compradorId: number; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 52 | ` ganadoIds: number[]; ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` number[] `. |
| 53 | ` fechaVencimiento: string; ` | Especifica el valor o tipo de ` fechaVencimiento ` mediante ` string `. |
| 54 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` export interface CancelarReservaDatos { ` | Declara una interfaz con el nombre ` CancelarReservaDatos `. |
| 58 | ` reservaId: number; ` | Especifica el valor o tipo de ` reservaId ` mediante ` number `. |
| 59 | ` motivo?: string; ` | Define la propiedad opcional ` motivo ` mediante ` string `. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` export interface GestionReservaResultado { ` | Declara una interfaz con el nombre ` GestionReservaResultado `. |
| 63 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 64 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 65 | ` reservaId: number \| null; ` | Especifica el valor o tipo de ` reservaId ` mediante ` number \| null `. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 69 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 70 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` // ========================================== ` | Comentario o separador visual del código. |
| 74 | ` // SEGURIDAD CSRF ` | Comentario que describe ` SEGURIDAD CSRF `. |
| 75 | ` // ========================================== ` | Comentario o separador visual del código. |
| 77 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 78 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 80 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 81 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 83 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 84 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 85 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 92 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 93 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 94 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 95 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 96 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 98 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 99 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 100 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 104 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 105 | `` `No se pudo preparar CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 106 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 111 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 112 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 113 | ` "No se encontró el token de seguridad CSRF." ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 114 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` return token; ` | Devuelve ` token ` al llamador. |
| 118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` // ========================================== ` | Comentario o separador visual del código. |
| 121 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 122 | ` // ========================================== ` | Comentario o separador visual del código. |
| 124 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 125 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 126 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 127 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 128 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 129 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 131 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 132 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 133 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 135 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 136 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 137 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 138 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 139 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 141 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 142 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 143 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 145 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 149 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 150 | `` `Error del servidor: ${respuesta.status}` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 151 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 155 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 157 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 158 | ` throw new Error(resultado.errors[0].message); ` | Interrumpe la operación con ` new Error(resultado.errors[0].message); `. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 162 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 163 | ` "GraphQL no devolvió información." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 164 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` // ========================================== ` | Comentario o separador visual del código. |
| 171 | ` // LISTAR RESERVAS ` | Comentario que describe ` LISTAR RESERVAS `. |
| 172 | ` // ========================================== ` | Comentario o separador visual del código. |
| 174 | ` export async function obtenerReservasAdministrativas( ` | Declara una función con el nombre ` obtenerReservasAdministrativas `. |
| 175 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 176 | ` ): Promise<ReservaAdministrativa[]> { ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 177 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 178 | ` query { ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 179 | ` reservasAdministrativas { ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 180 | ` id ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 181 | ` fechaReserva ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 182 | ` fechaVencimiento ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 183 | ` estado ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 184 | ` observacion ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 185 | ` totalAnimales ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 186 | ` comprador { ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 187 | ` id ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 188 | ` nombres ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 189 | ` apellidos ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 190 | ` telefono ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 191 | ` email ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 192 | ` estado ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 199 | ` reservasAdministrativas: ReservaAdministrativa[]; ` | Especifica el valor o tipo de ` reservasAdministrativas ` mediante ` ReservaAdministrativa[] `. |
| 200 | ` }>(consulta, undefined, signal); ` | Completa la declaración o expresión en ` obtenerReservasAdministrativas ` con el fragmento indicado. |
| 202 | ` return resultado.reservasAdministrativas; ` | Devuelve ` resultado.reservasAdministrativas ` al llamador. |
| 203 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` // ========================================== ` | Comentario o separador visual del código. |
| 206 | ` // DETALLE DE RESERVA ` | Comentario que describe ` DETALLE DE RESERVA `. |
| 207 | ` // ========================================== ` | Comentario o separador visual del código. |
| 209 | ` export async function obtenerDetalleReserva( ` | Declara una función con el nombre ` obtenerDetalleReserva `. |
| 210 | ` reservaId: number, ` | Especifica el valor o tipo de ` reservaId ` mediante ` number `. |
| 211 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 212 | ` ): Promise<DetalleReservaAdministrativa \| null> { ` | Completa la declaración o expresión en ` obtenerDetalleReserva ` con el fragmento indicado. |
| 213 | ` if (!Number.isSafeInteger(reservaId) \|\| reservaId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(reservaId) \|\| reservaId <= 0) `. |
| 214 | ` throw new Error("El ID de la reserva no es válido."); ` | Interrumpe la operación con ` new Error("El ID de la reserva no es válido."); `. |
| 215 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 217 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 218 | ` query DetalleReserva($reservaId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleReserva `. |
| 219 | ` detalleReservaAdministrativa( ` | Invoca ` detalleReservaAdministrativa ` con los argumentos indicados. |
| 220 | ` reservaId: $reservaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` reservaId: $reservaId `. |
| 221 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` reserva { ` | Solicita el campo GraphQL ` reserva ` y abre su selección de campos internos. |
| 223 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 224 | ` fechaReserva ` | Solicita los campos GraphQL ` fechaReserva ` para esta respuesta. |
| 225 | ` fechaVencimiento ` | Solicita los campos GraphQL ` fechaVencimiento ` para esta respuesta. |
| 226 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 227 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 228 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 229 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 230 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 231 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 232 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 233 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 234 | ` email ` | Solicita los campos GraphQL ` email ` para esta respuesta. |
| 235 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 236 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 239 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 240 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 241 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 242 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 243 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 244 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 245 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 246 | ` publicado ` | Solicita los campos GraphQL ` publicado ` para esta respuesta. |
| 247 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 251 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 254 | ` detalleReservaAdministrativa: ` | Especifica el valor o tipo de ` detalleReservaAdministrativa ` con el contenido que sigue. |
| 255 | ` DetalleReservaAdministrativa \| null; ` | Completa la declaración o expresión en ` obtenerDetalleReserva ` con el fragmento indicado. |
| 256 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 258 | ` { reservaId }, ` | Incluye ` { reservaId } ` en la lista de elementos, argumentos o campos actual. |
| 259 | ` signal ` | Completa la declaración o expresión en ` obtenerDetalleReserva ` con el fragmento indicado. |
| 260 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` return resultado.detalleReservaAdministrativa; ` | Devuelve ` resultado.detalleReservaAdministrativa ` al llamador. |
| 263 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` // ========================================== ` | Comentario o separador visual del código. |
| 266 | ` // REGISTRAR RESERVA ` | Comentario que describe ` REGISTRAR RESERVA `. |
| 267 | ` // ========================================== ` | Comentario o separador visual del código. |
| 269 | ` export async function crearReservaAdministrativa( ` | Declara una función con el nombre ` crearReservaAdministrativa `. |
| 270 | ` datos: CrearReservaDatos ` | Especifica el valor o tipo de ` datos ` mediante ` CrearReservaDatos `. |
| 271 | ` ): Promise<GestionReservaResultado> { ` | Completa la declaración o expresión en ` crearReservaAdministrativa ` con el fragmento indicado. |
| 272 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 273 | ` mutation CrearReserva( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearReserva `. |
| 274 | ` $datos: RegistroReservaAdministrativaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistroReservaAdministrativaInput! `. |
| 275 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` crearReservaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` crearReservaAdministrativa ` y abre su selección de campos internos. |
| 277 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 278 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 279 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 285 | ` crearReservaAdministrativa: GestionReservaResultado; ` | Especifica el valor o tipo de ` crearReservaAdministrativa ` mediante ` GestionReservaResultado `. |
| 286 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 288 | ` { datos } ` | Completa la declaración o expresión en ` crearReservaAdministrativa ` con el fragmento indicado. |
| 289 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` return resultado.crearReservaAdministrativa; ` | Devuelve ` resultado.crearReservaAdministrativa ` al llamador. |
| 292 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` // ========================================== ` | Comentario o separador visual del código. |
| 295 | ` // CANCELAR RESERVA ` | Comentario que describe ` CANCELAR RESERVA `. |
| 296 | ` // ========================================== ` | Comentario o separador visual del código. |
| 298 | ` export async function cancelarReservaAdministrativa( ` | Declara una función con el nombre ` cancelarReservaAdministrativa `. |
| 299 | ` datos: CancelarReservaDatos ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarReservaDatos `. |
| 300 | ` ): Promise<GestionReservaResultado> { ` | Completa la declaración o expresión en ` cancelarReservaAdministrativa ` con el fragmento indicado. |
| 301 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 302 | ` mutation CancelarReserva( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CancelarReserva `. |
| 303 | ` $datos: CancelarReservaAdministrativaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: CancelarReservaAdministrativaInput! `. |
| 304 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` cancelarReservaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` cancelarReservaAdministrativa ` y abre su selección de campos internos. |
| 306 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 307 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 308 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 309 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 314 | ` cancelarReservaAdministrativa: GestionReservaResultado; ` | Especifica el valor o tipo de ` cancelarReservaAdministrativa ` mediante ` GestionReservaResultado `. |
| 315 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 317 | ` { datos } ` | Completa la declaración o expresión en ` cancelarReservaAdministrativa ` con el fragmento indicado. |
| 318 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` return resultado.cancelarReservaAdministrativa; ` | Devuelve ` resultado.cancelarReservaAdministrativa ` al llamador. |
| 321 | ` } ` | Abre o cierra los delimitadores de la estructura. |
