# frontend/src/services/tratamientosLoteService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/tratamientosLoteService.ts)

197 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import type { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` NuevoTratamientoV2, ` | Incluye ` NuevoTratamientoV2 ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` TratamientoV2, ` | Incluye ` TratamientoV2 ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` } from "../components/lotes/ControlTratamientosV2"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 7 | ` const BASE = ""; ` | Declara ` BASE ` y le asigna ` "" `. |
| 9 | ` // ============================================ ` | Comentario o separador visual del código. |
| 10 | ` // CONSULTA: HISTORIAL REAL POR LOTE ` | Comentario que describe ` CONSULTA: HISTORIAL REAL POR LOTE `. |
| 11 | ` // ============================================ ` | Comentario o separador visual del código. |
| 13 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 14 | ` query TratamientosLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` TratamientosLote `. |
| 15 | ` tratamientosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` tratamientosLoteV2 ` y abre su selección de campos internos. |
| 16 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 17 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 18 | ` tipo ` | Solicita los campos GraphQL ` tipo ` para esta respuesta. |
| 19 | ` medicamento ` | Solicita los campos GraphQL ` medicamento ` para esta respuesta. |
| 20 | ` dosis ` | Solicita los campos GraphQL ` dosis ` para esta respuesta. |
| 21 | ` unidad ` | Solicita los campos GraphQL ` unidad ` para esta respuesta. |
| 22 | ` via ` | Solicita los campos GraphQL ` via ` para esta respuesta. |
| 23 | ` duracionDias ` | Solicita los campos GraphQL ` duracionDias ` para esta respuesta. |
| 24 | ` hora ` | Solicita los campos GraphQL ` hora ` para esta respuesta. |
| 25 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 28 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` // ============================================ ` | Comentario o separador visual del código. |
| 31 | ` // MUTACIÓN: REGISTRAR TRATAMIENTO DE LOTE ` | Comentario que describe ` MUTACIÓN: REGISTRAR TRATAMIENTO DE LOTE `. |
| 32 | ` // ============================================ ` | Comentario o separador visual del código. |
| 34 | `` const MUTACION = ` `` | Declara ` MUTACION ` y le asigna `` ` ``. |
| 35 | ` mutation RegistrarTratamientoLote( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarTratamientoLote `. |
| 36 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 37 | ` $tipo: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $tipo: String! `. |
| 38 | ` $medicamento: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medicamento: String! `. |
| 39 | ` $dosis: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $dosis: String! `. |
| 40 | ` $unidad: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $unidad: String! `. |
| 41 | ` $via: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $via: String! `. |
| 42 | ` $duracionDias: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $duracionDias: Int! `. |
| 43 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 44 | ` $hora: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $hora: String! `. |
| 45 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 46 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` registrarTratamientoLoteV2( ` | Invoca ` registrarTratamientoLoteV2 ` con los argumentos indicados. |
| 48 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 49 | ` tipo: $tipo ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` tipo: $tipo `. |
| 50 | ` medicamento: $medicamento ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medicamento: $medicamento `. |
| 51 | ` dosis: $dosis ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` dosis: $dosis `. |
| 52 | ` unidad: $unidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` unidad: $unidad `. |
| 53 | ` via: $via ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` via: $via `. |
| 54 | ` duracionDias: $duracionDias ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` duracionDias: $duracionDias `. |
| 55 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 56 | ` hora: $hora ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` hora: $hora `. |
| 57 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 58 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 60 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` // ============================================ ` | Comentario o separador visual del código. |
| 66 | ` // CSRF ` | Comentario que describe ` CSRF `. |
| 67 | ` // ============================================ ` | Comentario o separador visual del código. |
| 69 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 70 | ` const parte = document.cookie ` | Declara ` parte ` y le asigna ` document.cookie `. |
| 71 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 72 | ` .map((valor) => valor.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 73 | ` .find((valor) => ` | Invoca ` .find ` con los argumentos indicados. |
| 74 | `` valor.startsWith(`${nombre}=`) `` | Invoca ` valor.startsWith ` con los argumentos indicados. |
| 75 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` return parte ` | Devuelve ` parte ` al llamador. |
| 78 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 79 | ` parte.slice(nombre.length + 1) ` | Invoca ` parte.slice ` con los argumentos indicados. |
| 80 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` // ============================================ ` | Comentario o separador visual del código. |
| 85 | ` // EJECUTAR GRAPHQL ` | Comentario que describe ` EJECUTAR GRAPHQL `. |
| 86 | ` // ============================================ ` | Comentario o separador visual del código. |
| 88 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 89 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 90 | ` variables: Record<string, unknown> ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 91 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 92 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 93 | `` `${BASE}/api/auth/csrf/`, `` | Incluye `` `${BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 94 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 100 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 101 | ` "No se pudo comprobar la sesión administrativa." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 102 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 106 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 107 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 108 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 110 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 111 | ` cookie("csrftoken") \|\| ` | Invoca ` cookie ` con los argumentos indicados. |
| 112 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 113 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 114 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 116 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 117 | ` throw new Error("Falta el token CSRF."); ` | Interrumpe la operación con ` new Error("Falta el token CSRF."); `. |
| 118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 121 | `` `${BASE}/graphql/`, `` | Incluye `` `${BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 122 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 124 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 125 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 126 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 127 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 128 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 130 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 131 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 132 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 137 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 138 | `` `Error HTTP ${respuesta.status} al consultar GraphQL.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 139 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 143 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 144 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 145 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 147 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 148 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 149 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 150 | ` .map((e) => e.message) ` | Transforma cada elemento mediante la función indicada. |
| 151 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 152 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 156 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 157 | ` "GraphQL no devolvió datos." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 158 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` // ============================================ ` | Comentario o separador visual del código. |
| 165 | ` // LISTAR TRATAMIENTOS DEL LOTE ` | Comentario que describe ` LISTAR TRATAMIENTOS DEL LOTE `. |
| 166 | ` // ============================================ ` | Comentario o separador visual del código. |
| 168 | ` export async function listarTratamientosLoteV2( ` | Declara una función con el nombre ` listarTratamientosLoteV2 `. |
| 169 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 170 | ` ): Promise<TratamientoV2[]> { ` | Completa la declaración o expresión en ` listarTratamientosLoteV2 ` con el fragmento indicado. |
| 171 | ` const datos = await graphql<{ ` | Declara ` datos ` y le asigna ` await graphql<{ `. |
| 172 | ` tratamientosLoteV2: TratamientoV2[]; ` | Especifica el valor o tipo de ` tratamientosLoteV2 ` mediante ` TratamientoV2[] `. |
| 173 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` CONSULTA, ` | Incluye ` CONSULTA ` en la lista de elementos, argumentos o campos actual. |
| 175 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` if (!Array.isArray(datos.tratamientosLoteV2)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(datos.tratamientosLoteV2)) `. |
| 181 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 182 | ` "El servidor no devolvió la lista de tratamientos." ` | Completa la declaración o expresión en ` listarTratamientosLoteV2 ` con el fragmento indicado. |
| 183 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` return datos.tratamientosLoteV2; ` | Devuelve ` datos.tratamientosLoteV2 ` al llamador. |
| 187 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` // ============================================ ` | Comentario o separador visual del código. |
| 190 | ` // REGISTRAR TRATAMIENTO EN POSTGRESQL ` | Comentario que describe ` REGISTRAR TRATAMIENTO EN POSTGRESQL `. |
| 191 | ` // ============================================ ` | Comentario o separador visual del código. |
| 193 | ` export async function registrarTratamientoLoteV2( ` | Declara una función con el nombre ` registrarTratamientoLoteV2 `. |
| 194 | ` datos: NuevoTratamientoV2 ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoTratamientoV2 `. |
| 195 | ` ): Promise<void> { ` | Completa la declaración o expresión en ` registrarTratamientoLoteV2 ` con el fragmento indicado. |
| 196 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 197 | ` registrarTratamientoLoteV2: { ` | Especifica el valor o tipo de ` registrarTratamientoLoteV2 ` mediante ` { `. |
| 198 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 199 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 200 | ` } \| null; ` | Completa la declaración o expresión en ` registrarTratamientoLoteV2 ` con el fragmento indicado. |
| 201 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` MUTACION, ` | Incluye ` MUTACION ` en la lista de elementos, argumentos o campos actual. |
| 203 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` loteId: String(datos.loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(datos.loteId) `. |
| 205 | ` tipo: datos.tipo, ` | Especifica el valor o tipo de ` tipo ` mediante ` datos.tipo `. |
| 206 | ` medicamento: datos.medicamento.trim(), ` | Especifica el valor o tipo de ` medicamento ` mediante ` datos.medicamento.trim() `. |
| 207 | ` dosis: datos.dosis.trim(), ` | Especifica el valor o tipo de ` dosis ` mediante ` datos.dosis.trim() `. |
| 208 | ` unidad: datos.unidad, ` | Especifica el valor o tipo de ` unidad ` mediante ` datos.unidad `. |
| 209 | ` via: datos.via, ` | Especifica el valor o tipo de ` via ` mediante ` datos.via `. |
| 210 | ` duracionDias: datos.duracionDias, ` | Especifica el valor o tipo de ` duracionDias ` mediante ` datos.duracionDias `. |
| 211 | ` fecha: datos.fecha, ` | Especifica el valor o tipo de ` fecha ` mediante ` datos.fecha `. |
| 212 | ` hora: datos.hora, ` | Especifica el valor o tipo de ` hora ` mediante ` datos.hora `. |
| 213 | ` observacion: datos.observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` datos.observacion.trim() `. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 218 | ` respuesta.registrarTratamientoLoteV2; ` | Completa la declaración o expresión en ` registrarTratamientoLoteV2 ` con el fragmento indicado. |
| 220 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 221 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 222 | ` resultado?.mensaje \|\| ` | Completa la declaración o expresión en ` registrarTratamientoLoteV2 ` con el fragmento indicado. |
| 223 | ` "No se pudo registrar el tratamiento." ` | Completa la declaración o expresión en ` registrarTratamientoLoteV2 ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
