# frontend/src/components/lotes/DetalleLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/DetalleLote.tsx)

214 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Users, ` | Incluye ` Users ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 11 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 12 | ` obtenerDetalleLoteAdministrativo, ` | Incluye ` obtenerDetalleLoteAdministrativo ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` type DetalleLoteAdministrativo, ` | Declara un tipo con el nombre ` DetalleLoteAdministrativo `. |
| 14 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` DetalleLoteAdministrativo ` con el fragmento indicado. |
| 16 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 17 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 18 | ` onCerrar: () => void; ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` export default function DetalleLote({ ` | Declara una función con el nombre ` DetalleLote `. |
| 22 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` }: Props) { ` | Completa la declaración o expresión en ` DetalleLote ` con el fragmento indicado. |
| 25 | ` const [detalle, setDetalle] = ` | Declara ` [detalle, setDetalle] ` con el tipo o valor que sigue. |
| 26 | ` useState<DetalleLoteAdministrativo \| null>(null); ` | Completa la declaración o expresión en ` DetalleLote ` con el fragmento indicado. |
| 28 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 29 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 31 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 32 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 34 | ` async function cargarDetalle() { ` | Declara una función con el nombre ` cargarDetalle `. |
| 35 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 36 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 37 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 39 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 40 | ` await obtenerDetalleLoteAdministrativo( ` | Invoca ` obtenerDetalleLoteAdministrativo ` con los argumentos indicados. |
| 41 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 42 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 43 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 46 | ` setDetalle(resultado); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 49 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 50 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 51 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 52 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 53 | ` : "No se pudo cargar el detalle del lote." ` | Continúa la expresión con ` : "No se pudo cargar el detalle del lote." `. |
| 54 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 57 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 58 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` void cargarDetalle(); ` | Invoca ` cargarDetalle ` con los argumentos indicados. |
| 65 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 66 | ` }, [loteId]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 68 | ` const formatearPrecio = (precio: string) => { ` | Declara ` formatearPrecio ` y le asigna ` (precio: string) => { `. |
| 69 | ` const numero = Number(precio); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 71 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 72 | ` return precio; ` | Devuelve ` precio ` al llamador. |
| 73 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` return new Intl.NumberFormat("es-BO", { ` | Devuelve ` new Intl.NumberFormat("es-BO", { ` al llamador. |
| 76 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 77 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 78 | ` }).format(numero); ` | Invoca ` .format ` con los argumentos indicados. |
| 79 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 82 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 83 | ` <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 84 | ` <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 85 | ` <div> ` | Agrupa elementos en un contenedor. |
| 86 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 87 | ` Detalle del lote ` | Aporta texto o contenido al elemento abierto. |
| 88 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 89 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 90 | ` Información y animales asignados ` | Aporta texto o contenido al elemento abierto. |
| 91 | ` </p> ` | Cierra el elemento ` p `. |
| 92 | ` </div> ` | Cierra el elemento ` div `. |
| 94 | ` <button ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 95 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 96 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 97 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 98 | ` className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-500 hover:bg-slate-100" `. |
| 99 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 101 | ` </button> ` | Cierra el elemento ` button `. |
| 102 | ` </div> ` | Cierra el elemento ` div `. |
| 104 | ` <div className="overflow-y-auto p-6"> ` | Agrupa elementos en un contenedor. |
| 105 | ` {cargando ? ( ` | Aporta texto o contenido al elemento abierto. |
| 106 | ` <div className="flex flex-col items-center justify-center py-16 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 107 | ` <Loader2 ` | Aporta texto o contenido al elemento abierto. |
| 108 | ` size={32} ` | Configura el atributo ` size ` mediante ` {32} `. |
| 109 | ` className="mb-3 animate-spin" ` | Aplica clases de estilo mediante ` "mb-3 animate-spin" `. |
| 110 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` Cargando información... ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 112 | ` </div> ` | Cierra el elemento ` div `. |
| 113 | ` ) : error ? ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 114 | ` <div className="flex items-center gap-3 rounded-xl bg-red-50 p-5 text-red-700"> ` | Agrupa elementos en un contenedor. |
| 115 | ` <AlertCircle size={22} /> ` | Renderiza el componente ` AlertCircle `. |
| 116 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 117 | ` </div> ` | Cierra el elemento ` div `. |
| 118 | ` ) : !detalle ? ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 119 | ` <div className="rounded-xl bg-amber-50 p-5 text-amber-700"> ` | Agrupa elementos en un contenedor. |
| 120 | ` No se encontró el lote solicitado. ` | Aporta texto o contenido al elemento abierto. |
| 121 | ` </div> ` | Cierra el elemento ` div `. |
| 122 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` <div className="mb-6 grid gap-4 md:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 125 | ` <div className="rounded-xl border border-slate-200 p-4"> ` | Agrupa elementos en un contenedor. |
| 126 | ` <p className="text-xs font-semibold uppercase text-slate-500"> ` | Añade un párrafo. |
| 127 | ` Código del lote ` | Aporta texto o contenido al elemento abierto. |
| 128 | ` </p> ` | Cierra el elemento ` p `. |
| 129 | ` <p className="mt-2 text-lg font-bold text-slate-900"> ` | Añade un párrafo. |
| 130 | ` {detalle.lote.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 131 | ` </p> ` | Cierra el elemento ` p `. |
| 132 | ` </div> ` | Cierra el elemento ` div `. |
| 134 | ` <div className="rounded-xl border border-slate-200 p-4"> ` | Agrupa elementos en un contenedor. |
| 135 | ` <p className="text-xs font-semibold uppercase text-slate-500"> ` | Añade un párrafo. |
| 136 | ` Nombre ` | Aporta texto o contenido al elemento abierto. |
| 137 | ` </p> ` | Cierra el elemento ` p `. |
| 138 | ` <p className="mt-2 font-bold text-slate-900"> ` | Añade un párrafo. |
| 139 | ` {detalle.lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 140 | ` </p> ` | Cierra el elemento ` p `. |
| 141 | ` </div> ` | Cierra el elemento ` div `. |
| 143 | ` <div className="rounded-xl border border-slate-200 p-4"> ` | Agrupa elementos en un contenedor. |
| 144 | ` <p className="text-xs font-semibold uppercase text-slate-500"> ` | Añade un párrafo. |
| 145 | ` Animales asignados ` | Aporta texto o contenido al elemento abierto. |
| 146 | ` </p> ` | Cierra el elemento ` p `. |
| 147 | ` <div className="mt-2 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 148 | ` <Users size={20} className="text-emerald-600" /> ` | Renderiza el componente ` Users `. |
| 149 | ` <span className="text-xl font-bold text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 150 | ` {detalle.lote.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 151 | ` </span> ` | Cierra el elemento ` span `. |
| 152 | ` </div> ` | Cierra el elemento ` div `. |
| 153 | ` </div> ` | Cierra el elemento ` div `. |
| 154 | ` </div> ` | Cierra el elemento ` div `. |
| 156 | ` {detalle.lote.descripcion && ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 157 | ` <p className="mb-5 text-sm text-slate-600"> ` | Añade un párrafo. |
| 158 | ` {detalle.lote.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 159 | ` </p> ` | Cierra el elemento ` p `. |
| 160 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` <div className="mb-4 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 163 | ` <h3 className="text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 164 | ` Animales del lote ` | Aporta texto o contenido al elemento abierto. |
| 165 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 167 | ` <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 168 | ` {detalle.lote.estado} ` | Aporta texto o contenido al elemento abierto. |
| 169 | ` </span> ` | Cierra el elemento ` span `. |
| 170 | ` </div> ` | Cierra el elemento ` div `. |
| 172 | ` {detalle.animales.length === 0 ? ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 173 | ` <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 p-10 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 174 | ` <Package size={35} className="mb-3" /> ` | Renderiza el componente ` Package `. |
| 175 | ` Este lote no tiene animales asignados. ` | Aporta texto o contenido al elemento abierto. |
| 176 | ` </div> ` | Cierra el elemento ` div `. |
| 177 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` <div className="overflow-x-auto rounded-xl border border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 179 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 180 | ` <thead className="bg-slate-50 text-xs uppercase text-slate-500"> ` | Agrupa las filas de encabezado. |
| 181 | ` <tr> ` | Define una fila de la tabla. |
| 182 | ` <th className="px-4 py-3">Código</th> ` | Define una celda de encabezado. |
| 183 | ` <th className="px-4 py-3">Nombre</th> ` | Define una celda de encabezado. |
| 184 | ` <th className="px-4 py-3">Raza</th> ` | Define una celda de encabezado. |
| 185 | ` <th className="px-4 py-3">Sexo</th> ` | Define una celda de encabezado. |
| 186 | ` <th className="px-4 py-3">Precio (Bs)</th> ` | Define una celda de encabezado. |
| 187 | ` <th className="px-4 py-3">Estado</th> ` | Define una celda de encabezado. |
| 188 | ` </tr> ` | Cierra el elemento ` tr `. |
| 189 | ` </thead> ` | Cierra el elemento ` thead `. |
| 191 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 192 | ` {detalle.animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 193 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 194 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 195 | ` className="hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "hover:bg-slate-50" `. |
| 196 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` <td className="px-4 py-3 font-semibold text-slate-900"> ` | Define una celda de datos. |
| 198 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 199 | ` </td> ` | Cierra el elemento ` td `. |
| 200 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 201 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 202 | ` </td> ` | Cierra el elemento ` td `. |
| 203 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 204 | ` {animal.raza} ` | Aporta texto o contenido al elemento abierto. |
| 205 | ` </td> ` | Cierra el elemento ` td `. |
| 206 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 207 | ` {animal.sexo} ` | Aporta texto o contenido al elemento abierto. |
| 208 | ` </td> ` | Cierra el elemento ` td `. |
| 209 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 210 | ` {formatearPrecio(animal.precio)} ` | Invoca ` formatearPrecio ` con los argumentos indicados. |
| 211 | ` </td> ` | Cierra el elemento ` td `. |
| 212 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 213 | ` <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"> ` | Agrupa contenido dentro de una línea. |
| 214 | ` {animal.estado} ` | Aporta texto o contenido al elemento abierto. |
| 215 | ` </span> ` | Cierra el elemento ` span `. |
| 216 | ` </td> ` | Cierra el elemento ` td `. |
| 217 | ` </tr> ` | Cierra el elemento ` tr `. |
| 218 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 220 | ` </table> ` | Cierra el elemento ` table `. |
| 221 | ` </div> ` | Cierra el elemento ` div `. |
| 222 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` </div> ` | Cierra el elemento ` div `. |
| 227 | ` <div className="flex justify-end border-t border-slate-200 px-6 py-4"> ` | Agrupa elementos en un contenedor. |
| 228 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 229 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 230 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 231 | ` className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800" ` | Aplica clases de estilo mediante ` "rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800" `. |
| 232 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` Cerrar ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 234 | ` </button> ` | Cierra el elemento ` button `. |
| 235 | ` </div> ` | Cierra el elemento ` div `. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 237 | ` </div> ` | Cierra el elemento ` div `. |
| 238 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` } ` | Abre o cierra los delimitadores de la estructura. |
