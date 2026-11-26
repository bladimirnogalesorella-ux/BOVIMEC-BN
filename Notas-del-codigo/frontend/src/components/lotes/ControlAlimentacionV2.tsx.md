# frontend/src/components/lotes/ControlAlimentacionV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ControlAlimentacionV2.tsx)

1.185 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` ArrowDownCircle, ` | Incluye ` ArrowDownCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Filter, ` | Incluye ` Filter ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` PackagePlus, ` | Incluye ` PackagePlus ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Warehouse, ` | Incluye ` Warehouse ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 19 | ` type Alimento = { ` | Declara un tipo con el nombre ` Alimento `. |
| 20 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 21 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 22 | ` stockKg: string; ` | Especifica el valor o tipo de ` stockKg ` mediante ` string `. |
| 23 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` type Registro = { ` | Declara un tipo con el nombre ` Registro `. |
| 26 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 27 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 28 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 29 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 30 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 31 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` type Datos = { ` | Declara un tipo con el nombre ` Datos `. |
| 34 | ` inventarioAlimentosV2: Alimento[]; ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` Alimento[] `. |
| 35 | ` entradasAlimentoV2: Registro[]; ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` Registro[] `. |
| 36 | ` consumosLoteV2: Registro[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Registro[] `. |
| 37 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` type Resultado = { ` | Declara un tipo con el nombre ` Resultado `. |
| 40 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 41 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 42 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` type Modo = "consumo" \| "entrada" \| "nuevo"; ` | Declara un tipo con el nombre ` Modo `. |
| 45 | ` type Vista = "consumos" \| "entradas"; ` | Declara un tipo con el nombre ` Vista `. |
| 46 | ` type RegistroParaEliminar = { ` | Declara un tipo con el nombre ` RegistroParaEliminar `. |
| 47 | ` tipo: "alimento" \| "entrada" \| "consumo"; ` | Especifica el valor o tipo de ` tipo ` mediante ` "alimento" \| "entrada" \| "consumo" `. |
| 48 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 49 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 50 | ` detalle?: string; ` | Define la propiedad opcional ` detalle ` mediante ` string `. |
| 51 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` // ============================================ ` | Comentario o separador visual del código. |
| 54 | ` // CONSULTAS GRAPHQL EXISTENTES ` | Comentario que describe ` CONSULTAS GRAPHQL EXISTENTES `. |
| 55 | ` // ============================================ ` | Comentario o separador visual del código. |
| 57 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 58 | ` query AlimentacionV2($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` AlimentacionV2 `. |
| 59 | ` inventarioAlimentosV2 { ` | Solicita el campo GraphQL ` inventarioAlimentosV2 ` y abre su selección de campos internos. |
| 60 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 61 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 62 | ` stockKg ` | Solicita los campos GraphQL ` stockKg ` para esta respuesta. |
| 63 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` entradasAlimentoV2 { ` | Solicita el campo GraphQL ` entradasAlimentoV2 ` y abre su selección de campos internos. |
| 66 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 67 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 68 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 69 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 70 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 74 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 75 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 76 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 77 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 78 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 79 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 83 | `` const NUEVO = ` `` | Declara ` NUEVO ` y le asigna `` ` ``. |
| 84 | ` mutation CrearAlimento($nombre: String!, $cantidadInicialKg: String, $fecha: Date, $observacion: String!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearAlimento `. |
| 85 | ` crearAlimentoV2( ` | Invoca ` crearAlimentoV2 ` con los argumentos indicados. |
| 86 | ` nombre: $nombre, cantidadInicialKg: $cantidadInicialKg, fecha: $fecha, observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` nombre: $nombre, cantidadInicialKg: $cantidadInicialKg, fecha: $fecha, observacion: $observacion `. |
| 87 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 89 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 94 | `` const ENTRADA = ` `` | Declara ` ENTRADA ` y le asigna `` ` ``. |
| 95 | ` mutation Entrada( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Entrada `. |
| 96 | ` $alimentoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $alimentoId: ID! `. |
| 97 | ` $cantidadKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidadKg: String! `. |
| 98 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 99 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 100 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` registrarEntradaAlimentoV2( ` | Invoca ` registrarEntradaAlimentoV2 ` con los argumentos indicados. |
| 102 | ` alimentoId: $alimentoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` alimentoId: $alimentoId `. |
| 103 | ` cantidadKg: $cantidadKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadKg: $cantidadKg `. |
| 104 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 105 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 106 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 108 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 111 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 113 | `` const CONSUMO = ` `` | Declara ` CONSUMO ` y le asigna `` ` ``. |
| 114 | ` mutation Consumo( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Consumo `. |
| 115 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 116 | ` $alimentoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $alimentoId: ID! `. |
| 117 | ` $cantidadKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidadKg: String! `. |
| 118 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 119 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 120 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` registrarConsumoAlimentoV2( ` | Invoca ` registrarConsumoAlimentoV2 ` con los argumentos indicados. |
| 122 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 123 | ` alimentoId: $alimentoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` alimentoId: $alimentoId `. |
| 124 | ` cantidadKg: $cantidadKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadKg: $cantidadKg `. |
| 125 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 126 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 127 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 129 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 134 | `` const ELIMINAR_ENTRADA = ` `` | Declara ` ELIMINAR_ENTRADA ` y le asigna `` ` ``. |
| 135 | ` mutation ($id: ID!) { ` | Completa la declaración o expresión en ` RegistroParaEliminar ` con el fragmento indicado. |
| 136 | ` eliminar: eliminarEntradaAlimentoV2(entradaId: $id) { exito mensaje } ` | Especifica el valor o tipo de ` eliminar ` mediante ` eliminarEntradaAlimentoV2(entradaId: $id) { exito mensaje } `. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 138 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 140 | `` const ELIMINAR_CONSUMO = ` `` | Declara ` ELIMINAR_CONSUMO ` y le asigna `` ` ``. |
| 141 | ` mutation ($id: ID!, $loteId: ID!) { ` | Completa la declaración o expresión en ` RegistroParaEliminar ` con el fragmento indicado. |
| 142 | ` eliminar: eliminarConsumoAlimentoV2(consumoId: $id, loteId: $loteId) { exito mensaje } ` | Especifica el valor o tipo de ` eliminar ` mediante ` eliminarConsumoAlimentoV2(consumoId: $id, loteId: $loteId) { exito mensaje } `. |
| 143 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 146 | `` const ELIMINAR_ALIMENTO = ` `` | Declara ` ELIMINAR_ALIMENTO ` y le asigna `` ` ``. |
| 147 | ` mutation ($id: ID!) { ` | Completa la declaración o expresión en ` RegistroParaEliminar ` con el fragmento indicado. |
| 148 | ` eliminar: eliminarAlimentoV2(alimentoId: $id) { exito mensaje } ` | Especifica el valor o tipo de ` eliminar ` mediante ` eliminarAlimentoV2(alimentoId: $id) { exito mensaje } `. |
| 149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` const MUTACIONES_ELIMINACION = { ` | Declara ` MUTACIONES_ELIMINACION ` y le asigna ` { `. |
| 153 | ` alimento: ELIMINAR_ALIMENTO, ` | Especifica el valor o tipo de ` alimento ` mediante ` ELIMINAR_ALIMENTO `. |
| 154 | ` entrada: ELIMINAR_ENTRADA, ` | Especifica el valor o tipo de ` entrada ` mediante ` ELIMINAR_ENTRADA `. |
| 155 | ` consumo: ELIMINAR_CONSUMO, ` | Especifica el valor o tipo de ` consumo ` mediante ` ELIMINAR_CONSUMO `. |
| 156 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` // ============================================ ` | Comentario o separador visual del código. |
| 159 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 160 | ` // ============================================ ` | Comentario o separador visual del código. |
| 162 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 163 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 164 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 165 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 166 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 167 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 168 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 170 | ` const obtener = (tipo: string) => ` | Declara ` obtener ` y le asigna ` (tipo: string) => `. |
| 171 | ` partes.find((p) => p.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 173 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 174 | `` `${obtener("year")}-` + `` | Invoca ` obtener ` con los argumentos indicados. |
| 175 | `` `${obtener("month")}-` + `` | Invoca ` obtener ` con los argumentos indicados. |
| 176 | `` `${obtener("day")}` `` | Invoca ` obtener ` con los argumentos indicados. |
| 177 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` function centesimasKg(valor: string): number \| null { ` | Declara una función con el nombre ` centesimasKg `. |
| 181 | ` const limpio = valor.trim().replace(",", "."); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` limpio `. |
| 183 | ` if (!/^\d+(?:\.\d{1,2})?$/.test(limpio)) { ` | Decide si ejecuta la rama según ` (!/^\d+(?:\.\d{1,2})?$/.test(limpio)) `. |
| 184 | ` return null; ` | Devuelve ` null ` al llamador. |
| 185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` const [entero, decimales = ""] = limpio.split("."); ` | Divide el texto según el separador indicado y guarda el resultado en ` [entero, decimales `. |
| 189 | ` const total = ` | Declara ` total ` con el tipo o valor que sigue. |
| 190 | ` Number(entero) * 100 + ` | Invoca ` Number ` con los argumentos indicados. |
| 191 | ` Number(decimales.padEnd(2, "0")); ` | Invoca ` Number ` con los argumentos indicados. |
| 193 | ` return Number.isSafeInteger(total) ? total : null; ` | Devuelve ` Number.isSafeInteger(total) ? total : null ` al llamador. |
| 194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` function mostrarKg(centesimas: number): string { ` | Declara una función con el nombre ` mostrarKg `. |
| 197 | ` return (centesimas / 100).toLocaleString("es-BO", { ` | Devuelve ` (centesimas / 100).toLocaleString("es-BO", { ` al llamador. |
| 198 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 199 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 200 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` function leerCookie(nombre: string): string { ` | Declara una función con el nombre ` leerCookie `. |
| 204 | ` const item = document.cookie ` | Declara ` item ` y le asigna ` document.cookie `. |
| 205 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 206 | ` .map((p) => p.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 207 | `` .find((p) => p.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 209 | ` return item ` | Devuelve ` item ` al llamador. |
| 210 | ` ? decodeURIComponent(item.slice(nombre.length + 1)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 211 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 212 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 214 | ` // ============================================ ` | Comentario o separador visual del código. |
| 215 | ` // CONEXIÓN GRAPHQL ` | Comentario que describe ` CONEXIÓN GRAPHQL `. |
| 216 | ` // ============================================ ` | Comentario o separador visual del código. |
| 218 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 219 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 220 | ` variables: Record<string, unknown>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 221 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 222 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 223 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 224 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 225 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 227 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 232 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 233 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 234 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 238 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 239 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 240 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 242 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 243 | ` leerCookie("csrftoken") \|\| ` | Invoca ` leerCookie ` con los argumentos indicados. |
| 244 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 245 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 246 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 248 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 249 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 250 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 253 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 254 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 256 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 257 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 258 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 259 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 260 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 261 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 263 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 264 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 265 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 270 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 271 | `` `Error HTTP ${respuesta.status} al consultar GraphQL.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 272 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` const json: { ` | Declara ` json ` con el tipo o valor que sigue. |
| 276 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 277 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 278 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 280 | ` if (json.errors?.length) { ` | Decide si ejecuta la rama según ` (json.errors?.length) `. |
| 281 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 282 | ` json.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 283 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 284 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 285 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` if (!json.data) { ` | Decide si ejecuta la rama según ` (!json.data) `. |
| 289 | ` throw new Error("El servidor no devolvió datos."); ` | Interrumpe la operación con ` new Error("El servidor no devolvió datos."); `. |
| 290 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` return json.data; ` | Devuelve ` json.data ` al llamador. |
| 293 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` // ============================================ ` | Comentario o separador visual del código. |
| 296 | ` // COMPONENTE CONTROL ALIMENTACIÓN ` | Comentario que describe ` COMPONENTE CONTROL ALIMENTACIÓN `. |
| 297 | ` // ============================================ ` | Comentario o separador visual del código. |
| 299 | ` export default function ControlAlimentacionV2({ ` | Declara una función con el nombre ` ControlAlimentacionV2 `. |
| 300 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 301 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 303 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` const [inventario, setInventario] = useState<Alimento[]>( ` | Declara ` [inventario, setInventario] ` y le asigna ` useState<Alimento[]>( `. |
| 305 | ` [] ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` const [entradas, setEntradas] = useState<Registro[]>( ` | Declara ` [entradas, setEntradas] ` y le asigna ` useState<Registro[]>( `. |
| 309 | ` [] ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` const [consumos, setConsumos] = useState<Registro[]>( ` | Declara ` [consumos, setConsumos] ` y le asigna ` useState<Registro[]>( `. |
| 313 | ` [] ` | Abre o cierra los delimitadores de la estructura. |
| 314 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 317 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 318 | ` const [revision, setRevision] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [revision, setRevision] `. |
| 320 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 321 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 323 | ` const [vista, setVista] = useState<Vista>("consumos"); ` | Declara ` [vista, setVista] ` y le asigna ` useState<Vista>("consumos") `. |
| 324 | ` const [modo, setModo] = useState<Modo \| null>(null); ` | Declara ` [modo, setModo] ` y le asigna ` useState<Modo \| null>(null) `. |
| 325 | ` const [pendienteEliminar, setPendienteEliminar] = useState<RegistroParaEliminar \| null>(null); ` | Declara ` [pendienteEliminar, setPendienteEliminar] ` y le asigna ` useState<RegistroParaEliminar \| null>(null) `. |
| 327 | ` const [buscar, setBuscar] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [buscar, setBuscar] `. |
| 328 | ` const [filtros, setFiltros] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [filtros, setFiltros] `. |
| 329 | ` const [desde, setDesde] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [desde, setDesde] `. |
| 330 | ` const [hasta, setHasta] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [hasta, setHasta] `. |
| 332 | ` // Campos de formulario ` | Comentario que describe ` Campos de formulario `. |
| 334 | ` const [nombre, setNombre] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nombre, setNombre] `. |
| 335 | ` const [alimentoId, setAlimentoId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [alimentoId, setAlimentoId] `. |
| 336 | ` const [cantidad, setCantidad] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 337 | ` const [fecha, setFecha] = useState(hoyBolivia()); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fecha, setFecha] `. |
| 338 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 340 | ` // ========================================== ` | Comentario o separador visual del código. |
| 341 | ` // CARGAR INFORMACIÓN DE POSTGRESQL ` | Comentario que describe ` CARGAR INFORMACIÓN DE POSTGRESQL `. |
| 342 | ` // ========================================== ` | Comentario o separador visual del código. |
| 344 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 345 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 347 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 348 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 350 | ` void graphql<Datos>( ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 351 | ` CONSULTA, ` | Incluye ` CONSULTA ` en la lista de elementos, argumentos o campos actual. |
| 352 | ` { loteId: String(loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 353 | ` controller.signal ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 354 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` .then((datos) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 356 | ` if (controller.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controller.signal.aborted) return; `. |
| 358 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 359 | ` !Array.isArray(datos.inventarioAlimentosV2) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 360 | ` !Array.isArray(datos.entradasAlimentoV2) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 361 | ` !Array.isArray(datos.consumosLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 362 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 364 | ` "GraphQL devolvió datos incompletos de alimentación." ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 365 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 366 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 368 | ` setInventario(datos.inventarioAlimentosV2); ` | Invoca ` setInventario ` con los argumentos indicados. |
| 369 | ` setEntradas(datos.entradasAlimentoV2); ` | Invoca ` setEntradas ` con los argumentos indicados. |
| 370 | ` setConsumos(datos.consumosLoteV2); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 371 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 373 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 374 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 375 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 376 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 377 | ` : "No se pudo cargar Alimentación." ` | Continúa la expresión con ` : "No se pudo cargar Alimentación." `. |
| 378 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 382 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 383 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 384 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 388 | ` }, [loteId, revision]); ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 390 | ` // ========================================== ` | Comentario o separador visual del código. |
| 391 | ` // TOTALES Y FILTROS ` | Comentario que describe ` TOTALES Y FILTROS `. |
| 392 | ` // ========================================== ` | Comentario o separador visual del código. |
| 394 | ` const stockTotal = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` stockTotal `. |
| 395 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 396 | ` inventario.reduce( ` | Acumula los elementos en un resultado. |
| 397 | ` (suma, a) => ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 398 | ` suma + (centesimasKg(a.stockKg) ?? 0), ` | Invoca ` centesimasKg ` con los argumentos indicados. |
| 399 | ` 0 ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 400 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` [inventario] ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 402 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` const consumoTotal = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` consumoTotal `. |
| 405 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` consumos.reduce( ` | Acumula los elementos en un resultado. |
| 407 | ` (suma, r) => ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 408 | ` suma + (centesimasKg(r.cantidadKg) ?? 0), ` | Invoca ` centesimasKg ` con los argumentos indicados. |
| 409 | ` 0 ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 410 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` [consumos] ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 412 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 414 | ` const registros = ` | Declara ` registros ` con el tipo o valor que sigue. |
| 415 | ` vista === "consumos" ? consumos : entradas; ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 417 | ` const filtrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` filtrados `. |
| 418 | ` const termino = buscar ` | Declara ` termino ` y le asigna ` buscar `. |
| 419 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 420 | ` .toLocaleLowerCase("es"); ` | Invoca ` .toLocaleLowerCase ` con los argumentos indicados. |
| 422 | ` return registros ` | Devuelve ` registros ` al llamador. |
| 423 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 424 | ` (r) => ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 425 | ` (!desde \|\| r.fecha >= desde) && ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 426 | ` (!hasta \|\| r.fecha <= hasta) && ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 427 | ` (!termino \|\| ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 428 | `` `${r.alimentoNombre} ${r.observacion ?? ""}` `` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 429 | ` .toLocaleLowerCase("es") ` | Invoca ` .toLocaleLowerCase ` con los argumentos indicados. |
| 430 | ` .includes(termino)) ` | Invoca ` .includes ` con los argumentos indicados. |
| 431 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 432 | ` .sort((a, b) => b.fecha.localeCompare(a.fecha)); ` | Ordena la colección de acuerdo con el criterio indicado. |
| 433 | ` }, [registros, buscar, desde, hasta]); ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 435 | ` const seleccionado = inventario.find( ` | Invoca ` inventario.find ` con los argumentos indicados y guarda el resultado en ` seleccionado `. |
| 436 | ` (a) => a.id === alimentoId ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 437 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` const cantidadCent = centesimasKg(cantidad); ` | Invoca ` centesimasKg ` con los argumentos indicados y guarda el resultado en ` cantidadCent `. |
| 440 | ` const tieneCantidadInicial = modo === "nuevo" && cantidad.trim() !== ""; ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` tieneCantidadInicial `. |
| 442 | ` const stockSeleccionado = seleccionado ` | Declara ` stockSeleccionado ` y le asigna ` seleccionado `. |
| 443 | ` ? centesimasKg(seleccionado.stockKg) ` | Invoca ` centesimasKg ` con los argumentos indicados. |
| 444 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 446 | ` const consumoExcesivo = ` | Declara ` consumoExcesivo ` con el tipo o valor que sigue. |
| 447 | ` modo === "consumo" && ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 448 | ` cantidadCent !== null && ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 449 | ` stockSeleccionado !== null && ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 450 | ` cantidadCent > stockSeleccionado; ` | Completa la declaración o expresión en ` ControlAlimentacionV2 ` con el fragmento indicado. |
| 452 | ` // ========================================== ` | Comentario o separador visual del código. |
| 453 | ` // ABRIR FORMULARIOS ` | Comentario que describe ` ABRIR FORMULARIOS `. |
| 454 | ` // ========================================== ` | Comentario o separador visual del código. |
| 456 | ` function abrir(nuevoModo: Modo, id?: string) { ` | Declara una función con el nombre ` abrir `. |
| 457 | ` setModo(nuevoModo); ` | Invoca ` setModo ` con los argumentos indicados. |
| 458 | ` setNombre(""); ` | Invoca ` setNombre ` con los argumentos indicados. |
| 459 | ` const conStock = nuevoModo === "consumo" ` | Declara ` conStock ` y le asigna ` nuevoModo === "consumo" `. |
| 460 | ` ? inventario.find((alimento) => (centesimasKg(alimento.stockKg) ?? 0) > 0) ` | Invoca ` inventario.find ` con los argumentos indicados. |
| 461 | ` : undefined; ` | Continúa la expresión con ` : undefined; `. |
| 462 | ` setAlimentoId(id ?? conStock?.id ?? inventario[0]?.id ?? ""); ` | Invoca ` setAlimentoId ` con los argumentos indicados. |
| 463 | ` setCantidad(""); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 464 | ` setFecha(hoyBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 465 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 466 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 467 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 468 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 470 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 471 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 472 | ` setRevision((v) => v + 1); ` | Invoca ` setRevision ` con los argumentos indicados. |
| 473 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 475 | ` // ========================================== ` | Comentario o separador visual del código. |
| 476 | ` // GUARDAR CON MUTACIONES EXISTENTES ` | Comentario que describe ` GUARDAR CON MUTACIONES EXISTENTES `. |
| 477 | ` // ========================================== ` | Comentario o separador visual del código. |
| 479 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 480 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 481 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 482 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 484 | ` if (!modo \|\| guardando \|\| cargando) return; ` | Decide si ejecuta la rama según ` (!modo \|\| guardando \|\| cargando) return; `. |
| 486 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 487 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 489 | ` let query = NUEVO; ` | Declara ` query ` y le asigna ` NUEVO `. |
| 490 | ` let clave = [valor omitido]; ` | Declara ` clave ` y le asigna ` "crearAlimentoV2" `. |
| 491 | ` let variables: Record<string, unknown>; ` | Declara ` variables ` con el tipo o valor que sigue. |
| 493 | ` if (modo === "nuevo") { ` | Decide si ejecuta la rama según ` (modo === "nuevo") `. |
| 494 | ` const nombreLimpio = nombre.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` nombreLimpio `. |
| 496 | ` if (!nombreLimpio) { ` | Decide si ejecuta la rama según ` (!nombreLimpio) `. |
| 497 | ` setError("Escribí el nombre del alimento."); ` | Invoca ` setError ` con los argumentos indicados. |
| 498 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 499 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 501 | ` if (tieneCantidadInicial && (cantidadCent === null \|\| cantidadCent <= 0)) { ` | Decide si ejecuta la rama según ` (tieneCantidadInicial && (cantidadCent === null \|\| cantidadCent <= 0)) `. |
| 502 | ` setError("Ingresá una cantidad positiva con máximo dos decimales."); ` | Invoca ` setError ` con los argumentos indicados. |
| 503 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 504 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` if (tieneCantidadInicial && (!fecha \|\| fecha > hoyBolivia())) { ` | Decide si ejecuta la rama según ` (tieneCantidadInicial && (!fecha \|\| fecha > hoyBolivia())) `. |
| 506 | ` setError("Seleccioná una fecha válida que no sea futura."); ` | Invoca ` setError ` con los argumentos indicados. |
| 507 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 508 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` variables = { ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 511 | ` nombre: nombreLimpio, ` | Especifica el valor o tipo de ` nombre ` mediante ` nombreLimpio `. |
| 512 | ` cantidadInicialKg: tieneCantidadInicial && cantidadCent !== null ` | Especifica el valor o tipo de ` cantidadInicialKg ` mediante ` tieneCantidadInicial && cantidadCent !== null `. |
| 513 | ` ? (cantidadCent / 100).toFixed(2) ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 514 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 515 | ` fecha: tieneCantidadInicial ? fecha : null, ` | Especifica el valor o tipo de ` fecha ` mediante ` tieneCantidadInicial ? fecha : null `. |
| 516 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 517 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 518 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 519 | ` if (!seleccionado) { ` | Decide si ejecuta la rama según ` (!seleccionado) `. |
| 520 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 521 | ` "Seleccioná un alimento del inventario." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 522 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 524 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 527 | ` cantidadCent === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 528 | ` cantidadCent <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 529 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 530 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 531 | ` "Ingresá una cantidad positiva con máximo dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 532 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 534 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 536 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 537 | ` !/^\d{4}-\d{2}-\d{2}$/.test(fecha) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 538 | ` fecha > hoyBolivia() ` | Invoca ` hoyBolivia ` con los argumentos indicados. |
| 539 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 540 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 541 | ` "Seleccioná una fecha válida que no sea futura." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 542 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 544 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 546 | ` if (modo === "consumo") { ` | Decide si ejecuta la rama según ` (modo === "consumo") `. |
| 547 | ` if (stockSeleccionado === null) { ` | Decide si ejecuta la rama según ` (stockSeleccionado === null) `. |
| 548 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 549 | ` "El stock no es válido. Actualizá el inventario." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 550 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 551 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 552 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` if (cantidadCent > stockSeleccionado) { ` | Decide si ejecuta la rama según ` (cantidadCent > stockSeleccionado) `. |
| 555 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 556 | `` `Stock insuficiente: ${mostrarKg(stockSeleccionado)} kg disponibles.` `` | Invoca ` mostrarKg ` con los argumentos indicados. |
| 557 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 558 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 559 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 562 | ` query = modo === "entrada" ? ENTRADA : CONSUMO; ` | Asigna o pasa ` modo === "entrada" ? ENTRADA : CONSUMO; ` al nombre ` query `. |
| 564 | ` clave = ` | Inicia el valor de ` clave `. |
| 565 | ` modo === "entrada" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 566 | ` ? "registrarEntradaAlimentoV2" ` | Continúa la expresión con ` ? "registrarEntradaAlimentoV2" `. |
| 567 | ` : "registrarConsumoAlimentoV2"; ` | Continúa la expresión con ` : "registrarConsumoAlimentoV2"; `. |
| 569 | ` variables = { ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 570 | ` alimentoId: seleccionado.id, ` | Especifica el valor o tipo de ` alimentoId ` mediante ` seleccionado.id `. |
| 571 | ` cantidadKg: (cantidadCent / 100).toFixed(2), ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` (cantidadCent / 100).toFixed(2) `. |
| 572 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 573 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 574 | ` ...(modo === "consumo" ` | Invoca ` ... ` con los argumentos indicados. |
| 575 | ` ? { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 576 | ` : {}), ` | Continúa la expresión con ` : {}), `. |
| 577 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 578 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 580 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 582 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 583 | ` const datos = await graphql< ` | Declara ` datos ` y le asigna ` await graphql< `. |
| 584 | ` Record<string, Resultado> ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 585 | ` >(query, variables); ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 587 | ` const resultado = datos[clave]; ` | Declara ` resultado ` y le asigna ` datos[clave] `. |
| 589 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 590 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 591 | ` resultado?.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 592 | ` "No se pudo guardar el registro." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 593 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` setModo(null); ` | Invoca ` setModo ` con los argumentos indicados. |
| 597 | ` if (modo === "consumo") setVista("consumos"); ` | Decide si ejecuta la rama según ` (modo === "consumo") setVista("consumos"); `. |
| 598 | ` if (modo === "entrada" \|\| tieneCantidadInicial) setVista("entradas"); ` | Decide si ejecuta la rama según ` (modo === "entrada" \|\| tieneCantidadInicial) setVista("entradas"); `. |
| 600 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 601 | ` resultado.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 602 | ` "Registro guardado correctamente." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 603 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` setRevision((v) => v + 1); ` | Invoca ` setRevision ` con los argumentos indicados. |
| 606 | ` } catch (fallo: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 607 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 608 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 609 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 610 | ` : "No se pudo guardar." ` | Continúa la expresión con ` : "No se pudo guardar." `. |
| 611 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 612 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 613 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 614 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 615 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 617 | ` async function eliminarRegistro() { ` | Declara una función con el nombre ` eliminarRegistro `. |
| 618 | ` if (!pendienteEliminar \|\| guardando) return; ` | Decide si ejecuta la rama según ` (!pendienteEliminar \|\| guardando) return; `. |
| 620 | ` const { id, tipo } = pendienteEliminar; ` | Declara ` { id, tipo } ` y le asigna ` pendienteEliminar `. |
| 621 | ` const variables = tipo === "consumo" ? { id, loteId: String(loteId) } : { id }; ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` variables `. |
| 623 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 624 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 625 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 626 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 627 | ` const { eliminar } = await graphql<{ eliminar: Resultado }>( ` | Declara ` { eliminar } ` y le asigna ` await graphql<{ eliminar: Resultado }>( `. |
| 628 | ` MUTACIONES_ELIMINACION[tipo], ` | Incluye ` MUTACIONES_ELIMINACION[tipo] ` en la lista de elementos, argumentos o campos actual. |
| 629 | ` variables ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 630 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 631 | ` if (!eliminar?.exito) { ` | Decide si ejecuta la rama según ` (!eliminar?.exito) `. |
| 632 | ` throw new Error(eliminar?.mensaje \|\| "No se pudo eliminar el registro."); ` | Interrumpe la operación con ` new Error(eliminar?.mensaje \|\| "No se pudo eliminar el registro."); `. |
| 633 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` setPendienteEliminar(null); ` | Invoca ` setPendienteEliminar ` con los argumentos indicados. |
| 635 | ` setMensaje(eliminar.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 636 | ` setRevision((v) => v + 1); ` | Invoca ` setRevision ` con los argumentos indicados. |
| 637 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 638 | ` setError(fallo instanceof Error ? fallo.message : "No se pudo eliminar el registro."); ` | Invoca ` setError ` con los argumentos indicados. |
| 639 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 640 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 641 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 642 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 644 | ` // ========================================== ` | Comentario o separador visual del código. |
| 645 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 646 | ` // ========================================== ` | Comentario o separador visual del código. |
| 648 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 649 | ` <div className="space-y-6 bg-[#f3f4f7] px-4 pb-8 pt-5 sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 650 | ` {/* RESUMEN DE ALIMENTACIÓN */} ` | Comentario que describe ` RESUMEN DE ALIMENTACIÓN `. |
| 652 | ` <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 653 | ` <div className="flex items-center justify-between gap-3 px-5 py-5"> ` | Agrupa elementos en un contenedor. |
| 654 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 655 | ` <Wheat ` | Aporta texto o contenido al elemento abierto. |
| 656 | ` className="shrink-0 text-[#1696c7]" ` | Aplica clases de estilo mediante ` "shrink-0 text-[#1696c7]" `. |
| 657 | ` size={26} ` | Configura el atributo ` size ` mediante ` {26} `. |
| 658 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 660 | ` <h2 className="text-xl font-extrabold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 661 | ` Alimentación del lote ` | Aporta texto o contenido al elemento abierto. |
| 662 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 663 | ` </div> ` | Cierra el elemento ` div `. |
| 665 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 666 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 667 | ` title="Actualizar datos" ` | Asigna o pasa ` "Actualizar datos" ` al nombre ` title `. |
| 668 | ` aria-label="Actualizar datos" ` | Proporciona un nombre accesible mediante ` "Actualizar datos" `. |
| 669 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 670 | ` onClick={actualizar} ` | Define la acción al pulsar mediante ` {actualizar} `. |
| 671 | ` className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" `. |
| 672 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` <RefreshCw ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 674 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 675 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 676 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 677 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 678 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 679 | ` </button> ` | Cierra el elemento ` button `. |
| 680 | ` </div> ` | Cierra el elemento ` div `. |
| 682 | ` <div className="grid grid-cols-3 border-t border-slate-100 text-center"> ` | Agrupa elementos en un contenedor. |
| 683 | ` <div className="border-r border-slate-200 px-2 py-4"> ` | Agrupa elementos en un contenedor. |
| 684 | ` <p className="text-lg font-extrabold text-[#159cc0]"> ` | Añade un párrafo. |
| 685 | ` {cargando ? "—" : inventario.length} ` | Aporta texto o contenido al elemento abierto. |
| 686 | ` </p> ` | Cierra el elemento ` p `. |
| 688 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 689 | ` Alimentos ` | Aporta texto o contenido al elemento abierto. |
| 690 | ` </p> ` | Cierra el elemento ` p `. |
| 691 | ` </div> ` | Cierra el elemento ` div `. |
| 693 | ` <div className="border-r border-slate-200 px-2 py-4"> ` | Agrupa elementos en un contenedor. |
| 694 | ` <p className="text-lg font-extrabold text-[#0ead95]"> ` | Añade un párrafo. |
| 695 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 696 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 697 | ` : mostrarKg(stockTotal)} ` | Invoca ` mostrarKg ` con los argumentos indicados. |
| 698 | ` </p> ` | Cierra el elemento ` p `. |
| 700 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 701 | ` Stock (kg) ` | Aporta texto o contenido al elemento abierto. |
| 702 | ` </p> ` | Cierra el elemento ` p `. |
| 703 | ` </div> ` | Cierra el elemento ` div `. |
| 705 | ` <div className="px-2 py-4"> ` | Agrupa elementos en un contenedor. |
| 706 | ` <p className="text-lg font-extrabold text-[#de9d35]"> ` | Añade un párrafo. |
| 707 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 708 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 709 | ` : mostrarKg(consumoTotal)} ` | Invoca ` mostrarKg ` con los argumentos indicados. |
| 710 | ` </p> ` | Cierra el elemento ` p `. |
| 712 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 713 | ` Consumido (kg) ` | Aporta texto o contenido al elemento abierto. |
| 714 | ` </p> ` | Cierra el elemento ` p `. |
| 715 | ` </div> ` | Cierra el elemento ` div `. |
| 716 | ` </div> ` | Cierra el elemento ` div `. |
| 717 | ` </section> ` | Cierra el elemento ` section `. |
| 719 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 721 | ` {mensaje && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 722 | ` <p ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 723 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 724 | ` className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 725 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 726 | ` {mensaje} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 727 | ` </p> ` | Cierra el elemento ` p `. |
| 728 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 730 | ` {error && !modo && !pendienteEliminar && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 731 | ` <p ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 732 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 733 | ` className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 734 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 735 | ` {error} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 736 | ` </p> ` | Cierra el elemento ` p `. |
| 737 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 739 | ` {/* EXISTENCIAS EN BODEGA */} ` | Comentario que describe ` EXISTENCIAS EN BODEGA `. |
| 741 | ` <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 742 | ` <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5"> ` | Agrupa elementos en un contenedor. |
| 743 | ` <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 744 | ` <Warehouse ` | Aporta texto o contenido al elemento abierto. |
| 745 | ` className="text-[#1598c8]" ` | Aplica clases de estilo mediante ` "text-[#1598c8]" `. |
| 746 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 747 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 749 | ` Existencias en bodega ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 750 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 752 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 753 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 754 | ` onClick={() => abrir("nuevo")} ` | Define la acción al pulsar mediante ` {() => abrir("nuevo")} `. |
| 755 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 756 | ` className="flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-50" `. |
| 757 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 758 | ` <Plus size={17} /> ` | Renderiza el componente ` Plus `. |
| 759 | ` Nuevo alimento ` | Aporta texto o contenido al elemento abierto. |
| 760 | ` </button> ` | Cierra el elemento ` button `. |
| 761 | ` </div> ` | Cierra el elemento ` div `. |
| 763 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 764 | ` <table className="w-full border-collapse text-left text-sm"> ` | Organiza datos en una tabla. |
| 765 | ` <thead> ` | Agrupa las filas de encabezado. |
| 766 | ` <tr className="bg-[#1d2d4e] text-white"> ` | Define una fila de la tabla. |
| 767 | ` <th className="px-5 py-3 font-semibold"> ` | Define una celda de encabezado. |
| 768 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 769 | ` </th> ` | Cierra el elemento ` th `. |
| 771 | ` <th className="px-5 py-3 text-right font-semibold"> ` | Define una celda de encabezado. |
| 772 | ` Disponible (kg) ` | Aporta texto o contenido al elemento abierto. |
| 773 | ` </th> ` | Cierra el elemento ` th `. |
| 774 | ` <th className="px-3 py-3"> ` | Define una celda de encabezado. |
| 775 | ` <span className="sr-only">Acciones</span> ` | Agrupa contenido dentro de una línea. |
| 776 | ` </th> ` | Cierra el elemento ` th `. |
| 777 | ` </tr> ` | Cierra el elemento ` tr `. |
| 778 | ` </thead> ` | Cierra el elemento ` thead `. |
| 780 | ` <tbody> ` | Agrupa las filas de datos. |
| 781 | ` {inventario.map((a, index) => { ` | Transforma cada elemento mediante la función indicada. |
| 782 | ` const stock = centesimasKg(a.stockKg); ` | Invoca ` centesimasKg ` con los argumentos indicados y guarda el resultado en ` stock `. |
| 784 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 785 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 786 | ` key={a.id} ` | Identifica el elemento dentro de la lista de React mediante ` {a.id} `. |
| 787 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 788 | ` index % 2 ` | Aporta texto o contenido al elemento abierto. |
| 789 | ` ? "bg-[#eef6fd]" ` | Continúa la expresión con ` ? "bg-[#eef6fd]" `. |
| 790 | ` : "bg-[#e1effb]" ` | Continúa la expresión con ` : "bg-[#e1effb]" `. |
| 791 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 792 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 793 | ` <td className="px-5 py-3 font-semibold text-slate-700"> ` | Define una celda de datos. |
| 794 | ` {a.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 795 | ` </td> ` | Cierra el elemento ` td `. |
| 797 | ` <td ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 798 | `` className={`px-5 py-3 text-right font-bold ${ `` | Aplica clases de estilo mediante `` {`px-5 py-3 text-right font-bold ${ ``. |
| 799 | ` stock === 0 ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 800 | ` ? "text-red-600" ` | Continúa la expresión con ` ? "text-red-600" `. |
| 801 | ` : "text-slate-700" ` | Continúa la expresión con ` : "text-slate-700" `. |
| 802 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 804 | ` {stock === null ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 805 | ` ? "Dato inválido" ` | Continúa la expresión con ` ? "Dato inválido" `. |
| 806 | ` : mostrarKg(stock)} ` | Invoca ` mostrarKg ` con los argumentos indicados. |
| 807 | ` </td> ` | Cierra el elemento ` td `. |
| 808 | ` <td className="px-3 py-3 text-right"> ` | Define una celda de datos. |
| 809 | ` <div className="inline-flex flex-wrap items-center justify-end gap-1"> ` | Agrupa elementos en un contenedor. |
| 810 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 811 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 812 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 813 | ` onClick={() => abrir("entrada", a.id)} ` | Define la acción al pulsar mediante ` {() => abrir("entrada", a.id)} `. |
| 814 | `` aria-label={`Añadir kilos de ${a.nombre}`} `` | Proporciona un nombre accesible mediante `` {`Añadir kilos de ${a.nombre}`} ``. |
| 815 | ` className="whitespace-nowrap rounded-lg bg-white px-2 py-2 text-xs font-bold text-sky-800 disabled:opacity-50 sm:px-3" ` | Aplica clases de estilo mediante ` "whitespace-nowrap rounded-lg bg-white px-2 py-2 text-xs font-bold text-sky-800 disabled:opacity-50 sm:px-3" `. |
| 816 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` Añadir kg ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 818 | ` </button> ` | Cierra el elemento ` button `. |
| 819 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 820 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 821 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 822 | ` onClick={() => abrir("consumo", a.id)} ` | Define la acción al pulsar mediante ` {() => abrir("consumo", a.id)} `. |
| 823 | `` aria-label={`Registrar consumo de ${a.nombre}`} `` | Proporciona un nombre accesible mediante `` {`Registrar consumo de ${a.nombre}`} ``. |
| 824 | ` className="whitespace-nowrap rounded-lg bg-[#ffff65] px-2 py-2 text-xs font-bold text-slate-900 disabled:opacity-50 sm:px-3" ` | Aplica clases de estilo mediante ` "whitespace-nowrap rounded-lg bg-[#ffff65] px-2 py-2 text-xs font-bold text-slate-900 disabled:opacity-50 sm:px-3" `. |
| 825 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 826 | ` Registrar consumo ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 827 | ` </button> ` | Cierra el elemento ` button `. |
| 828 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 829 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 830 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 831 | `` aria-label={`Eliminar alimento ${a.nombre}`} `` | Proporciona un nombre accesible mediante `` {`Eliminar alimento ${a.nombre}`} ``. |
| 832 | ` title="Eliminar alimento" ` | Asigna o pasa ` "Eliminar alimento" ` al nombre ` title `. |
| 833 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 834 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 835 | ` setPendienteEliminar({ tipo: "alimento", id: a.id, nombre: a.nombre }); ` | Invoca ` setPendienteEliminar ` con los argumentos indicados. |
| 836 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` className="rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50" `. |
| 838 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 839 | ` <Trash2 size={17} /> ` | Renderiza el componente ` Trash2 `. |
| 840 | ` </button> ` | Cierra el elemento ` button `. |
| 841 | ` </div> ` | Cierra el elemento ` div `. |
| 842 | ` </td> ` | Cierra el elemento ` td `. |
| 843 | ` </tr> ` | Cierra el elemento ` tr `. |
| 844 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 845 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 847 | ` {!cargando && ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 848 | ` inventario.length === 0 && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 849 | ` <tr> ` | Define una fila de la tabla. |
| 850 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 851 | ` colSpan={3} ` | Configura el atributo ` colSpan ` mediante ` {3} `. |
| 852 | ` className="px-5 py-10 text-center text-slate-400" ` | Aplica clases de estilo mediante ` "px-5 py-10 text-center text-slate-400" `. |
| 853 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 854 | ` Sin alimentos registrados ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 855 | ` </td> ` | Cierra el elemento ` td `. |
| 856 | ` </tr> ` | Cierra el elemento ` tr `. |
| 857 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 859 | ` {cargando && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 860 | ` <tr> ` | Define una fila de la tabla. |
| 861 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 862 | ` colSpan={3} ` | Configura el atributo ` colSpan ` mediante ` {3} `. |
| 863 | ` className="px-5 py-7 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-5 py-7 text-center text-slate-500" `. |
| 864 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 865 | ` Consultando existencias... ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 866 | ` </td> ` | Cierra el elemento ` td `. |
| 867 | ` </tr> ` | Cierra el elemento ` tr `. |
| 868 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 869 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 870 | ` </table> ` | Cierra el elemento ` table `. |
| 871 | ` </div> ` | Cierra el elemento ` div `. |
| 872 | ` </section> ` | Cierra el elemento ` section `. |
| 874 | ` {/* HISTORIALES */} ` | Comentario que describe ` HISTORIALES `. |
| 876 | ` <section> ` | Abre el elemento ` section `. |
| 877 | ` <div className="mb-4 flex items-center gap-2 overflow-x-auto border-b border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 878 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 879 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 880 | ` onClick={() => setVista("consumos")} ` | Define la acción al pulsar mediante ` {() => setVista("consumos")} `. |
| 881 | `` className={`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${ `` | Aplica clases de estilo mediante `` {`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${ ``. |
| 882 | ` vista === "consumos" ` | Aporta texto o contenido al elemento abierto. |
| 883 | ` ? "border-[#1598ce] text-[#1598ce]" ` | Continúa la expresión con ` ? "border-[#1598ce] text-[#1598ce]" `. |
| 884 | ` : "border-transparent text-slate-400" ` | Continúa la expresión con ` : "border-transparent text-slate-400" `. |
| 885 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 886 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 887 | ` Consumos del lote ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 888 | ` </button> ` | Cierra el elemento ` button `. |
| 890 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 891 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 892 | ` onClick={() => setVista("entradas")} ` | Define la acción al pulsar mediante ` {() => setVista("entradas")} `. |
| 893 | `` className={`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${ `` | Aplica clases de estilo mediante `` {`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${ ``. |
| 894 | ` vista === "entradas" ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 895 | ` ? "border-[#1598ce] text-[#1598ce]" ` | Continúa la expresión con ` ? "border-[#1598ce] text-[#1598ce]" `. |
| 896 | ` : "border-transparent text-slate-400" ` | Continúa la expresión con ` : "border-transparent text-slate-400" `. |
| 897 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 898 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 899 | ` Entradas a bodega ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 900 | ` </button> ` | Cierra el elemento ` button `. |
| 901 | ` </div> ` | Cierra el elemento ` div `. |
| 903 | ` <div className="mb-4 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 904 | ` <h2 className="text-xl font-bold text-slate-900 sm:text-2xl"> ` | Muestra el encabezado de una sección. |
| 905 | ` {vista === "consumos" ` | Aporta texto o contenido al elemento abierto. |
| 906 | ` ? "Historial de consumo" ` | Continúa la expresión con ` ? "Historial de consumo" `. |
| 907 | ` : "Historial de entradas"} ` | Continúa la expresión con ` : "Historial de entradas"} `. |
| 908 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 910 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 911 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 912 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 913 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 914 | ` abrir( ` | Invoca ` abrir ` con los argumentos indicados. |
| 915 | ` vista === "consumos" ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 916 | ` ? "consumo" ` | Continúa la expresión con ` ? "consumo" `. |
| 917 | ` : "entrada" ` | Continúa la expresión con ` : "entrada" `. |
| 918 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 919 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 920 | ` className="flex min-h-14 items-center gap-2 rounded-[18px] bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950 shadow-md disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex min-h-14 items-center gap-2 rounded-[18px] bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950 shadow-md disabled:opacity-50" `. |
| 921 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` <Plus size={25} /> ` | Renderiza el componente ` Plus `. |
| 923 | ` {vista === "consumos" ? "Registrar consumo" : "Registrar entrada"} ` | Aporta texto o contenido al elemento abierto. |
| 924 | ` </button> ` | Cierra el elemento ` button `. |
| 925 | ` </div> ` | Cierra el elemento ` div `. |
| 927 | ` {/* BÚSQUEDA */} ` | Comentario que describe ` BÚSQUEDA `. |
| 929 | ` <div className="mb-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3"> ` | Agrupa elementos en un contenedor. |
| 930 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 931 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 932 | ` className="shrink-0 text-slate-400" ` | Aplica clases de estilo mediante ` "shrink-0 text-slate-400" `. |
| 933 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 935 | ` <input ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 936 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 937 | ` value={buscar} ` | Establece el valor mostrado o seleccionado mediante ` {buscar} `. |
| 938 | ` onChange={(e) => setBuscar(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBuscar(e.target.value)} `. |
| 939 | ` placeholder="Buscar alimento u observación..." ` | Asigna o pasa ` "Buscar alimento u observación..." ` al nombre ` placeholder `. |
| 940 | ` className="w-full min-w-0 bg-transparent text-sm outline-none" ` | Aplica clases de estilo mediante ` "w-full min-w-0 bg-transparent text-sm outline-none" `. |
| 941 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 942 | ` </div> ` | Cierra el elemento ` div `. |
| 944 | ` {/* FILTROS */} ` | Comentario que describe ` FILTROS `. |
| 946 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 947 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 948 | ` onClick={() => setFiltros((f) => !f)} ` | Define la acción al pulsar mediante ` {() => setFiltros((f) => !f)} `. |
| 949 | ` aria-expanded={filtros} ` | Configura el atributo ` aria-expanded ` mediante ` {filtros} `. |
| 950 | ` className="mb-4 flex items-center gap-2 text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "mb-4 flex items-center gap-2 text-sm text-slate-500" `. |
| 951 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 952 | ` <Filter size={17} /> ` | Renderiza el componente ` Filter `. |
| 953 | ` Filtrar por fecha ` | Aporta texto o contenido al elemento abierto. |
| 954 | ` </button> ` | Cierra el elemento ` button `. |
| 956 | ` {filtros && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 957 | ` <div className="mb-4 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 958 | ` <label className="flex min-w-0 flex-col gap-2 text-xs font-semibold text-slate-600"> ` | Etiqueta un campo. |
| 959 | ` Desde ` | Aporta texto o contenido al elemento abierto. |
| 961 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 962 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 963 | ` value={desde} ` | Establece el valor mostrado o seleccionado mediante ` {desde} `. |
| 964 | ` max={hasta \|\| hoyBolivia()} ` | Configura el atributo ` max ` mediante ` {hasta \|\| hoyBolivia()} `. |
| 965 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 966 | ` setDesde(e.target.value) ` | Invoca ` setDesde ` con los argumentos indicados. |
| 967 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 968 | ` className="w-full min-w-0 rounded-lg border border-slate-200 p-2" ` | Aplica clases de estilo mediante ` "w-full min-w-0 rounded-lg border border-slate-200 p-2" `. |
| 969 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` </label> ` | Cierra el elemento ` label `. |
| 972 | ` <label className="flex min-w-0 flex-col gap-2 text-xs font-semibold text-slate-600"> ` | Etiqueta un campo. |
| 973 | ` Hasta ` | Aporta texto o contenido al elemento abierto. |
| 975 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 976 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 977 | ` value={hasta} ` | Establece el valor mostrado o seleccionado mediante ` {hasta} `. |
| 978 | ` min={desde \|\| undefined} ` | Configura el atributo ` min ` mediante ` {desde \|\| undefined} `. |
| 979 | ` max={hoyBolivia()} ` | Configura el atributo ` max ` mediante ` {hoyBolivia()} `. |
| 980 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 981 | ` setHasta(e.target.value) ` | Invoca ` setHasta ` con los argumentos indicados. |
| 982 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 983 | ` className="w-full min-w-0 rounded-lg border border-slate-200 p-2" ` | Aplica clases de estilo mediante ` "w-full min-w-0 rounded-lg border border-slate-200 p-2" `. |
| 984 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 985 | ` </label> ` | Cierra el elemento ` label `. |
| 987 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 988 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 989 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 990 | ` setDesde(""); ` | Invoca ` setDesde ` con los argumentos indicados. |
| 991 | ` setHasta(""); ` | Invoca ` setHasta ` con los argumentos indicados. |
| 992 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 993 | ` className="col-span-2 text-right text-xs font-bold text-sky-700" ` | Aplica clases de estilo mediante ` "col-span-2 text-right text-xs font-bold text-sky-700" `. |
| 994 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 995 | ` Limpiar fechas ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 996 | ` </button> ` | Cierra el elemento ` button `. |
| 997 | ` </div> ` | Cierra el elemento ` div `. |
| 998 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` {/* LISTADO */} ` | Comentario que describe ` LISTADO `. |
| 1002 | ` {cargando ? ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1003 | ` <p className="py-16 text-center text-slate-500"> ` | Añade un párrafo. |
| 1004 | ` Cargando registros... ` | Aporta texto o contenido al elemento abierto. |
| 1005 | ` </p> ` | Cierra el elemento ` p `. |
| 1006 | ` ) : filtrados.length === 0 ? ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1007 | ` <div className="flex min-h-[245px] flex-col items-center justify-center gap-3 text-center text-[#a0a5aa]"> ` | Agrupa elementos en un contenedor. |
| 1008 | ` <ClipboardList ` | Aporta texto o contenido al elemento abierto. |
| 1009 | ` size={51} ` | Configura el atributo ` size ` mediante ` {51} `. |
| 1010 | ` strokeWidth={1.6} ` | Configura el atributo ` strokeWidth ` mediante ` {1.6} `. |
| 1011 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1013 | ` <p className="text-lg"> ` | Añade un párrafo. |
| 1014 | ` {buscar \|\| desde \|\| hasta ` | Aporta texto o contenido al elemento abierto. |
| 1015 | ` ? "No hay resultados para estos filtros" ` | Continúa la expresión con ` ? "No hay resultados para estos filtros" `. |
| 1016 | ` : vista === "consumos" ` | Continúa la expresión con ` : vista === "consumos" `. |
| 1017 | ` ? "Sin registros de consumo" ` | Continúa la expresión con ` ? "Sin registros de consumo" `. |
| 1018 | ` : "Sin entradas registradas"} ` | Continúa la expresión con ` : "Sin entradas registradas"} `. |
| 1019 | ` </p> ` | Cierra el elemento ` p `. |
| 1020 | ` </div> ` | Cierra el elemento ` div `. |
| 1021 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1022 | ` <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 1023 | ` <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"> ` | Agrupa elementos en un contenedor. |
| 1024 | ` <span className="text-sm font-semibold text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 1025 | ` {filtrados.length} registros ` | Aporta texto o contenido al elemento abierto. |
| 1026 | ` </span> ` | Cierra el elemento ` span `. |
| 1028 | ` <span className="text-xs text-slate-400"> ` | Agrupa contenido dentro de una línea. |
| 1029 | ` <CalendarDays size={16} /> ` | Renderiza el componente ` CalendarDays `. |
| 1030 | ` </span> ` | Cierra el elemento ` span `. |
| 1031 | ` </div> ` | Cierra el elemento ` div `. |
| 1033 | ` {filtrados.map((r) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1034 | ` <article ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1035 | ` key={r.id} ` | Identifica el elemento dentro de la lista de React mediante ` {r.id} `. |
| 1036 | ` className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 last:border-0" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 border-b border-slate-100 px-5 py-4 last:border-0" `. |
| 1037 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` <div ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1039 | `` className={`rounded-xl p-3 ${ `` | Aplica clases de estilo mediante `` {`rounded-xl p-3 ${ ``. |
| 1040 | ` vista === "consumos" ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1041 | ` ? "bg-amber-50 text-amber-600" ` | Continúa la expresión con ` ? "bg-amber-50 text-amber-600" `. |
| 1042 | ` : "bg-emerald-50 text-emerald-600" ` | Continúa la expresión con ` : "bg-emerald-50 text-emerald-600" `. |
| 1043 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1044 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1045 | ` {vista === "consumos" ? ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1046 | ` <ArrowDownCircle size={22} /> ` | Renderiza el componente ` ArrowDownCircle `. |
| 1047 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1048 | ` <PackagePlus size={22} /> ` | Renderiza el componente ` PackagePlus `. |
| 1049 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1050 | ` </div> ` | Cierra el elemento ` div `. |
| 1052 | ` <div className="min-w-0 flex-1"> ` | Agrupa elementos en un contenedor. |
| 1053 | ` <p className="font-bold text-slate-900"> ` | Añade un párrafo. |
| 1054 | ` {r.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1055 | ` </p> ` | Cierra el elemento ` p `. |
| 1057 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1058 | ` {r.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1059 | ` </p> ` | Cierra el elemento ` p `. |
| 1061 | ` {r.observacion && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1062 | ` <p className="mt-2 break-words text-xs text-slate-500"> ` | Añade un párrafo. |
| 1063 | ` {r.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 1064 | ` </p> ` | Cierra el elemento ` p `. |
| 1065 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1066 | ` </div> ` | Cierra el elemento ` div `. |
| 1068 | ` <strong className="whitespace-nowrap text-sm text-slate-800"> ` | Abre el elemento ` strong `. |
| 1069 | ` {vista === "consumos" ? "−" : "+"} ` | Aporta texto o contenido al elemento abierto. |
| 1070 | ` {r.cantidadKg} kg ` | Aporta texto o contenido al elemento abierto. |
| 1071 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1072 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1073 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1074 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1075 | `` aria-label={`Eliminar ${vista === "consumos" ? "consumo" : "entrada"} de ${r.alimentoNombre} del ${r.fecha}`} `` | Proporciona un nombre accesible mediante `` {`Eliminar ${vista === "consumos" ? "consumo" : "entrada"} de ${r.alimentoNombre} del ${r.fecha}`} ``. |
| 1076 | ` title="Eliminar registro" ` | Asigna o pasa ` "Eliminar registro" ` al nombre ` title `. |
| 1077 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1078 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1079 | ` setPendienteEliminar({ ` | Invoca ` setPendienteEliminar ` con los argumentos indicados. |
| 1080 | ` tipo: vista === "consumos" ? "consumo" : "entrada", ` | Especifica el valor o tipo de ` tipo ` mediante ` vista === "consumos" ? "consumo" : "entrada" `. |
| 1081 | ` id: r.id, ` | Especifica el valor o tipo de ` id ` mediante ` r.id `. |
| 1082 | ` nombre: r.alimentoNombre, ` | Especifica el valor o tipo de ` nombre ` mediante ` r.alimentoNombre `. |
| 1083 | `` detalle: `${r.cantidadKg} kg · ${r.fecha}`, `` | Especifica el valor o tipo de ` detalle ` mediante `` `${r.cantidadKg} kg · ${r.fecha}` ``. |
| 1084 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1085 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1086 | ` className="rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50" `. |
| 1087 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1088 | ` <Trash2 size={18} /> ` | Renderiza el componente ` Trash2 `. |
| 1089 | ` </button> ` | Cierra el elemento ` button `. |
| 1090 | ` </article> ` | Cierra el elemento ` article `. |
| 1091 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1092 | ` </div> ` | Cierra el elemento ` div `. |
| 1093 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1094 | ` </section> ` | Cierra el elemento ` section `. |
| 1096 | ` {pendienteEliminar && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1097 | ` <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4"> ` | Agrupa elementos en un contenedor. |
| 1098 | ` <section ` | Aporta texto o contenido al elemento abierto. |
| 1099 | ` role="dialog" ` | Configura el atributo ` role ` mediante ` "dialog" `. |
| 1100 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1101 | ` aria-labelledby="alimentacion-eliminar-titulo" ` | Configura el atributo ` aria-labelledby ` mediante ` "alimentacion-eliminar-titulo" `. |
| 1102 | ` className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl" ` | Aplica clases de estilo mediante ` "w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl" `. |
| 1103 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1104 | ` <h2 id="alimentacion-eliminar-titulo" className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 1105 | ` Eliminar {pendienteEliminar.tipo} ` | Aporta texto o contenido al elemento abierto. |
| 1106 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1107 | ` <p className="mt-2 text-sm text-slate-700"> ` | Añade un párrafo. |
| 1108 | ` {pendienteEliminar.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 1109 | `` {pendienteEliminar.detalle && ` · ${pendienteEliminar.detalle}`} `` | Aporta texto o contenido al elemento abierto. |
| 1110 | ` </p> ` | Cierra el elemento ` p `. |
| 1111 | ` {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1112 | ` <div className="mt-5 flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 1113 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1114 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1115 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1116 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1117 | ` setPendienteEliminar(null); ` | Invoca ` setPendienteEliminar ` con los argumentos indicados. |
| 1118 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1119 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1120 | ` className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold" ` | Aplica clases de estilo mediante ` "rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold" `. |
| 1121 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1122 | ` Cancelar ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1123 | ` </button> ` | Cierra el elemento ` button `. |
| 1124 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1125 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1126 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1127 | ` onClick={() => void eliminarRegistro()} ` | Define la acción al pulsar mediante ` {() => void eliminarRegistro()} `. |
| 1128 | ` className="rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50" `. |
| 1129 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` {guardando ? "Eliminando..." : "Eliminar"} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1131 | ` </button> ` | Cierra el elemento ` button `. |
| 1132 | ` </div> ` | Cierra el elemento ` div `. |
| 1133 | ` </section> ` | Cierra el elemento ` section `. |
| 1134 | ` </div> ` | Cierra el elemento ` div `. |
| 1135 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1137 | ` {/* FORMULARIO MODAL INFERIOR */} ` | Comentario que describe ` FORMULARIO MODAL INFERIOR `. |
| 1139 | ` {modo && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1140 | ` <div ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1141 | ` className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 sm:items-center" ` | Aplica clases de estilo mediante ` "fixed inset-0 z-[60] flex items-end justify-center bg-black/55 sm:items-center" `. |
| 1142 | ` onMouseDown={(e) => { ` | Asigna o pasa ` {(e) => { ` al nombre ` onMouseDown `. |
| 1143 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1144 | ` e.target === e.currentTarget && ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1145 | ` !guardando ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1146 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1147 | ` setModo(null); ` | Invoca ` setModo ` con los argumentos indicados. |
| 1148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1149 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1150 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1151 | ` <section ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1152 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1153 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1154 | ` aria-labelledby="alimentacion-form-title" ` | Configura el atributo ` aria-labelledby ` mediante ` "alimentacion-form-title" `. |
| 1155 | ` className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[30px] bg-white p-5 shadow-2xl sm:rounded-[26px] sm:p-7" ` | Aplica clases de estilo mediante ` "max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[30px] bg-white p-5 shadow-2xl sm:rounded-[26px] sm:p-7" `. |
| 1156 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1157 | ` <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 1159 | ` <div className="mb-5 flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1160 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 1161 | ` id="alimentacion-form-title" ` | Configura el atributo ` id ` mediante ` "alimentacion-form-title" `. |
| 1162 | ` className="text-xl font-extrabold text-slate-900" ` | Aplica clases de estilo mediante ` "text-xl font-extrabold text-slate-900" `. |
| 1163 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1164 | ` {modo === "nuevo" ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1165 | ` ? "Nuevo alimento" ` | Continúa la expresión con ` ? "Nuevo alimento" `. |
| 1166 | ` : modo === "entrada" ` | Continúa la expresión con ` : modo === "entrada" `. |
| 1167 | ` ? "Registrar entrada a bodega" ` | Continúa la expresión con ` ? "Registrar entrada a bodega" `. |
| 1168 | ` : "Registrar consumo del lote"} ` | Continúa la expresión con ` : "Registrar consumo del lote"} `. |
| 1169 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1171 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1172 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1173 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1174 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1175 | ` onClick={() => setModo(null)} ` | Define la acción al pulsar mediante ` {() => setModo(null)} `. |
| 1176 | ` className="rounded-full p-2 text-slate-500 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-full p-2 text-slate-500 disabled:opacity-50" `. |
| 1177 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1178 | ` <X size={23} /> ` | Renderiza el componente ` X `. |
| 1179 | ` </button> ` | Cierra el elemento ` button `. |
| 1180 | ` </div> ` | Cierra el elemento ` div `. |
| 1182 | ` <form ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1183 | ` onSubmit={(e) => void guardar(e)} ` | Define la acción al enviar el formulario mediante ` {(e) => void guardar(e)} `. |
| 1184 | ` className="space-y-4" ` | Aplica clases de estilo mediante ` "space-y-4" `. |
| 1185 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1186 | ` {modo === "nuevo" ? ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1187 | ` <label className="block space-y-2 text-sm font-semibold text-slate-700"> ` | Etiqueta un campo. |
| 1188 | ` Nombre del alimento ` | Aporta texto o contenido al elemento abierto. |
| 1190 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1191 | ` autoFocus ` | Aporta texto o contenido al elemento abierto. |
| 1192 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1193 | ` maxLength={120} ` | Configura el atributo ` maxLength ` mediante ` {120} `. |
| 1194 | ` value={nombre} ` | Establece el valor mostrado o seleccionado mediante ` {nombre} `. |
| 1195 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1196 | ` setNombre(e.target.value) ` | Invoca ` setNombre ` con los argumentos indicados. |
| 1197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1198 | ` placeholder="Ejemplo: Heno de alfalfa" ` | Configura el atributo ` placeholder ` mediante ` "Ejemplo: Heno de alfalfa" `. |
| 1199 | ` className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-sky-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-sky-500" `. |
| 1200 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1201 | ` </label> ` | Cierra el elemento ` label `. |
| 1202 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1203 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1204 | ` <label className="block space-y-2 text-sm font-semibold text-slate-700"> ` | Etiqueta un campo. |
| 1205 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 1207 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 1208 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1209 | ` value={alimentoId} ` | Establece el valor mostrado o seleccionado mediante ` {alimentoId} `. |
| 1210 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1211 | ` setAlimentoId(e.target.value) ` | Invoca ` setAlimentoId ` con los argumentos indicados. |
| 1212 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1213 | ` className="w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 p-3" `. |
| 1214 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1215 | ` <option value=""> ` | Define una opción seleccionable. |
| 1216 | ` Seleccionar alimento ` | Aporta texto o contenido al elemento abierto. |
| 1217 | ` </option> ` | Cierra el elemento ` option `. |
| 1219 | ` {inventario.map((a) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1220 | ` <option ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1221 | ` key={a.id} ` | Identifica el elemento dentro de la lista de React mediante ` {a.id} `. |
| 1222 | ` value={a.id} ` | Establece el valor mostrado o seleccionado mediante ` {a.id} `. |
| 1223 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1224 | ` {a.nombre} — {a.stockKg} kg ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1225 | ` </option> ` | Cierra el elemento ` option `. |
| 1226 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1227 | ` </select> ` | Cierra el elemento ` select `. |
| 1228 | ` </label> ` | Cierra el elemento ` label `. |
| 1230 | ` {modo === "consumo" && ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1231 | ` seleccionado && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1232 | ` <p ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1233 | `` className={`rounded-xl p-3 text-sm ${ `` | Aplica clases de estilo mediante `` {`rounded-xl p-3 text-sm ${ ``. |
| 1234 | ` consumoExcesivo ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1235 | ` ? "bg-red-50 text-red-700" ` | Continúa la expresión con ` ? "bg-red-50 text-red-700" `. |
| 1236 | ` : "bg-emerald-50 text-emerald-700" ` | Continúa la expresión con ` : "bg-emerald-50 text-emerald-700" `. |
| 1237 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1238 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1239 | ` Disponible:{" "} ` | Especifica el valor o tipo de ` Disponible ` mediante ` {" "} `. |
| 1240 | ` {stockSeleccionado === null ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1241 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 1242 | ` : mostrarKg( ` | Invoca ` mostrarKg ` con los argumentos indicados. |
| 1243 | ` stockSeleccionado ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1244 | ` )}{" "} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1245 | ` kg ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1247 | ` {consumoExcesivo ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1248 | ` ? " — cantidad superior al stock" ` | Continúa la expresión con ` ? " — cantidad superior al stock" `. |
| 1249 | ` : ""} ` | Continúa la expresión con ` : ""} `. |
| 1250 | ` </p> ` | Cierra el elemento ` p `. |
| 1251 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1253 | ` {modo === "consumo" && seleccionado && ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1254 | ` (stockSeleccionado === 0 \|\| consumoExcesivo) && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1255 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1256 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1257 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1258 | ` onClick={() => abrir("entrada", seleccionado.id)} ` | Define la acción al pulsar mediante ` {() => abrir("entrada", seleccionado.id)} `. |
| 1259 | ` className="text-sm font-bold text-sky-800 underline" ` | Aplica clases de estilo mediante ` "text-sm font-bold text-sky-800 underline" `. |
| 1260 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1261 | ` Registrar entrada para {seleccionado.nombre} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1262 | ` </button> ` | Cierra el elemento ` button `. |
| 1263 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1264 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1265 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1267 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1268 | ` <label className="block min-w-0 space-y-2 text-sm font-semibold text-slate-700"> ` | Etiqueta un campo. |
| 1269 | ` {modo === "nuevo" ? "Kilos iniciales (opcional)" : "Cantidad (kg)"} ` | Aporta texto o contenido al elemento abierto. |
| 1270 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1271 | ` required={modo !== "nuevo"} ` | Configura el atributo ` required ` mediante ` {modo !== "nuevo"} `. |
| 1272 | ` type="text" ` | Configura el atributo ` type ` mediante ` "text" `. |
| 1273 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 1274 | ` placeholder="Ej. 25,50" ` | Configura el atributo ` placeholder ` mediante ` "Ej. 25,50" `. |
| 1275 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 1276 | ` onChange={(e) => setCantidad(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCantidad(e.target.value)} `. |
| 1277 | ` className="w-full min-w-0 rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "w-full min-w-0 rounded-xl border border-slate-200 p-3" `. |
| 1278 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1279 | ` </label> ` | Cierra el elemento ` label `. |
| 1280 | ` {(modo !== "nuevo" \|\| tieneCantidadInicial) && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1281 | ` <label className="block min-w-0 space-y-2 text-sm font-semibold text-slate-700"> ` | Etiqueta un campo. |
| 1282 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1283 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1284 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1285 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 1286 | ` max={hoyBolivia()} ` | Configura el atributo ` max ` mediante ` {hoyBolivia()} `. |
| 1287 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1288 | ` onChange={(e) => setFecha(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFecha(e.target.value)} `. |
| 1289 | ` className="w-full min-w-0 rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "w-full min-w-0 rounded-xl border border-slate-200 p-3" `. |
| 1290 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1291 | ` </label> ` | Cierra el elemento ` label `. |
| 1292 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1293 | ` </div> ` | Cierra el elemento ` div `. |
| 1295 | ` {(modo !== "nuevo" \|\| tieneCantidadInicial) && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1296 | ` <label className="block space-y-2 text-sm font-semibold text-slate-700"> ` | Etiqueta un campo. |
| 1297 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 1298 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1299 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 1300 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1301 | ` onChange={(e) => setObservacion(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setObservacion(e.target.value)} `. |
| 1302 | ` placeholder="Opcional" ` | Configura el atributo ` placeholder ` mediante ` "Opcional" `. |
| 1303 | ` className="w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 p-3" `. |
| 1304 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1305 | ` </label> ` | Cierra el elemento ` label `. |
| 1306 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1308 | ` {error && ( ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1309 | ` <p ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1310 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1311 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1312 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1313 | ` {error} ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1314 | ` </p> ` | Cierra el elemento ` p `. |
| 1315 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1317 | ` <div className="flex gap-3 pt-2"> ` | Agrupa elementos en un contenedor. |
| 1318 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1319 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1320 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1321 | ` onClick={() => setModo(null)} ` | Define la acción al pulsar mediante ` {() => setModo(null)} `. |
| 1322 | ` className="flex-1 rounded-2xl bg-slate-100 px-4 py-3 font-bold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex-1 rounded-2xl bg-slate-100 px-4 py-3 font-bold text-slate-700 disabled:opacity-50" `. |
| 1323 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1324 | ` Cancelar ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1325 | ` </button> ` | Cierra el elemento ` button `. |
| 1327 | ` <button ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1328 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1329 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1330 | ` guardando \|\| ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1331 | ` cargando \|\| ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1332 | ` consumoExcesivo ` | Completa la declaración o expresión en ` eliminarRegistro ` con el fragmento indicado. |
| 1333 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1334 | ` className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-3 font-extrabold text-slate-900 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-3 font-extrabold text-slate-900 disabled:opacity-50" `. |
| 1335 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1336 | ` <Plus size={19} /> ` | Renderiza el componente ` Plus `. |
| 1338 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 1339 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1340 | ` : "Guardar"} ` | Continúa la expresión con ` : "Guardar"} `. |
| 1341 | ` </button> ` | Cierra el elemento ` button `. |
| 1342 | ` </div> ` | Cierra el elemento ` div `. |
| 1343 | ` </form> ` | Cierra el elemento ` form `. |
| 1344 | ` </section> ` | Cierra el elemento ` section `. |
| 1345 | ` </div> ` | Cierra el elemento ` div `. |
| 1346 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1347 | ` </div> ` | Cierra el elemento ` div `. |
| 1348 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
