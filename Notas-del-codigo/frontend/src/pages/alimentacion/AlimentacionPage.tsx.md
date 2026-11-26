# frontend/src/pages/alimentacion/AlimentacionPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/alimentacion/AlimentacionPage.tsx)

669 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` ArrowDownToLine, ` | Incluye ` ArrowDownToLine ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowUpFromLine, ` | Incluye ` ArrowUpFromLine ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 16 | ` type Alimento = { ` | Declara un tipo con el nombre ` Alimento `. |
| 17 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 18 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 19 | ` stockKg: string; ` | Especifica el valor o tipo de ` stockKg ` mediante ` string `. |
| 20 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` type Entrada = { ` | Declara un tipo con el nombre ` Entrada `. |
| 23 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 24 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 25 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 26 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 27 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 28 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` type DatosAlimentacion = { ` | Declara un tipo con el nombre ` DatosAlimentacion `. |
| 31 | ` inventarioAlimentosV2: Alimento[]; ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` Alimento[] `. |
| 32 | ` entradasAlimentoV2: Entrada[]; ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` Entrada[] `. |
| 33 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` type ResultadoMutation = { ` | Declara un tipo con el nombre ` ResultadoMutation `. |
| 36 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 37 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 38 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` type Formulario = "NINGUNO" \| "ALIMENTO" \| "ENTRADA" \| "CONSUMO"; ` | Declara un tipo con el nombre ` Formulario `. |
| 42 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 43 | ` query InventarioAlimentacion { ` | Declara una operación GraphQL de tipo ` query ` llamada ` InventarioAlimentacion `. |
| 44 | ` inventarioAlimentosV2 { ` | Solicita el campo GraphQL ` inventarioAlimentosV2 ` y abre su selección de campos internos. |
| 45 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 46 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 47 | ` stockKg ` | Solicita los campos GraphQL ` stockKg ` para esta respuesta. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` entradasAlimentoV2 { ` | Solicita el campo GraphQL ` entradasAlimentoV2 ` y abre su selección de campos internos. |
| 51 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 52 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 53 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 54 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 55 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 60 | `` const MUTACION_CREAR = ` `` | Declara ` MUTACION_CREAR ` y le asigna `` ` ``. |
| 61 | ` mutation CrearAlimento($nombre: String!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearAlimento `. |
| 62 | ` crearAlimentoV2(nombre: $nombre) { ` | Solicita el campo GraphQL ` crearAlimentoV2 ` y abre su selección de campos internos. |
| 63 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 64 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 69 | `` const MUTACION_ENTRADA = ` `` | Declara ` MUTACION_ENTRADA ` y le asigna `` ` ``. |
| 70 | ` mutation RegistrarEntrada( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarEntrada `. |
| 71 | ` $alimentoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $alimentoId: ID! `. |
| 72 | ` $cantidadKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidadKg: String! `. |
| 73 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 74 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 75 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` registrarEntradaAlimentoV2( ` | Invoca ` registrarEntradaAlimentoV2 ` con los argumentos indicados. |
| 77 | ` alimentoId: $alimentoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` alimentoId: $alimentoId `. |
| 78 | ` cantidadKg: $cantidadKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadKg: $cantidadKg `. |
| 79 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 80 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 81 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 83 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 88 | `` const MUTACION_CONSUMO = ` `` | Declara ` MUTACION_CONSUMO ` y le asigna `` ` ``. |
| 89 | ` mutation RegistrarConsumo( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarConsumo `. |
| 90 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 91 | ` $alimentoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $alimentoId: ID! `. |
| 92 | ` $cantidadKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidadKg: String! `. |
| 93 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 94 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 95 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` registrarConsumoAlimentoV2( ` | Invoca ` registrarConsumoAlimentoV2 ` con los argumentos indicados. |
| 97 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 98 | ` alimentoId: $alimentoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` alimentoId: $alimentoId `. |
| 99 | ` cantidadKg: $cantidadKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadKg: $cantidadKg `. |
| 100 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 101 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 102 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 104 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 110 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 111 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 112 | `` .find((fila) => fila.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 114 | ` return encontrada ` | Devuelve ` encontrada ` al llamador. |
| 115 | ` ? decodeURIComponent(encontrada.substring(nombre.length + 1)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 116 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` async function obtenerCsrf(): Promise<string> { ` | Declara una función con el nombre ` obtenerCsrf `. |
| 120 | ` const respuesta = await fetch("/api/auth/csrf/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 121 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 122 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 125 | ` throw new Error("No se pudo obtener la protección CSRF."); ` | Interrumpe la operación con ` new Error("No se pudo obtener la protección CSRF."); `. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` const datos = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 130 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 131 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 132 | ` datos.csrfToken \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 133 | ` datos.csrf_token \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 134 | ` datos.token \|\| ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 135 | ` "" ` | Completa la declaración o expresión en ` obtenerCsrf ` con el fragmento indicado. |
| 136 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 140 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 141 | ` variables?: Record<string, unknown>, ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 142 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 143 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 144 | ` const csrf = await obtenerCsrf(); ` | Invoca ` obtenerCsrf ` con los argumentos indicados y guarda el resultado en ` csrf `. |
| 146 | ` const respuesta = await fetch("/graphql/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 147 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 148 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 149 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 150 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 151 | ` ...(csrf ? { "X-CSRFToken": csrf } : {}), ` | Invoca ` ... ` con los argumentos indicados. |
| 152 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` body: JSON.stringify({ query, variables }), ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ query, variables }) `. |
| 154 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 155 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 158 | `` throw new Error(`Error del servidor: ${respuesta.status}`); `` | Interrumpe la operación con `` new Error(`Error del servidor: ${respuesta.status}`); ``. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 162 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 163 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 164 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 166 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 167 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 168 | ` resultado.errors.map((error) => error.message).join("; ") ` | Transforma cada elemento mediante la función indicada. |
| 169 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 173 | ` throw new Error("GraphQL no devolvió datos."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió datos."); `. |
| 174 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` function fechaHoy(): string { ` | Declara una función con el nombre ` fechaHoy `. |
| 180 | ` const fecha = new Date(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 182 | ` const anio = fecha.getFullYear(); ` | Invoca ` fecha.getFullYear ` con los argumentos indicados y guarda el resultado en ` anio `. |
| 183 | ` const mes = String(fecha.getMonth() + 1).padStart(2, "0"); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` mes `. |
| 184 | ` const dia = String(fecha.getDate()).padStart(2, "0"); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 186 | `` return `${anio}-${mes}-${dia}`; `` | Devuelve `` `${anio}-${mes}-${dia}` `` al llamador. |
| 187 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` function formatoKg(valor: string \| number): string { ` | Declara una función con el nombre ` formatoKg `. |
| 190 | `` return `${Number(valor).toLocaleString("es-BO", { `` | Devuelve `` `${Number(valor).toLocaleString("es-BO", { `` al llamador. |
| 191 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 192 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 193 | `` })} kg`; `` | Completa la declaración o expresión en ` formatoKg ` con el fragmento indicado. |
| 194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` function validarCantidad(valor: string): boolean { ` | Declara una función con el nombre ` validarCantidad `. |
| 197 | ` return /^(?:\d+)(?:\.\d{1,2})?$/.test(valor) && ` | Devuelve ` /^(?:\d+)(?:\.\d{1,2})?$/.test(valor) && ` al llamador. |
| 198 | ` Number(valor) > 0; ` | Invoca ` Number ` con los argumentos indicados. |
| 199 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` export default function AlimentacionPage() { ` | Declara una función con el nombre ` AlimentacionPage `. |
| 202 | ` const [datos, setDatos] = useState<DatosAlimentacion>({ ` | Declara ` [datos, setDatos] ` y le asigna ` useState<DatosAlimentacion>({ `. |
| 203 | ` inventarioAlimentosV2: [], ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` [] `. |
| 204 | ` entradasAlimentoV2: [], ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` [] `. |
| 205 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 208 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 209 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 210 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 211 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 212 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 214 | ` const [formulario, setFormulario] = ` | Declara ` [formulario, setFormulario] ` con el tipo o valor que sigue. |
| 215 | ` useState<Formulario>("NINGUNO"); ` | Completa la declaración o expresión en ` AlimentacionPage ` con el fragmento indicado. |
| 217 | ` const [nombre, setNombre] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nombre, setNombre] `. |
| 218 | ` const [alimentoId, setAlimentoId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [alimentoId, setAlimentoId] `. |
| 219 | ` const [loteId, setLoteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [loteId, setLoteId] `. |
| 220 | ` const [cantidadKg, setCantidadKg] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidadKg, setCantidadKg] `. |
| 221 | ` const [fecha, setFecha] = useState(fechaHoy()); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fecha, setFecha] `. |
| 222 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 224 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 225 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 227 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 228 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 230 | ` graphql<DatosAlimentacion>( ` | Completa la declaración o expresión en ` AlimentacionPage ` con el fragmento indicado. |
| 231 | ` CONSULTA, ` | Incluye ` CONSULTA ` en la lista de elementos, argumentos o campos actual. |
| 232 | ` undefined, ` | Incluye ` undefined ` en la lista de elementos, argumentos o campos actual. |
| 233 | ` controller.signal ` | Completa la declaración o expresión en ` AlimentacionPage ` con el fragmento indicado. |
| 234 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` .then((respuesta) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 236 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 237 | ` setDatos(respuesta); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` .catch((err: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 241 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 242 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 243 | ` err instanceof Error ` | Completa la declaración o expresión en ` AlimentacionPage ` con el fragmento indicado. |
| 244 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 245 | ` : "No se pudo cargar Alimentación." ` | Continúa la expresión con ` : "No se pudo cargar Alimentación." `. |
| 246 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 250 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 251 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 252 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 256 | ` }, [recarga]); ` | Completa la declaración o expresión en ` AlimentacionPage ` con el fragmento indicado. |
| 258 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 259 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 260 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` function abrirFormulario(tipo: Formulario) { ` | Declara una función con el nombre ` abrirFormulario `. |
| 263 | ` setFormulario(tipo); ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 264 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 265 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 267 | ` setNombre(""); ` | Invoca ` setNombre ` con los argumentos indicados. |
| 268 | ` setAlimentoId(""); ` | Invoca ` setAlimentoId ` con los argumentos indicados. |
| 269 | ` setLoteId(""); ` | Invoca ` setLoteId ` con los argumentos indicados. |
| 270 | ` setCantidadKg(""); ` | Invoca ` setCantidadKg ` con los argumentos indicados. |
| 271 | ` setFecha(fechaHoy()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 272 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 273 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 276 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 278 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 280 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 281 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 283 | ` let mutacion = ""; ` | Declara ` mutacion ` y le asigna ` "" `. |
| 284 | ` let variables: Record<string, unknown> = {}; ` | Declara ` variables ` y le asigna ` {} `. |
| 285 | ` let campoRespuesta = ""; ` | Declara ` campoRespuesta ` y le asigna ` "" `. |
| 287 | ` if (formulario === "ALIMENTO") { ` | Decide si ejecuta la rama según ` (formulario === "ALIMENTO") `. |
| 288 | ` if (!nombre.trim()) { ` | Decide si ejecuta la rama según ` (!nombre.trim()) `. |
| 289 | ` setError("Escribe el nombre del alimento."); ` | Invoca ` setError ` con los argumentos indicados. |
| 290 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 291 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` mutacion = MUTACION_CREAR; ` | Asigna o pasa ` MUTACION_CREAR; ` al nombre ` mutacion `. |
| 294 | ` variables = { nombre: nombre.trim() }; ` | Asigna o pasa ` { nombre: nombre.trim() }; ` al nombre ` variables `. |
| 295 | ` campoRespuesta = "crearAlimentoV2"; ` | Asigna o pasa ` "crearAlimentoV2"; ` al nombre ` campoRespuesta `. |
| 296 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 297 | ` if (!alimentoId) { ` | Decide si ejecuta la rama según ` (!alimentoId) `. |
| 298 | ` setError("Selecciona un alimento."); ` | Invoca ` setError ` con los argumentos indicados. |
| 299 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 300 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` if (!validarCantidad(cantidadKg)) { ` | Decide si ejecuta la rama según ` (!validarCantidad(cantidadKg)) `. |
| 303 | ` setError("La cantidad debe ser positiva y tener máximo dos decimales."); ` | Invoca ` setError ` con los argumentos indicados. |
| 304 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 305 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` if (!fecha \|\| fecha > fechaHoy()) { ` | Decide si ejecuta la rama según ` (!fecha \|\| fecha > fechaHoy()) `. |
| 308 | ` setError("Selecciona una fecha válida, no futura."); ` | Invoca ` setError ` con los argumentos indicados. |
| 309 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` variables = { ` | Asigna o pasa ` { ` al nombre ` variables `. |
| 313 | ` alimentoId, ` | Incluye ` alimentoId ` en la lista de elementos, argumentos o campos actual. |
| 314 | ` cantidadKg, ` | Incluye ` cantidadKg ` en la lista de elementos, argumentos o campos actual. |
| 315 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 316 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 317 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` if (formulario === "ENTRADA") { ` | Decide si ejecuta la rama según ` (formulario === "ENTRADA") `. |
| 320 | ` mutacion = MUTACION_ENTRADA; ` | Asigna o pasa ` MUTACION_ENTRADA; ` al nombre ` mutacion `. |
| 321 | ` campoRespuesta = "registrarEntradaAlimentoV2"; ` | Asigna o pasa ` "registrarEntradaAlimentoV2"; ` al nombre ` campoRespuesta `. |
| 322 | ` } else if (formulario === "CONSUMO") { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 323 | ` if (!loteId \|\| !/^\d+$/.test(loteId) \|\| Number(loteId) < 1) { ` | Decide si ejecuta la rama según ` (!loteId \|\| !/^\d+$/.test(loteId) \|\| Number(loteId) < 1) `. |
| 324 | ` setError("Introduce un ID de lote válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 325 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 326 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` const alimento = datos.inventarioAlimentosV2.find( ` | Invoca ` datos.inventarioAlimentosV2.find ` con los argumentos indicados y guarda el resultado en ` alimento `. |
| 329 | ` (item) => item.id === alimentoId ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 330 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 332 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 333 | ` alimento && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 334 | ` Number(cantidadKg) > Number(alimento.stockKg) ` | Invoca ` Number ` con los argumentos indicados. |
| 335 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` setError("La cantidad supera el stock informado."); ` | Invoca ` setError ` con los argumentos indicados. |
| 337 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 338 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 340 | ` variables = { ...variables, loteId }; ` | Asigna o pasa ` { ...variables, loteId }; ` al nombre ` variables `. |
| 341 | ` mutacion = MUTACION_CONSUMO; ` | Asigna o pasa ` MUTACION_CONSUMO; ` al nombre ` mutacion `. |
| 342 | ` campoRespuesta = "registrarConsumoAlimentoV2"; ` | Asigna o pasa ` "registrarConsumoAlimentoV2"; ` al nombre ` campoRespuesta `. |
| 343 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 344 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 345 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 348 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 350 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 351 | ` const respuesta = await graphql< ` | Declara ` respuesta ` y le asigna ` await graphql< `. |
| 352 | ` Record<string, ResultadoMutation> ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 353 | ` >(mutacion, variables); ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 355 | ` const resultado = respuesta[campoRespuesta]; ` | Declara ` resultado ` y le asigna ` respuesta[campoRespuesta] `. |
| 357 | ` if (!resultado) { ` | Decide si ejecuta la rama según ` (!resultado) `. |
| 358 | ` throw new Error("No se recibió la respuesta de la operación."); ` | Interrumpe la operación con ` new Error("No se recibió la respuesta de la operación."); `. |
| 359 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 362 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 363 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 364 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 366 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 367 | ` setFormulario("NINGUNO"); ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 368 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 369 | ` } catch (err: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 370 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 371 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 372 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 373 | ` : "No fue posible guardar el registro." ` | Continúa la expresión con ` : "No fue posible guardar el registro." `. |
| 374 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 376 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 377 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` const alimentosFiltrados = datos.inventarioAlimentosV2.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` alimentosFiltrados `. |
| 381 | ` (item) => ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 382 | ` item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ` | Invoca ` item.nombre.toLowerCase ` con los argumentos indicados. |
| 383 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` const stockTotal = datos.inventarioAlimentosV2.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` stockTotal `. |
| 386 | ` (total, item) => total + Number(item.stockKg), ` | Invoca ` Number ` con los argumentos indicados. |
| 387 | ` 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 388 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` const totalEntradas = datos.entradasAlimentoV2.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalEntradas `. |
| 391 | ` (total, item) => total + Number(item.cantidadKg), ` | Invoca ` Number ` con los argumentos indicados. |
| 392 | ` 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 393 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 395 | ` const nombreFormulario = { ` | Declara ` nombreFormulario ` y le asigna ` { `. |
| 396 | ` NINGUNO: "", ` | Especifica el valor o tipo de ` NINGUNO ` mediante ` "" `. |
| 397 | ` ALIMENTO: "Registrar alimento", ` | Especifica el valor o tipo de ` ALIMENTO ` mediante ` "Registrar alimento" `. |
| 398 | ` ENTRADA: "Registrar entrada a bodega", ` | Especifica el valor o tipo de ` ENTRADA ` mediante ` "Registrar entrada a bodega" `. |
| 399 | ` CONSUMO: "Registrar consumo de alimento", ` | Especifica el valor o tipo de ` CONSUMO ` mediante ` "Registrar consumo de alimento" `. |
| 400 | ` }[formulario]; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 402 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 403 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 404 | ` <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between"> ` | Agrupa elementos en un contenedor. |
| 405 | ` <div> ` | Agrupa elementos en un contenedor. |
| 406 | ` <h1 className="text-2xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 407 | ` Alimentación del ganado ` | Aporta texto o contenido al elemento abierto. |
| 408 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 409 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 410 | ` Control de alimentos, existencias, entradas y consumos. ` | Aporta texto o contenido al elemento abierto. |
| 411 | ` </p> ` | Cierra el elemento ` p `. |
| 412 | ` </div> ` | Cierra el elemento ` div `. |
| 414 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 415 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 416 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 417 | ` onClick={actualizar} ` | Define la acción al pulsar mediante ` {actualizar} `. |
| 418 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 419 | ` className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50" `. |
| 420 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 422 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 423 | ` </button> ` | Cierra el elemento ` button `. |
| 425 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 426 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 427 | ` onClick={() => abrirFormulario("ALIMENTO")} ` | Define la acción al pulsar mediante ` {() => abrirFormulario("ALIMENTO")} `. |
| 428 | ` className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white" `. |
| 429 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` <Plus size={17} /> ` | Renderiza el componente ` Plus `. |
| 431 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 432 | ` </button> ` | Cierra el elemento ` button `. |
| 434 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 435 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 436 | ` onClick={() => abrirFormulario("ENTRADA")} ` | Define la acción al pulsar mediante ` {() => abrirFormulario("ENTRADA")} `. |
| 437 | ` className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white" `. |
| 438 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` <ArrowDownToLine size={17} /> ` | Renderiza el componente ` ArrowDownToLine `. |
| 440 | ` Entrada ` | Aporta texto o contenido al elemento abierto. |
| 441 | ` </button> ` | Cierra el elemento ` button `. |
| 443 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 444 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 445 | ` onClick={() => abrirFormulario("CONSUMO")} ` | Define la acción al pulsar mediante ` {() => abrirFormulario("CONSUMO")} `. |
| 446 | ` className="flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white" `. |
| 447 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 448 | ` <ArrowUpFromLine size={17} /> ` | Renderiza el componente ` ArrowUpFromLine `. |
| 449 | ` Consumo ` | Aporta texto o contenido al elemento abierto. |
| 450 | ` </button> ` | Cierra el elemento ` button `. |
| 451 | ` </div> ` | Cierra el elemento ` div `. |
| 452 | ` </div> ` | Cierra el elemento ` div `. |
| 454 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 455 | ` <div role="alert" className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"> ` | Agrupa elementos en un contenedor. |
| 456 | ` <AlertCircle size={20} /> ` | Renderiza el componente ` AlertCircle `. |
| 457 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 458 | ` </div> ` | Cierra el elemento ` div `. |
| 459 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 462 | ` <div role="status" className="flex gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 463 | ` <CheckCircle2 size={20} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 464 | ` <span>{mensaje}</span> ` | Agrupa contenido dentro de una línea. |
| 465 | ` </div> ` | Cierra el elemento ` div `. |
| 466 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` <div className="grid gap-4 md:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 469 | ` <div className="rounded-2xl border bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 470 | ` <Package className="mb-3 text-emerald-600" size={28} /> ` | Renderiza el componente ` Package `. |
| 471 | ` <p className="text-sm text-slate-500">Tipos de alimentos</p> ` | Añade un párrafo. |
| 472 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 473 | ` {datos.inventarioAlimentosV2.length} ` | Aporta texto o contenido al elemento abierto. |
| 474 | ` </p> ` | Cierra el elemento ` p `. |
| 475 | ` </div> ` | Cierra el elemento ` div `. |
| 477 | ` <div className="rounded-2xl border bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 478 | ` <Wheat className="mb-3 text-emerald-600" size={28} /> ` | Renderiza el componente ` Wheat `. |
| 479 | ` <p className="text-sm text-slate-500">Stock informado</p> ` | Añade un párrafo. |
| 480 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 481 | ` {formatoKg(stockTotal)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 482 | ` </p> ` | Cierra el elemento ` p `. |
| 483 | ` </div> ` | Cierra el elemento ` div `. |
| 485 | ` <div className="rounded-2xl border bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 486 | ` <ArrowDownToLine ` | Aporta texto o contenido al elemento abierto. |
| 487 | ` className="mb-3 text-emerald-600" ` | Aplica clases de estilo mediante ` "mb-3 text-emerald-600" `. |
| 488 | ` size={28} ` | Configura el atributo ` size ` mediante ` {28} `. |
| 489 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 490 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 491 | ` Total histórico de entradas ` | Aporta texto o contenido al elemento abierto. |
| 492 | ` </p> ` | Cierra el elemento ` p `. |
| 493 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 494 | ` {formatoKg(totalEntradas)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 495 | ` </p> ` | Cierra el elemento ` p `. |
| 496 | ` </div> ` | Cierra el elemento ` div `. |
| 497 | ` </div> ` | Cierra el elemento ` div `. |
| 499 | ` {formulario !== "NINGUNO" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 500 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 501 | ` <div className="mb-5 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 502 | ` <h2 className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 503 | ` {nombreFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 504 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 506 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 507 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 508 | ` onClick={() => setFormulario("NINGUNO")} ` | Define la acción al pulsar mediante ` {() => setFormulario("NINGUNO")} `. |
| 509 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 510 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 511 | ` className="rounded-lg p-2 hover:bg-slate-100" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 hover:bg-slate-100" `. |
| 512 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` <X size={20} /> ` | Renderiza el componente ` X `. |
| 514 | ` </button> ` | Cierra el elemento ` button `. |
| 515 | ` </div> ` | Cierra el elemento ` div `. |
| 517 | ` <form onSubmit={guardar} className="space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 518 | ` {formulario === "ALIMENTO" ? ( ` | Aporta texto o contenido al elemento abierto. |
| 519 | ` <label className="block"> ` | Etiqueta un campo. |
| 520 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 521 | ` Nombre del alimento ` | Aporta texto o contenido al elemento abierto. |
| 522 | ` </span> ` | Cierra el elemento ` span `. |
| 524 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 525 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 526 | ` value={nombre} ` | Establece el valor mostrado o seleccionado mediante ` {nombre} `. |
| 527 | ` onChange={(e) => setNombre(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setNombre(e.target.value)} `. |
| 528 | ` placeholder="Ejemplo: Pasto, heno, balanceado" ` | Asigna o pasa ` "Ejemplo: Pasto, heno, balanceado" ` al nombre ` placeholder `. |
| 529 | ` className="w-full rounded-xl border p-3 outline-none focus:border-emerald-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border p-3 outline-none focus:border-emerald-500" `. |
| 530 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` </label> ` | Cierra el elemento ` label `. |
| 532 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` <label className="block"> ` | Etiqueta un campo. |
| 535 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 536 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 537 | ` </span> ` | Cierra el elemento ` span `. |
| 539 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 540 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 541 | ` value={alimentoId} ` | Establece el valor mostrado o seleccionado mediante ` {alimentoId} `. |
| 542 | ` onChange={(e) => setAlimentoId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setAlimentoId(e.target.value)} `. |
| 543 | ` className="w-full rounded-xl border bg-white p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border bg-white p-3" `. |
| 544 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 545 | ` <option value="">Seleccionar alimento</option> ` | Define una opción seleccionable. |
| 547 | ` {datos.inventarioAlimentosV2.map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 548 | ` <option key={item.id} value={item.id}> ` | Define una opción seleccionable. |
| 549 | ` {item.nombre} — {formatoKg(item.stockKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 550 | ` </option> ` | Cierra el elemento ` option `. |
| 551 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 552 | ` </select> ` | Cierra el elemento ` select `. |
| 553 | ` </label> ` | Cierra el elemento ` label `. |
| 555 | ` {formulario === "CONSUMO" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 556 | ` <label className="block"> ` | Etiqueta un campo. |
| 557 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 558 | ` ID del lote ` | Aporta texto o contenido al elemento abierto. |
| 559 | ` </span> ` | Cierra el elemento ` span `. |
| 561 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 562 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 563 | ` min="1" ` | Asigna o pasa ` "1" ` al nombre ` min `. |
| 564 | ` step="1" ` | Asigna o pasa ` "1" ` al nombre ` step `. |
| 565 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 566 | ` value={loteId} ` | Establece el valor mostrado o seleccionado mediante ` {loteId} `. |
| 567 | ` onChange={(e) => setLoteId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setLoteId(e.target.value)} `. |
| 568 | ` placeholder="ID del lote de ganado" ` | Asigna o pasa ` "ID del lote de ganado" ` al nombre ` placeholder `. |
| 569 | ` className="w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border p-3" `. |
| 570 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 572 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 573 | ` Utiliza el ID de un lote existente en el módulo Lotes. ` | Aporta texto o contenido al elemento abierto. |
| 574 | ` </p> ` | Cierra el elemento ` p `. |
| 575 | ` </label> ` | Cierra el elemento ` label `. |
| 576 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 578 | ` <div className="grid gap-4 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 579 | ` <label className="block"> ` | Etiqueta un campo. |
| 580 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 581 | ` Cantidad en kg ` | Aporta texto o contenido al elemento abierto. |
| 582 | ` </span> ` | Cierra el elemento ` span `. |
| 584 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 585 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 586 | ` min="0.01" ` | Asigna o pasa ` "0.01" ` al nombre ` min `. |
| 587 | ` step="0.01" ` | Asigna o pasa ` "0.01" ` al nombre ` step `. |
| 588 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 589 | ` value={cantidadKg} ` | Establece el valor mostrado o seleccionado mediante ` {cantidadKg} `. |
| 590 | ` onChange={(e) => setCantidadKg(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCantidadKg(e.target.value)} `. |
| 591 | ` placeholder="0.00" ` | Asigna o pasa ` "0.00" ` al nombre ` placeholder `. |
| 592 | ` className="w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border p-3" `. |
| 593 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` </label> ` | Cierra el elemento ` label `. |
| 596 | ` <label className="block"> ` | Etiqueta un campo. |
| 597 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 598 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 599 | ` </span> ` | Cierra el elemento ` span `. |
| 601 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 602 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 603 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 604 | ` max={fechaHoy()} ` | Asigna o pasa ` {fechaHoy()} ` al nombre ` max `. |
| 605 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 606 | ` onChange={(e) => setFecha(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFecha(e.target.value)} `. |
| 607 | ` className="w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border p-3" `. |
| 608 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 609 | ` </label> ` | Cierra el elemento ` label `. |
| 610 | ` </div> ` | Cierra el elemento ` div `. |
| 612 | ` <label className="block"> ` | Etiqueta un campo. |
| 613 | ` <span className="mb-1 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 614 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 615 | ` </span> ` | Cierra el elemento ` span `. |
| 617 | ` <textarea ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 618 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 619 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 620 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 621 | ` setObservacion(e.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 622 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 623 | ` placeholder="Detalles del movimiento" ` | Asigna o pasa ` "Detalles del movimiento" ` al nombre ` placeholder `. |
| 624 | ` className="w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border p-3" `. |
| 625 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` </label> ` | Cierra el elemento ` label `. |
| 627 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 628 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 630 | ` <div className="flex justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 631 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 632 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 633 | ` onClick={() => setFormulario("NINGUNO")} ` | Define la acción al pulsar mediante ` {() => setFormulario("NINGUNO")} `. |
| 634 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 635 | ` className="rounded-xl border px-5 py-2.5 font-medium" ` | Aplica clases de estilo mediante ` "rounded-xl border px-5 py-2.5 font-medium" `. |
| 636 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 637 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 638 | ` </button> ` | Cierra el elemento ` button `. |
| 640 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 641 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 642 | ` disabled={guardando \|\| cargando} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| cargando} `. |
| 643 | ` className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50" `. |
| 644 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 645 | ` {guardando ? "Guardando..." : "Guardar registro"} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 646 | ` </button> ` | Cierra el elemento ` button `. |
| 647 | ` </div> ` | Cierra el elemento ` div `. |
| 648 | ` </form> ` | Cierra el elemento ` form `. |
| 649 | ` </section> ` | Cierra el elemento ` section `. |
| 650 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` <section className="overflow-hidden rounded-2xl border bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 653 | ` <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between"> ` | Agrupa elementos en un contenedor. |
| 654 | ` <h2 className="text-lg font-semibold"> ` | Muestra el encabezado de una sección. |
| 655 | ` Inventario de alimentos ` | Aporta texto o contenido al elemento abierto. |
| 656 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 658 | ` <label className="flex items-center gap-2 rounded-xl border px-3 py-2"> ` | Etiqueta un campo. |
| 659 | ` <Search size={18} className="text-slate-400" /> ` | Renderiza el componente ` Search `. |
| 661 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 662 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 663 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 664 | ` placeholder="Buscar alimento" ` | Configura el atributo ` placeholder ` mediante ` "Buscar alimento" `. |
| 665 | ` aria-label="Buscar alimento" ` | Proporciona un nombre accesible mediante ` "Buscar alimento" `. |
| 666 | ` className="bg-transparent text-sm outline-none" ` | Aplica clases de estilo mediante ` "bg-transparent text-sm outline-none" `. |
| 667 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 668 | ` </label> ` | Cierra el elemento ` label `. |
| 669 | ` </div> ` | Cierra el elemento ` div `. |
| 671 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 672 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 673 | ` <thead className="bg-slate-50"> ` | Agrupa las filas de encabezado. |
| 674 | ` <tr> ` | Define una fila de la tabla. |
| 675 | ` <th className="px-5 py-3">Alimento</th> ` | Define una celda de encabezado. |
| 676 | ` <th className="px-5 py-3">Stock</th> ` | Define una celda de encabezado. |
| 677 | ` <th className="px-5 py-3">Estado</th> ` | Define una celda de encabezado. |
| 678 | ` </tr> ` | Cierra el elemento ` tr `. |
| 679 | ` </thead> ` | Cierra el elemento ` thead `. |
| 681 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 682 | ` {alimentosFiltrados.map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 683 | ` <tr key={item.id}> ` | Define una fila de la tabla. |
| 684 | ` <td className="px-5 py-4 font-medium"> ` | Define una celda de datos. |
| 685 | ` {item.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 686 | ` </td> ` | Cierra el elemento ` td `. |
| 688 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 689 | ` {formatoKg(item.stockKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 690 | ` </td> ` | Cierra el elemento ` td `. |
| 692 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 693 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 694 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${ ``. |
| 695 | ` Number(item.stockKg) > 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 696 | ` ? "bg-emerald-100 text-emerald-700" ` | Continúa la expresión con ` ? "bg-emerald-100 text-emerald-700" `. |
| 697 | ` : "bg-amber-100 text-amber-700" ` | Continúa la expresión con ` : "bg-amber-100 text-amber-700" `. |
| 698 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` {Number(item.stockKg) > 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 701 | ` ? "Disponible" ` | Continúa la expresión con ` ? "Disponible" `. |
| 702 | ` : "Sin stock"} ` | Continúa la expresión con ` : "Sin stock"} `. |
| 703 | ` </span> ` | Cierra el elemento ` span `. |
| 704 | ` </td> ` | Cierra el elemento ` td `. |
| 705 | ` </tr> ` | Cierra el elemento ` tr `. |
| 706 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 708 | ` {!alimentosFiltrados.length && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 709 | ` <tr> ` | Define una fila de la tabla. |
| 710 | ` <td colSpan={3} className="p-6 text-center text-slate-500"> ` | Define una celda de datos. |
| 711 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 712 | ` ? "Cargando..." ` | Continúa la expresión con ` ? "Cargando..." `. |
| 713 | ` : "No se encontraron alimentos."} ` | Continúa la expresión con ` : "No se encontraron alimentos."} `. |
| 714 | ` </td> ` | Cierra el elemento ` td `. |
| 715 | ` </tr> ` | Cierra el elemento ` tr `. |
| 716 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 717 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 718 | ` </table> ` | Cierra el elemento ` table `. |
| 719 | ` </div> ` | Cierra el elemento ` div `. |
| 720 | ` </section> ` | Cierra el elemento ` section `. |
| 722 | ` <section className="overflow-hidden rounded-2xl border bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 723 | ` <div className="border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 724 | ` <h2 className="text-lg font-semibold"> ` | Muestra el encabezado de una sección. |
| 725 | ` Historial de entradas ` | Aporta texto o contenido al elemento abierto. |
| 726 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 727 | ` </div> ` | Cierra el elemento ` div `. |
| 729 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 730 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 731 | ` <thead className="bg-slate-50"> ` | Agrupa las filas de encabezado. |
| 732 | ` <tr> ` | Define una fila de la tabla. |
| 733 | ` <th className="px-5 py-3">Fecha</th> ` | Define una celda de encabezado. |
| 734 | ` <th className="px-5 py-3">Alimento</th> ` | Define una celda de encabezado. |
| 735 | ` <th className="px-5 py-3">Cantidad</th> ` | Define una celda de encabezado. |
| 736 | ` <th className="px-5 py-3">Observación</th> ` | Define una celda de encabezado. |
| 737 | ` </tr> ` | Cierra el elemento ` tr `. |
| 738 | ` </thead> ` | Cierra el elemento ` thead `. |
| 740 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 741 | ` {datos.entradasAlimentoV2.map((entrada) => ( ` | Transforma cada elemento mediante la función indicada. |
| 742 | ` <tr key={entrada.id}> ` | Define una fila de la tabla. |
| 743 | ` <td className="px-5 py-4">{entrada.fecha}</td> ` | Define una celda de datos. |
| 744 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 745 | ` {entrada.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 746 | ` </td> ` | Cierra el elemento ` td `. |
| 747 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 748 | ` {formatoKg(entrada.cantidadKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 749 | ` </td> ` | Cierra el elemento ` td `. |
| 750 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 751 | ` {entrada.observacion \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 752 | ` </td> ` | Cierra el elemento ` td `. |
| 753 | ` </tr> ` | Cierra el elemento ` tr `. |
| 754 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 756 | ` {!datos.entradasAlimentoV2.length && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 757 | ` <tr> ` | Define una fila de la tabla. |
| 758 | ` <td colSpan={4} className="p-6 text-center text-slate-500"> ` | Define una celda de datos. |
| 759 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 760 | ` ? "Cargando..." ` | Continúa la expresión con ` ? "Cargando..." `. |
| 761 | ` : "No hay entradas registradas."} ` | Continúa la expresión con ` : "No hay entradas registradas."} `. |
| 762 | ` </td> ` | Cierra el elemento ` td `. |
| 763 | ` </tr> ` | Cierra el elemento ` tr `. |
| 764 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 765 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 766 | ` </table> ` | Cierra el elemento ` table `. |
| 767 | ` </div> ` | Cierra el elemento ` div `. |
| 768 | ` </section> ` | Cierra el elemento ` section `. |
| 769 | ` </div> ` | Cierra el elemento ` div `. |
| 770 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 771 | ` } ` | Abre o cierra los delimitadores de la estructura. |
