# frontend/src/pages/transportes/ExportarDetalleTransporteCSV.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/ExportarDetalleTransporteCSV.tsx)

201 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Download } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` consultarGanadoAsignado, ` | Incluye ` consultarGanadoAsignado ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` listarCostosTransporte, ` | Incluye ` listarCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` obtenerTotalCostosTransporte, ` | Incluye ` obtenerTotalCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 10 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 12 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 13 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 14 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 16 | ` function protegerCelda(valor: unknown): string { ` | Declara una función con el nombre ` protegerCelda `. |
| 17 | ` let texto = String(valor ?? ""); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 19 | ` // Impedir que Excel interprete textos como fórmulas. ` | Comentario que describe ` Impedir que Excel interprete textos como fórmulas. `. |
| 20 | ` if (/^\s*[=+\-@\t\r]/.test(texto)) { ` | Decide si ejecuta la rama según ` (/^\s*[=+\-@\t\r]/.test(texto)) `. |
| 21 | ` texto = "'" + texto; ` | Asigna o pasa ` "'" + texto; ` al nombre ` texto `. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | `` return `"${texto.replace(/"/g, '""')}"`; `` | Devuelve `` `"${texto.replace(/"/g, '""')}"` `` al llamador. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` function fechaBolivia(fecha: string): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 28 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 30 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 31 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 32 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 35 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 36 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` export default function ExportarDetalleTransporteCSV({ ` | Declara una función con el nombre ` ExportarDetalleTransporteCSV `. |
| 40 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` }: Props) { ` | Completa la declaración o expresión en ` ExportarDetalleTransporteCSV ` con el fragmento indicado. |
| 42 | ` const [transporteId, setTransporteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [transporteId, setTransporteId] `. |
| 43 | ` const [exportando, setExportando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [exportando, setExportando] `. |
| 44 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 46 | ` async function exportar() { ` | Declara una función con el nombre ` exportar `. |
| 47 | ` if (!transporteId \|\| exportando) return; ` | Decide si ejecuta la rama según ` (!transporteId \|\| exportando) return; `. |
| 49 | ` const viaje = transportes.find( ` | Invoca ` transportes.find ` con los argumentos indicados y guarda el resultado en ` viaje `. |
| 50 | ` (transporte) => String(transporte.id) === transporteId ` | Invoca ` String ` con los argumentos indicados. |
| 51 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` if (!viaje) { ` | Decide si ejecuta la rama según ` (!viaje) `. |
| 54 | ` setError("Selecciona un transporte válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 55 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` setExportando(true); ` | Invoca ` setExportando ` con los argumentos indicados. |
| 59 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 61 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 62 | ` // Consultar información real del transporte. ` | Comentario que describe ` Consultar información real del transporte. `. |
| 63 | ` const [ganado, costos, totalCostos] = ` | Declara ` [ganado, costos, totalCostos] ` con el tipo o valor que sigue. |
| 64 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 65 | ` consultarGanadoAsignado(transporteId), ` | Invoca ` consultarGanadoAsignado ` con los argumentos indicados. |
| 66 | ` listarCostosTransporte(transporteId), ` | Invoca ` listarCostosTransporte ` con los argumentos indicados. |
| 67 | ` obtenerTotalCostosTransporte(transporteId), ` | Invoca ` obtenerTotalCostosTransporte ` con los argumentos indicados. |
| 68 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 71 | ` "Tipo de registro", ` | Incluye ` "Tipo de registro" ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` "ID transporte", ` | Incluye ` "ID transporte" ` en la lista de elementos, argumentos o campos actual. |
| 73 | ` "Origen", ` | Incluye ` "Origen" ` en la lista de elementos, argumentos o campos actual. |
| 74 | ` "Destino", ` | Incluye ` "Destino" ` en la lista de elementos, argumentos o campos actual. |
| 75 | ` "Fecha del viaje", ` | Incluye ` "Fecha del viaje" ` en la lista de elementos, argumentos o campos actual. |
| 76 | ` "Conductor", ` | Incluye ` "Conductor" ` en la lista de elementos, argumentos o campos actual. |
| 77 | ` "Transportista", ` | Incluye ` "Transportista" ` en la lista de elementos, argumentos o campos actual. |
| 78 | ` "Estado", ` | Incluye ` "Estado" ` en la lista de elementos, argumentos o campos actual. |
| 79 | ` "ID ganado", ` | Incluye ` "ID ganado" ` en la lista de elementos, argumentos o campos actual. |
| 80 | ` "Tipo de costo", ` | Incluye ` "Tipo de costo" ` en la lista de elementos, argumentos o campos actual. |
| 81 | ` "Descripción del costo", ` | Incluye ` "Descripción del costo" ` en la lista de elementos, argumentos o campos actual. |
| 82 | ` "Monto (Bs)", ` | Incluye ` "Monto (Bs)" ` en la lista de elementos, argumentos o campos actual. |
| 83 | ` "Total costos del viaje (Bs)", ` | Incluye ` "Total costos del viaje (Bs)" ` en la lista de elementos, argumentos o campos actual. |
| 84 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` const datosViaje = [ ` | Declara ` datosViaje ` y le asigna ` [ `. |
| 87 | ` viaje.id, ` | Incluye ` viaje.id ` en la lista de elementos, argumentos o campos actual. |
| 88 | ` viaje.ruta.origen, ` | Incluye ` viaje.ruta.origen ` en la lista de elementos, argumentos o campos actual. |
| 89 | ` viaje.ruta.destino, ` | Incluye ` viaje.ruta.destino ` en la lista de elementos, argumentos o campos actual. |
| 90 | ` fechaBolivia(viaje.fecha), ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 91 | ` viaje.conductor, ` | Incluye ` viaje.conductor ` en la lista de elementos, argumentos o campos actual. |
| 92 | ` viaje.transportista, ` | Incluye ` viaje.transportista ` en la lista de elementos, argumentos o campos actual. |
| 93 | ` viaje.estado, ` | Incluye ` viaje.estado ` en la lista de elementos, argumentos o campos actual. |
| 94 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` const filas: unknown[][] = []; ` | Declara ` filas ` y le asigna ` [] `. |
| 98 | ` // Fila resumen del transporte. ` | Comentario que describe ` Fila resumen del transporte. `. |
| 99 | ` filas.push([ ` | Invoca ` filas.push ` con los argumentos indicados. |
| 100 | ` "RESUMEN", ` | Incluye ` "RESUMEN" ` en la lista de elementos, argumentos o campos actual. |
| 101 | ` ...datosViaje, ` | Continúa la expresión con ` ...datosViaje, `. |
| 102 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 103 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 104 | `` `Ganado asignado: ${ganado.length}. Costos registrados: ${costos.length}`, `` | Incluye `` `Ganado asignado: ${ganado.length}. Costos registrados: ${costos.length}` `` en la lista de elementos, argumentos o campos actual. |
| 105 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 106 | ` totalCostos, ` | Incluye ` totalCostos ` en la lista de elementos, argumentos o campos actual. |
| 107 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` // Una fila por animal asignado. ` | Comentario que describe ` Una fila por animal asignado. `. |
| 110 | ` ganado.forEach((asignacion) => { ` | Invoca ` ganado.forEach ` con los argumentos indicados. |
| 111 | ` filas.push([ ` | Invoca ` filas.push ` con los argumentos indicados. |
| 112 | ` "GANADO", ` | Incluye ` "GANADO" ` en la lista de elementos, argumentos o campos actual. |
| 113 | ` ...datosViaje, ` | Continúa la expresión con ` ...datosViaje, `. |
| 114 | ` asignacion.ganadoId, ` | Incluye ` asignacion.ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 115 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 116 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 117 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 118 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 119 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` // Una fila por gasto registrado. ` | Comentario que describe ` Una fila por gasto registrado. `. |
| 123 | ` costos.forEach((costo) => { ` | Invoca ` costos.forEach ` con los argumentos indicados. |
| 124 | ` filas.push([ ` | Invoca ` filas.push ` con los argumentos indicados. |
| 125 | ` "COSTO", ` | Incluye ` "COSTO" ` en la lista de elementos, argumentos o campos actual. |
| 126 | ` ...datosViaje, ` | Continúa la expresión con ` ...datosViaje, `. |
| 127 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 128 | ` costo.tipoCosto, ` | Incluye ` costo.tipoCosto ` en la lista de elementos, argumentos o campos actual. |
| 129 | ` costo.descripcion, ` | Incluye ` costo.descripcion ` en la lista de elementos, argumentos o campos actual. |
| 130 | ` costo.monto, ` | Incluye ` costo.monto ` en la lista de elementos, argumentos o campos actual. |
| 131 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 132 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` const contenido = [ ` | Declara ` contenido ` y le asigna ` [ `. |
| 136 | ` "sep=;", ` | Incluye ` "sep=;" ` en la lista de elementos, argumentos o campos actual. |
| 137 | ` encabezados.map(protegerCelda).join(";"), ` | Transforma cada elemento mediante la función indicada. |
| 138 | ` ...filas.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 139 | ` fila.map(protegerCelda).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 140 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` ].join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 143 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 144 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 145 | ` { type: "text/csv;charset=utf-8;" } ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 149 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 151 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 152 | `` enlace.download = `BoviMec_Detalle_Transporte_${viaje.id}.csv`; `` | Asigna la propiedad ` enlace.download ` con `` `BoviMec_Detalle_Transporte_${viaje.id}.csv` ``. |
| 154 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 155 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 156 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 158 | ` window.setTimeout(() => { ` | Invoca ` window.setTimeout ` con los argumentos indicados. |
| 159 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 160 | ` }, 1000); ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 161 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 162 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 163 | ` err instanceof Error ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 164 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 165 | ` : "No se pudo exportar el detalle del transporte." ` | Continúa la expresión con ` : "No se pudo exportar el detalle del transporte." `. |
| 166 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 168 | ` setExportando(false); ` | Invoca ` setExportando ` con los argumentos indicados. |
| 169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 173 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 174 | ` <div className="mb-4 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 175 | ` <Download className="text-emerald-600" size={22} /> ` | Renderiza el componente ` Download `. |
| 177 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 178 | ` Exportar detalle de transporte ` | Aporta texto o contenido al elemento abierto. |
| 179 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 180 | ` </div> ` | Cierra el elemento ` div `. |
| 182 | ` <p className="mb-5 text-sm text-slate-500"> ` | Añade un párrafo. |
| 183 | ` Descarga la información del viaje, animales asignados ` | Aporta texto o contenido al elemento abierto. |
| 184 | ` y gastos registrados en un archivo compatible con Excel. ` | Aporta texto o contenido al elemento abierto. |
| 185 | ` </p> ` | Cierra el elemento ` p `. |
| 187 | ` <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end"> ` | Agrupa elementos en un contenedor. |
| 188 | ` <label className="block"> ` | Etiqueta un campo. |
| 189 | ` <span className="mb-2 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 190 | ` Seleccionar transporte ` | Aporta texto o contenido al elemento abierto. |
| 191 | ` </span> ` | Cierra el elemento ` span `. |
| 193 | ` <select ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 194 | ` value={transporteId} ` | Establece el valor mostrado o seleccionado mediante ` {transporteId} `. |
| 195 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 196 | ` setTransporteId(e.target.value); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 197 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 198 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 200 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` <option value="">Seleccionar un viaje</option> ` | Define una opción seleccionable. |
| 203 | ` {transportes.map((viaje) => ( ` | Transforma cada elemento mediante la función indicada. |
| 204 | ` <option key={viaje.id} value={viaje.id}> ` | Define una opción seleccionable. |
| 205 | ` #{viaje.id} — {viaje.ruta.origen} ` | Comentario que describe ` viaje.id} — {viaje.ruta.origen `. |
| 206 | ` {" → "} ` | Aporta texto o contenido al elemento abierto. |
| 207 | ` {viaje.ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 208 | ` {" — "} ` | Aporta texto o contenido al elemento abierto. |
| 209 | ` {viaje.conductor} ` | Aporta texto o contenido al elemento abierto. |
| 210 | ` </option> ` | Cierra el elemento ` option `. |
| 211 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` </select> ` | Cierra el elemento ` select `. |
| 213 | ` </label> ` | Cierra el elemento ` label `. |
| 215 | ` <button ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 216 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 217 | ` disabled={!transporteId \|\| exportando} ` | Determina si el control está deshabilitado mediante ` {!transporteId \|\| exportando} `. |
| 218 | ` onClick={() => void exportar()} ` | Define la acción al pulsar mediante ` {() => void exportar()} `. |
| 219 | ` className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor… ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disab… `. |
| 220 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` <Download size={18} /> ` | Renderiza el componente ` Download `. |
| 222 | ` {exportando ? "Exportando..." : "Descargar detalle CSV"} ` | Aporta texto o contenido al elemento abierto. |
| 223 | ` </button> ` | Cierra el elemento ` button `. |
| 224 | ` </div> ` | Cierra el elemento ` div `. |
| 226 | ` {error && ( ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 227 | ` <p ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 228 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 229 | ` className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" `. |
| 230 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` {error} ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 232 | ` </p> ` | Cierra el elemento ` p `. |
| 233 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` </section> ` | Cierra el elemento ` section `. |
| 235 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` } ` | Abre o cierra los delimitadores de la estructura. |
