# frontend/src/services/reportesGastosService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/reportesGastosService.ts)

134 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS DEL REPORTE ` | Comentario que describe ` TIPOS DEL REPORTE `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export interface ResumenCategoriaGasto { ` | Declara una interfaz con el nombre ` ResumenCategoriaGasto `. |
| 9 | ` categoriaId: string; ` | Especifica el valor o tipo de ` categoriaId ` mediante ` string `. |
| 10 | ` categoriaNombre: string; ` | Especifica el valor o tipo de ` categoriaNombre ` mediante ` string `. |
| 11 | ` cantidadGastos: number; ` | Especifica el valor o tipo de ` cantidadGastos ` mediante ` number `. |
| 12 | ` montoTotal: string; ` | Especifica el valor o tipo de ` montoTotal ` mediante ` string `. |
| 13 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 15 | ` export interface ResumenGastosMensual { ` | Declara una interfaz con el nombre ` ResumenGastosMensual `. |
| 16 | ` anio: number; ` | Especifica el valor o tipo de ` anio ` mediante ` number `. |
| 17 | ` mes: number; ` | Especifica el valor o tipo de ` mes ` mediante ` number `. |
| 18 | ` cantidadGastos: number; ` | Especifica el valor o tipo de ` cantidadGastos ` mediante ` number `. |
| 19 | ` montoTotal: string; ` | Especifica el valor o tipo de ` montoTotal ` mediante ` string `. |
| 20 | ` montoAsignado: string; ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` string `. |
| 21 | ` montoSinAsignar: string; ` | Especifica el valor o tipo de ` montoSinAsignar ` mediante ` string `. |
| 22 | ` categorias: ResumenCategoriaGasto[]; ` | Especifica el valor o tipo de ` categorias ` mediante ` ResumenCategoriaGasto[] `. |
| 23 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 26 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 27 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 28 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` // ========================================== ` | Comentario o separador visual del código. |
| 31 | ` // TOKEN CSRF ` | Comentario que describe ` TOKEN CSRF `. |
| 32 | ` // ========================================== ` | Comentario o separador visual del código. |
| 34 | ` function leerCookie(nombre: string): string { ` | Declara una función con el nombre ` leerCookie `. |
| 35 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 37 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 38 | ` const [clave, ...valor] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...valor] `. |
| 40 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 41 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 46 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` // ========================================== ` | Comentario o separador visual del código. |
| 49 | ` // CONSULTAR EL REPORTE MENSUAL ` | Comentario que describe ` CONSULTAR EL REPORTE MENSUAL `. |
| 50 | ` // ========================================== ` | Comentario o separador visual del código. |
| 52 | ` export async function obtenerReporteGastosMensual( ` | Declara una función con el nombre ` obtenerReporteGastosMensual `. |
| 53 | ` anio: number, ` | Especifica el valor o tipo de ` anio ` mediante ` number `. |
| 54 | ` mes: number, ` | Especifica el valor o tipo de ` mes ` mediante ` number `. |
| 55 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 56 | ` ): Promise<ResumenGastosMensual> { ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 57 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 58 | ` !Number.isInteger(anio) \|\| ` | Invoca ` Number.isInteger ` con los argumentos indicados. |
| 59 | ` anio < 1 \|\| ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 60 | ` anio > 9999 \|\| ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 61 | ` !Number.isInteger(mes) \|\| ` | Invoca ` Number.isInteger ` con los argumentos indicados. |
| 62 | ` mes < 1 \|\| ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 63 | ` mes > 12 ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 64 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` throw new Error("El período solicitado no es válido."); ` | Interrumpe la operación con ` new Error("El período solicitado no es válido."); `. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` // Preparar la sesión y el token CSRF. ` | Comentario que describe ` Preparar la sesión y el token CSRF. `. |
| 69 | ` const respuestaCSRF = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuestaCSRF `. |
| 70 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 71 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 73 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 74 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` if (!respuestaCSRF.ok) { ` | Decide si ejecuta la rama según ` (!respuestaCSRF.ok) `. |
| 79 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 80 | `` `No se pudo preparar la sesión (${respuestaCSRF.status}).` `` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 81 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` const token = leerCookie("csrftoken"); ` | Invoca ` leerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 86 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 87 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 88 | ` "No se encontró el token CSRF. Verifica tu sesión." ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 89 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 93 | ` query ReporteGastosMensual($anio: Int!, $mes: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ReporteGastosMensual `. |
| 94 | ` resumenGastosMensual(anio: $anio, mes: $mes) { ` | Solicita el campo GraphQL ` resumenGastosMensual ` y abre su selección de campos internos. |
| 95 | ` anio ` | Solicita los campos GraphQL ` anio ` para esta respuesta. |
| 96 | ` mes ` | Solicita los campos GraphQL ` mes ` para esta respuesta. |
| 97 | ` cantidadGastos ` | Solicita los campos GraphQL ` cantidadGastos ` para esta respuesta. |
| 98 | ` montoTotal ` | Solicita los campos GraphQL ` montoTotal ` para esta respuesta. |
| 99 | ` montoAsignado ` | Solicita los campos GraphQL ` montoAsignado ` para esta respuesta. |
| 100 | ` montoSinAsignar ` | Solicita los campos GraphQL ` montoSinAsignar ` para esta respuesta. |
| 101 | ` categorias { ` | Solicita el campo GraphQL ` categorias ` y abre su selección de campos internos. |
| 102 | ` categoriaId ` | Solicita los campos GraphQL ` categoriaId ` para esta respuesta. |
| 103 | ` categoriaNombre ` | Solicita los campos GraphQL ` categoriaNombre ` para esta respuesta. |
| 104 | ` cantidadGastos ` | Solicita los campos GraphQL ` cantidadGastos ` para esta respuesta. |
| 105 | ` montoTotal ` | Solicita los campos GraphQL ` montoTotal ` para esta respuesta. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 112 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 113 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 115 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 116 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 117 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 118 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 119 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 120 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 122 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 123 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 124 | ` anio, ` | Incluye ` anio ` en la lista de elementos, argumentos o campos actual. |
| 125 | ` mes, ` | Incluye ` mes ` en la lista de elementos, argumentos o campos actual. |
| 126 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 132 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 133 | `` `Error del servidor: HTTP ${respuesta.status}.` `` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 134 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 138 | ` (await respuesta.json()) as RespuestaGraphQL<{ ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 139 | ` resumenGastosMensual: ResumenGastosMensual; ` | Especifica el valor o tipo de ` resumenGastosMensual ` mediante ` ResumenGastosMensual `. |
| 140 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 143 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 144 | ` resultado.errors ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 145 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 146 | ` .join(" \| ") ` | Invoca ` .join ` con los argumentos indicados. |
| 147 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` if (!resultado.data?.resumenGastosMensual) { ` | Decide si ejecuta la rama según ` (!resultado.data?.resumenGastosMensual) `. |
| 151 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 152 | ` "No se recibieron los datos del reporte mensual." ` | Completa la declaración o expresión en ` obtenerReporteGastosMensual ` con el fragmento indicado. |
| 153 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` return resultado.data.resumenGastosMensual; ` | Devuelve ` resultado.data.resumenGastosMensual ` al llamador. |
| 157 | ` } ` | Abre o cierra los delimitadores de la estructura. |
