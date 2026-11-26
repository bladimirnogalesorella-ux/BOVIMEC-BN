# frontend/src/services/registroMasivoService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/registroMasivoService.ts)

112 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_URL = "/graphql/"; ` | Declara ` API_URL ` y le asigna ` "/graphql/" `. |
| 4 | ` export interface AnimalMasivoInput { ` | Declara una interfaz con el nombre ` AnimalMasivoInput `. |
| 5 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 6 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 7 | ` razaId: number; ` | Especifica el valor o tipo de ` razaId ` mediante ` number `. |
| 8 | ` sexo: "MACHO" \| "HEMBRA"; ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" \| "HEMBRA" `. |
| 9 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 10 | ` fechaNacimiento: string \| null; ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` string \| null `. |
| 11 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 13 | ` export interface ResultadoRegistroMasivo { ` | Declara una interfaz con el nombre ` ResultadoRegistroMasivo `. |
| 14 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 15 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 16 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 17 | ` codigos: string[]; ` | Especifica el valor o tipo de ` codigos ` mediante ` string[] `. |
| 18 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 20 | ` interface RespuestaGraphQL { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 21 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 22 | ` registrarGanadoMasivo: ResultadoRegistroMasivo; ` | Especifica el valor o tipo de ` registrarGanadoMasivo ` mediante ` ResultadoRegistroMasivo `. |
| 23 | ` } \| null; ` | Completa la declaración o expresión en ` RespuestaGraphQL ` con el fragmento indicado. |
| 24 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | `` const MUTACION = ` `` | Declara ` MUTACION ` y le asigna `` ` ``. |
| 28 | ` mutation RegistrarGanadoMasivo( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarGanadoMasivo `. |
| 29 | ` $loteId: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: Int! `. |
| 30 | ` $animales: [AnimalRegistroMasivoInput!]! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $animales: [AnimalRegistroMasivoInput!]! `. |
| 31 | ` $publicado: Boolean! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $publicado: Boolean! `. |
| 32 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` registrarGanadoMasivo( ` | Invoca ` registrarGanadoMasivo ` con los argumentos indicados. |
| 34 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 35 | ` animales: $animales ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` animales: $animales `. |
| 36 | ` publicado: $publicado ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` publicado: $publicado `. |
| 37 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 39 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 40 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 41 | ` codigos ` | Solicita los campos GraphQL ` codigos ` para esta respuesta. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` function obtenerCookie(nombre: string): string \| null { ` | Declara una función con el nombre ` obtenerCookie `. |
| 47 | ` for (const cookie of document.cookie.split(";")) { ` | Recorre los elementos según ` (const cookie of document.cookie.split(";")) `. |
| 48 | ` const [clave, ...partes] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...partes] `. |
| 50 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 51 | ` return decodeURIComponent(partes.join("=")); ` | Devuelve ` decodeURIComponent(partes.join("=")) ` al llamador. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` return null; ` | Devuelve ` null ` al llamador. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` async function obtenerCsrf(): Promise<string> { ` | Declara una función con el nombre ` obtenerCsrf `. |
| 59 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 60 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 61 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 63 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 64 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 68 | ` throw new Error("No se pudo preparar la sesión."); ` | Interrumpe la operación con ` new Error("No se pudo preparar la sesión."); `. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 73 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 74 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` return token; ` | Devuelve ` token ` al llamador. |
| 78 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` export async function registrarGanadoMasivo( ` | Declara una función con el nombre ` registrarGanadoMasivo `. |
| 81 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 82 | ` animales: AnimalMasivoInput[] ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalMasivoInput[] `. |
| 83 | ` ): Promise<ResultadoRegistroMasivo> { ` | Completa la declaración o expresión en ` registrarGanadoMasivo ` con el fragmento indicado. |
| 84 | ` if (!Number.isSafeInteger(loteId) \|\| loteId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(loteId) \|\| loteId <= 0) `. |
| 85 | ` throw new Error("El lote no es válido."); ` | Interrumpe la operación con ` new Error("El lote no es válido."); `. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` if (!animales.length) { ` | Decide si ejecuta la rama según ` (!animales.length) `. |
| 89 | ` throw new Error("Debes agregar al menos un animal."); ` | Interrumpe la operación con ` new Error("Debes agregar al menos un animal."); `. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` const csrf = await obtenerCsrf(); ` | Invoca ` obtenerCsrf ` con los argumentos indicados y guarda el resultado en ` csrf `. |
| 94 | ` const respuesta = await fetch(API_URL, { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 95 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 96 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 97 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 98 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 99 | ` "X-CSRFToken": csrf, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrf `. |
| 100 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 102 | ` query: MUTACION, ` | Especifica el valor o tipo de ` query ` mediante ` MUTACION `. |
| 103 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 104 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 105 | ` animales, ` | Incluye ` animales ` en la lista de elementos, argumentos o campos actual. |
| 106 | ` publicado: false, ` | Especifica el valor o tipo de ` publicado ` mediante ` false `. |
| 107 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 112 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 113 | `` `Error HTTP ${respuesta.status} al registrar el ganado.` `` | Completa la declaración o expresión en ` registrarGanadoMasivo ` con el fragmento indicado. |
| 114 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` const resultado: RespuestaGraphQL = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 118 | ` await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 120 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 121 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 122 | ` resultado.errors.map((e) => e.message).join(" \| ") ` | Transforma cada elemento mediante la función indicada. |
| 123 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` const registro = resultado.data?.registrarGanadoMasivo; ` | Declara ` registro ` y le asigna ` resultado.data?.registrarGanadoMasivo `. |
| 128 | ` if (!registro) { ` | Decide si ejecuta la rama según ` (!registro) `. |
| 129 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 130 | ` "El servidor no devolvió el resultado del registro." ` | Completa la declaración o expresión en ` registrarGanadoMasivo ` con el fragmento indicado. |
| 131 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` return registro; ` | Devuelve ` registro ` al llamador. |
| 135 | ` } ` | Abre o cierra los delimitadores de la estructura. |
