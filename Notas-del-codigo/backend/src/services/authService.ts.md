# backend/src/services/authService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/src/services/authService.ts)

68 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_URL = 'http://localhost:8000' ` | Declara ` API_URL ` y le asigna ` 'http://localhost:8000' `. |
| 4 | ` export interface RespuestaAutenticacion { ` | Declara una interfaz con el nombre ` RespuestaAutenticacion `. |
| 5 | ` exito: boolean ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 6 | ` mensaje: string ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 7 | ` usuario?: string ` | Define la propiedad opcional ` usuario ` mediante ` string `. |
| 8 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 10 | ` function obtenerCookie(nombre: string): string \| null { ` | Declara una función con el nombre ` obtenerCookie `. |
| 11 | ` const cookies = document.cookie.split(';') ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 13 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 14 | ` const [clave, ...valor] = cookie.trim().split('=') ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 16 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 17 | ` return decodeURIComponent(valor.join('=')) ` | Devuelve ` decodeURIComponent(valor.join('=')) ` al llamador. |
| 18 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` return null ` | Devuelve ` null ` al llamador. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` async function obtenerCsrf(): Promise<string> { ` | Declara una función con el nombre ` obtenerCsrf `. |
| 25 | `` const respuesta = await fetch(`${API_URL}/api/auth/csrf/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 26 | ` method: 'GET', ` | Especifica el valor o tipo de ` method ` mediante ` 'GET' `. |
| 27 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 28 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 31 | ` throw new Error('No se pudo preparar la protección CSRF.') ` | Interrumpe la operación con ` new Error('No se pudo preparar la protección CSRF.') `. |
| 32 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` const token = obtenerCookie('csrftoken') ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 36 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 37 | ` throw new Error('No se encontró el token CSRF.') ` | Interrumpe la operación con ` new Error('No se encontró el token CSRF.') `. |
| 38 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` return token ` | Devuelve ` token ` al llamador. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` export async function iniciarSesion( ` | Declara una función con el nombre ` iniciarSesion `. |
| 44 | ` usuario: string, ` | Especifica el valor o tipo de ` usuario ` mediante ` string `. |
| 45 | ` contrasena: string, ` | Especifica el valor o tipo de ` contrasena ` mediante ` string `. |
| 46 | ` ): Promise<RespuestaAutenticacion> { ` | Completa la declaración o expresión en ` iniciarSesion ` con el fragmento indicado. |
| 47 | ` const csrfToken = await obtenerCsrf() ` | Invoca ` obtenerCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 49 | `` const respuesta = await fetch(`${API_URL}/api/auth/login/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 50 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 51 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 52 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 53 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 54 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 55 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 57 | ` usuario, ` | Incluye ` usuario ` en la lista de elementos, argumentos o campos actual. |
| 58 | ` contrasena, ` | Incluye ` contrasena ` en la lista de elementos, argumentos o campos actual. |
| 59 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` const datos: RespuestaAutenticacion = await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 64 | ` if (!respuesta.ok \|\| !datos.exito) { ` | Decide si ejecuta la rama según ` (!respuesta.ok \|\| !datos.exito) `. |
| 65 | ` throw new Error(datos.mensaje \|\| 'No se pudo iniciar sesión.') ` | Interrumpe la operación con ` new Error(datos.mensaje \|\| 'No se pudo iniciar sesión.') `. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` return datos ` | Devuelve ` datos ` al llamador. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` export async function cerrarSesion(): Promise<void> { ` | Declara una función con el nombre ` cerrarSesion `. |
| 72 | ` const csrfToken = await obtenerCsrf() ` | Invoca ` obtenerCsrf ` con los argumentos indicados y guarda el resultado en ` csrfToken `. |
| 74 | `` const respuesta = await fetch(`${API_URL}/api/auth/logout/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 75 | ` method: 'POST', ` | Especifica el valor o tipo de ` method ` mediante ` 'POST' `. |
| 76 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 77 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 78 | ` 'Content-Type': 'application/json', ` | Especifica el valor o tipo de ` Content-Type ` mediante ` 'application/json' `. |
| 79 | ` 'X-CSRFToken': csrfToken, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrfToken `. |
| 80 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` body: JSON.stringify({}), ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({}) `. |
| 82 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 85 | ` throw new Error('No se pudo cerrar la sesión.') ` | Interrumpe la operación con ` new Error('No se pudo cerrar la sesión.') `. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
