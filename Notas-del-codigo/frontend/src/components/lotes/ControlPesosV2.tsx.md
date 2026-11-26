# frontend/src/components/lotes/ControlPesosV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ControlPesosV2.tsx)

1.096 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 9 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 10 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ChevronDown, ` | Incluye ` ChevronDown ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ChevronUp, ` | Incluye ` ChevronUp ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` FileSpreadsheet, ` | Incluye ` FileSpreadsheet ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Printer, ` | Incluye ` Printer ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` Scale, ` | Incluye ` Scale ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` Weight, ` | Incluye ` Weight ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 24 | ` import { agregarNavegacionImpresion } from "./navegacionImpresion"; ` | Importa los símbolos indicados desde ` ./navegacionImpresion `. |
| 26 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 27 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 28 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` type Metodo = "promedio" \| "individual"; ` | Declara un tipo con el nombre ` Metodo `. |
| 32 | ` type Bovino = { ` | Declara un tipo con el nombre ` Bovino `. |
| 33 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 34 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 35 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 36 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` type PesajeIndividual = { ` | Declara un tipo con el nombre ` PesajeIndividual `. |
| 39 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 40 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 41 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 42 | ` ganadoNombre: string; ` | Especifica el valor o tipo de ` ganadoNombre ` mediante ` string `. |
| 43 | ` peso: string; ` | Especifica el valor o tipo de ` peso ` mediante ` string `. |
| 44 | ` fechaPesaje: string; ` | Especifica el valor o tipo de ` fechaPesaje ` mediante ` string `. |
| 45 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 46 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` type PesajeGrupal = { ` | Declara un tipo con el nombre ` PesajeGrupal `. |
| 49 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 50 | ` cantidadBovinos: number; ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` number `. |
| 51 | ` pesoPromedioKg: string; ` | Especifica el valor o tipo de ` pesoPromedioKg ` mediante ` string `. |
| 52 | ` fechaPesaje: string; ` | Especifica el valor o tipo de ` fechaPesaje ` mediante ` string `. |
| 53 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 54 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` type ResultadoConsulta = { ` | Declara un tipo con el nombre ` ResultadoConsulta `. |
| 57 | ` animalesLotePesosV2: Bovino[]; ` | Especifica el valor o tipo de ` animalesLotePesosV2 ` mediante ` Bovino[] `. |
| 58 | ` pesajesLoteV2: PesajeIndividual[]; ` | Especifica el valor o tipo de ` pesajesLoteV2 ` mediante ` PesajeIndividual[] `. |
| 59 | ` pesajesGrupalesLoteV2: PesajeGrupal[]; ` | Especifica el valor o tipo de ` pesajesGrupalesLoteV2 ` mediante ` PesajeGrupal[] `. |
| 60 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` type ResultadoGuardar = { ` | Declara un tipo con el nombre ` ResultadoGuardar `. |
| 63 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 64 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 65 | ` pesajeId?: string \| null; ` | Define la propiedad opcional ` pesajeId ` mediante ` string \| null `. |
| 66 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` type Respuesta<T> = { ` | Declara un tipo con el nombre ` Respuesta `. |
| 69 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 70 | ` errors?: { ` | Define la propiedad opcional ` errors ` mediante ` { `. |
| 71 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 72 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 77 | ` // ============================================ ` | Comentario o separador visual del código. |
| 78 | ` // CONSULTAR PESAJE INDIVIDUAL Y GRUPAL ` | Comentario que describe ` CONSULTAR PESAJE INDIVIDUAL Y GRUPAL `. |
| 79 | ` // ============================================ ` | Comentario o separador visual del código. |
| 81 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 82 | ` query PesosLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` PesosLote `. |
| 83 | ` animalesLotePesosV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` animalesLotePesosV2 ` y abre su selección de campos internos. |
| 84 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 85 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 86 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` pesajesLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` pesajesLoteV2 ` y abre su selección de campos internos. |
| 90 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 91 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 92 | ` ganadoCodigo ` | Solicita los campos GraphQL ` ganadoCodigo ` para esta respuesta. |
| 93 | ` ganadoNombre ` | Solicita los campos GraphQL ` ganadoNombre ` para esta respuesta. |
| 94 | ` peso ` | Solicita los campos GraphQL ` peso ` para esta respuesta. |
| 95 | ` fechaPesaje ` | Solicita los campos GraphQL ` fechaPesaje ` para esta respuesta. |
| 96 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` pesajesGrupalesLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` pesajesGrupalesLoteV2 ` y abre su selección de campos internos. |
| 100 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 101 | ` cantidadBovinos ` | Solicita los campos GraphQL ` cantidadBovinos ` para esta respuesta. |
| 102 | ` pesoPromedioKg ` | Solicita los campos GraphQL ` pesoPromedioKg ` para esta respuesta. |
| 103 | ` fechaPesaje ` | Solicita los campos GraphQL ` fechaPesaje ` para esta respuesta. |
| 104 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` // ============================================ ` | Comentario o separador visual del código. |
| 110 | ` // REGISTRO INDIVIDUAL EXISTENTE ` | Comentario que describe ` REGISTRO INDIVIDUAL EXISTENTE `. |
| 111 | ` // ============================================ ` | Comentario o separador visual del código. |
| 113 | `` const GUARDAR_INDIVIDUAL = ` `` | Declara ` GUARDAR_INDIVIDUAL ` y le asigna `` ` ``. |
| 114 | ` mutation RegistrarPesoIndividual( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarPesoIndividual `. |
| 115 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 116 | ` $ganadoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $ganadoId: ID! `. |
| 117 | ` $peso: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $peso: String! `. |
| 118 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 119 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 120 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` registrarPesajeV2( ` | Invoca ` registrarPesajeV2 ` con los argumentos indicados. |
| 122 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 123 | ` ganadoId: $ganadoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ganadoId: $ganadoId `. |
| 124 | ` peso: $peso ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` peso: $peso `. |
| 125 | ` fechaPesaje: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaPesaje: $fecha `. |
| 126 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 127 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 129 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 130 | ` pesajeId ` | Solicita los campos GraphQL ` pesajeId ` para esta respuesta. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 133 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` // ============================================ ` | Comentario o separador visual del código. |
| 136 | ` // REGISTRO GRUPAL ` | Comentario que describe ` REGISTRO GRUPAL `. |
| 137 | ` // ============================================ ` | Comentario o separador visual del código. |
| 139 | `` const GUARDAR_GRUPAL = ` `` | Declara ` GUARDAR_GRUPAL ` y le asigna `` ` ``. |
| 140 | ` mutation RegistrarPesoGrupal( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarPesoGrupal `. |
| 141 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 142 | ` $cantidad: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidad: Int! `. |
| 143 | ` $peso: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $peso: String! `. |
| 144 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 145 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 146 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` registrarPesajeGrupalLoteV2( ` | Invoca ` registrarPesajeGrupalLoteV2 ` con los argumentos indicados. |
| 148 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 149 | ` cantidadBovinos: $cantidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadBovinos: $cantidad `. |
| 150 | ` pesoPromedioKg: $peso ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` pesoPromedioKg: $peso `. |
| 151 | ` fechaPesaje: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaPesaje: $fecha `. |
| 152 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 153 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 155 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 156 | ` pesajeId ` | Solicita los campos GraphQL ` pesajeId ` para esta respuesta. |
| 157 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 159 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` // ============================================ ` | Comentario o separador visual del código. |
| 162 | ` // FECHA ACTUAL EN BOLIVIA ` | Comentario que describe ` FECHA ACTUAL EN BOLIVIA `. |
| 163 | ` // ============================================ ` | Comentario o separador visual del código. |
| 165 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 166 | ` const valores = new Intl.DateTimeFormat( ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` valores `. |
| 167 | ` "en-US", ` | Incluye ` "en-US" ` en la lista de elementos, argumentos o campos actual. |
| 168 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 170 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 171 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 172 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 173 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` ).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 176 | ` const buscar = (tipo: string) => ` | Declara ` buscar ` y le asigna ` (tipo: string) => `. |
| 177 | ` valores.find( ` | Invoca ` valores.find ` con los argumentos indicados. |
| 178 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 179 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 181 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 182 | ` buscar("year"), ` | Invoca ` buscar ` con los argumentos indicados. |
| 183 | ` buscar("month"), ` | Invoca ` buscar ` con los argumentos indicados. |
| 184 | ` buscar("day"), ` | Invoca ` buscar ` con los argumentos indicados. |
| 185 | ` ].join("-"); ` | Invoca ` .join ` con los argumentos indicados. |
| 186 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` // ============================================ ` | Comentario o separador visual del código. |
| 189 | ` // AUTENTICACIÓN Y GRAPHQL ` | Comentario que describe ` AUTENTICACIÓN Y GRAPHQL `. |
| 190 | ` // ============================================ ` | Comentario o separador visual del código. |
| 192 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 193 | ` const valor = document.cookie ` | Declara ` valor ` y le asigna ` document.cookie `. |
| 194 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 195 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 196 | ` .find( ` | Invoca ` .find ` con los argumentos indicados. |
| 197 | ` (parte) => ` | Completa la declaración o expresión en ` cookie ` con el fragmento indicado. |
| 198 | `` parte.startsWith(`${nombre}=`) `` | Invoca ` parte.startsWith ` con los argumentos indicados. |
| 199 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` return valor ` | Devuelve ` valor ` al llamador. |
| 202 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 203 | ` valor.slice(nombre.length + 1) ` | Invoca ` valor.slice ` con los argumentos indicados. |
| 204 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 209 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 210 | ` variables: Record<string, unknown>, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 211 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 212 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 213 | ` const csrf = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrf `. |
| 214 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 215 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 217 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 218 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` if (!csrf.ok) { ` | Decide si ejecuta la rama según ` (!csrf.ok) `. |
| 222 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 223 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` const datosCsrf = (await csrf.json()) as { ` | Invoca ` csrf.json ` con los argumentos indicados y guarda el resultado en ` datosCsrf `. |
| 228 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 229 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 230 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 233 | ` cookie("csrftoken") \|\| ` | Invoca ` cookie ` con los argumentos indicados. |
| 234 | ` datosCsrf.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 235 | ` datosCsrf.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 236 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 238 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 239 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 240 | ` "No se encontró el token de seguridad CSRF." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 241 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 245 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 246 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 248 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 249 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 250 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 251 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 252 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 253 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 255 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 256 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 257 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 262 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 263 | `` `Error HTTP ${respuesta.status} al consultar pesajes.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 264 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` const texto = await respuesta.text(); ` | Invoca ` respuesta.text ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 269 | ` let resultado: Respuesta<T>; ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 271 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 272 | ` resultado = JSON.parse(texto) as Respuesta<T>; ` | Asigna o pasa ` JSON.parse(texto) as Respuesta<T>; ` al nombre ` resultado `. |
| 273 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 274 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 275 | ` "El servidor devolvió HTML en lugar de JSON. " + ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 276 | ` "Comprueba Django en el puerto 8000." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 277 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 281 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 282 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 283 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 284 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 285 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 289 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 290 | ` "GraphQL no devolvió los datos de pesaje." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 291 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 295 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 297 | ` // ============================================ ` | Comentario o separador visual del código. |
| 298 | ` // VALIDACIONES ` | Comentario que describe ` VALIDACIONES `. |
| 299 | ` // ============================================ ` | Comentario o separador visual del código. |
| 301 | ` function pesoValido( ` | Declara una función con el nombre ` pesoValido `. |
| 302 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 303 | ` ): string \| null { ` | Completa la declaración o expresión en ` pesoValido ` con el fragmento indicado. |
| 304 | ` const texto = valor ` | Declara ` texto ` y le asigna ` valor `. |
| 305 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 306 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 308 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 309 | ` !/^\d{1,8}(?:\.\d{1,2})?$/.test(texto) ` | Invoca ` .test ` con los argumentos indicados. |
| 310 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` return null; ` | Devuelve ` null ` al llamador. |
| 312 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 314 | ` const numero = Number(texto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 316 | ` return Number.isFinite(numero) && ` | Devuelve ` Number.isFinite(numero) && ` al llamador. |
| 317 | ` numero > 0 && ` | Completa la declaración o expresión en ` pesoValido ` con el fragmento indicado. |
| 318 | ` numero <= 99999999.99 ` | Completa la declaración o expresión en ` pesoValido ` con el fragmento indicado. |
| 319 | ` ? numero.toFixed(2) ` | Invoca ` numero.toFixed ` con los argumentos indicados. |
| 320 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 321 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` function kg(valor: string): string { ` | Declara una función con el nombre ` kg `. |
| 324 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 326 | ` return Number.isFinite(numero) ` | Devuelve ` Number.isFinite(numero) ` al llamador. |
| 327 | `` ? `${numero.toLocaleString( `` | Invoca ` numero.toLocaleString ` con los argumentos indicados. |
| 328 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 329 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 330 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 331 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 332 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 333 | `` )} kg` `` | Completa la declaración o expresión en ` kg ` con el fragmento indicado. |
| 334 | ` : "—"; ` | Continúa la expresión con ` : "—"; `. |
| 335 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` // ============================================ ` | Comentario o separador visual del código. |
| 338 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 339 | ` // ============================================ ` | Comentario o separador visual del código. |
| 341 | ` export default function ControlPesosV2({ ` | Declara una función con el nombre ` ControlPesosV2 `. |
| 342 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 343 | ` }: Props) { ` | Completa la declaración o expresión en ` ControlPesosV2 ` con el fragmento indicado. |
| 344 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 345 | ` useState<ResultadoConsulta \| null>(null); ` | Completa la declaración o expresión en ` ControlPesosV2 ` con el fragmento indicado. |
| 347 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 348 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 350 | ` const [guardando, setGuardando] = ` | Declara ` [guardando, setGuardando] ` con el tipo o valor que sigue. |
| 351 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 353 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 355 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 356 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 358 | ` const [mensaje, setMensaje] = ` | Declara ` [mensaje, setMensaje] ` con el tipo o valor que sigue. |
| 359 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 361 | ` const [recarga, setRecarga] = ` | Declara ` [recarga, setRecarga] ` con el tipo o valor que sigue. |
| 362 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 364 | ` const [abierto, setAbierto] = ` | Declara ` [abierto, setAbierto] ` con el tipo o valor que sigue. |
| 365 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 367 | ` const [tablaAbierta, setTablaAbierta] = ` | Declara ` [tablaAbierta, setTablaAbierta] ` con el tipo o valor que sigue. |
| 368 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 370 | ` const [metodo, setMetodo] = ` | Declara ` [metodo, setMetodo] ` con el tipo o valor que sigue. |
| 371 | ` useState<Metodo>("promedio"); ` | Completa la declaración o expresión en ` ControlPesosV2 ` con el fragmento indicado. |
| 373 | ` const [ganadoId, setGanadoId] = ` | Declara ` [ganadoId, setGanadoId] ` con el tipo o valor que sigue. |
| 374 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 376 | ` const [cantidad, setCantidad] = ` | Declara ` [cantidad, setCantidad] ` con el tipo o valor que sigue. |
| 377 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 379 | ` const [peso, setPeso] = ` | Declara ` [peso, setPeso] ` con el tipo o valor que sigue. |
| 380 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 382 | ` const [fecha, setFecha] = ` | Declara ` [fecha, setFecha] ` con el tipo o valor que sigue. |
| 383 | ` useState(hoyBolivia()); ` | Declara un estado de React y la función para actualizarlo. |
| 385 | ` const [observacion, setObservacion] = ` | Declara ` [observacion, setObservacion] ` con el tipo o valor que sigue. |
| 386 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 388 | ` // ========================================== ` | Comentario o separador visual del código. |
| 389 | ` // CONSULTAR HISTORIAL ` | Comentario que describe ` CONSULTAR HISTORIAL `. |
| 390 | ` // ========================================== ` | Comentario o separador visual del código. |
| 392 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 393 | ` const controlador = ` | Declara ` controlador ` con el tipo o valor que sigue. |
| 394 | ` new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados. |
| 396 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 397 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 398 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 400 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 401 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 402 | ` !Number.isSafeInteger(loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 403 | ` loteId <= 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 404 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 405 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 406 | ` "El lote seleccionado no es válido." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 407 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 410 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 411 | ` await graphql<ResultadoConsulta>( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 412 | ` CONSULTA, ` | Incluye ` CONSULTA ` en la lista de elementos, argumentos o campos actual. |
| 413 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 414 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 415 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 417 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 420 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 421 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 422 | ` resultado.animalesLotePesosV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 423 | ` ) \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 424 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 425 | ` resultado.pesajesLoteV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 426 | ` ) \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 427 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 428 | ` resultado.pesajesGrupalesLoteV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 429 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 432 | ` "El backend no devolvió los tres historiales de pesaje." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 433 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` setDatos(resultado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 437 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 439 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 440 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 441 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 442 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 443 | ` : "No se pudieron cargar los pesajes." ` | Continúa la expresión con ` : "No se pudieron cargar los pesajes." `. |
| 444 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 447 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 448 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 455 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 456 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 458 | ` // ========================================== ` | Comentario o separador visual del código. |
| 459 | ` // HISTORIAL UNIFICADO PARA VISUALIZACIÓN ` | Comentario que describe ` HISTORIAL UNIFICADO PARA VISUALIZACIÓN `. |
| 460 | ` // ========================================== ` | Comentario o separador visual del código. |
| 462 | ` const historial = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` historial `. |
| 463 | ` if (!datos) return []; ` | Decide si ejecuta la rama según ` (!datos) return []; `. |
| 465 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 466 | ` ...datos.pesajesGrupalesLoteV2.map( ` | Transforma cada elemento mediante la función indicada. |
| 467 | ` (registro) => ({ ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 468 | `` clave: `G-${registro.id}`, `` | Especifica el valor o tipo de ` clave ` mediante `` `G-${registro.id}` ``. |
| 469 | ` fecha: registro.fechaPesaje, ` | Especifica el valor o tipo de ` fecha ` mediante ` registro.fechaPesaje `. |
| 470 | ` clase: "Promedio grupal", ` | Especifica el valor o tipo de ` clase ` mediante ` "Promedio grupal" `. |
| 471 | ` detalle: ` | Especifica el valor o tipo de ` detalle ` con el contenido que sigue. |
| 472 | `` `Muestra de ${registro.cantidadBovinos} bovinos`, `` | Incluye `` `Muestra de ${registro.cantidadBovinos} bovinos` `` en la lista de elementos, argumentos o campos actual. |
| 473 | ` peso: registro.pesoPromedioKg, ` | Especifica el valor o tipo de ` peso ` mediante ` registro.pesoPromedioKg `. |
| 474 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 475 | ` registro.observacion \|\| "", ` | Incluye ` registro.observacion \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 476 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 477 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` ...datos.pesajesLoteV2.map( ` | Transforma cada elemento mediante la función indicada. |
| 480 | ` (registro) => ({ ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 481 | `` clave: `I-${registro.id}`, `` | Especifica el valor o tipo de ` clave ` mediante `` `I-${registro.id}` ``. |
| 482 | ` fecha: registro.fechaPesaje, ` | Especifica el valor o tipo de ` fecha ` mediante ` registro.fechaPesaje `. |
| 483 | ` clase: "Individual", ` | Especifica el valor o tipo de ` clase ` mediante ` "Individual" `. |
| 484 | ` detalle: ` | Especifica el valor o tipo de ` detalle ` con el contenido que sigue. |
| 485 | `` `${registro.ganadoCodigo} · ${registro.ganadoNombre}`, `` | Incluye `` `${registro.ganadoCodigo} · ${registro.ganadoNombre}` `` en la lista de elementos, argumentos o campos actual. |
| 486 | ` peso: registro.peso, ` | Especifica el valor o tipo de ` peso ` mediante ` registro.peso `. |
| 487 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 488 | ` registro.observacion \|\| "", ` | Incluye ` registro.observacion \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 489 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 490 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` ].sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 492 | ` (a, b) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 493 | ` b.fecha.localeCompare(a.fecha) \|\| ` | Invoca ` b.fecha.localeCompare ` con los argumentos indicados. |
| 494 | ` b.clave.localeCompare(a.clave) ` | Invoca ` b.clave.localeCompare ` con los argumentos indicados. |
| 495 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 496 | ` }, [datos]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 498 | ` // ========================================== ` | Comentario o separador visual del código. |
| 499 | ` // ABRIR FORMULARIO ` | Comentario que describe ` ABRIR FORMULARIO `. |
| 500 | ` // ========================================== ` | Comentario o separador visual del código. |
| 502 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 503 | ` setMetodo("promedio"); ` | Invoca ` setMetodo ` con los argumentos indicados. |
| 504 | ` setGanadoId(""); ` | Invoca ` setGanadoId ` con los argumentos indicados. |
| 505 | ` setCantidad(""); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 506 | ` setPeso(""); ` | Invoca ` setPeso ` con los argumentos indicados. |
| 507 | ` setFecha(hoyBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 508 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 509 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 510 | ` setAbierto(true); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 511 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` // ========================================== ` | Comentario o separador visual del código. |
| 514 | ` // GUARDAR PESAJE ` | Comentario que describe ` GUARDAR PESAJE `. |
| 515 | ` // ========================================== ` | Comentario o separador visual del código. |
| 517 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 518 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 519 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 522 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 524 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 525 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 527 | ` const pesoKg = pesoValido(peso); ` | Invoca ` pesoValido ` con los argumentos indicados y guarda el resultado en ` pesoKg `. |
| 529 | ` if (!pesoKg) { ` | Decide si ejecuta la rama según ` (!pesoKg) `. |
| 530 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 531 | ` "Introduce un peso en kg mayor que cero, " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 532 | ` "con hasta dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 533 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 535 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` if (!fecha \|\| fecha > hoyBolivia()) { ` | Decide si ejecuta la rama según ` (!fecha \|\| fecha > hoyBolivia()) `. |
| 538 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 539 | ` "Selecciona una fecha válida, no futura." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 540 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 542 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 544 | ` let consulta = GUARDAR_GRUPAL; ` | Declara ` consulta ` y le asigna ` GUARDAR_GRUPAL `. |
| 546 | ` const variables: Record<string, unknown> = { ` | Declara ` variables ` y le asigna ` { `. |
| 547 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 548 | ` peso: pesoKg, ` | Especifica el valor o tipo de ` peso ` mediante ` pesoKg `. |
| 549 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 550 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 551 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 553 | ` if (metodo === "promedio") { ` | Decide si ejecuta la rama según ` (metodo === "promedio") `. |
| 554 | ` const cantidadNumero = ` | Declara ` cantidadNumero ` con el tipo o valor que sigue. |
| 555 | ` Number(cantidad); ` | Invoca ` Number ` con los argumentos indicados. |
| 557 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 558 | ` !/^\d+$/.test(cantidad.trim()) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 559 | ` !Number.isSafeInteger( ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 560 | ` cantidadNumero ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 561 | ` ) \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 562 | ` cantidadNumero <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 563 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 564 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 565 | ` "Indica cuántos bovinos integran " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 566 | ` "la muestra de pesaje." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 567 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 569 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` variables.cantidad = cantidadNumero; ` | Asigna la propiedad ` variables.cantidad ` con ` cantidadNumero `. |
| 572 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 573 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 574 | ` !ganadoId \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 575 | ` !datos?.animalesLotePesosV2.some( ` | Invoca ` .animalesLotePesosV2.some ` con los argumentos indicados. |
| 576 | ` (animal) => ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 577 | ` animal.id === ganadoId ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 578 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 579 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 580 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 581 | ` "Selecciona un bovino registrado " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 582 | ` "en este lote." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 583 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 585 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 587 | ` variables.ganadoId = ganadoId; ` | Asigna la propiedad ` variables.ganadoId ` con ` ganadoId `. |
| 588 | ` consulta = GUARDAR_INDIVIDUAL; ` | Asigna o pasa ` GUARDAR_INDIVIDUAL; ` al nombre ` consulta `. |
| 589 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 591 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 593 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 594 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 595 | ` metodo === "promedio" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 596 | ` ? ( ` | Continúa la expresión con ` ? ( `. |
| 597 | ` await graphql<{ ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 598 | ` registrarPesajeGrupalLoteV2: ` | Especifica el valor o tipo de ` registrarPesajeGrupalLoteV2 ` con el contenido que sigue. |
| 599 | ` ResultadoGuardar; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 600 | ` }>(consulta, variables) ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 601 | ` ).registrarPesajeGrupalLoteV2 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 602 | ` : ( ` | Continúa la expresión con ` : ( `. |
| 603 | ` await graphql<{ ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 604 | ` registrarPesajeV2: ` | Especifica el valor o tipo de ` registrarPesajeV2 ` con el contenido que sigue. |
| 605 | ` ResultadoGuardar; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 606 | ` }>(consulta, variables) ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 607 | ` ).registrarPesajeV2; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 609 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 610 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 611 | ` resultado.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 612 | ` "No se pudo guardar el pesaje." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 613 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 614 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 616 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 618 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 619 | ` resultado.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 620 | ` "Pesaje registrado correctamente." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 621 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 623 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 624 | ` (anterior) => anterior + 1 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 625 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 627 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 628 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 629 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 630 | ` : "No se pudo registrar el pesaje." ` | Continúa la expresión con ` : "No se pudo registrar el pesaje." `. |
| 631 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 632 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 633 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 634 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 636 | ` // ========================================== ` | Comentario o separador visual del código. |
| 637 | ` // EXPORTAR HISTORIAL DE PESOS A EXCEL (CSV) ` | Comentario que describe ` EXPORTAR HISTORIAL DE PESOS A EXCEL (CSV) `. |
| 638 | ` // ========================================== ` | Comentario o separador visual del código. |
| 640 | ` function exportarHistorialCSV() { ` | Declara una función con el nombre ` exportarHistorialCSV `. |
| 641 | ` if (historial.length === 0) { ` | Decide si ejecuta la rama según ` (historial.length === 0) `. |
| 642 | ` setMensaje("No hay pesajes para exportar."); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 643 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 644 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 646 | ` function escaparCSV(valor: unknown): string { ` | Declara una función con el nombre ` escaparCSV `. |
| 647 | ` let texto = String(valor ?? ""); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 649 | ` // Evitar que Excel interprete textos como fórmulas ` | Comentario que describe ` Evitar que Excel interprete textos como fórmulas `. |
| 650 | ` if (/^\s*[=+\-@]/.test(texto)) { ` | Decide si ejecuta la rama según ` (/^\s*[=+\-@]/.test(texto)) `. |
| 651 | ` texto = "'" + texto; ` | Asigna o pasa ` "'" + texto; ` al nombre ` texto `. |
| 652 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 654 | `` return `"${texto.replace(/"/g, '""')}"`; `` | Devuelve `` `"${texto.replace(/"/g, '""')}"` `` al llamador. |
| 655 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 657 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 658 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 659 | ` "Tipo de pesaje", ` | Incluye ` "Tipo de pesaje" ` en la lista de elementos, argumentos o campos actual. |
| 660 | ` "Bovino / Muestra", ` | Incluye ` "Bovino / Muestra" ` en la lista de elementos, argumentos o campos actual. |
| 661 | ` "Peso (kg)", ` | Incluye ` "Peso (kg)" ` en la lista de elementos, argumentos o campos actual. |
| 662 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 663 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 665 | ` const filas = historial.map((registro) => [ ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` filas `. |
| 666 | ` registro.fecha, ` | Incluye ` registro.fecha ` en la lista de elementos, argumentos o campos actual. |
| 667 | ` registro.clase, ` | Incluye ` registro.clase ` en la lista de elementos, argumentos o campos actual. |
| 668 | ` registro.detalle, ` | Incluye ` registro.detalle ` en la lista de elementos, argumentos o campos actual. |
| 669 | ` registro.peso, ` | Incluye ` registro.peso ` en la lista de elementos, argumentos o campos actual. |
| 670 | ` registro.observacion, ` | Incluye ` registro.observacion ` en la lista de elementos, argumentos o campos actual. |
| 671 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` const contenido = ` | Declara ` contenido ` con el tipo o valor que sigue. |
| 674 | ` "\uFEFFsep=;\r\n" + ` | Completa la declaración o expresión en ` escaparCSV ` con el fragmento indicado. |
| 675 | ` [encabezados, ...filas] ` | Completa la declaración o expresión en ` escaparCSV ` con el fragmento indicado. |
| 676 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 677 | ` fila.map(escaparCSV).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 678 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 679 | ` .join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 681 | ` const archivo = new Blob([contenido], { ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 682 | ` type: "text/csv;charset=utf-8", ` | Especifica el valor o tipo de ` type ` mediante ` "text/csv;charset=utf-8" `. |
| 683 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 685 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 687 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 688 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 690 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 691 | `` `BoviMec_Pesos_Lote_${loteId}_` + `` | Completa la declaración o expresión en ` escaparCSV ` con el fragmento indicado. |
| 692 | `` `${hoyBolivia()}.csv`; `` | Invoca ` hoyBolivia ` con los argumentos indicados. |
| 694 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 695 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 696 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 698 | ` window.setTimeout(() => { ` | Invoca ` window.setTimeout ` con los argumentos indicados. |
| 699 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 700 | ` }, 1000); ` | Completa la declaración o expresión en ` escaparCSV ` con el fragmento indicado. |
| 701 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 703 | ` // ========================================== ` | Comentario o separador visual del código. |
| 704 | ` // IMPRIMIR HISTORIAL / GUARDAR COMO PDF ` | Comentario que describe ` IMPRIMIR HISTORIAL / GUARDAR COMO PDF `. |
| 705 | ` // ========================================== ` | Comentario o separador visual del código. |
| 707 | ` function imprimirHistorial() { ` | Declara una función con el nombre ` imprimirHistorial `. |
| 708 | ` if (historial.length === 0) { ` | Decide si ejecuta la rama según ` (historial.length === 0) `. |
| 709 | ` setMensaje("Todavía no hay pesajes para imprimir."); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 710 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 711 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 713 | ` const ventana = window.open("", "_blank"); ` | Abre el documento, archivo o ventana indicada según el objeto receptor y guarda el resultado en ` ventana `. |
| 715 | ` if (!ventana) { ` | Decide si ejecuta la rama según ` (!ventana) `. |
| 716 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 717 | ` "Permití las ventanas emergentes para imprimir el historial." ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 718 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 720 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 722 | ` const doc = ventana.document; ` | Declara ` doc ` y le asigna ` ventana.document `. |
| 723 | `` doc.title = `BoviMec - Pesajes lote ${loteId}`; `` | Cambia el título de ` doc.title ` con `` `BoviMec - Pesajes lote ${loteId}` ``. |
| 725 | ` const estilo = doc.createElement("style"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` estilo `. |
| 726 | `` estilo.textContent = ` `` | Establece el texto de ` estilo.textContent ` con `` ` ``. |
| 727 | ` body { font: 14px Arial, sans-serif; margin: 28px; color: #1c2c50; } ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 728 | ` h1 { font-size: 22px; } ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 729 | ` table { width: 100%; border-collapse: collapse; } ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 730 | ` th, td { padding: 9px; border: 1px solid #cbd5e1; text-align: left; } ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 731 | ` th { background: #1c2c50; color: white; } ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 732 | ` tr:nth-child(even) { background: #eff6ff; } ` | Especifica el valor o tipo de ` tr ` mediante ` nth-child(even) { background: #eff6ff; } `. |
| 733 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 734 | ` doc.head.appendChild(estilo); ` | Invoca ` doc.head.appendChild ` con los argumentos indicados. |
| 736 | ` const titulo = doc.createElement("h1"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` titulo `. |
| 737 | ` titulo.textContent = "BoviMec-V2 · Historial de pesos"; ` | Establece el texto de ` titulo.textContent ` con ` "BoviMec-V2 · Historial de pesos" `. |
| 738 | ` doc.body.appendChild(titulo); ` | Invoca ` doc.body.appendChild ` con los argumentos indicados. |
| 740 | ` const detalle = doc.createElement("p"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` detalle `. |
| 741 | `` detalle.textContent = `Lote ${loteId} · Fecha: ${hoyBolivia()}`; `` | Establece el texto de ` detalle.textContent ` con `` `Lote ${loteId} · Fecha: ${hoyBolivia()}` ``. |
| 742 | ` doc.body.appendChild(detalle); ` | Invoca ` doc.body.appendChild ` con los argumentos indicados. |
| 744 | ` const tabla = doc.createElement("table"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` tabla `. |
| 745 | ` const cabecera = doc.createElement("thead"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` cabecera `. |
| 746 | ` const cuerpo = doc.createElement("tbody"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` cuerpo `. |
| 748 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 749 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 750 | ` "Tipo", ` | Incluye ` "Tipo" ` en la lista de elementos, argumentos o campos actual. |
| 751 | ` "Bovino o muestra", ` | Incluye ` "Bovino o muestra" ` en la lista de elementos, argumentos o campos actual. |
| 752 | ` "Peso", ` | Incluye ` "Peso" ` en la lista de elementos, argumentos o campos actual. |
| 753 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 754 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 756 | ` const filaCabecera = doc.createElement("tr"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` filaCabecera `. |
| 758 | ` encabezados.forEach((texto) => { ` | Invoca ` encabezados.forEach ` con los argumentos indicados. |
| 759 | ` const th = doc.createElement("th"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` th `. |
| 760 | ` th.textContent = texto; ` | Establece el texto de ` th.textContent ` con ` texto `. |
| 761 | ` filaCabecera.appendChild(th); ` | Invoca ` filaCabecera.appendChild ` con los argumentos indicados. |
| 762 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 764 | ` cabecera.appendChild(filaCabecera); ` | Invoca ` cabecera.appendChild ` con los argumentos indicados. |
| 766 | ` historial.forEach((registro) => { ` | Invoca ` historial.forEach ` con los argumentos indicados. |
| 767 | ` const tr = doc.createElement("tr"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` tr `. |
| 769 | ` const valores = [ ` | Declara ` valores ` y le asigna ` [ `. |
| 770 | ` registro.fecha, ` | Incluye ` registro.fecha ` en la lista de elementos, argumentos o campos actual. |
| 771 | ` registro.clase, ` | Incluye ` registro.clase ` en la lista de elementos, argumentos o campos actual. |
| 772 | ` registro.detalle, ` | Incluye ` registro.detalle ` en la lista de elementos, argumentos o campos actual. |
| 773 | ` kg(registro.peso), ` | Invoca ` kg ` con los argumentos indicados. |
| 774 | ` registro.observacion, ` | Incluye ` registro.observacion ` en la lista de elementos, argumentos o campos actual. |
| 775 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 777 | ` valores.forEach((texto) => { ` | Invoca ` valores.forEach ` con los argumentos indicados. |
| 778 | ` const td = doc.createElement("td"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` td `. |
| 779 | ` td.textContent = texto; ` | Establece el texto de ` td.textContent ` con ` texto `. |
| 780 | ` tr.appendChild(td); ` | Invoca ` tr.appendChild ` con los argumentos indicados. |
| 781 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 783 | ` cuerpo.appendChild(tr); ` | Invoca ` cuerpo.appendChild ` con los argumentos indicados. |
| 784 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 786 | ` tabla.appendChild(cabecera); ` | Invoca ` tabla.appendChild ` con los argumentos indicados. |
| 787 | ` tabla.appendChild(cuerpo); ` | Invoca ` tabla.appendChild ` con los argumentos indicados. |
| 788 | ` doc.body.appendChild(tabla); ` | Invoca ` doc.body.appendChild ` con los argumentos indicados. |
| 790 | ` agregarNavegacionImpresion(ventana, window.location.href, "Volver a pesos"); ` | Añade al informe los controles de regreso e impresión. |
| 791 | ` ventana.focus(); ` | Solicita mostrar la pestaña del informe en primer plano. |
| 792 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 795 | ` const claseCampo = ` | Declara ` claseCampo ` con el tipo o valor que sigue. |
| 796 | ` "w-full rounded-2xl border border-slate-200 " + ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 797 | ` "bg-[#f5f6f8] px-4 py-4 text-base outline-none " + ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 798 | ` "focus:border-[#1c2c50] focus:ring-2 focus:ring-blue-100"; ` | Especifica el valor o tipo de ` focus ` mediante ` border-[#1c2c50] focus:ring-2 focus:ring-blue-100" `. |
| 800 | ` // ========================================== ` | Comentario o separador visual del código. |
| 801 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 802 | ` // ========================================== ` | Comentario o separador visual del código. |
| 804 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 805 | ` <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12 sm:px-6"> ` | Abre el elemento ` section `. |
| 807 | ` {/* TABLA DE PESO IDEAL */} ` | Comentario que describe ` TABLA DE PESO IDEAL `. |
| 808 | ` <div className="overflow-hidden rounded-3xl bg-white shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 809 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 810 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 811 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 812 | ` setTablaAbierta( ` | Invoca ` setTablaAbierta ` con los argumentos indicados. |
| 813 | ` (valor) => !valor ` | Aporta texto o contenido al elemento abierto. |
| 814 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 815 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 816 | ` className="flex w-full items-center justify-between p-6 text-left" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-between p-6 text-left" `. |
| 817 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 818 | ` <span className="flex items-center gap-3 text-lg font-bold text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 819 | ` <ClipboardList ` | Aporta texto o contenido al elemento abierto. |
| 820 | ` className="text-sky-600" ` | Aplica clases de estilo mediante ` "text-sky-600" `. |
| 821 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 822 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 824 | ` Tabla de Peso Ideal ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 825 | ` </span> ` | Cierra el elemento ` span `. |
| 827 | ` {tablaAbierta ? ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 828 | ` <ChevronUp size={23} /> ` | Renderiza el componente ` ChevronUp `. |
| 829 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 830 | ` <ChevronDown size={23} /> ` | Renderiza el componente ` ChevronDown `. |
| 831 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 832 | ` </button> ` | Cierra el elemento ` button `. |
| 834 | ` {tablaAbierta && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 835 | ` <div className="overflow-x-auto border-t border-slate-100"> ` | Agrupa elementos en un contenedor. |
| 836 | ` <table className="w-full text-center text-sm"> ` | Organiza datos en una tabla. |
| 837 | ` <thead className="bg-[#1c2c50] text-white"> ` | Agrupa las filas de encabezado. |
| 838 | ` <tr> ` | Define una fila de la tabla. |
| 839 | ` <th className="p-4"> ` | Define una celda de encabezado. |
| 840 | ` Edad ` | Aporta texto o contenido al elemento abierto. |
| 841 | ` </th> ` | Cierra el elemento ` th `. |
| 843 | ` <th className="p-4"> ` | Define una celda de encabezado. |
| 844 | ` Machos (kg) ` | Aporta texto o contenido al elemento abierto. |
| 845 | ` </th> ` | Cierra el elemento ` th `. |
| 847 | ` <th className="p-4"> ` | Define una celda de encabezado. |
| 848 | ` Hembras (kg) ` | Aporta texto o contenido al elemento abierto. |
| 849 | ` </th> ` | Cierra el elemento ` th `. |
| 850 | ` </tr> ` | Cierra el elemento ` tr `. |
| 851 | ` </thead> ` | Cierra el elemento ` thead `. |
| 853 | ` <tbody> ` | Agrupa las filas de datos. |
| 854 | ` <tr> ` | Define una fila de la tabla. |
| 855 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 856 | ` colSpan={3} ` | Configura el atributo ` colSpan ` mediante ` {3} `. |
| 857 | ` className="p-6 text-slate-500" ` | Aplica clases de estilo mediante ` "p-6 text-slate-500" `. |
| 858 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 859 | ` Sin tabla de referencia configurada. ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 860 | ` Los pesos objetivo deben definirse ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 861 | ` por raza, edad y sistema productivo. ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 862 | ` </td> ` | Cierra el elemento ` td `. |
| 863 | ` </tr> ` | Cierra el elemento ` tr `. |
| 864 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 865 | ` </table> ` | Cierra el elemento ` table `. |
| 866 | ` </div> ` | Cierra el elemento ` div `. |
| 867 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 868 | ` </div> ` | Cierra el elemento ` div `. |
| 870 | ` {/* HISTORIAL Y REGISTRO */} ` | Comentario que describe ` HISTORIAL Y REGISTRO `. |
| 871 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 872 | ` <h3 className="text-xl font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 873 | ` Historial de pesos ` | Aporta texto o contenido al elemento abierto. |
| 874 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 876 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 877 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 878 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 879 | ` onClick={exportarHistorialCSV} ` | Define la acción al pulsar mediante ` {exportarHistorialCSV} `. |
| 880 | ` disabled={cargando \|\| historial.length === 0} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| historial.length === 0} `. |
| 881 | ` title="Exportar historial a Excel" ` | Configura el atributo ` title ` mediante ` "Exportar historial a Excel" `. |
| 882 | ` className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-emerald-700 shadow-sm disabled:opacity-40" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-emerald-700 shadow-sm disabled:opa… `. |
| 883 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 884 | ` <FileSpreadsheet size={20} /> ` | Renderiza el componente ` FileSpreadsheet `. |
| 885 | ` <span className="hidden sm:inline"> ` | Agrupa contenido dentro de una línea. |
| 886 | ` Excel ` | Aporta texto o contenido al elemento abierto. |
| 887 | ` </span> ` | Cierra el elemento ` span `. |
| 888 | ` </button> ` | Cierra el elemento ` button `. |
| 889 | ` <button ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 890 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 891 | ` onClick={imprimirHistorial} ` | Define la acción al pulsar mediante ` {imprimirHistorial} `. |
| 892 | ` disabled={cargando \|\| historial.length === 0} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| historial.length === 0} `. |
| 893 | ` title="Imprimir o guardar como PDF" ` | Asigna o pasa ` "Imprimir o guardar como PDF" ` al nombre ` title `. |
| 894 | ` className="flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 disabled:opacity-40" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 disabled:opacity-40" `. |
| 895 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 896 | ` <Printer size={19} /> ` | Renderiza el componente ` Printer `. |
| 897 | ` PDF ` | Aporta texto o contenido al elemento abierto. |
| 898 | ` </button> ` | Cierra el elemento ` button `. |
| 899 | ` <button ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 900 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 901 | ` title="Actualizar" ` | Asigna o pasa ` "Actualizar" ` al nombre ` title `. |
| 902 | ` aria-label="Actualizar historial" ` | Proporciona un nombre accesible mediante ` "Actualizar historial" `. |
| 903 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 904 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 905 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 906 | ` (anterior) => anterior + 1 ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 907 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 908 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 909 | ` className="rounded-xl border border-slate-200 bg-white p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 bg-white p-3 disabled:opacity-50" `. |
| 910 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 911 | ` <RefreshCw ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 912 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 913 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 914 | ` cargando ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 915 | ` ? "animate-spin" ` | Continúa la expresión con ` ? "animate-spin" `. |
| 916 | ` : "" ` | Continúa la expresión con ` : "" `. |
| 917 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 918 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 919 | ` </button> ` | Cierra el elemento ` button `. |
| 921 | ` <button ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 922 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 923 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 924 | ` className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950" `. |
| 925 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 926 | ` <Plus size={22} /> ` | Renderiza el componente ` Plus `. |
| 927 | ` Registrar ` | Aporta texto o contenido al elemento abierto. |
| 928 | ` </button> ` | Cierra el elemento ` button `. |
| 929 | ` </div> ` | Cierra el elemento ` div `. |
| 930 | ` </div> ` | Cierra el elemento ` div `. |
| 932 | ` {mensaje && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 933 | ` <p ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 934 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 935 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 936 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 937 | ` {mensaje} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 938 | ` </p> ` | Cierra el elemento ` p `. |
| 939 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 941 | ` {error && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 942 | ` <p ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 943 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 944 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 945 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 946 | ` {error} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 947 | ` </p> ` | Cierra el elemento ` p `. |
| 948 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 950 | ` {cargando ? ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 951 | ` <p className="flex items-center justify-center gap-2 p-10 text-slate-500"> ` | Añade un párrafo. |
| 952 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 953 | ` size={21} ` | Configura el atributo ` size ` mediante ` {21} `. |
| 954 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 955 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 957 | ` Consultando pesajes... ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 958 | ` </p> ` | Cierra el elemento ` p `. |
| 959 | ` ) : !error && historial.length === 0 ? ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 960 | ` <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 961 | ` <Scale ` | Aporta texto o contenido al elemento abierto. |
| 962 | ` size={55} ` | Configura el atributo ` size ` mediante ` {55} `. |
| 963 | ` strokeWidth={1.5} ` | Configura el atributo ` strokeWidth ` mediante ` {1.5} `. |
| 964 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 966 | ` <p>Sin registros de peso</p> ` | Añade un párrafo. |
| 967 | ` </div> ` | Cierra el elemento ` div `. |
| 968 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 969 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 970 | ` {historial.map((registro) => ( ` | Transforma cada elemento mediante la función indicada. |
| 971 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 972 | ` key={registro.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {registro.clave} `. |
| 973 | ` className="rounded-2xl bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-5 shadow-sm" `. |
| 974 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 975 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 976 | ` <div> ` | Agrupa elementos en un contenedor. |
| 977 | ` <p className="font-semibold text-slate-900"> ` | Añade un párrafo. |
| 978 | ` {registro.detalle} ` | Aporta texto o contenido al elemento abierto. |
| 979 | ` </p> ` | Cierra el elemento ` p `. |
| 981 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 982 | ` {registro.clase} ` | Aporta texto o contenido al elemento abierto. |
| 983 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 984 | ` {registro.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 985 | ` </p> ` | Cierra el elemento ` p `. |
| 986 | ` </div> ` | Cierra el elemento ` div `. |
| 988 | ` <p className="shrink-0 font-extrabold text-sky-700"> ` | Añade un párrafo. |
| 989 | ` {kg(registro.peso)} ` | Invoca ` kg ` con los argumentos indicados. |
| 990 | ` </p> ` | Cierra el elemento ` p `. |
| 991 | ` </div> ` | Cierra el elemento ` div `. |
| 993 | ` {registro.observacion && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 994 | ` <p className="mt-3 text-sm text-slate-600"> ` | Añade un párrafo. |
| 995 | ` {registro.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 996 | ` </p> ` | Cierra el elemento ` p `. |
| 997 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 998 | ` </article> ` | Cierra el elemento ` article `. |
| 999 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` </div> ` | Cierra el elemento ` div `. |
| 1001 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1003 | ` {/* MODAL DE REGISTRO */} ` | Comentario que describe ` MODAL DE REGISTRO `. |
| 1004 | ` {abierto && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1005 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 1006 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1007 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1008 | ` aria-label="Cerrar modal" ` | Proporciona un nombre accesible mediante ` "Cerrar modal" `. |
| 1009 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1010 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1011 | ` setAbierto(false) ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1012 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1013 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 1014 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1016 | ` <div ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1017 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1018 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1019 | ` aria-labelledby="titulo-registrar-peso" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-registrar-peso" `. |
| 1020 | ` className="relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl" `. |
| 1021 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1022 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 1023 | ` <div className="border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 1024 | ` <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 1026 | ` <div className="flex items-center gap-4"> ` | Agrupa elementos en un contenedor. |
| 1027 | ` <span className="rounded-2xl bg-sky-50 p-3 text-sky-600"> ` | Agrupa contenido dentro de una línea. |
| 1028 | ` <Weight size={26} /> ` | Renderiza el componente ` Weight `. |
| 1029 | ` </span> ` | Cierra el elemento ` span `. |
| 1031 | ` <div className="flex-1"> ` | Agrupa elementos en un contenedor. |
| 1032 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 1033 | ` id="titulo-registrar-peso" ` | Configura el atributo ` id ` mediante ` "titulo-registrar-peso" `. |
| 1034 | ` className="text-2xl font-extrabold" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold" `. |
| 1035 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1036 | ` Registrar Peso ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1037 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1039 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1040 | ` Control de peso de los bovinos ` | Aporta texto o contenido al elemento abierto. |
| 1041 | ` </p> ` | Cierra el elemento ` p `. |
| 1042 | ` </div> ` | Cierra el elemento ` div `. |
| 1044 | ` <button ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1045 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1046 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1047 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1048 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1049 | ` setAbierto(false) ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 1050 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1051 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1052 | ` <X size={25} /> ` | Renderiza el componente ` X `. |
| 1053 | ` </button> ` | Cierra el elemento ` button `. |
| 1054 | ` </div> ` | Cierra el elemento ` div `. |
| 1055 | ` </div> ` | Cierra el elemento ` div `. |
| 1057 | ` <form ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1058 | ` onSubmit={(evento) => ` | Define la acción al enviar el formulario mediante ` {(evento) => `. |
| 1059 | ` void guardar(evento) ` | Invoca ` guardar ` con los argumentos indicados. |
| 1060 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1061 | ` className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-5 overflow-y-auto p-5" `. |
| 1062 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1063 | ` {/* MÉTODO DE PESAJE */} ` | Comentario que describe ` MÉTODO DE PESAJE `. |
| 1064 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1065 | ` <p className="mb-3 text-sm font-semibold text-slate-600"> ` | Añade un párrafo. |
| 1066 | ` Método de pesaje ` | Aporta texto o contenido al elemento abierto. |
| 1067 | ` </p> ` | Cierra el elemento ` p `. |
| 1069 | ` <div className="flex gap-3"> ` | Agrupa elementos en un contenedor. |
| 1070 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1071 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1072 | ` "promedio", ` | Aporta texto o contenido al elemento abierto. |
| 1073 | ` "individual", ` | Aporta texto o contenido al elemento abierto. |
| 1074 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 1075 | ` ).map((opcion) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1076 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1077 | ` key={opcion} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion} `. |
| 1078 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1079 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1080 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1081 | ` setMetodo(opcion); ` | Invoca ` setMetodo ` con los argumentos indicados. |
| 1082 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 1083 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1084 | `` className={`rounded-full px-5 py-3 font-bold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-5 py-3 font-bold ${ ``. |
| 1085 | ` metodo === opcion ` | Aporta texto o contenido al elemento abierto. |
| 1086 | ` ? "bg-[#1c2c50] text-white" ` | Continúa la expresión con ` ? "bg-[#1c2c50] text-white" `. |
| 1087 | ` : "border border-slate-200 bg-slate-100 text-slate-500" ` | Continúa la expresión con ` : "border border-slate-200 bg-slate-100 text-slate-500" `. |
| 1088 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1089 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1090 | ` {opcion === "promedio" ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1091 | ` ? "Promedio" ` | Continúa la expresión con ` ? "Promedio" `. |
| 1092 | ` : "Individual"} ` | Continúa la expresión con ` : "Individual"} `. |
| 1093 | ` </button> ` | Cierra el elemento ` button `. |
| 1094 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1095 | ` </div> ` | Cierra el elemento ` div `. |
| 1096 | ` </div> ` | Cierra el elemento ` div `. |
| 1098 | ` {metodo === "promedio" ? ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1099 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1100 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1101 | ` Registra el peso promedio de una ` | Aporta texto o contenido al elemento abierto. |
| 1102 | ` muestra sin crear fichas individuales. ` | Aporta texto o contenido al elemento abierto. |
| 1103 | ` No equivale a pesar todo el lote. ` | Aporta texto o contenido al elemento abierto. |
| 1104 | ` </p> ` | Cierra el elemento ` p `. |
| 1106 | ` <label className="block space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 1107 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1108 | ` Cantidad de bovinos pesados ` | Aporta texto o contenido al elemento abierto. |
| 1109 | ` </span> ` | Cierra el elemento ` span `. |
| 1111 | ` <input ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1112 | ` required ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1113 | ` inputMode="numeric" ` | Asigna o pasa ` "numeric" ` al nombre ` inputMode `. |
| 1114 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 1115 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1116 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1117 | ` setCantidad( ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 1118 | ` evento.target.value ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1119 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1120 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1121 | ` placeholder="Ej.: 20" ` | Asigna o pasa ` "Ej.: 20" ` al nombre ` placeholder `. |
| 1122 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 1123 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1124 | ` </label> ` | Cierra el elemento ` label `. |
| 1125 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1126 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1127 | ` <label className="block space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 1128 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1129 | ` Bovino registrado ` | Aporta texto o contenido al elemento abierto. |
| 1130 | ` </span> ` | Cierra el elemento ` span `. |
| 1132 | ` <select ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1133 | ` required ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1134 | ` value={ganadoId} ` | Establece el valor mostrado o seleccionado mediante ` {ganadoId} `. |
| 1135 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1136 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1137 | ` setGanadoId( ` | Invoca ` setGanadoId ` con los argumentos indicados. |
| 1138 | ` evento.target.value ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1139 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1141 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 1142 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1143 | ` <option value=""> ` | Define una opción seleccionable. |
| 1144 | ` Selecciona un bovino ` | Aporta texto o contenido al elemento abierto. |
| 1145 | ` </option> ` | Cierra el elemento ` option `. |
| 1147 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1148 | ` datos?.animalesLotePesosV2 ?? ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1149 | ` [] ` | Abre o cierra los delimitadores de la estructura. |
| 1150 | ` ).map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1151 | ` <option ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1152 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 1153 | ` value={animal.id} ` | Establece el valor mostrado o seleccionado mediante ` {animal.id} `. |
| 1154 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1155 | ` {animal.codigo} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1156 | ` {" · "} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1157 | ` {animal.nombre} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1158 | ` </option> ` | Cierra el elemento ` option `. |
| 1159 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1160 | ` </select> ` | Cierra el elemento ` select `. |
| 1162 | ` {datos?.animalesLotePesosV2.length === ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1163 | ` 0 && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1164 | ` <span className="block text-xs text-amber-700"> ` | Agrupa contenido dentro de una línea. |
| 1165 | ` No hay fichas individuales en ` | Aporta texto o contenido al elemento abierto. |
| 1166 | ` este lote. Utiliza Promedio. ` | Aporta texto o contenido al elemento abierto. |
| 1167 | ` </span> ` | Cierra el elemento ` span `. |
| 1168 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1169 | ` </label> ` | Cierra el elemento ` label `. |
| 1170 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1172 | ` {/* PESO */} ` | Comentario que describe ` PESO `. |
| 1173 | ` <label className="block space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 1174 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1175 | ` {metodo === "promedio" ` | Aporta texto o contenido al elemento abierto. |
| 1176 | ` ? "Peso promedio (kg)" ` | Continúa la expresión con ` ? "Peso promedio (kg)" `. |
| 1177 | ` : "Peso individual (kg)"} ` | Continúa la expresión con ` : "Peso individual (kg)"} `. |
| 1178 | ` </span> ` | Cierra el elemento ` span `. |
| 1180 | ` <input ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1181 | ` required ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1182 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1183 | ` value={peso} ` | Establece el valor mostrado o seleccionado mediante ` {peso} `. |
| 1184 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1185 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1186 | ` setPeso( ` | Invoca ` setPeso ` con los argumentos indicados. |
| 1187 | ` evento.target.value ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1188 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1190 | ` placeholder="Ej.: 350.50" ` | Asigna o pasa ` "Ej.: 350.50" ` al nombre ` placeholder `. |
| 1191 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 1192 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1193 | ` </label> ` | Cierra el elemento ` label `. |
| 1195 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 1196 | ` <label className="block space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 1197 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 1198 | ` <CalendarDays size={18} /> ` | Renderiza el componente ` CalendarDays `. |
| 1199 | ` Fecha del registro ` | Aporta texto o contenido al elemento abierto. |
| 1200 | ` </span> ` | Cierra el elemento ` span `. |
| 1202 | ` <input ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1203 | ` required ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1204 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1205 | ` max={hoyBolivia()} ` | Asigna o pasa ` {hoyBolivia()} ` al nombre ` max `. |
| 1206 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1207 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1208 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1209 | ` setFecha( ` | Invoca ` setFecha ` con los argumentos indicados. |
| 1210 | ` evento.target.value ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1211 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1212 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1213 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 1214 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1215 | ` </label> ` | Cierra el elemento ` label `. |
| 1217 | ` {/* OBSERVACIÓN */} ` | Comentario que describe ` OBSERVACIÓN `. |
| 1218 | ` <label className="block space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 1219 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1220 | ` Observación (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 1221 | ` </span> ` | Cierra el elemento ` span `. |
| 1223 | ` <textarea ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1224 | ` rows={2} ` | Asigna o pasa ` {2} ` al nombre ` rows `. |
| 1225 | ` maxLength={1000} ` | Asigna o pasa ` {1000} ` al nombre ` maxLength `. |
| 1226 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1227 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1228 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1229 | ` setObservacion( ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 1230 | ` evento.target.value ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1231 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1233 | ` placeholder="Observaciones del pesaje" ` | Asigna o pasa ` "Observaciones del pesaje" ` al nombre ` placeholder `. |
| 1234 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 1235 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1236 | ` </label> ` | Cierra el elemento ` label `. |
| 1238 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1239 | ` <p ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1240 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1241 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1242 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1243 | ` {errorFormulario} ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1244 | ` </p> ` | Cierra el elemento ` p `. |
| 1245 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1247 | ` {/* GUARDAR */} ` | Comentario que describe ` GUARDAR `. |
| 1248 | ` <button ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1249 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1250 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1251 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50" `. |
| 1252 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1253 | ` {guardando && ( ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1254 | ` <LoaderCircle ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1255 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 1256 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1257 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1258 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1260 | ` {guardando ` | Completa la declaración o expresión en ` imprimirHistorial ` con el fragmento indicado. |
| 1261 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1262 | ` : "Guardar registro"} ` | Continúa la expresión con ` : "Guardar registro"} `. |
| 1263 | ` </button> ` | Cierra el elemento ` button `. |
| 1264 | ` </form> ` | Cierra el elemento ` form `. |
| 1265 | ` </div> ` | Cierra el elemento ` div `. |
| 1266 | ` </div> ` | Cierra el elemento ` div `. |
| 1267 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1268 | ` </section> ` | Cierra el elemento ` section `. |
| 1269 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1270 | ` } ` | Abre o cierra los delimitadores de la estructura. |
