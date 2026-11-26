# frontend/src/services/ganadoService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/ganadoService.ts)

498 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_URL = '/graphql/' ` | Declara ` API_URL ` y le asigna ` '/graphql/' `. |
| 4 | ` // Datos de un animal registrados en BoviMec ` | Comentario que describe ` Datos de un animal registrados en BoviMec `. |
| 5 | ` export interface GanadoAdministrativo { ` | Declara una interfaz con el nombre ` GanadoAdministrativo `. |
| 6 | ` id: string ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 7 | ` codigo: string ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 8 | ` nombreIdentificador: string ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 9 | ` raza: string ` | Especifica el valor o tipo de ` raza ` mediante ` string `. |
| 10 | ` sexo: string ` | Especifica el valor o tipo de ` sexo ` mediante ` string `. |
| 11 | ` fechaNacimiento: string \| null ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` string \| null `. |
| 12 | ` precio: string ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 13 | ` estado: string ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 14 | ` publicado: boolean ` | Especifica el valor o tipo de ` publicado ` mediante ` boolean `. |
| 15 | ` loteActual: string \| null ` | Especifica el valor o tipo de ` loteActual ` mediante ` string \| null `. |
| 16 | ` fechaRegistro: string ` | Especifica el valor o tipo de ` fechaRegistro ` mediante ` string `. |
| 17 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 19 | ` interface RespuestaGraphQL { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 20 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 21 | ` ganadoAdministrativo: GanadoAdministrativo[] ` | Especifica el valor o tipo de ` ganadoAdministrativo ` mediante ` GanadoAdministrativo[] `. |
| 22 | ` } \| null ` | Completa la declaración o expresión en ` RespuestaGraphQL ` con el fragmento indicado. |
| 23 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 24 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 25 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` // Consulta protegida: requiere sesion administrativa ` | Comentario que describe ` Consulta protegida: requiere sesion administrativa `. |
| 29 | `` const CONSULTA_GANADO = ` `` | Declara ` CONSULTA_GANADO ` y le asigna `` ` ``. |
| 30 | ` query ObtenerGanadoAdministrativo { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ObtenerGanadoAdministrativo `. |
| 31 | ` ganadoAdministrativo { ` | Solicita el campo GraphQL ` ganadoAdministrativo ` y abre su selección de campos internos. |
| 32 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 33 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 34 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 35 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 36 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 37 | ` fechaNacimiento ` | Solicita los campos GraphQL ` fechaNacimiento ` para esta respuesta. |
| 38 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 39 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 40 | ` publicado ` | Solicita los campos GraphQL ` publicado ` para esta respuesta. |
| 41 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 42 | ` fechaRegistro ` | Solicita los campos GraphQL ` fechaRegistro ` para esta respuesta. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` function obtenerCookie(nombre: string): string \| null { ` | Declara una función con el nombre ` obtenerCookie `. |
| 48 | ` const cookies = document.cookie.split(';') ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 50 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 51 | ` const [clave, ...valor] = cookie.trim().split('=') ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 53 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 54 | ` return decodeURIComponent(valor.join('=')) ` | Devuelve ` decodeURIComponent(valor.join('=')) ` al llamador. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` return null ` | Devuelve ` null ` al llamador. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` async function prepararCsrf( ` | Declara una función con el nombre ` prepararCsrf `. |
| 62 | ` signal?: AbortSignal, ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 63 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` prepararCsrf ` con el fragmento indicado. |
| 64 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 65 | ` '/api/auth/csrf/', ` | Incluye ` '/api/auth/csrf/' ` en la lista de elementos, argumentos o campos actual. |
| 66 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` method: 'GET', ` | Especifica el valor o tipo de ` method ` mediante ` 'GET' `. |
| 68 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 69 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 70 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 74 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 75 | `` `No se pudo preparar CSRF. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo preparar CSRF. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 76 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 79 | ` const token = obtenerCookie('csrftoken') ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 81 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 82 | ` throw new Error('No se encontró el token CSRF.') ` | Interrumpe la operación con ` new Error('No se encontró el token CSRF.') `. |
| 83 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` return token ` | Devuelve ` token ` al llamador. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` export async function obtenerGanadoAdministrativo( ` | Declara una función con el nombre ` obtenerGanadoAdministrativo `. |
| 89 | ` signal?: AbortSignal, ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 90 | ` ): Promise<GanadoAdministrativo[]> { ` | Completa la declaración o expresión en ` obtenerGanadoAdministrativo ` con el fragmento indicado. |
| 91 | ` const csrfToken = await prepararCsrf(signal) ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 93 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 94 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 95 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 96 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 98 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 99 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 100 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 102 | ` query: CONSULTA_GANADO, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_GANADO `. |
| 103 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 107 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 108 | `` `No se pudo consultar el ganado. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo consultar el ganado. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 109 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` const resultado: RespuestaGraphQL = await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 114 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 115 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` if (!resultado.data?.ganadoAdministrativo) { ` | Decide si ejecuta la rama según ` (!resultado.data?.ganadoAdministrativo) `. |
| 119 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 120 | ` 'El servidor no devolvió los datos de ganado.', ` | Incluye ` 'El servidor no devolvió los datos de ganado.' ` en la lista de elementos, argumentos o campos actual. |
| 121 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` return resultado.data.ganadoAdministrativo ` | Devuelve ` resultado.data.ganadoAdministrativo ` al llamador. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` export interface RegistroGanadoInput { ` | Declara una interfaz con el nombre ` RegistroGanadoInput `. |
| 128 | ` codigo: string ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 129 | ` nombreIdentificador: string ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 130 | ` razaId: number ` | Especifica el valor o tipo de ` razaId ` mediante ` number `. |
| 131 | ` sexo: 'MACHO' \| 'HEMBRA' ` | Especifica el valor o tipo de ` sexo ` mediante ` 'MACHO' \| 'HEMBRA' `. |
| 132 | ` precio: string ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 133 | ` fechaNacimiento?: string \| null ` | Define la propiedad opcional ` fechaNacimiento ` mediante ` string \| null `. |
| 134 | ` loteId?: number \| null ` | Define la propiedad opcional ` loteId ` mediante ` number \| null `. |
| 135 | ` publicado?: boolean ` | Define la propiedad opcional ` publicado ` mediante ` boolean `. |
| 136 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` export interface RegistroGanadoResultado { ` | Declara una interfaz con el nombre ` RegistroGanadoResultado `. |
| 139 | ` exito: boolean ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 140 | ` mensaje: string ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 141 | ` ganadoId: number \| null ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number \| null `. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` interface RespuestaRegistroGanado { ` | Declara una interfaz con el nombre ` RespuestaRegistroGanado `. |
| 145 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 146 | ` registrarGanado: RegistroGanadoResultado ` | Especifica el valor o tipo de ` registrarGanado ` mediante ` RegistroGanadoResultado `. |
| 147 | ` } \| null ` | Completa la declaración o expresión en ` RespuestaRegistroGanado ` con el fragmento indicado. |
| 148 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 149 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 150 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | `` const MUTACION_REGISTRAR_GANADO = ` `` | Declara ` MUTACION_REGISTRAR_GANADO ` y le asigna `` ` ``. |
| 154 | ` mutation RegistrarGanado($datos: RegistroGanadoInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarGanado `. |
| 155 | ` registrarGanado(datos: $datos) { ` | Solicita el campo GraphQL ` registrarGanado ` y abre su selección de campos internos. |
| 156 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 157 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 158 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` export async function crearGanado( ` | Declara una función con el nombre ` crearGanado `. |
| 164 | ` datos: RegistroGanadoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroGanadoInput `. |
| 165 | ` ): Promise<RegistroGanadoResultado> { ` | Completa la declaración o expresión en ` crearGanado ` con el fragmento indicado. |
| 166 | ` // Obtener token CSRF usando la función existente. ` | Comentario que describe ` Obtener token CSRF usando la función existente. `. |
| 167 | ` const csrfToken = await prepararCsrf() ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 169 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 170 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 171 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 172 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 173 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 174 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 175 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 177 | ` query: MUTACION_REGISTRAR_GANADO, ` | Especifica el valor o tipo de ` query ` mediante ` MUTACION_REGISTRAR_GANADO `. |
| 178 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 179 | ` datos, ` | Incluye ` datos ` en la lista de elementos, argumentos o campos actual. |
| 180 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 185 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 186 | `` `No se pudo registrar el ganado. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo registrar el ganado. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 187 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` const resultado: RespuestaRegistroGanado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 191 | ` await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 193 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 194 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 195 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` if (!resultado.data?.registrarGanado) { ` | Decide si ejecuta la rama según ` (!resultado.data?.registrarGanado) `. |
| 198 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 199 | ` 'El servidor no devolvió el resultado del registro.', ` | Incluye ` 'El servidor no devolvió el resultado del registro.' ` en la lista de elementos, argumentos o campos actual. |
| 200 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` return resultado.data.registrarGanado ` | Devuelve ` resultado.data.registrarGanado ` al llamador. |
| 204 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` export interface RazaAdministrativa { ` | Declara una interfaz con el nombre ` RazaAdministrativa `. |
| 207 | ` id: string ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 208 | ` nombre: string ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 209 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 210 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` export interface LoteActivo { ` | Declara una interfaz con el nombre ` LoteActivo `. |
| 213 | ` id: string ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 214 | ` codigo: string ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 215 | ` nombre: string ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 216 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` export interface OpcionesRegistroGanado { ` | Declara una interfaz con el nombre ` OpcionesRegistroGanado `. |
| 220 | ` razas: RazaAdministrativa[] ` | Especifica el valor o tipo de ` razas ` mediante ` RazaAdministrativa[] `. |
| 221 | ` lotes: LoteActivo[] ` | Especifica el valor o tipo de ` lotes ` mediante ` LoteActivo[] `. |
| 222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` interface RespuestaOpcionesGraphQL { ` | Declara una interfaz con el nombre ` RespuestaOpcionesGraphQL `. |
| 225 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 226 | ` razasAdministrativas: RazaAdministrativa[] ` | Especifica el valor o tipo de ` razasAdministrativas ` mediante ` RazaAdministrativa[] `. |
| 227 | ` lotesActivos: LoteActivo[] ` | Especifica el valor o tipo de ` lotesActivos ` mediante ` LoteActivo[] `. |
| 228 | ` } \| null ` | Completa la declaración o expresión en ` RespuestaOpcionesGraphQL ` con el fragmento indicado. |
| 230 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 231 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 232 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 235 | `` const CONSULTA_OPCIONES_GANADO = ` `` | Declara ` CONSULTA_OPCIONES_GANADO ` y le asigna `` ` ``. |
| 236 | ` query ObtenerOpcionesRegistroGanado { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ObtenerOpcionesRegistroGanado `. |
| 237 | ` razasAdministrativas { ` | Solicita el campo GraphQL ` razasAdministrativas ` y abre su selección de campos internos. |
| 238 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 239 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 240 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 241 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` lotesActivos { ` | Solicita el campo GraphQL ` lotesActivos ` y abre su selección de campos internos. |
| 244 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 245 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 246 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 247 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` export async function obtenerOpcionesRegistroGanado( ` | Declara una función con el nombre ` obtenerOpcionesRegistroGanado `. |
| 253 | ` signal?: AbortSignal, ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 254 | ` ): Promise<OpcionesRegistroGanado> { ` | Completa la declaración o expresión en ` obtenerOpcionesRegistroGanado ` con el fragmento indicado. |
| 255 | ` const csrfToken = await prepararCsrf(signal) ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 257 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 258 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 259 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 260 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 261 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 262 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 263 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 264 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 266 | ` query: CONSULTA_OPCIONES_GANADO, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_OPCIONES_GANADO `. |
| 267 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 271 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 272 | `` `No se pudieron cargar razas y lotes. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudieron cargar razas y lotes. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 273 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` const resultado: RespuestaOpcionesGraphQL = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 277 | ` await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 279 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 280 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 281 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 284 | ` !Array.isArray(resultado.data?.razasAdministrativas) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 285 | ` !Array.isArray(resultado.data?.lotesActivos) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 286 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 288 | ` 'El servidor no devolvió las opciones del formulario.', ` | Incluye ` 'El servidor no devolvió las opciones del formulario.' ` en la lista de elementos, argumentos o campos actual. |
| 289 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` return { ` | Devuelve ` { ` al llamador. |
| 293 | ` razas: resultado.data.razasAdministrativas, ` | Especifica el valor o tipo de ` razas ` mediante ` resultado.data.razasAdministrativas `. |
| 294 | ` lotes: resultado.data.lotesActivos, ` | Especifica el valor o tipo de ` lotes ` mediante ` resultado.data.lotesActivos `. |
| 295 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` export interface MovimientoGanado { ` | Declara una interfaz con el nombre ` MovimientoGanado `. |
| 299 | ` id: string ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 300 | ` tipoMovimiento: string ` | Especifica el valor o tipo de ` tipoMovimiento ` mediante ` string `. |
| 301 | ` loteOrigen: string \| null ` | Especifica el valor o tipo de ` loteOrigen ` mediante ` string \| null `. |
| 302 | ` loteDestino: string \| null ` | Especifica el valor o tipo de ` loteDestino ` mediante ` string \| null `. |
| 303 | ` fechaMovimiento: string ` | Especifica el valor o tipo de ` fechaMovimiento ` mediante ` string `. |
| 304 | ` motivo: string ` | Especifica el valor o tipo de ` motivo ` mediante ` string `. |
| 305 | ` usuario: string ` | Especifica el valor o tipo de ` usuario ` mediante ` string `. |
| 306 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` export interface DetalleGanadoAdministrativo { ` | Declara una interfaz con el nombre ` DetalleGanadoAdministrativo `. |
| 309 | ` animal: GanadoAdministrativo ` | Especifica el valor o tipo de ` animal ` mediante ` GanadoAdministrativo `. |
| 310 | ` movimientos: MovimientoGanado[] ` | Especifica el valor o tipo de ` movimientos ` mediante ` MovimientoGanado[] `. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` interface RespuestaDetalleGanado { ` | Declara una interfaz con el nombre ` RespuestaDetalleGanado `. |
| 314 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 315 | ` detalleGanadoAdministrativo: ` | Especifica el valor o tipo de ` detalleGanadoAdministrativo ` con el contenido que sigue. |
| 316 | ` \| DetalleGanadoAdministrativo ` | Completa la declaración o expresión en ` RespuestaDetalleGanado ` con el fragmento indicado. |
| 317 | ` \| null ` | Completa la declaración o expresión en ` RespuestaDetalleGanado ` con el fragmento indicado. |
| 318 | ` } \| null ` | Completa la declaración o expresión en ` RespuestaDetalleGanado ` con el fragmento indicado. |
| 320 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 321 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 322 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 325 | `` const CONSULTA_DETALLE_GANADO = ` `` | Declara ` CONSULTA_DETALLE_GANADO ` y le asigna `` ` ``. |
| 326 | ` query ConsultarDetalleGanado($ganadoId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConsultarDetalleGanado `. |
| 327 | ` detalleGanadoAdministrativo(ganadoId: $ganadoId) { ` | Solicita el campo GraphQL ` detalleGanadoAdministrativo ` y abre su selección de campos internos. |
| 328 | ` animal { ` | Solicita el campo GraphQL ` animal ` y abre su selección de campos internos. |
| 329 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 330 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 331 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 332 | ` raza ` | Solicita los campos GraphQL ` raza ` para esta respuesta. |
| 333 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 334 | ` fechaNacimiento ` | Solicita los campos GraphQL ` fechaNacimiento ` para esta respuesta. |
| 335 | ` precio ` | Solicita los campos GraphQL ` precio ` para esta respuesta. |
| 336 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 337 | ` publicado ` | Solicita los campos GraphQL ` publicado ` para esta respuesta. |
| 338 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 339 | ` fechaRegistro ` | Solicita los campos GraphQL ` fechaRegistro ` para esta respuesta. |
| 340 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` movimientos { ` | Solicita el campo GraphQL ` movimientos ` y abre su selección de campos internos. |
| 343 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 344 | ` tipoMovimiento ` | Solicita los campos GraphQL ` tipoMovimiento ` para esta respuesta. |
| 345 | ` loteOrigen ` | Solicita los campos GraphQL ` loteOrigen ` para esta respuesta. |
| 346 | ` loteDestino ` | Solicita los campos GraphQL ` loteDestino ` para esta respuesta. |
| 347 | ` fechaMovimiento ` | Solicita los campos GraphQL ` fechaMovimiento ` para esta respuesta. |
| 348 | ` motivo ` | Solicita los campos GraphQL ` motivo ` para esta respuesta. |
| 349 | ` usuario ` | Solicita los campos GraphQL ` usuario ` para esta respuesta. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 353 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` export async function obtenerDetalleGanado( ` | Declara una función con el nombre ` obtenerDetalleGanado `. |
| 356 | ` ganadoId: number, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 357 | ` signal?: AbortSignal, ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 358 | ` ): Promise<DetalleGanadoAdministrativo> { ` | Completa la declaración o expresión en ` obtenerDetalleGanado ` con el fragmento indicado. |
| 359 | ` if (!Number.isSafeInteger(ganadoId) \|\| ganadoId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(ganadoId) \|\| ganadoId <= 0) `. |
| 360 | ` throw new Error('El identificador del animal no es válido.') ` | Interrumpe la operación con ` new Error('El identificador del animal no es válido.') `. |
| 361 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` const csrfToken = await prepararCsrf(signal) ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 365 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 366 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 367 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 368 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 369 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 370 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 371 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 372 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 374 | ` query: CONSULTA_DETALLE_GANADO, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_DETALLE_GANADO `. |
| 375 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 376 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 377 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 382 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 383 | `` `No se pudo consultar el detalle. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo consultar el detalle. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 384 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` const resultado: RespuestaDetalleGanado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 388 | ` await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 390 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 391 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 392 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` const detalle = resultado.data?.detalleGanadoAdministrativo ` | Declara ` detalle ` y le asigna ` resultado.data?.detalleGanadoAdministrativo `. |
| 396 | ` if (!detalle) { ` | Decide si ejecuta la rama según ` (!detalle) `. |
| 397 | ` throw new Error('No se encontró el animal solicitado.') ` | Interrumpe la operación con ` new Error('No se encontró el animal solicitado.') `. |
| 398 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 400 | ` return detalle ` | Devuelve ` detalle ` al llamador. |
| 401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` export interface MovimientoGanadoResultado { ` | Declara una interfaz con el nombre ` MovimientoGanadoResultado `. |
| 404 | ` exito: boolean ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 405 | ` mensaje: string ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 406 | ` movimientoId: number \| null ` | Especifica el valor o tipo de ` movimientoId ` mediante ` number \| null `. |
| 407 | ` ganadoId: number \| null ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number \| null `. |
| 408 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 410 | ` type NombreMutacionMovimiento = ` | Declara un tipo con el nombre ` NombreMutacionMovimiento `. |
| 411 | ` \| 'ingresarGanadoALote' ` | Completa la declaración o expresión en ` NombreMutacionMovimiento ` con el fragmento indicado. |
| 412 | ` \| 'trasladarGanadoDeLote' ` | Completa la declaración o expresión en ` NombreMutacionMovimiento ` con el fragmento indicado. |
| 413 | ` \| 'retirarGanadoDeLote' ` | Completa la declaración o expresión en ` NombreMutacionMovimiento ` con el fragmento indicado. |
| 415 | ` interface RespuestaMovimientoGraphQL { ` | Declara una interfaz con el nombre ` RespuestaMovimientoGraphQL `. |
| 416 | ` data?: Record< ` | Define la propiedad opcional ` data ` mediante ` Record< `. |
| 417 | ` string, ` | Incluye ` string ` en la lista de elementos, argumentos o campos actual. |
| 418 | ` MovimientoGanadoResultado \| null ` | Completa la declaración o expresión en ` RespuestaMovimientoGraphQL ` con el fragmento indicado. |
| 419 | ` > \| null ` | Completa la declaración o expresión en ` RespuestaMovimientoGraphQL ` con el fragmento indicado. |
| 420 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 421 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 422 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 423 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 425 | `` const MUTACION_INGRESO = ` `` | Declara ` MUTACION_INGRESO ` y le asigna `` ` ``. |
| 426 | ` mutation IngresarGanadoALote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` IngresarGanadoALote `. |
| 427 | ` $ganadoId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: Int! `. |
| 428 | ` $loteId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: Int! `. |
| 429 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` ingresarGanadoALote( ` | Invoca ` ingresarGanadoALote ` con los argumentos indicados. |
| 431 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 432 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 433 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 435 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 436 | ` movimientoId ` | Solicita los campos GraphQL ` movimientoId ` para esta respuesta. |
| 437 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 438 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 440 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 442 | `` const MUTACION_TRASLADO = ` `` | Declara ` MUTACION_TRASLADO ` y le asigna `` ` ``. |
| 443 | ` mutation TrasladarGanadoDeLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` TrasladarGanadoDeLote `. |
| 444 | ` $ganadoId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: Int! `. |
| 445 | ` $loteDestinoId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteDestinoId: Int! `. |
| 446 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` trasladarGanadoDeLote( ` | Invoca ` trasladarGanadoDeLote ` con los argumentos indicados. |
| 448 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 449 | ` loteDestinoId: $loteDestinoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteDestinoId: $loteDestinoId `. |
| 450 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 452 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 453 | ` movimientoId ` | Solicita los campos GraphQL ` movimientoId ` para esta respuesta. |
| 454 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 455 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 457 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 459 | `` const MUTACION_SALIDA = ` `` | Declara ` MUTACION_SALIDA ` y le asigna `` ` ``. |
| 460 | ` mutation RetirarGanadoDeLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RetirarGanadoDeLote `. |
| 461 | ` $ganadoId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: Int! `. |
| 462 | ` $motivo: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $motivo: String! `. |
| 463 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 464 | ` retirarGanadoDeLote( ` | Invoca ` retirarGanadoDeLote ` con los argumentos indicados. |
| 465 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 466 | ` motivo: $motivo ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` motivo: $motivo `. |
| 467 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 469 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 470 | ` movimientoId ` | Solicita los campos GraphQL ` movimientoId ` para esta respuesta. |
| 471 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 472 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 474 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` function validarIdentificador( ` | Declara una función con el nombre ` validarIdentificador `. |
| 477 | ` id: number, ` | Especifica el valor o tipo de ` id ` mediante ` number `. |
| 478 | ` descripcion: string, ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 479 | ` ): void { ` | Completa la declaración o expresión en ` validarIdentificador ` con el fragmento indicado. |
| 480 | ` if (!Number.isSafeInteger(id) \|\| id <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(id) \|\| id <= 0) `. |
| 481 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 482 | `` `El identificador de ${descripcion} no es válido.`, `` | Incluye `` `El identificador de ${descripcion} no es válido.` `` en la lista de elementos, argumentos o campos actual. |
| 483 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 484 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` async function ejecutarMovimientoGanado( ` | Declara una función con el nombre ` ejecutarMovimientoGanado `. |
| 488 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 489 | ` variables: Record<string, string \| number>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, string \| number> `. |
| 490 | ` nombreMutacion: NombreMutacionMovimiento, ` | Especifica el valor o tipo de ` nombreMutacion ` mediante ` NombreMutacionMovimiento `. |
| 491 | ` ): Promise<MovimientoGanadoResultado> { ` | Completa la declaración o expresión en ` ejecutarMovimientoGanado ` con el fragmento indicado. |
| 492 | ` const csrfToken = await prepararCsrf() ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 494 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 495 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 496 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 497 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 498 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 499 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 500 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 501 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 502 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 503 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 504 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 507 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 508 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 509 | `` `No se pudo completar el movimiento. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo completar el movimiento. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 510 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 511 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` const resultado: RespuestaMovimientoGraphQL = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 514 | ` await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 516 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 517 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 518 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` const movimiento = resultado.data?.[nombreMutacion] ` | Declara ` movimiento ` y le asigna ` resultado.data?.[nombreMutacion] `. |
| 522 | ` if (!movimiento) { ` | Decide si ejecuta la rama según ` (!movimiento) `. |
| 523 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 524 | ` 'El servidor no devolvió el resultado del movimiento.', ` | Incluye ` 'El servidor no devolvió el resultado del movimiento.' ` en la lista de elementos, argumentos o campos actual. |
| 525 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 528 | ` return movimiento ` | Devuelve ` movimiento ` al llamador. |
| 529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` export async function ingresarGanadoALote( ` | Declara una función con el nombre ` ingresarGanadoALote `. |
| 532 | ` ganadoId: number, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 533 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 534 | ` ): Promise<MovimientoGanadoResultado> { ` | Completa la declaración o expresión en ` ingresarGanadoALote ` con el fragmento indicado. |
| 535 | ` validarIdentificador(ganadoId, 'ganado') ` | Invoca ` validarIdentificador ` con los argumentos indicados. |
| 536 | ` validarIdentificador(loteId, 'lote') ` | Invoca ` validarIdentificador ` con los argumentos indicados. |
| 538 | ` return ejecutarMovimientoGanado( ` | Devuelve ` ejecutarMovimientoGanado( ` al llamador. |
| 539 | ` MUTACION_INGRESO, ` | Incluye ` MUTACION_INGRESO ` en la lista de elementos, argumentos o campos actual. |
| 540 | ` { ganadoId, loteId }, ` | Incluye ` { ganadoId, loteId } ` en la lista de elementos, argumentos o campos actual. |
| 541 | ` 'ingresarGanadoALote', ` | Incluye ` 'ingresarGanadoALote' ` en la lista de elementos, argumentos o campos actual. |
| 542 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 545 | ` export async function trasladarGanadoDeLote( ` | Declara una función con el nombre ` trasladarGanadoDeLote `. |
| 546 | ` ganadoId: number, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 547 | ` loteDestinoId: number, ` | Especifica el valor o tipo de ` loteDestinoId ` mediante ` number `. |
| 548 | ` ): Promise<MovimientoGanadoResultado> { ` | Completa la declaración o expresión en ` trasladarGanadoDeLote ` con el fragmento indicado. |
| 549 | ` validarIdentificador(ganadoId, 'ganado') ` | Invoca ` validarIdentificador ` con los argumentos indicados. |
| 550 | ` validarIdentificador(loteDestinoId, 'lote de destino') ` | Invoca ` validarIdentificador ` con los argumentos indicados. |
| 552 | ` return ejecutarMovimientoGanado( ` | Devuelve ` ejecutarMovimientoGanado( ` al llamador. |
| 553 | ` MUTACION_TRASLADO, ` | Incluye ` MUTACION_TRASLADO ` en la lista de elementos, argumentos o campos actual. |
| 554 | ` { ganadoId, loteDestinoId }, ` | Incluye ` { ganadoId, loteDestinoId } ` en la lista de elementos, argumentos o campos actual. |
| 555 | ` 'trasladarGanadoDeLote', ` | Incluye ` 'trasladarGanadoDeLote' ` en la lista de elementos, argumentos o campos actual. |
| 556 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 559 | ` export async function retirarGanadoDeLote( ` | Declara una función con el nombre ` retirarGanadoDeLote `. |
| 560 | ` ganadoId: number, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 561 | ` motivo: string, ` | Especifica el valor o tipo de ` motivo ` mediante ` string `. |
| 562 | ` ): Promise<MovimientoGanadoResultado> { ` | Completa la declaración o expresión en ` retirarGanadoDeLote ` con el fragmento indicado. |
| 563 | ` validarIdentificador(ganadoId, 'ganado') ` | Invoca ` validarIdentificador ` con los argumentos indicados. |
| 565 | ` const motivoLimpio = motivo.trim() ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` motivoLimpio `. |
| 567 | ` if (!motivoLimpio) { ` | Decide si ejecuta la rama según ` (!motivoLimpio) `. |
| 568 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 569 | ` 'Debes indicar el motivo de salida del animal.', ` | Incluye ` 'Debes indicar el motivo de salida del animal.' ` en la lista de elementos, argumentos o campos actual. |
| 570 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 573 | ` return ejecutarMovimientoGanado( ` | Devuelve ` ejecutarMovimientoGanado( ` al llamador. |
| 574 | ` MUTACION_SALIDA, ` | Incluye ` MUTACION_SALIDA ` en la lista de elementos, argumentos o campos actual. |
| 575 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 577 | ` motivo: motivoLimpio, ` | Especifica el valor o tipo de ` motivo ` mediante ` motivoLimpio `. |
| 578 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 579 | ` 'retirarGanadoDeLote', ` | Incluye ` 'retirarGanadoDeLote' ` en la lista de elementos, argumentos o campos actual. |
| 580 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` } ` | Abre o cierra los delimitadores de la estructura. |
