# frontend/src/services/solicitudesService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/solicitudesService.ts)

310 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS DE SOLICITUDES ` | Comentario que describe ` TIPOS DE SOLICITUDES `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export type EstadoSolicitud = ` | Declara un tipo con el nombre ` EstadoSolicitud `. |
| 9 | ` \| "PENDIENTE" ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 10 | ` \| "REVISADA" ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 11 | ` \| "ACEPTADA" ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 12 | ` \| "RECHAZADA" ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 13 | ` \| "CANCELADA"; ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 15 | ` export interface CompradorSolicitud { ` | Declara una interfaz con el nombre ` CompradorSolicitud `. |
| 16 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 17 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 18 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 19 | ` ciNit: string \| null; ` | Especifica el valor o tipo de ` ciNit ` mediante ` string \| null `. |
| 20 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 21 | ` email: string; ` | Especifica el valor o tipo de ` email ` mediante ` string `. |
| 22 | ` direccion: string; ` | Especifica el valor o tipo de ` direccion ` mediante ` string `. |
| 23 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 24 | ` fechaRegistro: string; ` | Especifica el valor o tipo de ` fechaRegistro ` mediante ` string `. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` export interface SolicitudAdministrativa { ` | Declara una interfaz con el nombre ` SolicitudAdministrativa `. |
| 28 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 29 | ` comprador: CompradorSolicitud; ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorSolicitud `. |
| 30 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 31 | ` estado: EstadoSolicitud; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoSolicitud `. |
| 32 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 33 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` export interface AnimalSolicitado { ` | Declara una interfaz con el nombre ` AnimalSolicitado `. |
| 37 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 38 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 39 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 40 | ` raza: string; ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 41 | ` sexo: string; ` | Especifica el valor o tipo de ` sexo ` mediante ` string `. |
| 42 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 43 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` export interface DetalleSolicitudAdministrativa { ` | Declara una interfaz con el nombre ` DetalleSolicitudAdministrativa `. |
| 47 | ` solicitud: SolicitudAdministrativa; ` | Especifica el valor o tipo de ` solicitud ` mediante ` SolicitudAdministrativa `. |
| 48 | ` animales: AnimalSolicitado[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalSolicitado[] `. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` export interface RegistroSolicitudDatos { ` | Declara una interfaz con el nombre ` RegistroSolicitudDatos `. |
| 52 | ` compradorId: number; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 53 | ` ganadoIds: number[]; ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` number[] `. |
| 54 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` export interface ActualizarEstadoSolicitudDatos { ` | Declara una interfaz con el nombre ` ActualizarEstadoSolicitudDatos `. |
| 58 | ` solicitudId: number; ` | Especifica el valor o tipo de ` solicitudId ` mediante ` number `. |
| 59 | ` estado: EstadoSolicitud; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoSolicitud `. |
| 60 | ` observacion?: string \| null; ` | Define la propiedad opcional ` observacion ` mediante ` string \| null `. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` export interface GestionSolicitudResultado { ` | Declara una interfaz con el nombre ` GestionSolicitudResultado `. |
| 64 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 65 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 66 | ` solicitudId: number \| null; ` | Especifica el valor o tipo de ` solicitudId ` mediante ` number \| null `. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 70 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 71 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 72 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 74 | ` // ========================================== ` | Comentario o separador visual del código. |
| 75 | ` // SEGURIDAD CSRF ` | Comentario que describe ` SEGURIDAD CSRF `. |
| 76 | ` // ========================================== ` | Comentario o separador visual del código. |
| 78 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 79 | ` for (const cookie of document.cookie.split(";")) { ` | Recorre los elementos según ` (const cookie of document.cookie.split(";")) `. |
| 80 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 82 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 83 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 91 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 92 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 93 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 94 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 95 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 97 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 98 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 103 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 104 | `` `No se pudo preparar CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 110 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 111 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` return token; ` | Devuelve ` token ` al llamador. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` // ========================================== ` | Comentario o separador visual del código. |
| 118 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 119 | ` // ========================================== ` | Comentario o separador visual del código. |
| 121 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 122 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 123 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 124 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 125 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 126 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 128 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 129 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 130 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 132 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 133 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 134 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 135 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 136 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 138 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 139 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 140 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 146 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 147 | `` `Error del servidor: ${respuesta.status}` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 148 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 152 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 154 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 155 | ` throw new Error(resultado.errors[0].message); ` | Interrumpe la operación con ` new Error(resultado.errors[0].message); `. |
| 156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 159 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 160 | ` "GraphQL no devolvió información." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 161 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` // ========================================== ` | Comentario o separador visual del código. |
| 168 | ` // LISTAR SOLICITUDES ` | Comentario que describe ` LISTAR SOLICITUDES `. |
| 169 | ` // ========================================== ` | Comentario o separador visual del código. |
| 171 | ` export async function obtenerSolicitudesAdministrativas( ` | Declara una función con el nombre ` obtenerSolicitudesAdministrativas `. |
| 172 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 173 | ` ): Promise<SolicitudAdministrativa[]> { ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 174 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 175 | ` query { ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 176 | ` solicitudesAdministrativas { ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 177 | ` id ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 178 | ` fecha ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 179 | ` estado ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 180 | ` observacion ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 181 | ` totalAnimales ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 182 | ` comprador { ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 183 | ` id ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 184 | ` nombres ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 185 | ` apellidos ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 186 | ` ciNit ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 187 | ` telefono ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 188 | ` email ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 189 | ` direccion ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 190 | ` estado ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 191 | ` fechaRegistro ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 195 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 198 | ` solicitudesAdministrativas: SolicitudAdministrativa[]; ` | Especifica el valor o tipo de ` solicitudesAdministrativas ` mediante ` SolicitudAdministrativa[] `. |
| 199 | ` }>(consulta, undefined, signal); ` | Completa la declaración o expresión en ` obtenerSolicitudesAdministrativas ` con el fragmento indicado. |
| 201 | ` return resultado.solicitudesAdministrativas; ` | Devuelve ` resultado.solicitudesAdministrativas ` al llamador. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` // ========================================== ` | Comentario o separador visual del código. |
| 205 | ` // DETALLE DE SOLICITUD ` | Comentario que describe ` DETALLE DE SOLICITUD `. |
| 206 | ` // ========================================== ` | Comentario o separador visual del código. |
| 208 | ` export async function obtenerDetalleSolicitud( ` | Declara una función con el nombre ` obtenerDetalleSolicitud `. |
| 209 | ` solicitudId: number, ` | Especifica el valor o tipo de ` solicitudId ` mediante ` number `. |
| 210 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 211 | ` ): Promise<DetalleSolicitudAdministrativa \| null> { ` | Completa la declaración o expresión en ` obtenerDetalleSolicitud ` con el fragmento indicado. |
| 212 | ` if (!Number.isSafeInteger(solicitudId) \|\| solicitudId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(solicitudId) \|\| solicitudId <= 0) `. |
| 213 | ` throw new Error("ID de solicitud no válido."); ` | Interrumpe la operación con ` new Error("ID de solicitud no válido."); `. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 216 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 217 | ` query DetalleSolicitud($solicitudId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleSolicitud `. |
| 218 | ` detalleSolicitudAdministrativa( ` | Invoca ` detalleSolicitudAdministrativa ` con los argumentos indicados. |
| 219 | ` solicitudId: $solicitudId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` solicitudId: $solicitudId `. |
| 220 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` solicitud { ` | Solicita el campo GraphQL ` solicitud ` y abre su selección de campos internos. |
| 222 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 223 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 224 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 225 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 226 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 227 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 228 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 229 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 230 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 231 | ` ciNit ` | Solicita los campos GraphQL ` ciNit ` para esta respuesta. |
| 232 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 233 | ` email ` | Solicita los campos GraphQL ` email ` para esta respuesta. |
| 234 | ` direccion ` | Solicita los campos GraphQL ` direccion ` para esta respuesta. |
| 235 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 236 | ` fechaRegistro ` | Solicita los campos GraphQL ` fechaRegistro ` para esta respuesta. |
| 237 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 240 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 241 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 242 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 243 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 244 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 245 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 246 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 253 | ` detalleSolicitudAdministrativa: ` | Especifica el valor o tipo de ` detalleSolicitudAdministrativa ` con el contenido que sigue. |
| 254 | ` DetalleSolicitudAdministrativa \| null; ` | Completa la declaración o expresión en ` obtenerDetalleSolicitud ` con el fragmento indicado. |
| 255 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 257 | ` { solicitudId }, ` | Incluye ` { solicitudId } ` en la lista de elementos, argumentos o campos actual. |
| 258 | ` signal ` | Completa la declaración o expresión en ` obtenerDetalleSolicitud ` con el fragmento indicado. |
| 259 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` return resultado.detalleSolicitudAdministrativa; ` | Devuelve ` resultado.detalleSolicitudAdministrativa ` al llamador. |
| 262 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` // ========================================== ` | Comentario o separador visual del código. |
| 265 | ` // CREAR SOLICITUD ADMINISTRATIVA ` | Comentario que describe ` CREAR SOLICITUD ADMINISTRATIVA `. |
| 266 | ` // ========================================== ` | Comentario o separador visual del código. |
| 268 | ` export async function crearSolicitudAdministrativa( ` | Declara una función con el nombre ` crearSolicitudAdministrativa `. |
| 269 | ` datos: RegistroSolicitudDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroSolicitudDatos `. |
| 270 | ` ): Promise<GestionSolicitudResultado> { ` | Completa la declaración o expresión en ` crearSolicitudAdministrativa ` con el fragmento indicado. |
| 271 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 272 | ` mutation CrearSolicitud( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearSolicitud `. |
| 273 | ` $datos: RegistroSolicitudAdministrativaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistroSolicitudAdministrativaInput! `. |
| 274 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` crearSolicitudAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` crearSolicitudAdministrativa ` y abre su selección de campos internos. |
| 276 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 277 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 278 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 284 | ` crearSolicitudAdministrativa: GestionSolicitudResultado; ` | Especifica el valor o tipo de ` crearSolicitudAdministrativa ` mediante ` GestionSolicitudResultado `. |
| 285 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 287 | ` { datos } ` | Completa la declaración o expresión en ` crearSolicitudAdministrativa ` con el fragmento indicado. |
| 288 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` return resultado.crearSolicitudAdministrativa; ` | Devuelve ` resultado.crearSolicitudAdministrativa ` al llamador. |
| 291 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` // ========================================== ` | Comentario o separador visual del código. |
| 294 | ` // ACTUALIZAR ESTADO DE SOLICITUD ` | Comentario que describe ` ACTUALIZAR ESTADO DE SOLICITUD `. |
| 295 | ` // ========================================== ` | Comentario o separador visual del código. |
| 297 | ` export async function actualizarEstadoSolicitud( ` | Declara una función con el nombre ` actualizarEstadoSolicitud `. |
| 298 | ` datos: ActualizarEstadoSolicitudDatos ` | Especifica el valor o tipo de ` datos ` mediante ` ActualizarEstadoSolicitudDatos `. |
| 299 | ` ): Promise<GestionSolicitudResultado> { ` | Completa la declaración o expresión en ` actualizarEstadoSolicitud ` con el fragmento indicado. |
| 300 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 301 | ` mutation ActualizarSolicitud( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarSolicitud `. |
| 302 | ` $datos: ActualizarEstadoSolicitudInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: ActualizarEstadoSolicitudInput! `. |
| 303 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` actualizarEstadoSolicitud(datos: $datos) { ` | Solicita el campo GraphQL ` actualizarEstadoSolicitud ` y abre su selección de campos internos. |
| 305 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 306 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 307 | ` solicitudId ` | Solicita los campos GraphQL ` solicitudId ` para esta respuesta. |
| 308 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 310 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 313 | ` actualizarEstadoSolicitud: GestionSolicitudResultado; ` | Especifica el valor o tipo de ` actualizarEstadoSolicitud ` mediante ` GestionSolicitudResultado `. |
| 314 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 316 | ` { datos } ` | Completa la declaración o expresión en ` actualizarEstadoSolicitud ` con el fragmento indicado. |
| 317 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` return resultado.actualizarEstadoSolicitud; ` | Devuelve ` resultado.actualizarEstadoSolicitud ` al llamador. |
| 320 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` // ========================================== ` | Comentario o separador visual del código. |
| 324 | ` // APROBAR SOLICITUD Y GENERAR RESERVA ` | Comentario que describe ` APROBAR SOLICITUD Y GENERAR RESERVA `. |
| 325 | ` // ========================================== ` | Comentario o separador visual del código. |
| 327 | ` export interface AprobarSolicitudDatos { ` | Declara una interfaz con el nombre ` AprobarSolicitudDatos `. |
| 328 | ` solicitudId: number; ` | Especifica el valor o tipo de ` solicitudId ` mediante ` number `. |
| 329 | ` fechaVencimiento: string; ` | Especifica el valor o tipo de ` fechaVencimiento ` mediante ` string `. |
| 330 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 331 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` export interface AprobarSolicitudResultado { ` | Declara una interfaz con el nombre ` AprobarSolicitudResultado `. |
| 334 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 335 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 336 | ` reservaId: number \| null; ` | Especifica el valor o tipo de ` reservaId ` mediante ` number \| null `. |
| 337 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` export async function aprobarSolicitudCompra( ` | Declara una función con el nombre ` aprobarSolicitudCompra `. |
| 340 | ` datos: AprobarSolicitudDatos ` | Especifica el valor o tipo de ` datos ` mediante ` AprobarSolicitudDatos `. |
| 341 | ` ): Promise<AprobarSolicitudResultado> { ` | Completa la declaración o expresión en ` aprobarSolicitudCompra ` con el fragmento indicado. |
| 342 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 343 | ` mutation AprobarSolicitud( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` AprobarSolicitud `. |
| 344 | ` $datos: AprobarSolicitudCompraInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: AprobarSolicitudCompraInput! `. |
| 345 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` aprobarSolicitudCompra(datos: $datos) { ` | Solicita el campo GraphQL ` aprobarSolicitudCompra ` y abre su selección de campos internos. |
| 347 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 348 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 349 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 352 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 354 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 355 | ` aprobarSolicitudCompra: AprobarSolicitudResultado; ` | Especifica el valor o tipo de ` aprobarSolicitudCompra ` mediante ` AprobarSolicitudResultado `. |
| 356 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 358 | ` { datos } ` | Completa la declaración o expresión en ` aprobarSolicitudCompra ` con el fragmento indicado. |
| 359 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` return resultado.aprobarSolicitudCompra; ` | Devuelve ` resultado.aprobarSolicitudCompra ` al llamador. |
| 362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
