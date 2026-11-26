# frontend/src/components/lotes/ControlMortalidadV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ControlMortalidadV2.tsx)

1.620 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` // BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 ` | Comentario que describe ` BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 8 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 10 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 11 | ` AlertTriangle, ` | Incluye ` AlertTriangle ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ChevronDown, ` | Incluye ` ChevronDown ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Heart, ` | Incluye ` Heart ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Minus, ` | Incluye ` Minus ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` ShieldPlus, ` | Incluye ` ShieldPlus ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` TrendingDown, ` | Incluye ` TrendingDown ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 24 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 25 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 26 | ` totalAnimales: number; ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` number `. |
| 27 | ` cantidadInicial?: number; ` | Define la propiedad opcional ` cantidadInicial ` mediante ` number `. |
| 28 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` type TipoGraphQL = { ` | Declara un tipo con el nombre ` TipoGraphQL `. |
| 31 | ` kind: string; ` | Especifica el valor o tipo de ` kind ` mediante ` string `. |
| 32 | ` name: string \| null; ` | Especifica el valor o tipo de ` name ` mediante ` string \| null `. |
| 33 | ` ofType?: TipoGraphQL \| null; ` | Define la propiedad opcional ` ofType ` mediante ` TipoGraphQL \| null `. |
| 34 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` type CampoGraphQL = { ` | Declara un tipo con el nombre ` CampoGraphQL `. |
| 37 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 38 | ` type: TipoGraphQL; ` | Especifica el valor o tipo de ` type ` mediante ` TipoGraphQL `. |
| 39 | ` args: Array<{ ` | Especifica el valor o tipo de ` args ` mediante ` Array<{ `. |
| 40 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 41 | ` type: TipoGraphQL; ` | Especifica el valor o tipo de ` type ` mediante ` TipoGraphQL `. |
| 42 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` type Registro = Record<string, unknown>; ` | Declara un tipo con el nombre ` Registro `. |
| 47 | ` type Animal = { ` | Declara un tipo con el nombre ` Animal `. |
| 48 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 49 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 50 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 51 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` type Baja = { ` | Declara un tipo con el nombre ` Baja `. |
| 54 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 55 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 56 | ` causa: string; ` | Especifica el valor o tipo de ` causa ` mediante ` string `. |
| 57 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 58 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 59 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 63 | `` const TIPO = ` `` | Declara ` TIPO ` y le asigna `` ` ``. |
| 64 | ` kind ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 65 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 66 | ` ofType { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 67 | ` kind ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 68 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 69 | ` ofType { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 70 | ` kind ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 71 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 72 | ` ofType { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 73 | ` kind ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 74 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 80 | `` const META = ` `` | Declara ` META ` y le asigna `` ` ``. |
| 81 | ` query { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 82 | ` __schema { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 83 | ` queryType { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 84 | ` fields { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 85 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 86 | ` args { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 87 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 88 | ` type { ${TIPO} } ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` type { ${TIPO} } ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 97 | `` const DETALLE = ` `` | Declara ` DETALLE ` y le asigna `` ` ``. |
| 98 | ` query ($tipo: String!) { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 99 | ` __type(name: $tipo) { ` | Invoca ` __type ` con los argumentos indicados. |
| 100 | ` fields { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 101 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 102 | ` args { ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 103 | ` name ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 104 | ` type { ${TIPO} } ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` type { ${TIPO} } ` | Completa la declaración o expresión en ` Baja ` con el fragmento indicado. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 110 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 112 | `` const MUTACION = ` `` | Declara ` MUTACION ` y le asigna `` ` ``. |
| 113 | ` mutation RegistrarBaja( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarBaja `. |
| 114 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 115 | ` $ganadoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: ID! `. |
| 116 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 117 | ` $causa: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $causa: String! `. |
| 118 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 119 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` registrarBajaMortalidadV2( ` | Invoca ` registrarBajaMortalidadV2 ` con los argumentos indicados. |
| 121 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 122 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 123 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 124 | ` causa: $causa ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` causa: $causa `. |
| 125 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 126 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 128 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 134 | ` const partes = new Intl.DateTimeFormat( ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 135 | ` "en-US", ` | Incluye ` "en-US" ` en la lista de elementos, argumentos o campos actual. |
| 136 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 138 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 139 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 140 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 141 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` ).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 144 | ` const dato = (tipo: string) => ` | Declara ` dato ` y le asigna ` (tipo: string) => `. |
| 145 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 146 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 147 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 149 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 150 | ` dato("year"), ` | Invoca ` dato ` con los argumentos indicados. |
| 151 | ` dato("month"), ` | Invoca ` dato ` con los argumentos indicados. |
| 152 | ` dato("day"), ` | Invoca ` dato ` con los argumentos indicados. |
| 153 | ` ].join("-"); ` | Invoca ` .join ` con los argumentos indicados. |
| 154 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` function tipoBase( ` | Declara una función con el nombre ` tipoBase `. |
| 157 | ` tipo: TipoGraphQL ` | Especifica el valor o tipo de ` tipo ` mediante ` TipoGraphQL `. |
| 158 | ` ): TipoGraphQL { ` | Completa la declaración o expresión en ` tipoBase ` con el fragmento indicado. |
| 159 | ` let actual = tipo; ` | Declara ` actual ` y le asigna ` tipo `. |
| 161 | ` while (actual.ofType) { ` | Repite mientras se cumpla ` (actual.ofType) `. |
| 162 | ` actual = actual.ofType; ` | Asigna o pasa ` actual.ofType; ` al nombre ` actual `. |
| 163 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` return actual; ` | Devuelve ` actual ` al llamador. |
| 166 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 169 | ` const parte = document.cookie ` | Declara ` parte ` y le asigna ` document.cookie `. |
| 170 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 171 | ` .map((item) => item.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 172 | ` .find((item) => ` | Invoca ` .find ` con los argumentos indicados. |
| 173 | `` item.startsWith(`${nombre}=`) `` | Invoca ` item.startsWith ` con los argumentos indicados. |
| 174 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` return parte ` | Devuelve ` parte ` al llamador. |
| 177 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 178 | ` parte.slice(nombre.length + 1) ` | Invoca ` parte.slice ` con los argumentos indicados. |
| 179 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 184 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 185 | ` variables: Record<string, unknown> = {}, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> = {} `. |
| 186 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 187 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 188 | ` const csrf = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrf `. |
| 189 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 190 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 192 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` if (!csrf.ok) { ` | Decide si ejecuta la rama según ` (!csrf.ok) `. |
| 197 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 198 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 199 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` const datosCsrf = (await csrf.json()) as { ` | Invoca ` csrf.json ` con los argumentos indicados y guarda el resultado en ` datosCsrf `. |
| 203 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 204 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 205 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 208 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 209 | ` datosCsrf.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 210 | ` datosCsrf.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 211 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 213 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 214 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 215 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 216 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 220 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 221 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 223 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 224 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 225 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 226 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 227 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 228 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 230 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 231 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 232 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 237 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 238 | `` `Error HTTP ${respuesta.status}.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 239 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` const texto = await respuesta.text(); ` | Invoca ` respuesta.text ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 244 | ` let resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 245 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 246 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 247 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 250 | ` resultado = JSON.parse(texto); ` | Asigna o pasa ` JSON.parse(texto); ` al nombre ` resultado `. |
| 251 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 252 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 253 | ` "El servidor devolvió HTML en lugar de JSON." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 254 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 258 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 259 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 260 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 261 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 262 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 266 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 267 | ` "GraphQL no devolvió datos." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 268 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 272 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` function texto(valor: unknown): string { ` | Declara una función con el nombre ` texto `. |
| 275 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 276 | ` valor === null \|\| ` | Completa la declaración o expresión en ` texto ` con el fragmento indicado. |
| 277 | ` valor === undefined ` | Completa la declaración o expresión en ` texto ` con el fragmento indicado. |
| 278 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` return String(valor); ` | Devuelve ` String(valor) ` al llamador. |
| 283 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` function esObjeto( ` | Declara una función con el nombre ` esObjeto `. |
| 286 | ` valor: unknown ` | Especifica el valor o tipo de ` valor ` mediante ` unknown `. |
| 287 | ` ): valor is Registro { ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 288 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 289 | ` typeof valor === "object" && ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 290 | ` valor !== null && ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 291 | ` !Array.isArray(valor) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 292 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` async function camposTipo( ` | Declara una función con el nombre ` camposTipo `. |
| 296 | ` nombre: string, ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 297 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 298 | ` ): Promise<CampoGraphQL[]> { ` | Completa la declaración o expresión en ` camposTipo ` con el fragmento indicado. |
| 299 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 300 | ` __type: { ` | Especifica el valor o tipo de ` __type ` mediante ` { `. |
| 301 | ` fields: CampoGraphQL[] \| null; ` | Especifica el valor o tipo de ` fields ` mediante ` CampoGraphQL[] \| null `. |
| 302 | ` } \| null; ` | Completa la declaración o expresión en ` camposTipo ` con el fragmento indicado. |
| 303 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` DETALLE, ` | Incluye ` DETALLE ` en la lista de elementos, argumentos o campos actual. |
| 305 | ` { tipo: nombre }, ` | Incluye ` { tipo: nombre } ` en la lista de elementos, argumentos o campos actual. |
| 306 | ` signal ` | Completa la declaración o expresión en ` camposTipo ` con el fragmento indicado. |
| 307 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` if (!respuesta.__type?.fields) { ` | Decide si ejecuta la rama según ` (!respuesta.__type?.fields) `. |
| 310 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 311 | `` `No se pudieron leer los campos de ${nombre}.` `` | Completa la declaración o expresión en ` camposTipo ` con el fragmento indicado. |
| 312 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` return respuesta.__type.fields; ` | Devuelve ` respuesta.__type.fields ` al llamador. |
| 316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` async function seleccion( ` | Declara una función con el nombre ` seleccion `. |
| 319 | ` nombreTipo: string, ` | Especifica el valor o tipo de ` nombreTipo ` mediante ` string `. |
| 320 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 321 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 322 | ` const campos = await camposTipo( ` | Invoca ` camposTipo ` con los argumentos indicados y guarda el resultado en ` campos `. |
| 323 | ` nombreTipo, ` | Incluye ` nombreTipo ` en la lista de elementos, argumentos o campos actual. |
| 324 | ` signal ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 325 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` const basicos = campos ` | Declara ` basicos ` y le asigna ` campos `. |
| 328 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 329 | ` (campo) => ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 330 | ` ["SCALAR", "ENUM"].includes( ` | Invoca ` .includes ` con los argumentos indicados. |
| 331 | ` tipoBase(campo.type).kind ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 332 | ` ) && ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 333 | ` campo.args.length === 0 ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 334 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` .map((campo) => campo.name); ` | Transforma cada elemento mediante la función indicada. |
| 337 | ` const ganado = campos.find( ` | Invoca ` campos.find ` con los argumentos indicados y guarda el resultado en ` ganado `. |
| 338 | ` (campo) => ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 339 | ` campo.name === "ganado" && ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 340 | ` tipoBase(campo.type).kind === "OBJECT" ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 341 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 343 | ` if (ganado) { ` | Decide si ejecuta la rama según ` (ganado) `. |
| 344 | ` const nombre = tipoBase( ` | Invoca ` tipoBase ` con los argumentos indicados y guarda el resultado en ` nombre `. |
| 345 | ` ganado.type ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 346 | ` ).name; ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 348 | ` if (nombre) { ` | Decide si ejecuta la rama según ` (nombre) `. |
| 349 | ` const secundarios = await camposTipo( ` | Invoca ` camposTipo ` con los argumentos indicados y guarda el resultado en ` secundarios `. |
| 350 | ` nombre, ` | Incluye ` nombre ` en la lista de elementos, argumentos o campos actual. |
| 351 | ` signal ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 352 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 354 | ` const nombres = secundarios ` | Declara ` nombres ` y le asigna ` secundarios `. |
| 355 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 356 | ` (campo) => ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 357 | ` ["SCALAR", "ENUM"].includes( ` | Invoca ` .includes ` con los argumentos indicados. |
| 358 | ` tipoBase(campo.type).kind ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 359 | ` ) && ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 360 | ` campo.args.length === 0 ` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 361 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` .map((campo) => campo.name); ` | Transforma cada elemento mediante la función indicada. |
| 364 | ` if (nombres.length > 0) { ` | Decide si ejecuta la rama según ` (nombres.length > 0) `. |
| 365 | ` basicos.push( ` | Invoca ` basicos.push ` con los argumentos indicados. |
| 366 | `` `ganado { ${nombres.join(" ")} }` `` | Invoca ` nombres.join ` con los argumentos indicados. |
| 367 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 368 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 369 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` if (basicos.length === 0) { ` | Decide si ejecuta la rama según ` (basicos.length === 0) `. |
| 373 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 374 | `` `El tipo ${nombreTipo} no tiene campos simples consultables.` `` | Completa la declaración o expresión en ` seleccion ` con el fragmento indicado. |
| 375 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 378 | `` return `{ ${basicos.join(" ")} }`; `` | Devuelve `` `{ ${basicos.join(" ")} }` `` al llamador. |
| 379 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` function extraerLista( ` | Declara una función con el nombre ` extraerLista `. |
| 382 | ` valor: unknown, ` | Especifica el valor o tipo de ` valor ` mediante ` unknown `. |
| 383 | ` nombre: string ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 384 | ` ): Registro[] { ` | Completa la declaración o expresión en ` extraerLista ` con el fragmento indicado. |
| 385 | ` const registros = Array.isArray(valor) ` | Invoca ` Array.isArray ` con los argumentos indicados y guarda el resultado en ` registros `. |
| 386 | ` ? valor ` | Continúa la expresión con ` ? valor `. |
| 387 | ` : esObjeto(valor) ` | Invoca ` esObjeto ` con los argumentos indicados. |
| 388 | ` ? Object.values(valor).find( ` | Invoca ` Object.values ` con los argumentos indicados. |
| 389 | ` Array.isArray ` | Completa la declaración o expresión en ` extraerLista ` con el fragmento indicado. |
| 390 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 393 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 394 | ` !Array.isArray(registros) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 395 | ` registros.some( ` | Invoca ` registros.some ` con los argumentos indicados. |
| 396 | ` (item) => !esObjeto(item) ` | Invoca ` esObjeto ` con los argumentos indicados. |
| 397 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 398 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 399 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 400 | `` `${nombre} no devolvió una lista válida.` `` | Completa la declaración o expresión en ` extraerLista ` con el fragmento indicado. |
| 401 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 402 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` return registros as Registro[]; ` | Devuelve ` registros as Registro[] ` al llamador. |
| 405 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` function convertirAnimales( ` | Declara una función con el nombre ` convertirAnimales `. |
| 408 | ` datos: Registro[] ` | Especifica el valor o tipo de ` datos ` mediante ` Registro[] `. |
| 409 | ` ): Animal[] { ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 410 | ` return datos.map((registro) => { ` | Devuelve ` datos.map((registro) => { ` al llamador. |
| 411 | ` const ganado = esObjeto(registro.ganado) ` | Invoca ` esObjeto ` con los argumentos indicados y guarda el resultado en ` ganado `. |
| 412 | ` ? registro.ganado ` | Continúa la expresión con ` ? registro.ganado `. |
| 413 | ` : registro; ` | Continúa la expresión con ` : registro; `. |
| 415 | ` const id = texto( ` | Invoca ` texto ` con los argumentos indicados y guarda el resultado en ` id `. |
| 416 | ` registro.ganadoId \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 417 | ` registro.animalId \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 418 | ` ganado.id ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 419 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` if (!/^\d+$/.test(id)) { ` | Decide si ejecuta la rama según ` (!/^\d+$/.test(id)) `. |
| 422 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 423 | ` "La consulta de animales no devolvió identificadores válidos." ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 424 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` return { ` | Devuelve ` { ` al llamador. |
| 428 | ` id, ` | Incluye ` id ` en la lista de elementos, argumentos o campos actual. |
| 429 | ` codigo: texto( ` | Especifica el valor o tipo de ` codigo ` mediante ` texto( `. |
| 430 | ` registro.codigo \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 431 | ` registro.ganadoCodigo \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 432 | ` ganado.codigo \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 433 | ` id ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 434 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` nombre: texto( ` | Especifica el valor o tipo de ` nombre ` mediante ` texto( `. |
| 436 | ` registro.nombre \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 437 | ` registro.nombreIdentificador \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 438 | ` registro.ganadoNombre \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 439 | ` ganado.nombreIdentificador \|\| ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 440 | ` "Bovino" ` | Completa la declaración o expresión en ` convertirAnimales ` con el fragmento indicado. |
| 441 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 442 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 444 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` function convertirBajas( ` | Declara una función con el nombre ` convertirBajas `. |
| 447 | ` datos: Registro[] ` | Especifica el valor o tipo de ` datos ` mediante ` Registro[] `. |
| 448 | ` ): Baja[] { ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 449 | ` return datos.map((registro, indice) => { ` | Devuelve ` datos.map((registro, indice) => { ` al llamador. |
| 450 | ` const ganado = esObjeto(registro.ganado) ` | Invoca ` esObjeto ` con los argumentos indicados y guarda el resultado en ` ganado `. |
| 451 | ` ? registro.ganado ` | Continúa la expresión con ` ? registro.ganado `. |
| 452 | ` : registro; ` | Continúa la expresión con ` : registro; `. |
| 454 | ` return { ` | Devuelve ` { ` al llamador. |
| 455 | ` id: texto( ` | Especifica el valor o tipo de ` id ` mediante ` texto( `. |
| 456 | ` registro.id ?? indice ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 457 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` fecha: texto( ` | Especifica el valor o tipo de ` fecha ` mediante ` texto( `. |
| 459 | ` registro.fecha \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 460 | ` registro.fechaBaja ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 461 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` causa: texto( ` | Especifica el valor o tipo de ` causa ` mediante ` texto( `. |
| 463 | ` registro.causa \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 464 | ` registro.motivo \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 465 | ` "Sin especificar" ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 466 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` codigo: texto( ` | Especifica el valor o tipo de ` codigo ` mediante ` texto( `. |
| 468 | ` registro.ganadoCodigo \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 469 | ` registro.codigoGanado \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 470 | ` ganado.codigo \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 471 | ` "—" ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 472 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` observacion: texto( ` | Especifica el valor o tipo de ` observacion ` mediante ` texto( `. |
| 474 | ` registro.observacion \|\| ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 475 | ` registro.observaciones ` | Completa la declaración o expresión en ` convertirBajas ` con el fragmento indicado. |
| 476 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 477 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 478 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` // ============================================ ` | Comentario o separador visual del código. |
| 482 | ` // CONSULTAR MORTALIDAD DEL LOTE ` | Comentario que describe ` CONSULTAR MORTALIDAD DEL LOTE `. |
| 483 | ` // ============================================ ` | Comentario o separador visual del código. |
| 485 | ` async function obtenerMortalidad( ` | Declara una función con el nombre ` obtenerMortalidad `. |
| 486 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 487 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 488 | ` ): Promise<{ ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 489 | ` animales: Animal[]; ` | Especifica el valor o tipo de ` animales ` mediante ` Animal[] `. |
| 490 | ` bajas: Baja[]; ` | Especifica el valor o tipo de ` bajas ` mediante ` Baja[] `. |
| 491 | ` }> { ` | Abre o cierra los delimitadores de la estructura. |
| 492 | ` const meta = await graphql<{ ` | Declara ` meta ` y le asigna ` await graphql<{ `. |
| 493 | ` __schema: { ` | Especifica el valor o tipo de ` __schema ` mediante ` { `. |
| 494 | ` queryType: { ` | Especifica el valor o tipo de ` queryType ` mediante ` { `. |
| 495 | ` fields: CampoGraphQL[]; ` | Especifica el valor o tipo de ` fields ` mediante ` CampoGraphQL[] `. |
| 496 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 498 | ` }>(META, {}, signal); ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 500 | ` const nombres = [ ` | Declara ` nombres ` y le asigna ` [ `. |
| 501 | ` "animalesDisponiblesMortalidadV2", ` | Incluye ` "animalesDisponiblesMortalidadV2" ` en la lista de elementos, argumentos o campos actual. |
| 502 | ` "bajasMortalidadLoteV2", ` | Incluye ` "bajasMortalidadLoteV2" ` en la lista de elementos, argumentos o campos actual. |
| 503 | ` ] as const; ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 505 | ` const consultas: string[] = []; ` | Declara ` consultas ` y le asigna ` [] `. |
| 507 | ` for ( ` | Recorre los elementos según ` ( `. |
| 508 | ` const [indice, nombre] of nombres.entries() ` | Declara ` [indice, nombre] of nombres.entries() ` con el tipo o valor que sigue. |
| 509 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 511 | ` meta.__schema.queryType.fields.find( ` | Invoca ` meta.__schema.queryType.fields.find ` con los argumentos indicados. |
| 512 | ` (item) => item.name === nombre ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 513 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 515 | ` if (!campo) { ` | Decide si ejecuta la rama según ` (!campo) `. |
| 516 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 517 | `` `No existe la consulta ${nombre}.` `` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 518 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 519 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` const argumento = campo.args.find( ` | Invoca ` campo.args.find ` con los argumentos indicados y guarda el resultado en ` argumento `. |
| 522 | ` (item) => ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 523 | ` /^(loteId\|idLote\|lote_id)$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 524 | ` item.name ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 525 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 528 | ` if (!argumento) { ` | Decide si ejecuta la rama según ` (!argumento) `. |
| 529 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 530 | `` `La consulta ${nombre} no permite filtrar por lote.` `` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 531 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 535 | ` campo.args.some( ` | Invoca ` campo.args.some ` con los argumentos indicados. |
| 536 | ` (item) => ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 537 | ` item !== argumento && ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 538 | ` item.type.kind === "NON_NULL" ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 539 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 540 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 542 | `` `${nombre} requiere otros argumentos obligatorios.` `` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 543 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 544 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 546 | ` const tipo = tipoBase( ` | Invoca ` tipoBase ` con los argumentos indicados y guarda el resultado en ` tipo `. |
| 547 | ` campo.type ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 548 | ` ).name; ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 550 | ` if (!tipo) { ` | Decide si ejecuta la rama según ` (!tipo) `. |
| 551 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 552 | `` `No se identificó el tipo de ${nombre}.` `` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 553 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 556 | ` const valorLote = ` | Declara ` valorLote ` con el tipo o valor que sigue. |
| 557 | ` tipoBase(argumento.type).name === "Int" ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 558 | ` ? String(loteId) ` | Invoca ` String ` con los argumentos indicados. |
| 559 | ` : JSON.stringify(String(loteId)); ` | Invoca ` JSON.stringify ` con los argumentos indicados. |
| 561 | ` const campos = await seleccion( ` | Invoca ` seleccion ` con los argumentos indicados y guarda el resultado en ` campos `. |
| 562 | ` tipo, ` | Incluye ` tipo ` en la lista de elementos, argumentos o campos actual. |
| 563 | ` signal ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 564 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 566 | ` consultas.push( ` | Invoca ` consultas.push ` con los argumentos indicados. |
| 567 | `` `lista${indice}: ${nombre}(${argumento.name}: ${valorLote}) ${campos}` `` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 568 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 569 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 572 | ` lista0: unknown; ` | Especifica el valor o tipo de ` lista0 ` mediante ` unknown `. |
| 573 | ` lista1: unknown; ` | Especifica el valor o tipo de ` lista1 ` mediante ` unknown `. |
| 574 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 575 | `` `query { ${consultas.join(" ")} }`, `` | Invoca ` consultas.join ` con los argumentos indicados. |
| 576 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 577 | ` signal ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 578 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 580 | ` return { ` | Devuelve ` { ` al llamador. |
| 581 | ` animales: convertirAnimales( ` | Especifica el valor o tipo de ` animales ` mediante ` convertirAnimales( `. |
| 582 | ` extraerLista( ` | Invoca ` extraerLista ` con los argumentos indicados. |
| 583 | ` resultado.lista0, ` | Incluye ` resultado.lista0 ` en la lista de elementos, argumentos o campos actual. |
| 584 | ` "Animales disponibles" ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 585 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 586 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 587 | ` bajas: convertirBajas( ` | Especifica el valor o tipo de ` bajas ` mediante ` convertirBajas( `. |
| 588 | ` extraerLista( ` | Invoca ` extraerLista ` con los argumentos indicados. |
| 589 | ` resultado.lista1, ` | Incluye ` resultado.lista1 ` en la lista de elementos, argumentos o campos actual. |
| 590 | ` "Historial de mortalidad" ` | Completa la declaración o expresión en ` obtenerMortalidad ` con el fragmento indicado. |
| 591 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 592 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 593 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` // ============================================ ` | Comentario o separador visual del código. |
| 597 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 598 | ` // ============================================ ` | Comentario o separador visual del código. |
| 600 | ` function ControlMortalidadIndividualV2({ ` | Declara una función con el nombre ` ControlMortalidadIndividualV2 `. |
| 601 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 602 | ` totalAnimales, ` | Incluye ` totalAnimales ` en la lista de elementos, argumentos o campos actual. |
| 603 | ` cantidadInicial, ` | Incluye ` cantidadInicial ` en la lista de elementos, argumentos o campos actual. |
| 604 | ` }: Props) { ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 605 | ` const [animales, setAnimales] = ` | Declara ` [animales, setAnimales] ` con el tipo o valor que sigue. |
| 606 | ` useState<Animal[]>([]); ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 608 | ` const [bajas, setBajas] = ` | Declara ` [bajas, setBajas] ` con el tipo o valor que sigue. |
| 609 | ` useState<Baja[]>([]); ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 611 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 612 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 614 | ` const [guardando, setGuardando] = ` | Declara ` [guardando, setGuardando] ` con el tipo o valor que sigue. |
| 615 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 617 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 618 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 619 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 621 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 622 | ` const [advertencia, setAdvertencia] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [advertencia, setAdvertencia] `. |
| 623 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 625 | ` const [abierto, setAbierto] = ` | Declara ` [abierto, setAbierto] ` con el tipo o valor que sigue. |
| 626 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 628 | ` const [cantidad, setCantidad] = ` | Declara ` [cantidad, setCantidad] ` con el tipo o valor que sigue. |
| 629 | ` useState(1); ` | Declara un estado de React y la función para actualizarlo. |
| 631 | ` const [seleccionados, setSeleccionados] = ` | Declara ` [seleccionados, setSeleccionados] ` con el tipo o valor que sigue. |
| 632 | ` useState<string[]>([]); ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 634 | ` const [causa, setCausa] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [causa, setCausa] `. |
| 635 | ` const [observacion, setObservacion] = ` | Declara ` [observacion, setObservacion] ` con el tipo o valor que sigue. |
| 636 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 638 | ` const [fecha, setFecha] = ` | Declara ` [fecha, setFecha] ` con el tipo o valor que sigue. |
| 639 | ` useState(hoyBolivia()); ` | Declara un estado de React y la función para actualizarlo. |
| 641 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 642 | ` const controlador = ` | Declara ` controlador ` con el tipo o valor que sigue. |
| 643 | ` new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados. |
| 645 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 646 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 648 | ` void obtenerMortalidad( ` | Invoca ` obtenerMortalidad ` con los argumentos indicados. |
| 649 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 650 | ` controlador.signal ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 651 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` .then((datos) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 653 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 654 | ` setAnimales(datos.animales); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 655 | ` setBajas(datos.bajas); ` | Invoca ` setBajas ` con los argumentos indicados. |
| 656 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 657 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` .catch((fallo) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 659 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 660 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 661 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 662 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 663 | ` : "No se pudo consultar la mortalidad." ` | Continúa la expresión con ` : "No se pudo consultar la mortalidad." `. |
| 664 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 665 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 666 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 667 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 668 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 669 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 670 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 671 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 674 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 676 | ` const disponibles = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` disponibles `. |
| 677 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 678 | ` [...animales].sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 679 | ` (a, b) => ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 680 | ` a.codigo.localeCompare(b.codigo) ` | Invoca ` a.codigo.localeCompare ` con los argumentos indicados. |
| 681 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 682 | ` [animales] ` | Completa la declaración o expresión en ` ControlMortalidadIndividualV2 ` con el fragmento indicado. |
| 683 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 685 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 686 | ` setAdvertencia(""); ` | Invoca ` setAdvertencia ` con los argumentos indicados. |
| 687 | ` setAbierto(true); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 688 | ` setCantidad(1); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 689 | ` setSeleccionados([]); ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 690 | ` setCausa(""); ` | Invoca ` setCausa ` con los argumentos indicados. |
| 691 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 692 | ` setFecha(hoyBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 693 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 694 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 696 | ` function cambiarCantidad(nueva: number) { ` | Declara una función con el nombre ` cambiarCantidad `. |
| 697 | ` setCantidad( ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 698 | ` Math.max( ` | Invoca ` Math.max ` con los argumentos indicados. |
| 699 | ` 1, ` | Incluye ` 1 ` en la lista de elementos, argumentos o campos actual. |
| 700 | ` Math.min(disponibles.length, nueva) ` | Invoca ` Math.min ` con los argumentos indicados. |
| 701 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 702 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 704 | ` setSeleccionados([]); ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 705 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 707 | ` function seleccionarAnimal(id: string) { ` | Declara una función con el nombre ` seleccionarAnimal `. |
| 708 | ` setSeleccionados((anteriores) => ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 709 | ` anteriores.includes(id) ` | Invoca ` anteriores.includes ` con los argumentos indicados. |
| 710 | ` ? anteriores.filter( ` | Filtra los resultados con los criterios indicados. |
| 711 | ` (actual) => actual !== id ` | Completa la declaración o expresión en ` seleccionarAnimal ` con el fragmento indicado. |
| 712 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 713 | ` : anteriores.length < cantidad ` | Continúa la expresión con ` : anteriores.length < cantidad `. |
| 714 | ` ? [...anteriores, id] ` | Continúa la expresión con ` ? [...anteriores, id] `. |
| 715 | ` : anteriores ` | Continúa la expresión con ` : anteriores `. |
| 716 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 717 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` // ========================================== ` | Comentario o separador visual del código. |
| 720 | ` // REGISTRAR BAJA REAL ` | Comentario que describe ` REGISTRAR BAJA REAL `. |
| 721 | ` // ========================================== ` | Comentario o separador visual del código. |
| 723 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 724 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 725 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 726 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 728 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 730 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 732 | ` if (!causa.trim()) { ` | Decide si ejecuta la rama según ` (!causa.trim()) `. |
| 733 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 734 | ` "Selecciona o escribe un motivo." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 735 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 736 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 737 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 739 | ` if (!fecha \|\| fecha > hoyBolivia()) { ` | Decide si ejecuta la rama según ` (!fecha \|\| fecha > hoyBolivia()) `. |
| 740 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 741 | ` "La fecha no puede ser futura." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 742 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 743 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 744 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 746 | ` if (seleccionados.length !== cantidad) { ` | Decide si ejecuta la rama según ` (seleccionados.length !== cantidad) `. |
| 747 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 748 | `` `Selecciona exactamente ${cantidad} bovino(s) identificados.` `` | Invoca ` bovino ` con los argumentos indicados. |
| 749 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 750 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 751 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 753 | ` if (!window.confirm( ` | Decide si ejecuta la rama según ` (!window.confirm( `. |
| 754 | `` `¿Confirmar ${cantidad} baja(s) del lote? Esta operación cambia el estado de los bovinos.` `` | Invoca ` baja ` con los argumentos indicados. |
| 755 | ` )) return; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 757 | ` setAdvertencia(""); ` | Invoca ` setAdvertencia ` con los argumentos indicados. |
| 758 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 760 | ` let registrados = 0; ` | Declara ` registrados ` y le asigna ` 0 `. |
| 762 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 763 | ` // El backend registra una baja por ` | Comentario que describe ` El backend registra una baja por `. |
| 764 | ` // cada bovino identificado. ` | Comentario que describe ` cada bovino identificado. `. |
| 765 | ` for (const ganadoId of seleccionados) { ` | Recorre los elementos según ` (const ganadoId of seleccionados) `. |
| 766 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 767 | ` registrarBajaMortalidadV2: { ` | Especifica el valor o tipo de ` registrarBajaMortalidadV2 ` mediante ` { `. |
| 768 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 769 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 770 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 771 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 772 | ` MUTACION, ` | Incluye ` MUTACION ` en la lista de elementos, argumentos o campos actual. |
| 773 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 774 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 775 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 776 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 777 | ` causa: causa.trim(), ` | Especifica el valor o tipo de ` causa ` mediante ` causa.trim() `. |
| 778 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 779 | ` observacion.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 780 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 781 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 783 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 784 | ` respuesta.registrarBajaMortalidadV2; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 786 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 787 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 788 | ` resultado.mensaje ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 789 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 790 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 792 | ` registrados++; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 793 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 795 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 797 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 798 | `` `${registrados} baja(s) registrada(s) correctamente.` `` | Invoca ` baja ` con los argumentos indicados. |
| 799 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 801 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 802 | ` (anterior) => anterior + 1 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 803 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 804 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 805 | ` const detalle = ` | Declara ` detalle ` con el tipo o valor que sigue. |
| 806 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 807 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 808 | ` : "Error al registrar mortalidad."; ` | Continúa la expresión con ` : "Error al registrar mortalidad."; `. |
| 810 | ` if (registrados > 0) { ` | Decide si ejecuta la rama según ` (registrados > 0) `. |
| 811 | ` // Es posible que una parte de un ` | Comentario que describe ` Es posible que una parte de un `. |
| 812 | ` // registro múltiple se haya guardado. ` | Comentario que describe ` registro múltiple se haya guardado. `. |
| 813 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 815 | ` setAdvertencia( ` | Invoca ` setAdvertencia ` con los argumentos indicados. |
| 816 | `` `ATENCIÓN: Se guardaron ${registrados} de ${cantidad} bajas. ` + `` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 817 | `` `Revisa las restantes antes de volver a registrar. ${detalle}` `` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 818 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 821 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 822 | ` (anterior) => anterior + 1 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 823 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 824 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 825 | ` setErrorFormulario(detalle); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 826 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 828 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 829 | ` // Avisar al resto de la aplicación solo ` | Comentario que describe ` Avisar al resto de la aplicación solo `. |
| 830 | ` // cuando se guardó al menos una baja real. ` | Comentario que describe ` cuando se guardó al menos una baja real. `. |
| 831 | ` if (registrados > 0) { ` | Decide si ejecuta la rama según ` (registrados > 0) `. |
| 832 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 833 | ` new CustomEvent( ` | Invoca ` CustomEvent ` con los argumentos indicados. |
| 834 | ` "bovimec:lote-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` lote-actualizado" `. |
| 835 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 836 | ` detail: { ` | Especifica el valor o tipo de ` detail ` mediante ` { `. |
| 837 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 838 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 839 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 840 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 841 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 842 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 844 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 845 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 847 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 849 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 850 | ` "w-full rounded-2xl border border-slate-200 " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 851 | ` "bg-[#f5f6f8] p-4 outline-none " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 852 | ` "focus:border-[#1c2c50]"; ` | Especifica el valor o tipo de ` focus ` mediante ` border-[#1c2c50]" `. |
| 854 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 855 | ` <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12"> ` | Abre el elemento ` section `. |
| 857 | ` {/* INDICADORES DE MORTALIDAD */} ` | Comentario que describe ` INDICADORES DE MORTALIDAD `. |
| 858 | ` <div className="grid grid-cols-3 gap-3"> ` | Agrupa elementos en un contenedor. |
| 859 | ` <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-center text-sky-700"> ` | Agrupa elementos en un contenedor. |
| 860 | ` <ShieldPlus ` | Aporta texto o contenido al elemento abierto. |
| 861 | ` size={25} ` | Configura el atributo ` size ` mediante ` {25} `. |
| 862 | ` className="mx-auto" ` | Aplica clases de estilo mediante ` "mx-auto" `. |
| 863 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 865 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 866 | ` {cantidadInicial ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 867 | ` </p> ` | Cierra el elemento ` p `. |
| 869 | ` <p className="text-sm"> ` | Añade un párrafo. |
| 870 | ` Iniciados ` | Aporta texto o contenido al elemento abierto. |
| 871 | ` </p> ` | Cierra el elemento ` p `. |
| 872 | ` </div> ` | Cierra el elemento ` div `. |
| 874 | ` <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-red-700"> ` | Agrupa elementos en un contenedor. |
| 875 | ` <TrendingDown ` | Aporta texto o contenido al elemento abierto. |
| 876 | ` size={25} ` | Configura el atributo ` size ` mediante ` {25} `. |
| 877 | ` className="mx-auto" ` | Aplica clases de estilo mediante ` "mx-auto" `. |
| 878 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 880 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 881 | ` {error \|\| cargando ` | Aporta texto o contenido al elemento abierto. |
| 882 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 883 | ` : bajas.length} ` | Continúa la expresión con ` : bajas.length} `. |
| 884 | ` </p> ` | Cierra el elemento ` p `. |
| 886 | ` <p className="text-sm"> ` | Añade un párrafo. |
| 887 | ` Bajas ` | Aporta texto o contenido al elemento abierto. |
| 888 | ` </p> ` | Cierra el elemento ` p `. |
| 889 | ` </div> ` | Cierra el elemento ` div `. |
| 891 | ` <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 892 | ` <Heart ` | Aporta texto o contenido al elemento abierto. |
| 893 | ` size={25} ` | Configura el atributo ` size ` mediante ` {25} `. |
| 894 | ` className="mx-auto" ` | Aplica clases de estilo mediante ` "mx-auto" `. |
| 895 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 897 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 898 | ` {Math.max(0, totalAnimales)} ` | Invoca ` Math.max ` con los argumentos indicados. |
| 899 | ` </p> ` | Cierra el elemento ` p `. |
| 901 | ` <p className="text-sm"> ` | Añade un párrafo. |
| 902 | ` Vivos registrados ` | Aporta texto o contenido al elemento abierto. |
| 903 | ` </p> ` | Cierra el elemento ` p `. |
| 904 | ` </div> ` | Cierra el elemento ` div `. |
| 905 | ` </div> ` | Cierra el elemento ` div `. |
| 907 | ` {/* HISTORIAL */} ` | Comentario que describe ` HISTORIAL `. |
| 908 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 909 | ` <h3 className="text-xl font-extrabold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 910 | ` Historial de mortalidad ` | Aporta texto o contenido al elemento abierto. |
| 911 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 913 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 914 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 915 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 916 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 917 | ` title="Actualizar historial" ` | Configura el atributo ` title ` mediante ` "Actualizar historial" `. |
| 918 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 919 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 920 | ` (actual) => actual + 1 ` | Aporta texto o contenido al elemento abierto. |
| 921 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 923 | ` className="rounded-xl border bg-white p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border bg-white p-3 disabled:opacity-50" `. |
| 924 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` <RefreshCw size={18} /> ` | Renderiza el componente ` RefreshCw `. |
| 926 | ` </button> ` | Cierra el elemento ` button `. |
| 928 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 929 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 930 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 931 | ` cargando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 932 | ` Boolean(error) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 933 | ` disponibles.length === 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 934 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 935 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 936 | ` className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950 disabled:opacity-50" `. |
| 937 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 938 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 939 | ` Registrar ` | Aporta texto o contenido al elemento abierto. |
| 940 | ` </button> ` | Cierra el elemento ` button `. |
| 941 | ` </div> ` | Cierra el elemento ` div `. |
| 942 | ` </div> ` | Cierra el elemento ` div `. |
| 944 | ` {cargando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 945 | ` <p className="flex items-center gap-2 text-slate-500"> ` | Añade un párrafo. |
| 946 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 947 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 948 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 950 | ` Consultando mortalidad... ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 951 | ` </p> ` | Cierra el elemento ` p `. |
| 952 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 954 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 955 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 956 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 957 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 958 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 959 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 960 | ` </p> ` | Cierra el elemento ` p `. |
| 961 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 963 | ` {advertencia && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 964 | ` <p role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900"> ` | Añade un párrafo. |
| 965 | ` {advertencia} ` | Aporta texto o contenido al elemento abierto. |
| 966 | ` </p> ` | Cierra el elemento ` p `. |
| 967 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 969 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 970 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 971 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 972 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 973 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 974 | ` {mensaje} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 975 | ` </p> ` | Cierra el elemento ` p `. |
| 976 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 978 | ` {!cargando && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 979 | ` !error && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 980 | ` disponibles.length === 0 && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 981 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Añade un párrafo. |
| 982 | ` Para registrar una baja necesitas ` | Aporta texto o contenido al elemento abierto. |
| 983 | ` identificar el bovino mediante su ficha ` | Aporta texto o contenido al elemento abierto. |
| 984 | ` individual. El modelo actual no permite ` | Aporta texto o contenido al elemento abierto. |
| 985 | ` registrar bajas anónimas por cantidad. ` | Aporta texto o contenido al elemento abierto. |
| 986 | ` </p> ` | Cierra el elemento ` p `. |
| 987 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 989 | ` {!cargando && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 990 | ` !error && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 991 | ` bajas.length === 0 ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 992 | ` <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 993 | ` <ShieldPlus size={52} /> ` | Renderiza el componente ` ShieldPlus `. |
| 995 | ` <p> ` | Añade un párrafo. |
| 996 | ` Sin registros de mortalidad ` | Aporta texto o contenido al elemento abierto. |
| 997 | ` </p> ` | Cierra el elemento ` p `. |
| 998 | ` </div> ` | Cierra el elemento ` div `. |
| 999 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 1001 | ` {bajas.map((baja) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1002 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 1003 | ` key={baja.id} ` | Identifica el elemento dentro de la lista de React mediante ` {baja.id} `. |
| 1004 | ` className="rounded-2xl bg-white p-4 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4 shadow-sm" `. |
| 1005 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1006 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1007 | ` <strong> ` | Abre el elemento ` strong `. |
| 1008 | ` {baja.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 1009 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1011 | ` <span className="text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1012 | ` {baja.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1013 | ` </span> ` | Cierra el elemento ` span `. |
| 1014 | ` </div> ` | Cierra el elemento ` div `. |
| 1016 | ` <p className="mt-1 text-sm"> ` | Añade un párrafo. |
| 1017 | ` {baja.causa} ` | Aporta texto o contenido al elemento abierto. |
| 1018 | ` </p> ` | Cierra el elemento ` p `. |
| 1020 | ` {baja.observacion && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1021 | ` <p className="mt-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1022 | ` {baja.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 1023 | ` </p> ` | Cierra el elemento ` p `. |
| 1024 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1025 | ` </article> ` | Cierra el elemento ` article `. |
| 1026 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1027 | ` </div> ` | Cierra el elemento ` div `. |
| 1028 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1030 | ` {/* FORMULARIO DE MORTALIDAD */} ` | Comentario que describe ` FORMULARIO DE MORTALIDAD `. |
| 1031 | ` {abierto && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1032 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"> ` | Agrupa elementos en un contenedor. |
| 1033 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1034 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1035 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1036 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1037 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1038 | ` setAbierto(false) ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1039 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1040 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 1041 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1043 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1044 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1045 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1046 | ` aria-labelledby="titulo-baja" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-baja" `. |
| 1047 | ` className="relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[36px] bg-white sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[36px] bg-white sm:rounded-3xl" `. |
| 1048 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1049 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 1050 | ` <div className="border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 1051 | ` <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 1053 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 1054 | ` <span className="rounded-xl bg-red-50 p-3 text-red-600"> ` | Agrupa contenido dentro de una línea. |
| 1055 | ` <TrendingDown /> ` | Renderiza el componente ` TrendingDown `. |
| 1056 | ` </span> ` | Cierra el elemento ` span `. |
| 1058 | ` <div className="flex-1"> ` | Agrupa elementos en un contenedor. |
| 1059 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 1060 | ` id="titulo-baja" ` | Configura el atributo ` id ` mediante ` "titulo-baja" `. |
| 1061 | ` className="text-2xl font-extrabold" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold" `. |
| 1062 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1063 | ` Registrar Mortalidad ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1064 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1066 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1067 | ` Registra las bajas del lote ` | Aporta texto o contenido al elemento abierto. |
| 1068 | ` </p> ` | Cierra el elemento ` p `. |
| 1069 | ` </div> ` | Cierra el elemento ` div `. |
| 1071 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1072 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1073 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1074 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1075 | ` setAbierto(false) ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1076 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1077 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1078 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1079 | ` <X /> ` | Renderiza el componente ` X `. |
| 1080 | ` </button> ` | Cierra el elemento ` button `. |
| 1081 | ` </div> ` | Cierra el elemento ` div `. |
| 1082 | ` </div> ` | Cierra el elemento ` div `. |
| 1084 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1085 | ` onSubmit={(evento) => ` | Define la acción al enviar el formulario mediante ` {(evento) => `. |
| 1086 | ` void guardar(evento) ` | Invoca ` guardar ` con los argumentos indicados. |
| 1087 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1088 | ` className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-5 overflow-y-auto p-5" `. |
| 1089 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1090 | ` {/* CANTIDAD */} ` | Comentario que describe ` CANTIDAD `. |
| 1091 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1092 | ` <label className="text-sm font-semibold"> ` | Etiqueta un campo. |
| 1093 | ` Cantidad de bajas ` | Aporta texto o contenido al elemento abierto. |
| 1094 | ` </label> ` | Cierra el elemento ` label `. |
| 1096 | ` <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"> ` | Agrupa contenido dentro de una línea. |
| 1097 | ` Disponibles con ficha:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1098 | ` {disponibles.length} ` | Aporta texto o contenido al elemento abierto. |
| 1099 | ` </span> ` | Cierra el elemento ` span `. |
| 1100 | ` </div> ` | Cierra el elemento ` div `. |
| 1102 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 1103 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1104 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1105 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1106 | ` cantidad <= 1 \|\| ` | Aporta texto o contenido al elemento abierto. |
| 1107 | ` guardando ` | Aporta texto o contenido al elemento abierto. |
| 1108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1109 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1110 | ` cambiarCantidad(cantidad - 1) ` | Invoca ` cambiarCantidad ` con los argumentos indicados. |
| 1111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1112 | ` className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600 disabled:opacity-40" ` | Aplica clases de estilo mediante ` "rounded-xl border border-red-200 bg-red-50 p-4 text-red-600 disabled:opacity-40" `. |
| 1113 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1114 | ` <Minus /> ` | Renderiza el componente ` Minus `. |
| 1115 | ` </button> ` | Cierra el elemento ` button `. |
| 1117 | ` <div className="flex-1 rounded-xl bg-slate-100 py-4 text-center text-2xl font-extrabold"> ` | Agrupa elementos en un contenedor. |
| 1118 | ` {cantidad} ` | Aporta texto o contenido al elemento abierto. |
| 1119 | ` </div> ` | Cierra el elemento ` div `. |
| 1121 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1122 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1123 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1124 | ` cantidad >= disponibles.length \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1125 | ` guardando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1127 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1128 | ` cambiarCantidad(cantidad + 1) ` | Invoca ` cambiarCantidad ` con los argumentos indicados. |
| 1129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-teal-600 disabled:opacity-40" ` | Aplica clases de estilo mediante ` "rounded-xl border border-teal-200 bg-teal-50 p-4 text-teal-600 disabled:opacity-40" `. |
| 1131 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1132 | ` <Plus /> ` | Renderiza el componente ` Plus `. |
| 1133 | ` </button> ` | Cierra el elemento ` button `. |
| 1134 | ` </div> ` | Cierra el elemento ` div `. |
| 1136 | ` {/* IDENTIFICAR LOS BOVINOS */} ` | Comentario que describe ` IDENTIFICAR LOS BOVINOS `. |
| 1137 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1138 | ` <p className="mb-2 text-sm font-semibold"> ` | Añade un párrafo. |
| 1139 | ` Bovinos afectados ` | Aporta texto o contenido al elemento abierto. |
| 1140 | ` {" ("} ` | Aporta texto o contenido al elemento abierto. |
| 1141 | ` {seleccionados.length} ` | Aporta texto o contenido al elemento abierto. |
| 1142 | ` / ` | Abre o cierra los delimitadores de la estructura. |
| 1143 | ` {cantidad} ` | Aporta texto o contenido al elemento abierto. |
| 1144 | ` {")"} ` | Aporta texto o contenido al elemento abierto. |
| 1145 | ` </p> ` | Cierra el elemento ` p `. |
| 1147 | ` <p className="mb-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1148 | ` Selecciona los bovinos que fallecieron. ` | Aporta texto o contenido al elemento abierto. |
| 1149 | ` Cada baja quedará relacionada con su ` | Aporta texto o contenido al elemento abierto. |
| 1150 | ` ficha real. ` | Aporta texto o contenido al elemento abierto. |
| 1151 | ` </p> ` | Cierra el elemento ` p `. |
| 1153 | ` <div className="max-h-48 space-y-2 overflow-auto rounded-2xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 1154 | ` {disponibles.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1155 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 1156 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 1157 | ` className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm" ` | Aplica clases de estilo mediante ` "flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm" `. |
| 1158 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1159 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1160 | ` type="checkbox" ` | Asigna o pasa ` "checkbox" ` al nombre ` type `. |
| 1161 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1162 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1163 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1164 | ` !seleccionados.includes( ` | Invoca ` seleccionados.includes ` con los argumentos indicados. |
| 1165 | ` animal.id ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1166 | ` ) && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1167 | ` seleccionados.length >= ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1168 | ` cantidad ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1169 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1170 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1171 | ` checked={seleccionados.includes( ` | Asigna o pasa ` {seleccionados.includes( ` al nombre ` checked `. |
| 1172 | ` animal.id ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1173 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1174 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 1175 | ` seleccionarAnimal( ` | Invoca ` seleccionarAnimal ` con los argumentos indicados. |
| 1176 | ` animal.id ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1177 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1178 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1179 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1181 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1182 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 1183 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 1184 | ` {animal.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 1185 | ` </span> ` | Cierra el elemento ` span `. |
| 1186 | ` </label> ` | Cierra el elemento ` label `. |
| 1187 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1188 | ` </div> ` | Cierra el elemento ` div `. |
| 1189 | ` </div> ` | Cierra el elemento ` div `. |
| 1191 | ` {/* MOTIVO */} ` | Comentario que describe ` MOTIVO `. |
| 1192 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1193 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1194 | ` Motivo ` | Aporta texto o contenido al elemento abierto. |
| 1195 | ` </span> ` | Cierra el elemento ` span `. |
| 1197 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 1198 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1199 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1200 | ` list="motivos-mortalidad" ` | Configura el atributo ` list ` mediante ` "motivos-mortalidad" `. |
| 1201 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 1202 | ` placeholder="Seleccionar o escribir motivo" ` | Configura el atributo ` placeholder ` mediante ` "Seleccionar o escribir motivo" `. |
| 1203 | ` value={causa} ` | Establece el valor mostrado o seleccionado mediante ` {causa} `. |
| 1204 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1205 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1206 | ` setCausa( ` | Invoca ` setCausa ` con los argumentos indicados. |
| 1207 | ` evento.target.value ` | Aporta texto o contenido al elemento abierto. |
| 1208 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1210 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1211 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1213 | ` <ChevronDown ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1214 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 1215 | ` className="pointer-events-none absolute right-4 top-4 text-slate-500" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute right-4 top-4 text-slate-500" `. |
| 1216 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1217 | ` </div> ` | Cierra el elemento ` div `. |
| 1219 | ` <datalist id="motivos-mortalidad"> ` | Abre el elemento ` datalist `. |
| 1220 | ` <option value="Enfermedad" /> ` | Define una opción seleccionable. |
| 1221 | ` <option value="Accidente" /> ` | Define una opción seleccionable. |
| 1222 | ` <option value="Causa desconocida" /> ` | Define una opción seleccionable. |
| 1223 | ` <option value="Otro" /> ` | Define una opción seleccionable. |
| 1224 | ` </datalist> ` | Cierra el elemento ` datalist `. |
| 1225 | ` </label> ` | Cierra el elemento ` label `. |
| 1227 | ` {/* OBSERVACIONES */} ` | Comentario que describe ` OBSERVACIONES `. |
| 1228 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1229 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1230 | ` Observaciones (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 1231 | ` </span> ` | Cierra el elemento ` span `. |
| 1233 | ` <textarea ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1234 | ` rows={2} ` | Asigna o pasa ` {2} ` al nombre ` rows `. |
| 1235 | ` maxLength={800} ` | Asigna o pasa ` {800} ` al nombre ` maxLength `. |
| 1236 | ` placeholder="Observaciones" ` | Asigna o pasa ` "Observaciones" ` al nombre ` placeholder `. |
| 1237 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1238 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1239 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1240 | ` setObservacion( ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 1241 | ` evento.target.value ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1242 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1243 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1244 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1245 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1246 | ` </label> ` | Cierra el elemento ` label `. |
| 1248 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 1249 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1250 | ` <span className="flex items-center gap-2 text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1251 | ` <CalendarDays size={18} /> ` | Renderiza el componente ` CalendarDays `. |
| 1252 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1253 | ` </span> ` | Cierra el elemento ` span `. |
| 1255 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1256 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1257 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1258 | ` max={hoyBolivia()} ` | Asigna o pasa ` {hoyBolivia()} ` al nombre ` max `. |
| 1259 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1260 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1261 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1262 | ` setFecha( ` | Invoca ` setFecha ` con los argumentos indicados. |
| 1263 | ` evento.target.value ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1264 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1266 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1267 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1268 | ` </label> ` | Cierra el elemento ` label `. |
| 1270 | ` {/* ERRORES */} ` | Comentario que describe ` ERRORES `. |
| 1271 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1272 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1273 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1274 | ` className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1275 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1276 | ` <AlertTriangle size={18} /> ` | Renderiza el componente ` AlertTriangle `. |
| 1278 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1279 | ` </p> ` | Cierra el elemento ` p `. |
| 1280 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1282 | ` {/* GUARDAR */} ` | Comentario que describe ` GUARDAR `. |
| 1283 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1284 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1285 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1286 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1287 | ` seleccionados.length !== ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1288 | ` cantidad ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1289 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1290 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50" `. |
| 1291 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1292 | ` {guardando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1293 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1294 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 1295 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1296 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1297 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1299 | ` {guardando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1300 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1301 | ` : "Registrar"} ` | Continúa la expresión con ` : "Registrar"} `. |
| 1302 | ` </button> ` | Cierra el elemento ` button `. |
| 1303 | ` </form> ` | Cierra el elemento ` form `. |
| 1304 | ` </div> ` | Cierra el elemento ` div `. |
| 1305 | ` </div> ` | Cierra el elemento ` div `. |
| 1306 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1308 | ` </section> ` | Cierra el elemento ` section `. |
| 1309 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1311 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1312 | ` // BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 1313 | ` // MORTALIDAD POR CANTIDAD DE CABEZAS ` | Comentario que describe ` MORTALIDAD POR CANTIDAD DE CABEZAS `. |
| 1314 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1316 | ` type ResumenMortalidadCantidad = { ` | Declara un tipo con el nombre ` ResumenMortalidadCantidad `. |
| 1317 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 1318 | ` bajas: number; ` | Especifica el valor o tipo de ` bajas ` mediante ` number `. |
| 1319 | ` ventasConfirmadas: number; ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` number `. |
| 1320 | ` cabezasActuales: number; ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` number `. |
| 1321 | ` modoCompatible: boolean; ` | Especifica el valor o tipo de ` modoCompatible ` mediante ` boolean `. |
| 1322 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1324 | ` type BajaColectiva = { ` | Declara un tipo con el nombre ` BajaColectiva `. |
| 1325 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1326 | ` tipo: string; ` | Especifica el valor o tipo de ` tipo ` mediante ` string `. |
| 1327 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 1328 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1329 | ` causa: string; ` | Especifica el valor o tipo de ` causa ` mediante ` string `. |
| 1330 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 1331 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1333 | ` type DatosMortalidadCantidad = { ` | Declara un tipo con el nombre ` DatosMortalidadCantidad `. |
| 1334 | ` resumenCabezasLoteV2: ResumenMortalidadCantidad; ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` ResumenMortalidadCantidad `. |
| 1335 | ` movimientosCabezasLoteV2: BajaColectiva[]; ` | Especifica el valor o tipo de ` movimientosCabezasLoteV2 ` mediante ` BajaColectiva[] `. |
| 1336 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1338 | `` const CONSULTA_MORTALIDAD_CANTIDAD = ` `` | Declara ` CONSULTA_MORTALIDAD_CANTIDAD ` y le asigna `` ` ``. |
| 1339 | ` query MortalidadPorCantidad($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` MortalidadPorCantidad `. |
| 1340 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 1341 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 1342 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 1343 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 1344 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 1345 | ` modoCompatible ` | Solicita los campos GraphQL ` modoCompatible ` para esta respuesta. |
| 1346 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1348 | ` movimientosCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` movimientosCabezasLoteV2 ` y abre su selección de campos internos. |
| 1349 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1350 | ` tipo ` | Solicita los campos GraphQL ` tipo ` para esta respuesta. |
| 1351 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 1352 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 1353 | ` causa ` | Solicita los campos GraphQL ` causa ` para esta respuesta. |
| 1354 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 1355 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1356 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1357 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1359 | `` const REGISTRAR_BAJA_CANTIDAD = ` `` | Declara ` REGISTRAR_BAJA_CANTIDAD ` y le asigna `` ` ``. |
| 1360 | ` mutation RegistrarBajaCantidad( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarBajaCantidad `. |
| 1361 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 1362 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 1363 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 1364 | ` $causa: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $causa: String! `. |
| 1365 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 1366 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1367 | ` registrarBajaCabezasLoteV2( ` | Invoca ` registrarBajaCabezasLoteV2 ` con los argumentos indicados. |
| 1368 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 1369 | ` cantidad: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidad: $cantidad `. |
| 1370 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 1371 | ` causa: $causa ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` causa: $causa `. |
| 1372 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 1373 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1374 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 1375 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 1376 | ` movimientoId ` | Solicita los campos GraphQL ` movimientoId ` para esta respuesta. |
| 1377 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1378 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1379 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1381 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1382 | ` // CONTROL COLECTIVO DE MORTALIDAD ` | Comentario que describe ` CONTROL COLECTIVO DE MORTALIDAD `. |
| 1383 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1385 | ` function MortalidadPorCantidadV2({ ` | Declara una función con el nombre ` MortalidadPorCantidadV2 `. |
| 1386 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 1387 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 1388 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 1389 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 1390 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 1391 | ` useState<DatosMortalidadCantidad \| null>(null); ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1393 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 1394 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 1395 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 1397 | ` const [abierto, setAbierto] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [abierto, setAbierto] `. |
| 1398 | ` const [cantidad, setCantidad] = useState("1"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 1399 | ` const [causa, setCausa] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [causa, setCausa] `. |
| 1400 | ` const [fecha, setFecha] = useState(hoyBolivia()); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fecha, setFecha] `. |
| 1401 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 1403 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 1404 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 1406 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1407 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 1409 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1410 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1412 | ` void graphql<DatosMortalidadCantidad>( ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1413 | ` CONSULTA_MORTALIDAD_CANTIDAD, ` | Incluye ` CONSULTA_MORTALIDAD_CANTIDAD ` en la lista de elementos, argumentos o campos actual. |
| 1414 | ` { loteId: String(loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 1415 | ` controlador.signal ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1416 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1417 | ` .then((respuesta) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 1418 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1419 | ` setDatos(respuesta); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 1420 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1421 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1422 | ` .catch((fallo) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 1423 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1424 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1425 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1426 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1427 | ` : "No se pudo cargar la mortalidad." ` | Continúa la expresión con ` : "No se pudo cargar la mortalidad." `. |
| 1428 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1429 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1430 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1431 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 1432 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1433 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1434 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1435 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1437 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 1438 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1440 | ` const resumen = datos?.resumenCabezasLoteV2; ` | Declara ` resumen ` y le asigna ` datos?.resumenCabezasLoteV2 `. |
| 1442 | ` const bajas = ( ` | Declara ` bajas ` y le asigna ` ( `. |
| 1443 | ` datos?.movimientosCabezasLoteV2 ?? [] ` | Completa la declaración o expresión en ` MortalidadPorCantidadV2 ` con el fragmento indicado. |
| 1444 | ` ).filter((registro) => registro.tipo === "BAJA"); ` | Filtra los resultados con los criterios indicados. |
| 1446 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 1447 | ` setCantidad("1"); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 1448 | ` setCausa(""); ` | Invoca ` setCausa ` con los argumentos indicados. |
| 1449 | ` setFecha(hoyBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 1450 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 1451 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1452 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1453 | ` setAbierto(true); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1454 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1456 | ` async function registrar( ` | Declara una función con el nombre ` registrar `. |
| 1457 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 1458 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1459 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 1461 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 1463 | ` const numero = Number(cantidad); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 1465 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1466 | ` !Number.isSafeInteger(numero) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1467 | ` numero < 1 \|\| ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1468 | ` !resumen \|\| ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1469 | ` numero > resumen.cabezasActuales ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1470 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1471 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1472 | ` "La cantidad debe ser mayor que cero y no puede superar las cabezas actuales." ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1473 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1474 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1475 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1477 | ` if (!causa.trim()) { ` | Decide si ejecuta la rama según ` (!causa.trim()) `. |
| 1478 | ` setError("Ingresá la causa de mortalidad."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1479 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1480 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1482 | ` if (!fecha \|\| fecha > hoyBolivia()) { ` | Decide si ejecuta la rama según ` (!fecha \|\| fecha > hoyBolivia()) `. |
| 1483 | ` setError("Seleccioná una fecha válida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 1484 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1487 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1488 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1490 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1491 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 1492 | ` registrarBajaCabezasLoteV2: { ` | Especifica el valor o tipo de ` registrarBajaCabezasLoteV2 ` mediante ` { `. |
| 1493 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 1494 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 1495 | ` movimientoId: string \| null; ` | Especifica el valor o tipo de ` movimientoId ` mediante ` string \| null `. |
| 1496 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1497 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 1498 | ` REGISTRAR_BAJA_CANTIDAD, ` | Incluye ` REGISTRAR_BAJA_CANTIDAD ` en la lista de elementos, argumentos o campos actual. |
| 1499 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1500 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 1501 | ` cantidad: numero, ` | Especifica el valor o tipo de ` cantidad ` mediante ` numero `. |
| 1502 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 1503 | ` causa: causa.trim(), ` | Especifica el valor o tipo de ` causa ` mediante ` causa.trim() `. |
| 1504 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 1505 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1506 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1508 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 1509 | ` respuesta.registrarBajaCabezasLoteV2; ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1511 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 1512 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 1513 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1515 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1516 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1517 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 1519 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 1520 | ` new CustomEvent("bovimec:lote-actualizado", { ` | Invoca ` CustomEvent ` con los argumentos indicados. |
| 1521 | ` detail: { loteId }, ` | Especifica el valor o tipo de ` detail ` mediante ` { loteId } `. |
| 1522 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1523 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1524 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1525 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1526 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1527 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1528 | ` : "No se pudo registrar la baja." ` | Continúa la expresión con ` : "No se pudo registrar la baja." `. |
| 1529 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1530 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1531 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1532 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1533 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1535 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 1536 | ` "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"; ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1538 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1539 | ` <section className="space-y-5 bg-[#f3f4f7] px-4 py-6 pb-12"> ` | Abre el elemento ` section `. |
| 1541 | ` {/* INDICADORES */} ` | Comentario que describe ` INDICADORES `. |
| 1543 | ` <div className="grid grid-cols-3 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1544 | ` <div className="rounded-2xl bg-sky-50 p-4 text-center text-sky-700"> ` | Agrupa elementos en un contenedor. |
| 1545 | ` <ShieldPlus className="mx-auto" size={24} /> ` | Renderiza el componente ` ShieldPlus `. |
| 1547 | ` <p className="mt-2 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 1548 | ` {resumen?.cantidadInicial ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1549 | ` </p> ` | Cierra el elemento ` p `. |
| 1551 | ` <p className="text-xs">Iniciados</p> ` | Añade un párrafo. |
| 1552 | ` </div> ` | Cierra el elemento ` div `. |
| 1554 | ` <div className="rounded-2xl bg-red-50 p-4 text-center text-red-700"> ` | Agrupa elementos en un contenedor. |
| 1555 | ` <TrendingDown className="mx-auto" size={24} /> ` | Renderiza el componente ` TrendingDown `. |
| 1557 | ` <p className="mt-2 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 1558 | ` {resumen?.bajas ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1559 | ` </p> ` | Cierra el elemento ` p `. |
| 1561 | ` <p className="text-xs">Bajas</p> ` | Añade un párrafo. |
| 1562 | ` </div> ` | Cierra el elemento ` div `. |
| 1564 | ` <div className="rounded-2xl bg-emerald-50 p-4 text-center text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 1565 | ` <Heart className="mx-auto" size={24} /> ` | Renderiza el componente ` Heart `. |
| 1567 | ` <p className="mt-2 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 1568 | ` {resumen?.cabezasActuales ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1569 | ` </p> ` | Cierra el elemento ` p `. |
| 1571 | ` <p className="text-xs">Restantes</p> ` | Añade un párrafo. |
| 1572 | ` </div> ` | Cierra el elemento ` div `. |
| 1573 | ` </div> ` | Cierra el elemento ` div `. |
| 1575 | ` {/* HISTORIAL Y BOTÓN */} ` | Comentario que describe ` HISTORIAL Y BOTÓN `. |
| 1577 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1578 | ` <h3 className="text-lg font-extrabold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 1579 | ` Historial de mortalidad ` | Aporta texto o contenido al elemento abierto. |
| 1580 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1582 | ` <div className="flex gap-2"> ` | Agrupa elementos en un contenedor. |
| 1583 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1584 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1585 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 1586 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 1587 | ` className="rounded-xl bg-white p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-white p-3 disabled:opacity-50" `. |
| 1588 | ` aria-label="Actualizar historial" ` | Proporciona un nombre accesible mediante ` "Actualizar historial" `. |
| 1589 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1590 | ` <RefreshCw size={19} /> ` | Renderiza el componente ` RefreshCw `. |
| 1591 | ` </button> ` | Cierra el elemento ` button `. |
| 1593 | ` <button ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1594 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1595 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 1596 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1597 | ` cargando \|\| ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1598 | ` Boolean(error) \|\| ` | Invoca ` Boolean ` con los argumentos indicados. |
| 1599 | ` !resumen?.modoCompatible \|\| ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1600 | ` (resumen?.cabezasActuales ?? 0) < 1 ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1601 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1602 | ` className="flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 font-bold text-slate-950 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 font-bold text-slate-950 disabled:opacity-50" `. |
| 1603 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1604 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 1605 | ` Registrar ` | Aporta texto o contenido al elemento abierto. |
| 1606 | ` </button> ` | Cierra el elemento ` button `. |
| 1607 | ` </div> ` | Cierra el elemento ` div `. |
| 1608 | ` </div> ` | Cierra el elemento ` div `. |
| 1610 | ` {cargando && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1611 | ` <p className="flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1612 | ` <LoaderCircle className="animate-spin" size={18} /> ` | Renderiza el componente ` LoaderCircle `. |
| 1613 | ` Consultando inventario... ` | Aporta texto o contenido al elemento abierto. |
| 1614 | ` </p> ` | Cierra el elemento ` p `. |
| 1615 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1617 | ` {error && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1618 | ` <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700"> ` | Añade un párrafo. |
| 1619 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 1620 | ` </p> ` | Cierra el elemento ` p `. |
| 1621 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1623 | ` {mensaje && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1624 | ` <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"> ` | Añade un párrafo. |
| 1625 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 1626 | ` </p> ` | Cierra el elemento ` p `. |
| 1627 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1629 | ` {!cargando && !error && bajas.length === 0 && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1630 | ` <div className="rounded-2xl bg-white p-8 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1631 | ` <ShieldPlus size={40} className="mx-auto mb-2" /> ` | Renderiza el componente ` ShieldPlus `. |
| 1632 | ` Sin bajas registradas ` | Aporta texto o contenido al elemento abierto. |
| 1633 | ` </div> ` | Cierra el elemento ` div `. |
| 1634 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1636 | ` {bajas.map((baja) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1637 | ` <article ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1638 | ` key={baja.id} ` | Identifica el elemento dentro de la lista de React mediante ` {baja.id} `. |
| 1639 | ` className="rounded-2xl bg-white p-4 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4 shadow-sm" `. |
| 1640 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1641 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1642 | ` <strong className="text-red-700"> ` | Abre el elemento ` strong `. |
| 1643 | ` {baja.cantidad}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1644 | ` {baja.cantidad === 1 ? "bovino" : "bovinos"} ` | Aporta texto o contenido al elemento abierto. |
| 1645 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1647 | ` <span className="text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1648 | ` {baja.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1649 | ` </span> ` | Cierra el elemento ` span `. |
| 1650 | ` </div> ` | Cierra el elemento ` div `. |
| 1652 | ` <p className="mt-2 font-medium">{baja.causa}</p> ` | Añade un párrafo. |
| 1654 | ` {baja.observacion && ( ` | Aporta texto o contenido al elemento abierto. |
| 1655 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1656 | ` {baja.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 1657 | ` </p> ` | Cierra el elemento ` p `. |
| 1658 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1659 | ` </article> ` | Cierra el elemento ` article `. |
| 1660 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1662 | ` {/* FORMULARIO DE BAJA POR CANTIDAD */} ` | Comentario que describe ` FORMULARIO DE BAJA POR CANTIDAD `. |
| 1664 | ` {abierto && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1665 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"> ` | Agrupa elementos en un contenedor. |
| 1666 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1667 | ` role="dialog" ` | Configura el atributo ` role ` mediante ` "dialog" `. |
| 1668 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1669 | ` aria-labelledby="titulo-baja-cantidad" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-baja-cantidad" `. |
| 1670 | ` className="z-10 max-h-[95dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "z-10 max-h-[95dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-3xl" `. |
| 1671 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1672 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 1673 | ` <h3 ` | Aporta texto o contenido al elemento abierto. |
| 1674 | ` id="titulo-baja-cantidad" ` | Configura el atributo ` id ` mediante ` "titulo-baja-cantidad" `. |
| 1675 | ` className="text-xl font-extrabold" ` | Aplica clases de estilo mediante ` "text-xl font-extrabold" `. |
| 1676 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1677 | ` Registrar mortalidad ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1678 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1680 | ` <button ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1681 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1682 | ` onClick={() => setAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setAbierto(false)} `. |
| 1683 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1684 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1685 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1686 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 1687 | ` </button> ` | Cierra el elemento ` button `. |
| 1688 | ` </div> ` | Cierra el elemento ` div `. |
| 1690 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1691 | ` Cabezas actuales:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1692 | ` <strong>{resumen?.cabezasActuales ?? 0}</strong> ` | Abre el elemento ` strong `. |
| 1693 | ` </p> ` | Cierra el elemento ` p `. |
| 1695 | ` <form ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1696 | ` onSubmit={(evento) => void registrar(evento)} ` | Define la acción al enviar el formulario mediante ` {(evento) => void registrar(evento)} `. |
| 1697 | ` className="mt-6 space-y-5" ` | Aplica clases de estilo mediante ` "mt-6 space-y-5" `. |
| 1698 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1699 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1700 | ` <span className="font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1701 | ` Cantidad de bajas ` | Aporta texto o contenido al elemento abierto. |
| 1702 | ` </span> ` | Cierra el elemento ` span `. |
| 1704 | ` <input ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1705 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 1706 | ` required ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1707 | ` min={1} ` | Asigna o pasa ` {1} ` al nombre ` min `. |
| 1708 | ` max={resumen?.cabezasActuales ?? 1} ` | Asigna o pasa ` {resumen?.cabezasActuales ?? 1} ` al nombre ` max `. |
| 1709 | ` step={1} ` | Asigna o pasa ` {1} ` al nombre ` step `. |
| 1710 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 1711 | ` onChange={(e) => setCantidad(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCantidad(e.target.value)} `. |
| 1712 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1713 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1714 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1715 | ` </label> ` | Cierra el elemento ` label `. |
| 1717 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1718 | ` <span className="font-semibold">Causa</span> ` | Agrupa contenido dentro de una línea. |
| 1720 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1721 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1722 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 1723 | ` list="causas-bajas-cantidad" ` | Configura el atributo ` list ` mediante ` "causas-bajas-cantidad" `. |
| 1724 | ` value={causa} ` | Establece el valor mostrado o seleccionado mediante ` {causa} `. |
| 1725 | ` onChange={(e) => setCausa(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCausa(e.target.value)} `. |
| 1726 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1727 | ` placeholder="Ej.: Enfermedad" ` | Configura el atributo ` placeholder ` mediante ` "Ej.: Enfermedad" `. |
| 1728 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1729 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1731 | ` <datalist id="causas-bajas-cantidad"> ` | Abre el elemento ` datalist `. |
| 1732 | ` <option value="Enfermedad" /> ` | Define una opción seleccionable. |
| 1733 | ` <option value="Accidente" /> ` | Define una opción seleccionable. |
| 1734 | ` <option value="Causa desconocida" /> ` | Define una opción seleccionable. |
| 1735 | ` <option value="Otro" /> ` | Define una opción seleccionable. |
| 1736 | ` </datalist> ` | Cierra el elemento ` datalist `. |
| 1737 | ` </label> ` | Cierra el elemento ` label `. |
| 1739 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1740 | ` <span className="flex items-center gap-2 font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1741 | ` <CalendarDays size={17} /> ` | Renderiza el componente ` CalendarDays `. |
| 1742 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1743 | ` </span> ` | Cierra el elemento ` span `. |
| 1745 | ` <input ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1746 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1747 | ` required ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1748 | ` max={hoyBolivia()} ` | Asigna o pasa ` {hoyBolivia()} ` al nombre ` max `. |
| 1749 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1750 | ` onChange={(e) => setFecha(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFecha(e.target.value)} `. |
| 1751 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1752 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1753 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1754 | ` </label> ` | Cierra el elemento ` label `. |
| 1756 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1757 | ` <span className="font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1758 | ` Observación (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 1759 | ` </span> ` | Cierra el elemento ` span `. |
| 1761 | ` <textarea ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1762 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 1763 | ` maxLength={800} ` | Asigna o pasa ` {800} ` al nombre ` maxLength `. |
| 1764 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1765 | ` onChange={(e) => setObservacion(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setObservacion(e.target.value)} `. |
| 1766 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1767 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1768 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1769 | ` </label> ` | Cierra el elemento ` label `. |
| 1771 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900"> ` | Añade un párrafo. |
| 1772 | ` Esta acción registra una baja real y descuenta ` | Aporta texto o contenido al elemento abierto. |
| 1773 | ` las cabezas indicadas del inventario. ` | Aporta texto o contenido al elemento abierto. |
| 1774 | ` </p> ` | Cierra el elemento ` p `. |
| 1776 | ` <button ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1777 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1778 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1779 | ` className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffff65] px-5 py-4 font-extrabold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffff65] px-5 py-4 font-extrabold disabled:opacity-50" `. |
| 1780 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1781 | ` {guardando && ( ` | Completa la declaración o expresión en ` registrar ` con el fragmento indicado. |
| 1782 | ` <LoaderCircle className="animate-spin" size={18} /> ` | Renderiza el componente ` LoaderCircle `. |
| 1783 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1785 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 1786 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 1787 | ` : "Guardar baja"} ` | Continúa la expresión con ` : "Guardar baja"} `. |
| 1788 | ` </button> ` | Cierra el elemento ` button `. |
| 1789 | ` </form> ` | Cierra el elemento ` form `. |
| 1790 | ` </div> ` | Cierra el elemento ` div `. |
| 1791 | ` </div> ` | Cierra el elemento ` div `. |
| 1792 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1793 | ` </section> ` | Cierra el elemento ` section `. |
| 1794 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1795 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1797 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1798 | ` // COMPONENTE PÚBLICO ` | Comentario que describe ` COMPONENTE PÚBLICO `. |
| 1799 | ` // AUTOMÁTICAMENTE ELIGE LA MODALIDAD ` | Comentario que describe ` AUTOMÁTICAMENTE ELIGE LA MODALIDAD `. |
| 1800 | ` // ========================================== ` | Comentario o separador visual del código. |
| 1802 | ` export default function ControlMortalidadV2( ` | Declara una función con el nombre ` ControlMortalidadV2 `. |
| 1803 | ` props: Props ` | Especifica el valor o tipo de ` props ` mediante ` Props `. |
| 1804 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1805 | ` const [modo, setModo] = useState< ` | Declara ` [modo, setModo] ` y le asigna ` useState< `. |
| 1806 | ` "cantidad" \| "individual" \| null ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1807 | ` >(null); ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1809 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 1811 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1812 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 1814 | ` setModo(null); ` | Invoca ` setModo ` con los argumentos indicados. |
| 1815 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1817 | ` void graphql<{ ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1818 | ` resumenCabezasLoteV2: ResumenMortalidadCantidad; ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` ResumenMortalidadCantidad `. |
| 1819 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 1820 | `` `query ($loteId: ID!) { `` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1821 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Invoca ` resumenCabezasLoteV2 ` con los argumentos indicados. |
| 1822 | ` modoCompatible ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1823 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1824 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 1825 | ` { loteId: String(props.loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 1826 | ` controlador.signal ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1827 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1828 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 1829 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1830 | ` setModo( ` | Invoca ` setModo ` con los argumentos indicados. |
| 1831 | ` resultado.resumenCabezasLoteV2.modoCompatible ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1832 | ` ? "cantidad" ` | Continúa la expresión con ` ? "cantidad" `. |
| 1833 | ` : "individual" ` | Continúa la expresión con ` : "individual" `. |
| 1834 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1835 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1836 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1837 | ` .catch((fallo) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 1838 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1839 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1840 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1841 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1842 | ` : "No se pudo verificar el inventario." ` | Continúa la expresión con ` : "No se pudo verificar el inventario." `. |
| 1843 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1844 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1845 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1847 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 1848 | ` }, [props.loteId]); ` | Completa la declaración o expresión en ` ControlMortalidadV2 ` con el fragmento indicado. |
| 1850 | ` if (error) { ` | Decide si ejecuta la rama según ` (error) `. |
| 1851 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1852 | ` <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-700"> ` | Añade un párrafo. |
| 1853 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 1854 | ` </p> ` | Cierra el elemento ` p `. |
| 1855 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1856 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1858 | ` if (modo === null) { ` | Decide si ejecuta la rama según ` (modo === null) `. |
| 1859 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1860 | ` <p className="flex items-center gap-2 p-5 text-slate-500"> ` | Añade un párrafo. |
| 1861 | ` <LoaderCircle className="animate-spin" size={18} /> ` | Renderiza el componente ` LoaderCircle `. |
| 1862 | ` Verificando modalidad del lote... ` | Aporta texto o contenido al elemento abierto. |
| 1863 | ` </p> ` | Cierra el elemento ` p `. |
| 1864 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1865 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1867 | ` if (modo === "individual") { ` | Decide si ejecuta la rama según ` (modo === "individual") `. |
| 1868 | ` return <ControlMortalidadIndividualV2 {...props} />; ` | Devuelve ` <ControlMortalidadIndividualV2 {...props} /> ` al llamador. |
| 1869 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1871 | ` return <MortalidadPorCantidadV2 loteId={props.loteId} />; ` | Devuelve ` <MortalidadPorCantidadV2 loteId={props.loteId} /> ` al llamador. |
| 1872 | ` } ` | Abre o cierra los delimitadores de la estructura. |
