# frontend/src/services/conversionLoteService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/conversionLoteService.ts)

48 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` const formatoFechaBolivia = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` formatoFechaBolivia `. |
| 2 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 3 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 4 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 5 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 6 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 8 | ` export function fechaBolivia(): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 9 | ` const partes = formatoFechaBolivia.formatToParts(new Date()); ` | Invoca ` formatoFechaBolivia.formatToParts ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 10 | ` const valor = (tipo: string) => partes.find((parte) => parte.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 11 | ` return [valor("year"), valor("month"), valor("day")].join("-"); ` | Devuelve ` [valor("year"), valor("month"), valor("day")].join("-") ` al llamador. |
| 12 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 14 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 15 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 16 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 17 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 18 | `` .find((parte) => parte.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 19 | ` return encontrada ? decodeURIComponent(encontrada.slice(nombre.length + 1)) : ""; ` | Devuelve ` encontrada ? decodeURIComponent(encontrada.slice(nombre.length + 1)) : "" ` al llamador. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` export async function ejecutarGraphQLConversion<T>( ` | Declara una función con el nombre ` ejecutarGraphQLConversion `. |
| 23 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 24 | ` variables: Record<string, unknown>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 25 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 26 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQLConversion ` con el fragmento indicado. |
| 27 | ` const csrfRespuesta = await fetch("/api/auth/csrf/", { credentials: "include", signal }); ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 28 | ` if (!csrfRespuesta.ok) throw new Error("No se pudo preparar la sesión."); ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) throw new Error("No se pudo preparar la sesión."); `. |
| 30 | ` const csrfDatos = (await csrfRespuesta.json()) as { csrfToken?: string; csrf_token?: string }; ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados y guarda el resultado en ` csrfDatos `. |
| 31 | ` const csrf = cookie("csrftoken") \|\| csrfDatos.csrfToken \|\| csrfDatos.csrf_token; ` | Invoca ` cookie ` con los argumentos indicados y guarda el resultado en ` csrf `. |
| 32 | ` if (!csrf) throw new Error("No se obtuvo el token CSRF."); ` | Decide si ejecuta la rama según ` (!csrf) throw new Error("No se obtuvo el token CSRF."); `. |
| 34 | ` const respuesta = await fetch("/graphql/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 35 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 36 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 37 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` headers: { "Content-Type": "application/json", "X-CSRFToken": csrf }, ` | Especifica el valor o tipo de ` headers ` mediante ` { "Content-Type": "application/json", "X-CSRFToken": csrf } `. |
| 39 | ` body: JSON.stringify({ query, variables }), ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ query, variables }) `. |
| 40 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 41 | `` if (!respuesta.ok) throw new Error(`Error del servidor: HTTP ${respuesta.status}`); `` | Decide si ejecuta la rama según `` (!respuesta.ok) throw new Error(`Error del servidor: HTTP ${respuesta.status}`); ``. |
| 43 | ` let resultado: { data?: T; errors?: Array<{ message: string }> }; ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 44 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 45 | ` resultado = await respuesta.json(); ` | Asigna o pasa ` await respuesta.json(); ` al nombre ` resultado `. |
| 46 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 47 | ` throw new Error("Django devolvió HTML en lugar de JSON."); ` | Interrumpe la operación con ` new Error("Django devolvió HTML en lugar de JSON."); `. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 50 | ` throw new Error(resultado.errors.map((error) => error.message).join("; ")); ` | Interrumpe la operación con ` new Error(resultado.errors.map((error) => error.message).join("; ")); `. |
| 51 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` if (!resultado.data) throw new Error("GraphQL no devolvió información."); ` | Decide si ejecuta la rama según ` (!resultado.data) throw new Error("GraphQL no devolvió información."); `. |
| 53 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
