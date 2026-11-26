# frontend/src/services/ventasService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/ventasService.ts)

461 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // BOVIMEC - TIPOS DE VENTAS ` | Comentario que describe ` BOVIMEC - TIPOS DE VENTAS `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export type EstadoVenta = ` | Declara un tipo con el nombre ` EstadoVenta `. |
| 9 | ` \| "PENDIENTE" ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 10 | ` \| "CONFIRMADA" ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 11 | ` \| "CANCELADA"; ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 13 | ` export interface CompradorVenta { ` | Declara una interfaz con el nombre ` CompradorVenta `. |
| 14 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 15 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 16 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 17 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 18 | ` email: string; ` | Especifica el valor o tipo de ` email ` mediante ` string `. |
| 19 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` export interface VentaAdministrativa { ` | Declara una interfaz con el nombre ` VentaAdministrativa `. |
| 23 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 24 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 25 | ` comprador: CompradorVenta; ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorVenta `. |
| 26 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 27 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 28 | ` estado: EstadoVenta; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoVenta `. |
| 29 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 30 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` export interface AnimalVenta { ` | Declara una interfaz con el nombre ` AnimalVenta `. |
| 34 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 35 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 36 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 37 | ` raza: string; ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 38 | ` precioVenta: string; ` | Especifica el valor o tipo de ` precioVenta ` mediante ` string `. |
| 39 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` export interface DetalleVentaAdministrativa { ` | Declara una interfaz con el nombre ` DetalleVentaAdministrativa `. |
| 43 | ` venta: VentaAdministrativa; ` | Especifica el valor o tipo de ` venta ` mediante ` VentaAdministrativa `. |
| 44 | ` animales: AnimalVenta[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalVenta[] `. |
| 45 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` export interface DetalleVentaDatos { ` | Declara una interfaz con el nombre ` DetalleVentaDatos `. |
| 48 | ` ganadoId: number; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 49 | ` precioVenta: string; ` | Especifica el valor o tipo de ` precioVenta ` mediante ` string `. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` export interface RegistrarVentaDatos { ` | Declara una interfaz con el nombre ` RegistrarVentaDatos `. |
| 53 | ` compradorId: number; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 54 | ` detalles: DetalleVentaDatos[]; ` | Especifica el valor o tipo de ` detalles ` mediante ` DetalleVentaDatos[] `. |
| 55 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` export interface CancelarVentaDatos { ` | Declara una interfaz con el nombre ` CancelarVentaDatos `. |
| 59 | ` ventaId: number; ` | Especifica el valor o tipo de ` ventaId ` mediante ` number `. |
| 60 | ` motivo?: string; ` | Define la propiedad opcional ` motivo ` mediante ` string `. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` export interface GestionVentaResultado { ` | Declara una interfaz con el nombre ` GestionVentaResultado `. |
| 64 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 65 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 66 | ` ventaId: number \| null; ` | Especifica el valor o tipo de ` ventaId ` mediante ` number \| null `. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 70 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 71 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 72 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 73 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` // ========================================== ` | Comentario o separador visual del código. |
| 77 | ` // SEGURIDAD CSRF ` | Comentario que describe ` SEGURIDAD CSRF `. |
| 78 | ` // ========================================== ` | Comentario o separador visual del código. |
| 80 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 81 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 83 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 84 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 86 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 87 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 92 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 95 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 96 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 97 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 98 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 99 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 101 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 102 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 103 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 107 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 108 | `` `No se pudo preparar CSRF: ${respuesta.status}` `` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 109 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 114 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 115 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 116 | ` "No se encontró el token de seguridad CSRF." ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 117 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` return token; ` | Devuelve ` token ` al llamador. |
| 121 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` // ========================================== ` | Comentario o separador visual del código. |
| 124 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 125 | ` // ========================================== ` | Comentario o separador visual del código. |
| 127 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 128 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 129 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 130 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 131 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 132 | ` const csrfToken = await prepararCsrf(signal); ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 134 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 135 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 136 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 138 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 139 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 140 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 141 | ` "X-CSRFToken": csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 142 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 144 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 145 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 146 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 152 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 153 | `` `Error del servidor: ${respuesta.status}` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 154 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 158 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 160 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 161 | ` throw new Error(resultado.errors[0].message); ` | Interrumpe la operación con ` new Error(resultado.errors[0].message); `. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 165 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 166 | ` "GraphQL no devolvió información." ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 167 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 171 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` // ========================================== ` | Comentario o separador visual del código. |
| 174 | ` // LISTAR VENTAS ADMINISTRATIVAS ` | Comentario que describe ` LISTAR VENTAS ADMINISTRATIVAS `. |
| 175 | ` // ========================================== ` | Comentario o separador visual del código. |
| 177 | ` export async function obtenerVentasAdministrativas( ` | Declara una función con el nombre ` obtenerVentasAdministrativas `. |
| 178 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 179 | ` ): Promise<VentaAdministrativa[]> { ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 180 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 181 | ` query { ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 182 | ` ventasAdministrativas { ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 183 | ` id ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 184 | ` numeroVenta ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 185 | ` fecha ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 186 | ` total ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 187 | ` estado ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 188 | ` observacion ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 189 | ` totalAnimales ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 190 | ` comprador { ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 191 | ` id ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 192 | ` nombres ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 193 | ` apellidos ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 194 | ` telefono ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 195 | ` email ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 196 | ` estado ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 200 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 203 | ` ventasAdministrativas: VentaAdministrativa[]; ` | Especifica el valor o tipo de ` ventasAdministrativas ` mediante ` VentaAdministrativa[] `. |
| 204 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 206 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 207 | ` signal ` | Completa la declaración o expresión en ` obtenerVentasAdministrativas ` con el fragmento indicado. |
| 208 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 210 | ` return resultado.ventasAdministrativas; ` | Devuelve ` resultado.ventasAdministrativas ` al llamador. |
| 211 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` // ========================================== ` | Comentario o separador visual del código. |
| 214 | ` // CONSULTAR DETALLE DE VENTA ` | Comentario que describe ` CONSULTAR DETALLE DE VENTA `. |
| 215 | ` // ========================================== ` | Comentario o separador visual del código. |
| 217 | ` export async function obtenerDetalleVenta( ` | Declara una función con el nombre ` obtenerDetalleVenta `. |
| 218 | ` ventaId: number, ` | Especifica el valor o tipo de ` ventaId ` mediante ` number `. |
| 219 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 220 | ` ): Promise<DetalleVentaAdministrativa \| null> { ` | Completa la declaración o expresión en ` obtenerDetalleVenta ` con el fragmento indicado. |
| 221 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 222 | ` !Number.isSafeInteger(ventaId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 223 | ` ventaId <= 0 ` | Completa la declaración o expresión en ` obtenerDetalleVenta ` con el fragmento indicado. |
| 224 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 226 | ` "El identificador de la venta no es válido." ` | Completa la declaración o expresión en ` obtenerDetalleVenta ` con el fragmento indicado. |
| 227 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 230 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 231 | ` query DetalleVenta($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DetalleVenta `. |
| 232 | ` detalleVentaAdministrativa( ` | Invoca ` detalleVentaAdministrativa ` con los argumentos indicados. |
| 233 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 234 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` venta { ` | Solicita el campo GraphQL ` venta ` y abre su selección de campos internos. |
| 236 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 237 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 238 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 239 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 240 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 241 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 242 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 243 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 244 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 245 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 246 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 247 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 248 | ` email ` | Solicita los campos GraphQL ` email ` para esta respuesta. |
| 249 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 250 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 253 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 254 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 255 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 256 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 257 | ` precioVenta ` | Solicita los campos GraphQL ` precioVenta ` para esta respuesta. |
| 258 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 259 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 262 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 265 | ` detalleVentaAdministrativa: ` | Especifica el valor o tipo de ` detalleVentaAdministrativa ` con el contenido que sigue. |
| 266 | ` DetalleVentaAdministrativa \| null; ` | Completa la declaración o expresión en ` obtenerDetalleVenta ` con el fragmento indicado. |
| 267 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` consulta, ` | Incluye ` consulta ` en la lista de elementos, argumentos o campos actual. |
| 269 | ` { ventaId }, ` | Incluye ` { ventaId } ` en la lista de elementos, argumentos o campos actual. |
| 270 | ` signal ` | Completa la declaración o expresión en ` obtenerDetalleVenta ` con el fragmento indicado. |
| 271 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` return resultado.detalleVentaAdministrativa; ` | Devuelve ` resultado.detalleVentaAdministrativa ` al llamador. |
| 274 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` // ========================================== ` | Comentario o separador visual del código. |
| 277 | ` // REGISTRAR VENTA PENDIENTE ` | Comentario que describe ` REGISTRAR VENTA PENDIENTE `. |
| 278 | ` // ========================================== ` | Comentario o separador visual del código. |
| 280 | ` export async function registrarVentaPendiente( ` | Declara una función con el nombre ` registrarVentaPendiente `. |
| 281 | ` datos: RegistrarVentaDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaDatos `. |
| 282 | ` ): Promise<GestionVentaResultado> { ` | Completa la declaración o expresión en ` registrarVentaPendiente ` con el fragmento indicado. |
| 283 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 284 | ` mutation RegistrarVenta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarVenta `. |
| 285 | ` $datos: RegistrarVentaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistrarVentaInput! `. |
| 286 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` registrarVentaPendiente(datos: $datos) { ` | Solicita el campo GraphQL ` registrarVentaPendiente ` y abre su selección de campos internos. |
| 288 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 289 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 290 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 291 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 293 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 296 | ` registrarVentaPendiente: GestionVentaResultado; ` | Especifica el valor o tipo de ` registrarVentaPendiente ` mediante ` GestionVentaResultado `. |
| 297 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 299 | ` { datos } ` | Completa la declaración o expresión en ` registrarVentaPendiente ` con el fragmento indicado. |
| 300 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` return resultado.registrarVentaPendiente; ` | Devuelve ` resultado.registrarVentaPendiente ` al llamador. |
| 303 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` // ========================================== ` | Comentario o separador visual del código. |
| 306 | ` // CONFIRMAR VENTA ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 307 | ` // ========================================== ` | Comentario o separador visual del código. |
| 309 | ` export async function confirmarVentaAdministrativa( ` | Declara una función con el nombre ` confirmarVentaAdministrativa `. |
| 310 | ` ventaId: number ` | Especifica el valor o tipo de ` ventaId ` mediante ` number `. |
| 311 | ` ): Promise<GestionVentaResultado> { ` | Completa la declaración o expresión en ` confirmarVentaAdministrativa ` con el fragmento indicado. |
| 312 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 313 | ` mutation ConfirmarVenta($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ConfirmarVenta `. |
| 314 | ` confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados. |
| 315 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 316 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 318 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 319 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 320 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 322 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 325 | ` confirmarVentaAdministrativa: GestionVentaResultado; ` | Especifica el valor o tipo de ` confirmarVentaAdministrativa ` mediante ` GestionVentaResultado `. |
| 326 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 328 | ` { ventaId } ` | Completa la declaración o expresión en ` confirmarVentaAdministrativa ` con el fragmento indicado. |
| 329 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 331 | ` return resultado.confirmarVentaAdministrativa; ` | Devuelve ` resultado.confirmarVentaAdministrativa ` al llamador. |
| 332 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` // ========================================== ` | Comentario o separador visual del código. |
| 335 | ` // CANCELAR VENTA PENDIENTE ` | Comentario que describe ` CANCELAR VENTA PENDIENTE `. |
| 336 | ` // ========================================== ` | Comentario o separador visual del código. |
| 338 | ` export async function cancelarVentaAdministrativa( ` | Declara una función con el nombre ` cancelarVentaAdministrativa `. |
| 339 | ` datos: CancelarVentaDatos ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarVentaDatos `. |
| 340 | ` ): Promise<GestionVentaResultado> { ` | Completa la declaración o expresión en ` cancelarVentaAdministrativa ` con el fragmento indicado. |
| 341 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 342 | ` mutation CancelarVenta( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CancelarVenta `. |
| 343 | ` $datos: CancelarVentaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: CancelarVentaInput! `. |
| 344 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` cancelarVentaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` cancelarVentaAdministrativa ` y abre su selección de campos internos. |
| 346 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 347 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 348 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 351 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 354 | ` cancelarVentaAdministrativa: GestionVentaResultado; ` | Especifica el valor o tipo de ` cancelarVentaAdministrativa ` mediante ` GestionVentaResultado `. |
| 355 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 357 | ` { datos } ` | Completa la declaración o expresión en ` cancelarVentaAdministrativa ` con el fragmento indicado. |
| 358 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` return resultado.cancelarVentaAdministrativa; ` | Devuelve ` resultado.cancelarVentaAdministrativa ` al llamador. |
| 361 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` // ========================================== ` | Comentario o separador visual del código. |
| 364 | ` // BOVIMEC - VENTAS DESDE RESERVAS ` | Comentario que describe ` BOVIMEC - VENTAS DESDE RESERVAS `. |
| 365 | ` // ========================================== ` | Comentario o separador visual del código. |
| 367 | ` export interface RegistrarVentaReservadaDatos { ` | Declara una interfaz con el nombre ` RegistrarVentaReservadaDatos `. |
| 368 | ` reservaId: number; ` | Especifica el valor o tipo de ` reservaId ` mediante ` number `. |
| 369 | ` detalles: DetalleVentaDatos[]; ` | Especifica el valor o tipo de ` detalles ` mediante ` DetalleVentaDatos[] `. |
| 370 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 371 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` export async function registrarVentaReservada( ` | Declara una función con el nombre ` registrarVentaReservada `. |
| 374 | ` datos: RegistrarVentaReservadaDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaReservadaDatos `. |
| 375 | ` ): Promise<GestionVentaResultado> { ` | Completa la declaración o expresión en ` registrarVentaReservada ` con el fragmento indicado. |
| 376 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 377 | ` !Number.isSafeInteger(datos.reservaId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 378 | ` datos.reservaId <= 0 ` | Completa la declaración o expresión en ` registrarVentaReservada ` con el fragmento indicado. |
| 379 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 381 | ` "El identificador de la reserva no es válido." ` | Completa la declaración o expresión en ` registrarVentaReservada ` con el fragmento indicado. |
| 382 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 383 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` if (!Array.isArray(datos.detalles) \|\| datos.detalles.length === 0) { ` | Decide si ejecuta la rama según ` (!Array.isArray(datos.detalles) \|\| datos.detalles.length === 0) `. |
| 386 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 387 | ` "Debe seleccionar al menos un animal de la reserva." ` | Completa la declaración o expresión en ` registrarVentaReservada ` con el fragmento indicado. |
| 388 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 391 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 392 | ` mutation RegistrarVentaReservada( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarVentaReservada `. |
| 393 | ` $datos: RegistrarVentaReservadaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistrarVentaReservadaInput! `. |
| 394 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 395 | ` registrarVentaReservada(datos: $datos) { ` | Solicita el campo GraphQL ` registrarVentaReservada ` y abre su selección de campos internos. |
| 396 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 397 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 398 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 399 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 400 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 401 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 404 | ` registrarVentaReservada: GestionVentaResultado; ` | Especifica el valor o tipo de ` registrarVentaReservada ` mediante ` GestionVentaResultado `. |
| 405 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 407 | ` { datos } ` | Completa la declaración o expresión en ` registrarVentaReservada ` con el fragmento indicado. |
| 408 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 410 | ` return resultado.registrarVentaReservada; ` | Devuelve ` resultado.registrarVentaReservada ` al llamador. |
| 411 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` // ` | Comentario o separador visual del código. |
| 414 | ` // ========================================== ` | Comentario o separador visual del código. |
| 415 | ` // BOVIMEC - VENTAS POR LOTES ` | Comentario que describe ` BOVIMEC - VENTAS POR LOTES `. |
| 416 | ` // ========================================== ` | Comentario o separador visual del código. |
| 417 | ` // ` | Comentario o separador visual del código. |
| 419 | ` export interface RegistrarVentaLoteDatos { ` | Declara una interfaz con el nombre ` RegistrarVentaLoteDatos `. |
| 420 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 421 | ` compradorId: number; ` | Especifica el valor o tipo de ` compradorId ` mediante ` number `. |
| 422 | ` ganadoIds?: number[] \| null; ` | Define la propiedad opcional ` ganadoIds ` mediante ` number[] \| null `. |
| 423 | ` precioTotalNegociado?: string \| null; ` | Define la propiedad opcional ` precioTotalNegociado ` mediante ` string \| null `. |
| 424 | ` observacion?: string; ` | Define la propiedad opcional ` observacion ` mediante ` string `. |
| 425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` export async function registrarVentaLotePendiente( ` | Declara una función con el nombre ` registrarVentaLotePendiente `. |
| 428 | ` datos: RegistrarVentaLoteDatos ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaLoteDatos `. |
| 429 | ` ): Promise<GestionVentaResultado> { ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 431 | ` // Validar identificador del lote. ` | Comentario que describe ` Validar identificador del lote. `. |
| 432 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 433 | ` !Number.isSafeInteger(datos.loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 434 | ` datos.loteId <= 0 ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 435 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 437 | ` "Debe seleccionar un lote válido." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 438 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` // Validar identificador del comprador. ` | Comentario que describe ` Validar identificador del comprador. `. |
| 442 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 443 | ` !Number.isSafeInteger(datos.compradorId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 444 | ` datos.compradorId <= 0 ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 445 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 447 | ` "Debe seleccionar un comprador válido." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 448 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` // Si se proporcionan animales, validar sus IDs. ` | Comentario que describe ` Si se proporcionan animales, validar sus IDs. `. |
| 452 | ` if (datos.ganadoIds != null) { ` | Decide si ejecuta la rama según ` (datos.ganadoIds != null) `. |
| 454 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 455 | ` !Array.isArray(datos.ganadoIds) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 456 | ` datos.ganadoIds.length === 0 ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 457 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 459 | ` "Debe seleccionar al menos un animal." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 460 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 464 | ` datos.ganadoIds.some( ` | Invoca ` datos.ganadoIds.some ` con los argumentos indicados. |
| 465 | ` (id) => !Number.isSafeInteger(id) \|\| id <= 0 ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 466 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 469 | ` "La selección de animales no es válida." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 470 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 471 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 474 | ` new Set(datos.ganadoIds).size !== ` | Invoca ` Set ` con los argumentos indicados. |
| 475 | ` datos.ganadoIds.length ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 476 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 477 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 478 | ` "No puede seleccionar el mismo animal dos veces." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 479 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 480 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` // Validar precio negociado, cuando corresponda. ` | Comentario que describe ` Validar precio negociado, cuando corresponda. `. |
| 484 | ` if (datos.precioTotalNegociado != null) { ` | Decide si ejecuta la rama según ` (datos.precioTotalNegociado != null) `. |
| 486 | ` const precio = datos.precioTotalNegociado.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` precio `. |
| 488 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 489 | ` !/^\d+(\.\d{1,2})?$/.test(precio) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 490 | ` !Number.isFinite(Number(precio)) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 491 | ` Number(precio) > 999999999999.99 ` | Invoca ` Number ` con los argumentos indicados. |
| 492 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 493 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 494 | ` "El precio negociado debe ser no negativo " + ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 495 | ` "y admitir máximo dos decimales." ` | Completa la declaración o expresión en ` registrarVentaLotePendiente ` con el fragmento indicado. |
| 496 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 498 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` // ====================================== ` | Comentario o separador visual del código. |
| 501 | ` // MUTACIÓN GRAPHQL ` | Comentario que describe ` MUTACIÓN GRAPHQL `. |
| 502 | ` // ====================================== ` | Comentario o separador visual del código. |
| 504 | `` const mutacion = ` `` | Declara ` mutacion ` y le asigna `` ` ``. |
| 505 | ` mutation RegistrarVentaLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarVentaLote `. |
| 506 | ` $datos: RegistrarVentaLoteInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistrarVentaLoteInput! `. |
| 507 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` registrarVentaLotePendiente( ` | Invoca ` registrarVentaLotePendiente ` con los argumentos indicados. |
| 509 | ` datos: $datos ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` datos: $datos `. |
| 510 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 511 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 512 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 513 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 514 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 515 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 516 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 518 | ` const resultado = await ejecutarGraphQL<{ ` | Declara ` resultado ` y le asigna ` await ejecutarGraphQL<{ `. |
| 519 | ` registrarVentaLotePendiente: GestionVentaResultado; ` | Especifica el valor o tipo de ` registrarVentaLotePendiente ` mediante ` GestionVentaResultado `. |
| 520 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` mutacion, ` | Incluye ` mutacion ` en la lista de elementos, argumentos o campos actual. |
| 522 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 524 | ` loteId: datos.loteId, ` | Especifica el valor o tipo de ` loteId ` mediante ` datos.loteId `. |
| 525 | ` compradorId: datos.compradorId, ` | Especifica el valor o tipo de ` compradorId ` mediante ` datos.compradorId `. |
| 526 | ` ganadoIds: datos.ganadoIds ?? null, ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` datos.ganadoIds ?? null `. |
| 527 | ` precioTotalNegociado: ` | Especifica el valor o tipo de ` precioTotalNegociado ` con el contenido que sigue. |
| 528 | ` datos.precioTotalNegociado ?? null, ` | Incluye ` datos.precioTotalNegociado ?? null ` en la lista de elementos, argumentos o campos actual. |
| 529 | ` observacion: datos.observacion ?? "", ` | Especifica el valor o tipo de ` observacion ` mediante ` datos.observacion ?? "" `. |
| 530 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` return resultado.registrarVentaLotePendiente; ` | Devuelve ` resultado.registrarVentaLotePendiente ` al llamador. |
| 535 | ` } ` | Abre o cierra los delimitadores de la estructura. |
