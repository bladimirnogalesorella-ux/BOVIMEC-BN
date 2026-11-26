# frontend/src/services/dashboardService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/dashboardService.ts)

87 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_URL = '' ` | Declara ` API_URL ` y le asigna ` '' `. |
| 4 | ` export interface EstadisticasDashboard { ` | Declara una interfaz con el nombre ` EstadisticasDashboard `. |
| 5 | ` ganadoRegistrado: number ` | Especifica el valor o tipo de ` ganadoRegistrado ` mediante ` number `. |
| 6 | ` solicitudesPendientes: number ` | Especifica el valor o tipo de ` solicitudesPendientes ` mediante ` number `. |
| 7 | ` ventasRealizadas: number ` | Especifica el valor o tipo de ` ventasRealizadas ` mediante ` number `. |
| 8 | ` lotesRegistrados: number ` | Especifica el valor o tipo de ` lotesRegistrados ` mediante ` number `. |
| 9 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 11 | ` interface RespuestaGraphQL { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 12 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 13 | ` estadisticasDashboard: EstadisticasDashboard ` | Especifica el valor o tipo de ` estadisticasDashboard ` mediante ` EstadisticasDashboard `. |
| 14 | ` } \| null ` | Completa la declaración o expresión en ` RespuestaGraphQL ` con el fragmento indicado. |
| 16 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 17 | ` message: string ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 18 | ` }> ` | Abre o cierra los delimitadores de la estructura. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | `` const CONSULTA_ESTADISTICAS = ` `` | Declara ` CONSULTA_ESTADISTICAS ` y le asigna `` ` ``. |
| 22 | ` query ObtenerEstadisticasDashboard { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ObtenerEstadisticasDashboard `. |
| 23 | ` estadisticasDashboard { ` | Solicita el campo GraphQL ` estadisticasDashboard ` y abre su selección de campos internos. |
| 24 | ` ganadoRegistrado ` | Solicita los campos GraphQL ` ganadoRegistrado ` para esta respuesta. |
| 25 | ` solicitudesPendientes ` | Solicita los campos GraphQL ` solicitudesPendientes ` para esta respuesta. |
| 26 | ` ventasRealizadas ` | Solicita los campos GraphQL ` ventasRealizadas ` para esta respuesta. |
| 27 | ` lotesRegistrados ` | Solicita los campos GraphQL ` lotesRegistrados ` para esta respuesta. |
| 28 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 32 | ` function obtenerCookie(nombre: string): string \| null { ` | Declara una función con el nombre ` obtenerCookie `. |
| 33 | ` const cookies = document.cookie.split(';') ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 35 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 36 | ` const [clave, ...valor] = cookie.trim().split('=') ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 38 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 39 | ` return decodeURIComponent(valor.join('=')) ` | Devuelve ` decodeURIComponent(valor.join('=')) ` al llamador. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` return null ` | Devuelve ` null ` al llamador. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` async function prepararCsrf(signal?: AbortSignal): Promise<string> { ` | Declara una función con el nombre ` prepararCsrf `. |
| 47 | `` const respuesta = await fetch(`${API_URL}/api/auth/csrf/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 48 | ` method: 'GET', ` | Especifica el valor o tipo de ` method ` mediante ` 'GET' `. |
| 49 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 50 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 51 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 54 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 55 | `` `No se pudo preparar CSRF. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudo preparar CSRF. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 56 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` const token = obtenerCookie('csrftoken') ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 61 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 62 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 63 | ` 'No se encontró la cookie CSRF. Verifica que React y Django utilicen localhost.', ` | Incluye ` 'No se encontró la cookie CSRF. Verifica que React y Django utilicen localhost.' ` en la lista de elementos, argumentos o campos actual. |
| 64 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` return token ` | Devuelve ` token ` al llamador. |
| 68 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` export async function obtenerEstadisticasDashboard( ` | Declara una función con el nombre ` obtenerEstadisticasDashboard `. |
| 71 | ` signal?: AbortSignal, ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 72 | ` ): Promise<EstadisticasDashboard> { ` | Completa la declaración o expresión en ` obtenerEstadisticasDashboard ` con el fragmento indicado. |
| 73 | ` // Obtener token CSRF antes de consultar GraphQL ` | Comentario que describe ` Obtener token CSRF antes de consultar GraphQL `. |
| 74 | ` const csrfToken = await prepararCsrf(signal) ` | Invoca ` prepararCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 76 | `` const respuesta = await fetch(`${API_URL}/graphql/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 77 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 78 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 79 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 80 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 81 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 82 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 83 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 85 | ` query: CONSULTA_ESTADISTICAS, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_ESTADISTICAS `. |
| 86 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 90 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 91 | `` `No se pudieron consultar las estadísticas. HTTP ${respuesta.status}`, `` | Incluye `` `No se pudieron consultar las estadísticas. HTTP ${respuesta.status}` `` en la lista de elementos, argumentos o campos actual. |
| 92 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` const resultado: RespuestaGraphQL = await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 97 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 98 | ` throw new Error(resultado.errors[0].message) ` | Interrumpe la operación con ` new Error(resultado.errors[0].message) `. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` if (!resultado.data?.estadisticasDashboard) { ` | Decide si ejecuta la rama según ` (!resultado.data?.estadisticasDashboard) `. |
| 102 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 103 | ` 'El servidor no devolvió las estadísticas del dashboard.', ` | Incluye ` 'El servidor no devolvió las estadísticas del dashboard.' ` en la lista de elementos, argumentos o campos actual. |
| 104 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` return resultado.data.estadisticasDashboard ` | Devuelve ` resultado.data.estadisticasDashboard ` al llamador. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
