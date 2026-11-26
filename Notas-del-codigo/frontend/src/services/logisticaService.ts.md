# frontend/src/services/logisticaService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/logisticaService.ts)

167 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 3 | ` export type EstadoRuta = "ACTIVA" \| "INACTIVA"; ` | Declara un tipo con el nombre ` EstadoRuta `. |
| 5 | ` export interface RutaLogistica { ` | Declara una interfaz con el nombre ` RutaLogistica `. |
| 6 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 7 | ` origen: string; ` | Especifica el valor o tipo de ` origen ` mediante ` string `. |
| 8 | ` destino: string; ` | Especifica el valor o tipo de ` destino ` mediante ` string `. |
| 9 | ` distanciaKm: string; ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` string `. |
| 10 | ` estado: EstadoRuta; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoRuta `. |
| 11 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 13 | ` export interface DatosRuta { ` | Declara una interfaz con el nombre ` DatosRuta `. |
| 14 | ` origen: string; ` | Especifica el valor o tipo de ` origen ` mediante ` string `. |
| 15 | ` destino: string; ` | Especifica el valor o tipo de ` destino ` mediante ` string `. |
| 16 | ` distanciaKm: string; ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` string `. |
| 17 | ` estado: EstadoRuta; ` | Especifica el valor o tipo de ` estado ` mediante ` EstadoRuta `. |
| 18 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 20 | ` interface ResultadoRuta { ` | Declara una interfaz con el nombre ` ResultadoRuta `. |
| 21 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 22 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 23 | ` ruta: RutaLogistica \| null; ` | Especifica el valor o tipo de ` ruta ` mediante ` RutaLogistica \| null `. |
| 24 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 26 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 27 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 28 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 32 | ` for (const cookie of document.cookie.split(";")) { ` | Recorre los elementos según ` (const cookie of document.cookie.split(";")) `. |
| 33 | ` const [clave, ...partes] = cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` [clave, ...partes] `. |
| 35 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 36 | ` return decodeURIComponent(partes.join("=")); ` | Devuelve ` decodeURIComponent(partes.join("=")) ` al llamador. |
| 37 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 44 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 45 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 46 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 47 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 48 | `` const csrf = await fetch(`${API_BASE}/api/auth/csrf/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrf `. |
| 49 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 50 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 51 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` if (!csrf.ok) { ` | Decide si ejecuta la rama según ` (!csrf.ok) `. |
| 54 | ` throw new Error("No se pudo preparar la protección CSRF."); ` | Interrumpe la operación con ` new Error("No se pudo preparar la protección CSRF."); `. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 59 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 60 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | `` const respuesta = await fetch(`${API_BASE}/graphql/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 64 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 65 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 66 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 67 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 68 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 69 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 70 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 72 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 73 | ` variables: variables ?? {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables ?? {} `. |
| 74 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 78 | `` throw new Error(`Error del servidor: ${respuesta.status}`); `` | Interrumpe la operación con `` new Error(`Error del servidor: ${respuesta.status}`); ``. |
| 79 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 82 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 84 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 85 | ` throw new Error(resultado.errors[0].message); ` | Interrumpe la operación con ` new Error(resultado.errors[0].message); `. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 89 | ` throw new Error("GraphQL no devolvió información."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió información."); `. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | `` const CAMPOS_RUTA = ` `` | Declara ` CAMPOS_RUTA ` y le asigna `` ` ``. |
| 96 | ` id ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 97 | ` origen ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 98 | ` destino ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 99 | ` distanciaKm ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 100 | ` estado ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 101 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` export async function obtenerRutas( ` | Declara una función con el nombre ` obtenerRutas `. |
| 104 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 105 | ` ): Promise<RutaLogistica[]> { ` | Completa la declaración o expresión en ` obtenerRutas ` con el fragmento indicado. |
| 106 | ` const data = await ejecutarGraphQL<{ ` | Declara ` data ` y le asigna ` await ejecutarGraphQL<{ `. |
| 107 | ` rutas: RutaLogistica[]; ` | Especifica el valor o tipo de ` rutas ` mediante ` RutaLogistica[] `. |
| 108 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 109 | `` `query { `` | Completa la declaración o expresión en ` obtenerRutas ` con el fragmento indicado. |
| 110 | ` rutas { ` | Completa la declaración o expresión en ` obtenerRutas ` con el fragmento indicado. |
| 111 | ` ${CAMPOS_RUTA} ` | Completa la declaración o expresión en ` obtenerRutas ` con el fragmento indicado. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 113 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 115 | ` signal ` | Completa la declaración o expresión en ` obtenerRutas ` con el fragmento indicado. |
| 116 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` return data.rutas; ` | Devuelve ` data.rutas ` al llamador. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` export async function registrarRuta( ` | Declara una función con el nombre ` registrarRuta `. |
| 122 | ` datos: DatosRuta ` | Especifica el valor o tipo de ` datos ` mediante ` DatosRuta `. |
| 123 | ` ): Promise<ResultadoRuta> { ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 124 | ` const data = await ejecutarGraphQL<{ ` | Declara ` data ` y le asigna ` await ejecutarGraphQL<{ `. |
| 125 | ` registrarRuta: ResultadoRuta; ` | Especifica el valor o tipo de ` registrarRuta ` mediante ` ResultadoRuta `. |
| 126 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 127 | `` `mutation RegistrarRuta( `` | Invoca ` RegistrarRuta ` con los argumentos indicados. |
| 128 | ` $origen: String! ` | Especifica el valor o tipo de ` $origen ` mediante ` String! `. |
| 129 | ` $destino: String! ` | Especifica el valor o tipo de ` $destino ` mediante ` String! `. |
| 130 | ` $distanciaKm: String! ` | Especifica el valor o tipo de ` $distanciaKm ` mediante ` String! `. |
| 131 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` registrarRuta( ` | Invoca ` registrarRuta ` con los argumentos indicados. |
| 133 | ` origen: $origen ` | Especifica el valor o tipo de ` origen ` mediante ` $origen `. |
| 134 | ` destino: $destino ` | Especifica el valor o tipo de ` destino ` mediante ` $destino `. |
| 135 | ` distanciaKm: $distanciaKm ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` $distanciaKm `. |
| 136 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` exito ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 138 | ` mensaje ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 139 | ` ruta { ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 140 | ` ${CAMPOS_RUTA} ` | Completa la declaración o expresión en ` registrarRuta ` con el fragmento indicado. |
| 141 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 143 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` origen: datos.origen, ` | Especifica el valor o tipo de ` origen ` mediante ` datos.origen `. |
| 146 | ` destino: datos.destino, ` | Especifica el valor o tipo de ` destino ` mediante ` datos.destino `. |
| 147 | ` distanciaKm: datos.distanciaKm, ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` datos.distanciaKm `. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` return data.registrarRuta; ` | Devuelve ` data.registrarRuta ` al llamador. |
| 152 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` export async function actualizarRuta( ` | Declara una función con el nombre ` actualizarRuta `. |
| 155 | ` id: string, ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 156 | ` datos: DatosRuta ` | Especifica el valor o tipo de ` datos ` mediante ` DatosRuta `. |
| 157 | ` ): Promise<ResultadoRuta> { ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 158 | ` const data = await ejecutarGraphQL<{ ` | Declara ` data ` y le asigna ` await ejecutarGraphQL<{ `. |
| 159 | ` actualizarRuta: ResultadoRuta; ` | Especifica el valor o tipo de ` actualizarRuta ` mediante ` ResultadoRuta `. |
| 160 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 161 | `` `mutation ActualizarRuta( `` | Invoca ` ActualizarRuta ` con los argumentos indicados. |
| 162 | ` $rutaId: ID! ` | Especifica el valor o tipo de ` $rutaId ` mediante ` ID! `. |
| 163 | ` $origen: String! ` | Especifica el valor o tipo de ` $origen ` mediante ` String! `. |
| 164 | ` $destino: String! ` | Especifica el valor o tipo de ` $destino ` mediante ` String! `. |
| 165 | ` $distanciaKm: String! ` | Especifica el valor o tipo de ` $distanciaKm ` mediante ` String! `. |
| 166 | ` $estado: String! ` | Especifica el valor o tipo de ` $estado ` mediante ` String! `. |
| 167 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` actualizarRuta( ` | Invoca ` actualizarRuta ` con los argumentos indicados. |
| 169 | ` rutaId: $rutaId ` | Especifica el valor o tipo de ` rutaId ` mediante ` $rutaId `. |
| 170 | ` origen: $origen ` | Especifica el valor o tipo de ` origen ` mediante ` $origen `. |
| 171 | ` destino: $destino ` | Especifica el valor o tipo de ` destino ` mediante ` $destino `. |
| 172 | ` distanciaKm: $distanciaKm ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` $distanciaKm `. |
| 173 | ` estado: $estado ` | Especifica el valor o tipo de ` estado ` mediante ` $estado `. |
| 174 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` exito ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 176 | ` mensaje ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 177 | ` ruta { ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 178 | ` ${CAMPOS_RUTA} ` | Completa la declaración o expresión en ` actualizarRuta ` con el fragmento indicado. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 181 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` rutaId: id, ` | Especifica el valor o tipo de ` rutaId ` mediante ` id `. |
| 184 | ` origen: datos.origen, ` | Especifica el valor o tipo de ` origen ` mediante ` datos.origen `. |
| 185 | ` destino: datos.destino, ` | Especifica el valor o tipo de ` destino ` mediante ` datos.destino `. |
| 186 | ` distanciaKm: datos.distanciaKm, ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` datos.distanciaKm `. |
| 187 | ` estado: datos.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` datos.estado `. |
| 188 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` return data.actualizarRuta; ` | Devuelve ` data.actualizarRuta ` al llamador. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
