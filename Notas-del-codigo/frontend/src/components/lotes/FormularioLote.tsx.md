# frontend/src/components/lotes/FormularioLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/FormularioLote.tsx)

378 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 10 | ` import { CamposSexoInicialLote, leerSexoInicial } from "./SexoInicialLote"; ` | Importa los símbolos indicados desde ` ./SexoInicialLote `. |
| 12 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 13 | ` onCerrar: () => void; ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 14 | ` onGuardado: () => void; ` | Especifica el valor o tipo de ` onGuardado ` mediante ` () => void `. |
| 15 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 17 | ` type ResultadoCrearLote = { ` | Declara un tipo con el nombre ` ResultadoCrearLote `. |
| 18 | ` crearLote: { ` | Especifica el valor o tipo de ` crearLote ` mediante ` { `. |
| 19 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 20 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 21 | ` loteId: number \| null; ` | Especifica el valor o tipo de ` loteId ` mediante ` number \| null `. |
| 22 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 27 | `` const MUTACION_CREAR_LOTE = ` `` | Declara ` MUTACION_CREAR_LOTE ` y le asigna `` ` ``. |
| 28 | ` mutation NuevoLote($datos: RegistroLoteInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` NuevoLote `. |
| 29 | ` crearLote(datos: $datos) { ` | Solicita el campo GraphQL ` crearLote ` y abre su selección de campos internos. |
| 30 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 31 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 32 | ` loteId ` | Solicita los campos GraphQL ` loteId ` para esta respuesta. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` function fechaBolivia(): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 38 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 39 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 40 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 41 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 42 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 43 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 45 | ` const valor = (tipo: string) => ` | Declara ` valor ` y le asigna ` (tipo: string) => `. |
| 46 | ` partes.find((parte) => parte.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 48 | `` return `${valor("year")}-${valor("month")}-${valor("day")}`; `` | Devuelve `` `${valor("year")}-${valor("month")}-${valor("day")}` `` al llamador. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 52 | ` const parte = document.cookie ` | Declara ` parte ` y le asigna ` document.cookie `. |
| 53 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 54 | ` .map((item) => item.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 55 | `` .find((item) => item.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 57 | ` return parte ` | Devuelve ` parte ` al llamador. |
| 58 | ` ? decodeURIComponent(parte.slice(nombre.length + 1)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 59 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` function generarCodigoLote(): string { ` | Declara una función con el nombre ` generarCodigoLote `. |
| 63 | ` const fecha = Date.now().toString(36).toUpperCase(); ` | Invoca ` Date.now ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 65 | ` const aleatorio = Math.random() ` | Invoca ` Math.random ` con los argumentos indicados y guarda el resultado en ` aleatorio `. |
| 66 | ` .toString(36) ` | Invoca ` .toString ` con los argumentos indicados. |
| 67 | ` .slice(2, 8) ` | Invoca ` .slice ` con los argumentos indicados. |
| 68 | ` .toUpperCase(); ` | Invoca ` .toUpperCase ` con los argumentos indicados. |
| 70 | `` return `LOT-${fecha}-${aleatorio}`; `` | Devuelve `` `LOT-${fecha}-${aleatorio}` `` al llamador. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` export default function FormularioLote({ ` | Declara una función con el nombre ` FormularioLote `. |
| 74 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 75 | ` onGuardado, ` | Incluye ` onGuardado ` en la lista de elementos, argumentos o campos actual. |
| 76 | ` }: Props) { ` | Completa la declaración o expresión en ` FormularioLote ` con el fragmento indicado. |
| 77 | ` const [nombre, setNombre] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [nombre, setNombre] `. |
| 78 | ` const [cantidad, setCantidad] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 79 | ` const [sexo, setSexo] = useState({ machos: "", hembras: "" }); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [sexo, setSexo] `. |
| 80 | ` const [fechaInicio, setFechaInicio] = ` | Declara ` [fechaInicio, setFechaInicio] ` con el tipo o valor que sigue. |
| 81 | ` useState(fechaBolivia); ` | Declara un estado de React y la función para actualizarlo. |
| 83 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 84 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 86 | ` const cantidadNumero = Number(cantidad); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` cantidadNumero `. |
| 88 | ` const cantidadCorrecta = ` | Declara ` cantidadCorrecta ` con el tipo o valor que sigue. |
| 89 | ` /^\d+$/.test(cantidad.trim()) && ` | Invoca ` .test ` con los argumentos indicados. |
| 90 | ` Number.isSafeInteger(cantidadNumero) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 91 | ` cantidadNumero > 0; ` | Completa la declaración o expresión en ` FormularioLote ` con el fragmento indicado. |
| 93 | ` function fechaValida(valor: string): boolean { ` | Declara una función con el nombre ` fechaValida `. |
| 94 | ` if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) { ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) `. |
| 95 | ` return false; ` | Devuelve ` false ` al llamador. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | `` const fecha = new Date(`${valor}T00:00:00Z`); `` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 100 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 101 | ` Number.isFinite(fecha.getTime()) && ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 102 | ` fecha.toISOString().slice(0, 10) === valor && ` | Invoca ` fecha.toISOString ` con los argumentos indicados. |
| 103 | ` valor <= fechaBolivia() ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 104 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` // ========================================== ` | Comentario o separador visual del código. |
| 108 | ` // CREAR LOTE CON CANTIDAD INICIAL REAL ` | Comentario que describe ` CREAR LOTE CON CANTIDAD INICIAL REAL `. |
| 109 | ` // ========================================== ` | Comentario o separador visual del código. |
| 111 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 112 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 113 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 116 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 118 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 120 | ` if (!nombre.trim()) { ` | Decide si ejecuta la rama según ` (!nombre.trim()) `. |
| 121 | ` setError("Ingresá el nombre del lote."); ` | Invoca ` setError ` con los argumentos indicados. |
| 122 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` if (!cantidadCorrecta) { ` | Decide si ejecuta la rama según ` (!cantidadCorrecta) `. |
| 126 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 127 | ` "Ingresá una cantidad válida de bovinos, mayor que cero." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 128 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` const composicion = leerSexoInicial(sexo, cantidadNumero); ` | Invoca ` leerSexoInicial ` con los argumentos indicados y guarda el resultado en ` composicion `. |
| 133 | ` if (!composicion) { ` | Decide si ejecuta la rama según ` (!composicion) `. |
| 134 | ` setError("Ingresá cantidades enteras de machos y hembras que no superen el total del lote."); ` | Invoca ` setError ` con los argumentos indicados. |
| 135 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 136 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` if (!fechaValida(fechaInicio)) { ` | Decide si ejecuta la rama según ` (!fechaValida(fechaInicio)) `. |
| 139 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 140 | ` "Seleccioná una fecha de inicio válida, no futura." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 141 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 143 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 147 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 148 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 149 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 150 | ` { credentials: "include" } ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 151 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 154 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 155 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 156 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` const csrfDatos = ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 160 | ` (await csrfRespuesta.json()) as { ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 161 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 162 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 163 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 166 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 167 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 168 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 169 | ` ""; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 171 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 172 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 173 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 174 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 178 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 179 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 181 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 182 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 183 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 184 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 185 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 187 | ` query: MUTACION_CREAR_LOTE, ` | Especifica el valor o tipo de ` query ` mediante ` MUTACION_CREAR_LOTE `. |
| 188 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 189 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 190 | ` codigo: generarCodigoLote(), ` | Especifica el valor o tipo de ` codigo ` mediante ` generarCodigoLote() `. |
| 191 | ` nombre: nombre.trim(), ` | Especifica el valor o tipo de ` nombre ` mediante ` nombre.trim() `. |
| 192 | ` descripcion: "", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "" `. |
| 193 | ` estado: "ACTIVO", ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" `. |
| 194 | ` cantidadInicial: cantidadNumero, ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` cantidadNumero `. |
| 195 | ` ...composicion, ` | Continúa la expresión con ` ...composicion, `. |
| 196 | ` fechaInicio, ` | Incluye ` fechaInicio ` en la lista de elementos, argumentos o campos actual. |
| 197 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 204 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 205 | `` `Django respondió con HTTP ${respuesta.status}.` `` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 206 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 210 | ` (await respuesta.json()) as { ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 211 | ` data?: ResultadoCrearLote \| null; ` | Define la propiedad opcional ` data ` mediante ` ResultadoCrearLote \| null `. |
| 212 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 213 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 216 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 217 | ` resultado.errors ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 218 | ` .map((item) => item.message) ` | Transforma cada elemento mediante la función indicada. |
| 219 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 220 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` const creado = resultado.data?.crearLote; ` | Declara ` creado ` y le asigna ` resultado.data?.crearLote `. |
| 225 | ` if (!creado?.exito \|\| !creado.loteId) { ` | Decide si ejecuta la rama según ` (!creado?.exito \|\| !creado.loteId) `. |
| 226 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 227 | ` creado?.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 228 | ` "No se pudo crear el lote." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 229 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` // Se guarda cantidadInicial en Lote. ` | Comentario que describe ` Se guarda cantidadInicial en Lote. `. |
| 233 | ` // No se crean fichas individuales de Ganado. ` | Comentario que describe ` No se crean fichas individuales de Ganado. `. |
| 234 | ` onGuardado(); ` | Invoca ` onGuardado ` con los argumentos indicados. |
| 236 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 237 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 238 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 239 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 240 | ` : "No se pudo crear el lote." ` | Continúa la expresión con ` : "No se pudo crear el lote." `. |
| 241 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 243 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 244 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 248 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 250 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 251 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 252 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 253 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 254 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 255 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 256 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` <section ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 259 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 260 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 261 | ` aria-labelledby="titulo-nuevo-lote" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-nuevo-lote" `. |
| 262 | ` className="relative z-10 flex max-h-[96dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[28px] bg-[#f3f4f7] shadow-2xl sm:rounded-[28px]" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[96dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[28px] bg-[#f3f4f7] shadow-2xl sm:rounded-[28px]" `. |
| 263 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` {/* ENCABEZADO AMARILLO */} ` | Comentario que describe ` ENCABEZADO AMARILLO `. |
| 267 | ` <header className="bg-[#ffff67] px-6 pb-8 pt-6"> ` | Identifica el encabezado de la página o sección. |
| 269 | ` <div className="flex items-center gap-4"> ` | Agrupa elementos en un contenedor. |
| 270 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 271 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 272 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 273 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 274 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 275 | ` className="rounded-xl p-2 text-slate-900 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl p-2 text-slate-900 disabled:opacity-50" `. |
| 276 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` <X size={26} /> ` | Renderiza el componente ` X `. |
| 278 | ` </button> ` | Cierra el elemento ` button `. |
| 280 | ` <h2 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 281 | ` id="titulo-nuevo-lote" ` | Asigna o pasa ` "titulo-nuevo-lote" ` al nombre ` id `. |
| 282 | ` className="text-2xl font-extrabold text-slate-950" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold text-slate-950" `. |
| 283 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` Nuevo lote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 285 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 286 | ` </div> ` | Cierra el elemento ` div `. |
| 288 | ` <label ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 289 | ` htmlFor="nombre-lote" ` | Asigna o pasa ` "nombre-lote" ` al nombre ` htmlFor `. |
| 290 | ` className="mt-8 block text-2xl font-extrabold text-slate-950" ` | Aplica clases de estilo mediante ` "mt-8 block text-2xl font-extrabold text-slate-950" `. |
| 291 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` ¿Cómo se llama el lote? ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 293 | ` </label> ` | Cierra el elemento ` label `. |
| 295 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 296 | ` id="nombre-lote" ` | Asigna o pasa ` "nombre-lote" ` al nombre ` id `. |
| 297 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 298 | ` autoFocus ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 299 | ` maxLength={120} ` | Asigna o pasa ` {120} ` al nombre ` maxLength `. |
| 300 | ` placeholder="Ej.: Lote Noviembre 2026" ` | Asigna o pasa ` "Ej.: Lote Noviembre 2026" ` al nombre ` placeholder `. |
| 301 | ` value={nombre} ` | Establece el valor mostrado o seleccionado mediante ` {nombre} `. |
| 302 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 303 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 304 | ` setNombre(e.target.value) ` | Invoca ` setNombre ` con los argumentos indicados. |
| 305 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` className="mt-4 w-full rounded-2xl border-2 border-[#1c2c50] bg-white px-5 py-4 text-base text-slate-950 outline-none focus:ring-2 focus:ring-sky-300" ` | Aplica clases de estilo mediante ` "mt-4 w-full rounded-2xl border-2 border-[#1c2c50] bg-white px-5 py-4 text-base text-slate-950 outline-none focus:ring-2 focus:ring-sk… `. |
| 307 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` </header> ` | Cierra el elemento ` header `. |
| 310 | ` {/* FORMULARIO */} ` | Comentario que describe ` FORMULARIO `. |
| 312 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 313 | ` onSubmit={(e) => void guardar(e)} ` | Define la acción al enviar el formulario mediante ` {(e) => void guardar(e)} `. |
| 314 | ` className="flex min-h-0 flex-1 flex-col overflow-y-auto" ` | Aplica clases de estilo mediante ` "flex min-h-0 flex-1 flex-col overflow-y-auto" `. |
| 315 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` <div className="-mt-4 mx-4 rounded-[28px] bg-white px-5 py-6 shadow-sm sm:mx-6"> ` | Agrupa elementos en un contenedor. |
| 318 | ` <p className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 319 | ` Datos del lote ` | Aporta texto o contenido al elemento abierto. |
| 320 | ` </p> ` | Cierra el elemento ` p `. |
| 322 | ` {/* CANTIDAD REAL DE INGRESO */} ` | Comentario que describe ` CANTIDAD REAL DE INGRESO `. |
| 324 | ` <label ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 325 | ` htmlFor="cantidad-bovinos" ` | Asigna o pasa ` "cantidad-bovinos" ` al nombre ` htmlFor `. |
| 326 | ` className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-4 border-b border-slate-200 pb-5" `. |
| 327 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` <span className="text-sm font-semibold text-slate-900 sm:text-base"> ` | Agrupa contenido dentro de una línea. |
| 329 | ` Bovinos que ingresaron ` | Aporta texto o contenido al elemento abierto. |
| 330 | ` </span> ` | Cierra el elemento ` span `. |
| 332 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 333 | ` id="cantidad-bovinos" ` | Asigna o pasa ` "cantidad-bovinos" ` al nombre ` id `. |
| 334 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 335 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 336 | ` inputMode="numeric" ` | Asigna o pasa ` "numeric" ` al nombre ` inputMode `. |
| 337 | ` min={1} ` | Asigna o pasa ` {1} ` al nombre ` min `. |
| 338 | ` step={1} ` | Asigna o pasa ` {1} ` al nombre ` step `. |
| 339 | ` placeholder="0" ` | Asigna o pasa ` "0" ` al nombre ` placeholder `. |
| 340 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 341 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 342 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 343 | ` setCantidad(e.target.value) ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 344 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` className="w-32 rounded-2xl bg-[#f5f6f8] px-4 py-3 text-right text-lg font-semibold outline-none focus:ring-2 focus:ring-yellow-300" ` | Aplica clases de estilo mediante ` "w-32 rounded-2xl bg-[#f5f6f8] px-4 py-3 text-right text-lg font-semibold outline-none focus:ring-2 focus:ring-yellow-300" `. |
| 346 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 347 | ` </label> ` | Cierra el elemento ` label `. |
| 349 | ` <CamposSexoInicialLote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 350 | ` campos={sexo} ` | Asigna o pasa ` {sexo} ` al nombre ` campos `. |
| 351 | ` onChange={setSexo} ` | Define la acción al cambiar el valor mediante ` {setSexo} `. |
| 352 | ` cantidadInicial={cantidadCorrecta ? cantidadNumero : 0} ` | Asigna o pasa ` {cantidadCorrecta ? cantidadNumero : 0} ` al nombre ` cantidadInicial `. |
| 353 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 354 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 358 | ` <label ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 359 | ` htmlFor="fecha-inicio-lote" ` | Asigna o pasa ` "fecha-inicio-lote" ` al nombre ` htmlFor `. |
| 360 | ` className="flex items-center justify-between gap-4 py-5" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-4 py-5" `. |
| 361 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` <span className="text-sm font-semibold text-slate-900 sm:text-base"> ` | Agrupa contenido dentro de una línea. |
| 363 | ` Fecha de inicio ` | Aporta texto o contenido al elemento abierto. |
| 365 | ` <span className="mt-1 block text-xs font-normal text-slate-400"> ` | Agrupa contenido dentro de una línea. |
| 366 | ` El lote comienza su día 1 en esta fecha ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` </span> ` | Cierra el elemento ` span `. |
| 368 | ` </span> ` | Cierra el elemento ` span `. |
| 370 | ` <span className="relative shrink-0"> ` | Agrupa contenido dentro de una línea. |
| 371 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 372 | ` id="fecha-inicio-lote" ` | Configura el atributo ` id ` mediante ` "fecha-inicio-lote" `. |
| 373 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 374 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 375 | ` max={fechaBolivia()} ` | Configura el atributo ` max ` mediante ` {fechaBolivia()} `. |
| 376 | ` value={fechaInicio} ` | Establece el valor mostrado o seleccionado mediante ` {fechaInicio} `. |
| 377 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 378 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 379 | ` setFechaInicio(e.target.value) ` | Invoca ` setFechaInicio ` con los argumentos indicados. |
| 380 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` className="w-[158px] rounded-xl bg-[#f5f6f8] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-300 sm:w-[190px]" ` | Aplica clases de estilo mediante ` "w-[158px] rounded-xl bg-[#f5f6f8] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-300 sm:w-[190px]" `. |
| 382 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 384 | ` <CalendarDays ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 385 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 386 | ` className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" `. |
| 387 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 388 | ` </span> ` | Cierra el elemento ` span `. |
| 389 | ` </label> ` | Cierra el elemento ` label `. |
| 391 | ` {/* VISTA PREVIA DEL INVENTARIO */} ` | Comentario que describe ` VISTA PREVIA DEL INVENTARIO `. |
| 393 | ` {cantidadCorrecta && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 394 | ` <div className="rounded-2xl bg-emerald-50 px-4 py-4 text-emerald-900"> ` | Agrupa elementos en un contenedor. |
| 395 | ` <p className="flex items-center gap-2 font-bold"> ` | Añade un párrafo. |
| 396 | ` <CheckCircle2 size={20} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 398 | ` {cantidadNumero.toLocaleString("es-BO")} bovinos iniciados ` | Invoca ` cantidadNumero.toLocaleString ` con los argumentos indicados. |
| 399 | ` </p> ` | Cierra el elemento ` p `. |
| 401 | ` <p className="mt-1 text-sm"> ` | Añade un párrafo. |
| 402 | ` {cantidadNumero.toLocaleString("es-BO")} cabezas en el inventario inicial del lote. ` | Invoca ` cantidadNumero.toLocaleString ` con los argumentos indicados. |
| 403 | ` </p> ` | Cierra el elemento ` p `. |
| 404 | ` </div> ` | Cierra el elemento ` div `. |
| 405 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` <p className="mt-4 text-xs leading-relaxed text-slate-500"> ` | Añade un párrafo. |
| 408 | ` Al crear el lote se registra esta cantidad ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` inicial. No es necesario crear una ficha ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` por cada bovino. ` | Aporta texto o contenido al elemento abierto. |
| 411 | ` </p> ` | Cierra el elemento ` p `. |
| 412 | ` </div> ` | Cierra el elemento ` div `. |
| 414 | ` {/* ERRORES */} ` | Comentario que describe ` ERRORES `. |
| 416 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 417 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 418 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 419 | ` className="mx-4 mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700" ` | Aplica clases de estilo mediante ` "mx-4 mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700" `. |
| 420 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 422 | ` </p> ` | Cierra el elemento ` p `. |
| 423 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` {/* BOTÓN DE CREACIÓN */} ` | Comentario que describe ` BOTÓN DE CREACIÓN `. |
| 427 | ` <div className="sticky bottom-0 mt-auto bg-white px-4 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 428 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 429 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 430 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 431 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-4 text-base font-extrabold text-slate-950 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-4 text-base font-extrabold text-slate-950 disabled:opa… `. |
| 432 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 434 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 435 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 436 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 437 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 440 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 442 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 443 | ` ? "Guardando lote..." ` | Continúa la expresión con ` ? "Guardando lote..." `. |
| 444 | ` : "Crear lote"} ` | Continúa la expresión con ` : "Crear lote"} `. |
| 445 | ` </button> ` | Cierra el elemento ` button `. |
| 446 | ` </div> ` | Cierra el elemento ` div `. |
| 448 | ` </form> ` | Cierra el elemento ` form `. |
| 449 | ` </section> ` | Cierra el elemento ` section `. |
| 450 | ` </div> ` | Cierra el elemento ` div `. |
| 451 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` } ` | Abre o cierra los delimitadores de la estructura. |
