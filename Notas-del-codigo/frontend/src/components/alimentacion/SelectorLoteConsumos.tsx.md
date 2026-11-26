# frontend/src/components/alimentacion/SelectorLoteConsumos.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/alimentacion/SelectorLoteConsumos.tsx)

286 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 10 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 11 | ` obtenerLotesAdministrativos, ` | Incluye ` obtenerLotesAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 13 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` LoteAdministrativo ` con el fragmento indicado. |
| 15 | ` type Consumo = { ` | Declara un tipo con el nombre ` Consumo `. |
| 16 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 17 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 18 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 19 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 20 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 21 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 24 | ` loteId: string; ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 25 | ` onCambiarLote: (id: string) => void; ` | Especifica el valor o tipo de ` onCambiarLote ` mediante ` (id: string) => void `. |
| 26 | ` recarga: number; ` | Especifica el valor o tipo de ` recarga ` mediante ` number `. |
| 27 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 29 | `` const CONSULTA_CONSUMOS = ` `` | Declara ` CONSULTA_CONSUMOS ` y le asigna `` ` ``. |
| 30 | ` query ConsultarConsumosLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConsultarConsumosLote `. |
| 31 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 32 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 33 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 34 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 35 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 36 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 37 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 39 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` function formatoKg(cantidad: string \| number) { ` | Declara una función con el nombre ` formatoKg `. |
| 42 | `` return `${Number(cantidad).toLocaleString("es-BO", { `` | Devuelve `` `${Number(cantidad).toLocaleString("es-BO", { `` al llamador. |
| 43 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 44 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 45 | `` })} kg`; `` | Completa la declaración o expresión en ` formatoKg ` con el fragmento indicado. |
| 46 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` async function consultarConsumos( ` | Declara una función con el nombre ` consultarConsumos `. |
| 49 | ` loteId: string, ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 50 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 51 | ` ): Promise<Consumo[]> { ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 52 | ` const respuesta = await fetch("/graphql/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 53 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 54 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 55 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 56 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 57 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 59 | ` query: CONSULTA_CONSUMOS, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_CONSUMOS `. |
| 60 | ` variables: { loteId }, ` | Especifica el valor o tipo de ` variables ` mediante ` { loteId } `. |
| 61 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 63 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 66 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 67 | `` `Error HTTP ${respuesta.status} al consultar consumos.` `` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 68 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 72 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 73 | ` consumosLoteV2: Consumo[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Consumo[] `. |
| 74 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 76 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 78 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 79 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 80 | ` resultado.errors ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 81 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 82 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 83 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 87 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 88 | ` "El servidor no devolvió el historial de consumos." ` | Completa la declaración o expresión en ` consultarConsumos ` con el fragmento indicado. |
| 89 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` return resultado.data.consumosLoteV2; ` | Devuelve ` resultado.data.consumosLoteV2 ` al llamador. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` export default function SelectorLoteConsumos({ ` | Declara una función con el nombre ` SelectorLoteConsumos `. |
| 96 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` onCambiarLote, ` | Incluye ` onCambiarLote ` en la lista de elementos, argumentos o campos actual. |
| 98 | ` recarga, ` | Incluye ` recarga ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` }: Props) { ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 100 | ` const [lotes, setLotes] = useState<LoteAdministrativo[]>([]); ` | Declara ` [lotes, setLotes] ` y le asigna ` useState<LoteAdministrativo[]>([]) `. |
| 101 | ` const [consumos, setConsumos] = useState<Consumo[]>([]); ` | Declara ` [consumos, setConsumos] ` y le asigna ` useState<Consumo[]>([]) `. |
| 103 | ` const [cargandoLotes, setCargandoLotes] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoLotes, setCargandoLotes] `. |
| 104 | ` const [cargandoConsumos, setCargandoConsumos] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoConsumos, setCargandoConsumos] `. |
| 106 | ` const [errorLotes, setErrorLotes] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorLotes, setErrorLotes] `. |
| 107 | ` const [errorConsumos, setErrorConsumos] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorConsumos, setErrorConsumos] `. |
| 109 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 110 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 112 | ` setCargandoLotes(true); ` | Invoca ` setCargandoLotes ` con los argumentos indicados. |
| 113 | ` setErrorLotes(""); ` | Invoca ` setErrorLotes ` con los argumentos indicados. |
| 115 | ` obtenerLotesAdministrativos(controller.signal) ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados. |
| 116 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 117 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 118 | ` setLotes(resultado); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` .catch((error: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 122 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 123 | ` setErrorLotes( ` | Invoca ` setErrorLotes ` con los argumentos indicados. |
| 124 | ` error instanceof Error ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 125 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 126 | ` : "No se pudieron cargar los lotes." ` | Continúa la expresión con ` : "No se pudieron cargar los lotes." `. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 131 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 132 | ` setCargandoLotes(false); ` | Invoca ` setCargandoLotes ` con los argumentos indicados. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 137 | ` }, [recarga]); ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 139 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 140 | ` if (!loteId) { ` | Decide si ejecuta la rama según ` (!loteId) `. |
| 141 | ` setConsumos([]); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 142 | ` setErrorConsumos(""); ` | Invoca ` setErrorConsumos ` con los argumentos indicados. |
| 143 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 144 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 148 | ` setCargandoConsumos(true); ` | Invoca ` setCargandoConsumos ` con los argumentos indicados. |
| 149 | ` setErrorConsumos(""); ` | Invoca ` setErrorConsumos ` con los argumentos indicados. |
| 150 | ` setConsumos([]); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 152 | ` consultarConsumos(loteId, controller.signal) ` | Invoca ` consultarConsumos ` con los argumentos indicados. |
| 153 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 154 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 155 | ` setConsumos(resultado); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` .catch((error: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 159 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 160 | ` setErrorConsumos( ` | Invoca ` setErrorConsumos ` con los argumentos indicados. |
| 161 | ` error instanceof Error ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 162 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 163 | ` : "No se pudieron cargar los consumos." ` | Continúa la expresión con ` : "No se pudieron cargar los consumos." `. |
| 164 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 168 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 169 | ` setCargandoConsumos(false); ` | Invoca ` setCargandoConsumos ` con los argumentos indicados. |
| 170 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 174 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 176 | ` const loteSeleccionado = lotes.find( ` | Invoca ` lotes.find ` con los argumentos indicados y guarda el resultado en ` loteSeleccionado `. |
| 177 | ` (lote) => String(lote.id) === loteId ` | Invoca ` String ` con los argumentos indicados. |
| 178 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` const totalConsumido = consumos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalConsumido `. |
| 181 | ` (total, consumo) => ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 182 | ` total + Number(consumo.cantidadKg), ` | Invoca ` Number ` con los argumentos indicados. |
| 183 | ` 0 ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 187 | ` <div className="space-y-5"> ` | Agrupa elementos en un contenedor. |
| 188 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 189 | ` <div className="mb-4 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 190 | ` <Beef className="text-emerald-600" size={22} /> ` | Renderiza el componente ` Beef `. |
| 192 | ` <h2 className="text-lg font-semibold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 193 | ` Seleccionar lote de ganado ` | Aporta texto o contenido al elemento abierto. |
| 194 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 195 | ` </div> ` | Cierra el elemento ` div `. |
| 197 | ` <label className="block"> ` | Etiqueta un campo. |
| 198 | ` <span className="mb-2 block text-sm font-medium text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 199 | ` Lote ` | Aporta texto o contenido al elemento abierto. |
| 200 | ` </span> ` | Cierra el elemento ` span `. |
| 202 | ` <select ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 203 | ` required ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 204 | ` value={loteId} ` | Establece el valor mostrado o seleccionado mediante ` {loteId} `. |
| 205 | ` onChange={(e) => onCambiarLote(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => onCambiarLote(e.target.value)} `. |
| 206 | ` disabled={cargandoLotes} ` | Determina si el control está deshabilitado mediante ` {cargandoLotes} `. |
| 207 | ` className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-emerald-500 disabled:opacity-60" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-emerald-500 disabled:opacity-60" `. |
| 208 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` <option value=""> ` | Define una opción seleccionable. |
| 210 | ` {cargandoLotes ` | Aporta texto o contenido al elemento abierto. |
| 211 | ` ? "Cargando lotes..." ` | Continúa la expresión con ` ? "Cargando lotes..." `. |
| 212 | ` : "Seleccionar lote"} ` | Continúa la expresión con ` : "Seleccionar lote"} `. |
| 213 | ` </option> ` | Cierra el elemento ` option `. |
| 215 | ` {lotes.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 216 | ` <option key={String(lote.id)} value={String(lote.id)}> ` | Define una opción seleccionable. |
| 217 | ` {lote.codigo} — {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 218 | ` </option> ` | Cierra el elemento ` option `. |
| 219 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` </select> ` | Cierra el elemento ` select `. |
| 221 | ` </label> ` | Cierra el elemento ` label `. |
| 223 | ` {errorLotes && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 224 | ` <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-red-600"> ` | Añade un párrafo. |
| 225 | ` <AlertCircle size={17} /> ` | Renderiza el componente ` AlertCircle `. |
| 226 | ` {errorLotes} ` | Aporta texto o contenido al elemento abierto. |
| 227 | ` </p> ` | Cierra el elemento ` p `. |
| 228 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` {loteSeleccionado && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 231 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 232 | ` Estado: {loteSeleccionado.estado} · ` | Especifica el valor o tipo de ` Estado ` mediante ` {loteSeleccionado.estado} · `. |
| 233 | ` Animales: {loteSeleccionado.totalAnimales} ` | Especifica el valor o tipo de ` Animales ` mediante ` {loteSeleccionado.totalAnimales} `. |
| 234 | ` </p> ` | Cierra el elemento ` p `. |
| 235 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 238 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 239 | ` <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5"> ` | Agrupa elementos en un contenedor. |
| 240 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 241 | ` <ClipboardList className="text-emerald-600" size={22} /> ` | Renderiza el componente ` ClipboardList `. |
| 243 | ` <h2 className="text-lg font-semibold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 244 | ` Historial de consumos ` | Aporta texto o contenido al elemento abierto. |
| 245 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 246 | ` </div> ` | Cierra el elemento ` div `. |
| 248 | ` {cargandoConsumos && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 249 | ` <RefreshCw ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 250 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 251 | ` className="animate-spin text-emerald-600" ` | Aplica clases de estilo mediante ` "animate-spin text-emerald-600" `. |
| 252 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` </div> ` | Cierra el elemento ` div `. |
| 256 | ` {errorConsumos && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 257 | ` <p role="alert" className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"> ` | Añade un párrafo. |
| 258 | ` {errorConsumos} ` | Aporta texto o contenido al elemento abierto. |
| 259 | ` </p> ` | Cierra el elemento ` p `. |
| 260 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 263 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 264 | ` <thead className="bg-slate-50 text-slate-600"> ` | Agrupa las filas de encabezado. |
| 265 | ` <tr> ` | Define una fila de la tabla. |
| 266 | ` <th className="px-5 py-3">Fecha</th> ` | Define una celda de encabezado. |
| 267 | ` <th className="px-5 py-3">Alimento</th> ` | Define una celda de encabezado. |
| 268 | ` <th className="px-5 py-3">Cantidad</th> ` | Define una celda de encabezado. |
| 269 | ` <th className="px-5 py-3">Observación</th> ` | Define una celda de encabezado. |
| 270 | ` </tr> ` | Cierra el elemento ` tr `. |
| 271 | ` </thead> ` | Cierra el elemento ` thead `. |
| 273 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 274 | ` {consumos.map((consumo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 275 | ` <tr key={consumo.id}> ` | Define una fila de la tabla. |
| 276 | ` <td className="px-5 py-4 whitespace-nowrap"> ` | Define una celda de datos. |
| 277 | ` {consumo.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 278 | ` </td> ` | Cierra el elemento ` td `. |
| 280 | ` <td className="px-5 py-4 font-medium"> ` | Define una celda de datos. |
| 281 | ` {consumo.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 282 | ` </td> ` | Cierra el elemento ` td `. |
| 284 | ` <td className="px-5 py-4 whitespace-nowrap"> ` | Define una celda de datos. |
| 285 | ` {formatoKg(consumo.cantidadKg)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 286 | ` </td> ` | Cierra el elemento ` td `. |
| 288 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 289 | ` {consumo.observacion \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 290 | ` </td> ` | Cierra el elemento ` td `. |
| 291 | ` </tr> ` | Cierra el elemento ` tr `. |
| 292 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` {!consumos.length && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 295 | ` <tr> ` | Define una fila de la tabla. |
| 296 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 297 | ` colSpan={4} ` | Configura el atributo ` colSpan ` mediante ` {4} `. |
| 298 | ` className="px-5 py-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-5 py-8 text-center text-slate-500" `. |
| 299 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 300 | ` {!loteId ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 301 | ` ? "Selecciona un lote para consultar su historial." ` | Continúa la expresión con ` ? "Selecciona un lote para consultar su historial." `. |
| 302 | ` : cargandoConsumos ` | Continúa la expresión con ` : cargandoConsumos `. |
| 303 | ` ? "Cargando consumos..." ` | Continúa la expresión con ` ? "Cargando consumos..." `. |
| 304 | ` : errorConsumos ` | Continúa la expresión con ` : errorConsumos `. |
| 305 | ` ? "No se pudo consultar el historial." ` | Continúa la expresión con ` ? "No se pudo consultar el historial." `. |
| 306 | ` : "Este lote no tiene consumos registrados."} ` | Continúa la expresión con ` : "Este lote no tiene consumos registrados."} `. |
| 307 | ` </td> ` | Cierra el elemento ` td `. |
| 308 | ` </tr> ` | Cierra el elemento ` tr `. |
| 309 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 312 | ` {loteId && !cargandoConsumos && !errorConsumos && ( ` | Completa la declaración o expresión en ` SelectorLoteConsumos ` con el fragmento indicado. |
| 313 | ` <tfoot className="bg-slate-50 font-semibold"> ` | Abre el elemento ` tfoot `. |
| 314 | ` <tr> ` | Define una fila de la tabla. |
| 315 | ` <td className="px-5 py-4" colSpan={2}> ` | Define una celda de datos. |
| 316 | ` Total consumido ` | Aporta texto o contenido al elemento abierto. |
| 317 | ` </td> ` | Cierra el elemento ` td `. |
| 318 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 319 | ` {formatoKg(totalConsumido)} ` | Invoca ` formatoKg ` con los argumentos indicados. |
| 320 | ` </td> ` | Cierra el elemento ` td `. |
| 321 | ` <td className="px-5 py-4" /> ` | Define una celda de datos. |
| 322 | ` </tr> ` | Cierra el elemento ` tr `. |
| 323 | ` </tfoot> ` | Cierra el elemento ` tfoot `. |
| 324 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` </table> ` | Cierra el elemento ` table `. |
| 326 | ` </div> ` | Cierra el elemento ` div `. |
| 327 | ` </section> ` | Cierra el elemento ` section `. |
| 328 | ` </div> ` | Cierra el elemento ` div `. |
| 329 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 330 | ` } ` | Abre o cierra los delimitadores de la estructura. |
