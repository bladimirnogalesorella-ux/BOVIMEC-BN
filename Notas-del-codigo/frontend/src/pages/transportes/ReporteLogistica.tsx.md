# frontend/src/pages/transportes/ReporteLogistica.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/ReporteLogistica.tsx)

190 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { FileSpreadsheet, Truck, Download } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 4 | ` import type { Transporte } from "../../services/transportesService"; ` | Importa los símbolos indicados desde ` ../../services/transportesService `. |
| 6 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 7 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 8 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 10 | ` function protegerCSV(valor: unknown): string { ` | Declara una función con el nombre ` protegerCSV `. |
| 11 | ` let texto = String(valor ?? ""); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 13 | ` // Evita que Excel ejecute fórmulas incluidas en datos. ` | Comentario que describe ` Evita que Excel ejecute fórmulas incluidas en datos. `. |
| 14 | ` if (/^\s*[=+\-@\t\r]/.test(texto)) { ` | Decide si ejecuta la rama según ` (/^\s*[=+\-@\t\r]/.test(texto)) `. |
| 15 | ` texto = "'" + texto; ` | Asigna o pasa ` "'" + texto; ` al nombre ` texto `. |
| 16 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 18 | `` return `"${texto.replace(/"/g, '""')}"`; `` | Devuelve `` `"${texto.replace(/"/g, '""')}"` `` al llamador. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` function fechaBolivia(fecha: string): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 22 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 24 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 25 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 29 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 30 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` export default function ReporteLogistica({ ` | Declara una función con el nombre ` ReporteLogistica `. |
| 34 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 35 | ` }: Props) { ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 36 | ` const total = transportes.length; ` | Declara ` total ` y le asigna ` transportes.length `. |
| 38 | ` const programados = transportes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` programados `. |
| 39 | ` (viaje) => viaje.estado === "PROGRAMADO" ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 40 | ` ).length; ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 42 | ` const enRuta = transportes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` enRuta `. |
| 43 | ` (viaje) => viaje.estado === "EN_RUTA" ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 44 | ` ).length; ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 46 | ` const finalizados = transportes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` finalizados `. |
| 47 | ` (viaje) => viaje.estado === "FINALIZADO" ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 48 | ` ).length; ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 50 | ` const cancelados = transportes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` cancelados `. |
| 51 | ` (viaje) => viaje.estado === "CANCELADO" ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 52 | ` ).length; ` | Completa la declaración o expresión en ` ReporteLogistica ` con el fragmento indicado. |
| 54 | ` function descargarReporte() { ` | Declara una función con el nombre ` descargarReporte `. |
| 55 | ` if (total === 0) return; ` | Decide si ejecuta la rama según ` (total === 0) return; `. |
| 57 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 58 | ` "Tipo", ` | Incluye ` "Tipo" ` en la lista de elementos, argumentos o campos actual. |
| 59 | ` "Indicador", ` | Incluye ` "Indicador" ` en la lista de elementos, argumentos o campos actual. |
| 60 | ` "Cantidad", ` | Incluye ` "Cantidad" ` en la lista de elementos, argumentos o campos actual. |
| 61 | ` "ID transporte", ` | Incluye ` "ID transporte" ` en la lista de elementos, argumentos o campos actual. |
| 62 | ` "Origen", ` | Incluye ` "Origen" ` en la lista de elementos, argumentos o campos actual. |
| 63 | ` "Destino", ` | Incluye ` "Destino" ` en la lista de elementos, argumentos o campos actual. |
| 64 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 65 | ` "Conductor", ` | Incluye ` "Conductor" ` en la lista de elementos, argumentos o campos actual. |
| 66 | ` "Transportista", ` | Incluye ` "Transportista" ` en la lista de elementos, argumentos o campos actual. |
| 67 | ` "Estado", ` | Incluye ` "Estado" ` en la lista de elementos, argumentos o campos actual. |
| 68 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` const filas: unknown[][] = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 71 | ` ["RESUMEN", "Total de transportes", total], ` | Incluye ` ["RESUMEN", "Total de transportes", total] ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` ["RESUMEN", "Programados", programados], ` | Incluye ` ["RESUMEN", "Programados", programados] ` en la lista de elementos, argumentos o campos actual. |
| 73 | ` ["RESUMEN", "En ruta", enRuta], ` | Incluye ` ["RESUMEN", "En ruta", enRuta] ` en la lista de elementos, argumentos o campos actual. |
| 74 | ` ["RESUMEN", "Finalizados", finalizados], ` | Incluye ` ["RESUMEN", "Finalizados", finalizados] ` en la lista de elementos, argumentos o campos actual. |
| 75 | ` ["RESUMEN", "Cancelados", cancelados], ` | Incluye ` ["RESUMEN", "Cancelados", cancelados] ` en la lista de elementos, argumentos o campos actual. |
| 76 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` const viajesOrdenados = [...transportes].sort( ` | Ordena la colección de acuerdo con el criterio indicado y guarda el resultado en ` viajesOrdenados `. |
| 79 | ` (a, b) => { ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 80 | ` const fechaA = new Date(a.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaA `. |
| 81 | ` const fechaB = new Date(b.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaB `. |
| 83 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 84 | ` (Number.isFinite(fechaB) ? fechaB : 0) - ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 85 | ` (Number.isFinite(fechaA) ? fechaA : 0) ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 86 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` viajesOrdenados.forEach((viaje) => { ` | Invoca ` viajesOrdenados.forEach ` con los argumentos indicados. |
| 91 | ` filas.push([ ` | Invoca ` filas.push ` con los argumentos indicados. |
| 92 | ` "TRANSPORTE", ` | Incluye ` "TRANSPORTE" ` en la lista de elementos, argumentos o campos actual. |
| 93 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 94 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 95 | ` viaje.id, ` | Incluye ` viaje.id ` en la lista de elementos, argumentos o campos actual. |
| 96 | ` viaje.ruta.origen, ` | Incluye ` viaje.ruta.origen ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` viaje.ruta.destino, ` | Incluye ` viaje.ruta.destino ` en la lista de elementos, argumentos o campos actual. |
| 98 | ` fechaBolivia(viaje.fecha), ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 99 | ` viaje.conductor, ` | Incluye ` viaje.conductor ` en la lista de elementos, argumentos o campos actual. |
| 100 | ` viaje.transportista, ` | Incluye ` viaje.transportista ` en la lista de elementos, argumentos o campos actual. |
| 101 | ` viaje.estado.replace("_", " "), ` | Invoca ` viaje.estado.replace ` con los argumentos indicados. |
| 102 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` const contenido = [ ` | Declara ` contenido ` y le asigna ` [ `. |
| 106 | ` "sep=;", ` | Incluye ` "sep=;" ` en la lista de elementos, argumentos o campos actual. |
| 107 | ` encabezados.map(protegerCSV).join(";"), ` | Transforma cada elemento mediante la función indicada. |
| 108 | ` ...filas.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 109 | ` encabezados ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 110 | ` .map((_, indice) => protegerCSV(fila[indice])) ` | Transforma cada elemento mediante la función indicada. |
| 111 | ` .join(";") ` | Invoca ` .join ` con los argumentos indicados. |
| 112 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` ].join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 115 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 116 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 117 | ` { type: "text/csv;charset=utf-8;" } ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 118 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 121 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 123 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 125 | ` const fechaArchivo = new Date().toLocaleDateString( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaArchivo `. |
| 126 | ` "sv-SE", ` | Incluye ` "sv-SE" ` en la lista de elementos, argumentos o campos actual. |
| 127 | ` { timeZone: "America/La_Paz" } ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 128 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 131 | `` `BoviMec_Reporte_Logistica_${fechaArchivo}.csv`; `` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 133 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 134 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 135 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 137 | ` window.setTimeout(() => { ` | Invoca ` window.setTimeout ` con los argumentos indicados. |
| 138 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 139 | ` }, 1000); ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 143 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 144 | ` <div className="mb-4 flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 145 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 146 | ` <div className="rounded-xl bg-emerald-100 p-3"> ` | Agrupa elementos en un contenedor. |
| 147 | ` <FileSpreadsheet ` | Aporta texto o contenido al elemento abierto. |
| 148 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 149 | ` className="text-emerald-700" ` | Aplica clases de estilo mediante ` "text-emerald-700" `. |
| 150 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` </div> ` | Cierra el elemento ` div `. |
| 153 | ` <div> ` | Agrupa elementos en un contenedor. |
| 154 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 155 | ` Reporte general de logística ` | Aporta texto o contenido al elemento abierto. |
| 156 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 158 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 159 | ` Resumen de todos los transportes registrados ` | Aporta texto o contenido al elemento abierto. |
| 160 | ` </p> ` | Cierra el elemento ` p `. |
| 161 | ` </div> ` | Cierra el elemento ` div `. |
| 162 | ` </div> ` | Cierra el elemento ` div `. |
| 164 | ` <button ` | Completa la declaración o expresión en ` descargarReporte ` con el fragmento indicado. |
| 165 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 166 | ` disabled={total === 0} ` | Determina si el control está deshabilitado mediante ` {total === 0} `. |
| 167 | ` onClick={descargarReporte} ` | Define la acción al pulsar mediante ` {descargarReporte} `. |
| 168 | ` className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed di… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-… `. |
| 169 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` <Download size={18} /> ` | Renderiza el componente ` Download `. |
| 171 | ` Descargar reporte ` | Aporta texto o contenido al elemento abierto. |
| 172 | ` </button> ` | Cierra el elemento ` button `. |
| 173 | ` </div> ` | Cierra el elemento ` div `. |
| 175 | ` <div className="grid grid-cols-2 gap-3 md:grid-cols-5"> ` | Agrupa elementos en un contenedor. |
| 176 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` titulo: "Total", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total" `. |
| 179 | ` valor: total, ` | Especifica el valor o tipo de ` valor ` mediante ` total `. |
| 180 | ` color: "bg-slate-50 text-slate-800", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-slate-50 text-slate-800" `. |
| 181 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` titulo: "Programados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Programados" `. |
| 184 | ` valor: programados, ` | Especifica el valor o tipo de ` valor ` mediante ` programados `. |
| 185 | ` color: "bg-blue-50 text-blue-700", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-blue-50 text-blue-700" `. |
| 186 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` titulo: "En ruta", ` | Especifica el valor o tipo de ` titulo ` mediante ` "En ruta" `. |
| 189 | ` valor: enRuta, ` | Especifica el valor o tipo de ` valor ` mediante ` enRuta `. |
| 190 | ` color: "bg-amber-50 text-amber-700", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-amber-50 text-amber-700" `. |
| 191 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` titulo: "Finalizados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Finalizados" `. |
| 194 | ` valor: finalizados, ` | Especifica el valor o tipo de ` valor ` mediante ` finalizados `. |
| 195 | ` color: "bg-emerald-50 text-emerald-700", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-emerald-50 text-emerald-700" `. |
| 196 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` titulo: "Cancelados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Cancelados" `. |
| 199 | ` valor: cancelados, ` | Especifica el valor o tipo de ` valor ` mediante ` cancelados `. |
| 200 | ` color: "bg-red-50 text-red-700", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-red-50 text-red-700" `. |
| 201 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` ].map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 203 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 204 | ` key={item.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.titulo} `. |
| 205 | `` className={`rounded-xl p-4 ${item.color}`} `` | Aplica clases de estilo mediante `` {`rounded-xl p-4 ${item.color}`} ``. |
| 206 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` <p className="text-sm font-medium"> ` | Añade un párrafo. |
| 208 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 209 | ` </p> ` | Cierra el elemento ` p `. |
| 211 | ` <p className="mt-2 text-2xl font-bold"> ` | Añade un párrafo. |
| 212 | ` {item.valor} ` | Aporta texto o contenido al elemento abierto. |
| 213 | ` </p> ` | Cierra el elemento ` p `. |
| 214 | ` </div> ` | Cierra el elemento ` div `. |
| 215 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` </div> ` | Cierra el elemento ` div `. |
| 218 | ` <div className="mt-4 flex items-center gap-2 text-sm text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 219 | ` <Truck size={16} /> ` | Renderiza el componente ` Truck `. |
| 221 | ` El reporte contiene el resumen por estado y ` | Aporta texto o contenido al elemento abierto. |
| 222 | ` el listado completo de los viajes cargados. ` | Aporta texto o contenido al elemento abierto. |
| 223 | ` </div> ` | Cierra el elemento ` div `. |
| 224 | ` </section> ` | Cierra el elemento ` section `. |
| 225 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
