# frontend/src/pages/transportes/PanelTransportes.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/PanelTransportes.tsx)

401 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CalendarClock, ` | Incluye ` CalendarClock ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Route, ` | Incluye ` Route ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` CircleCheck, ` | Incluye ` CircleCheck ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` CircleX, ` | Incluye ` CircleX ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` MapPin, ` | Incluye ` MapPin ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Filter, ` | Incluye ` Filter ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 16 | ` import type { Transporte } from "../../services/transportesService"; ` | Importa los símbolos indicados desde ` ../../services/transportesService `. |
| 18 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 19 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 20 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 22 | ` type EstadoFiltro = ` | Declara un tipo con el nombre ` EstadoFiltro `. |
| 23 | ` \| "TODOS" ` | Completa la declaración o expresión en ` EstadoFiltro ` con el fragmento indicado. |
| 24 | ` \| "PROGRAMADO" ` | Completa la declaración o expresión en ` EstadoFiltro ` con el fragmento indicado. |
| 25 | ` \| "EN_RUTA" ` | Completa la declaración o expresión en ` EstadoFiltro ` con el fragmento indicado. |
| 26 | ` \| "FINALIZADO" ` | Completa la declaración o expresión en ` EstadoFiltro ` con el fragmento indicado. |
| 27 | ` \| "CANCELADO"; ` | Completa la declaración o expresión en ` EstadoFiltro ` con el fragmento indicado. |
| 29 | ` function normalizar(texto: string): string { ` | Declara una función con el nombre ` normalizar `. |
| 30 | ` return texto ` | Devuelve ` texto ` al llamador. |
| 31 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 32 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 33 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 34 | ` .trim(); ` | Quita los espacios al inicio y al final del texto. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` function fechaBolivia(fecha: string): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 38 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 40 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 41 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 45 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 46 | ` dateStyle: "short", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "short" `. |
| 47 | ` timeStyle: "short", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "short" `. |
| 48 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` function estiloEstado(estado: string): string { ` | Declara una función con el nombre ` estiloEstado `. |
| 52 | ` switch (estado) { ` | Completa la declaración o expresión en ` estiloEstado ` con el fragmento indicado. |
| 53 | ` case "PROGRAMADO": ` | Selecciona la rama que corresponde a ` "PROGRAMADO" `. |
| 54 | ` return "bg-blue-100 text-blue-700"; ` | Devuelve ` "bg-blue-100 text-blue-700" ` al llamador. |
| 56 | ` case "EN_RUTA": ` | Selecciona la rama que corresponde a ` "EN_RUTA" `. |
| 57 | ` return "bg-amber-100 text-amber-700"; ` | Devuelve ` "bg-amber-100 text-amber-700" ` al llamador. |
| 59 | ` case "FINALIZADO": ` | Selecciona la rama que corresponde a ` "FINALIZADO" `. |
| 60 | ` return "bg-emerald-100 text-emerald-700"; ` | Devuelve ` "bg-emerald-100 text-emerald-700" ` al llamador. |
| 62 | ` case "CANCELADO": ` | Selecciona la rama que corresponde a ` "CANCELADO" `. |
| 63 | ` return "bg-red-100 text-red-700"; ` | Devuelve ` "bg-red-100 text-red-700" ` al llamador. |
| 65 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 66 | ` return "bg-slate-100 text-slate-700"; ` | Devuelve ` "bg-slate-100 text-slate-700" ` al llamador. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` export default function PanelTransportes({ ` | Declara una función con el nombre ` PanelTransportes `. |
| 71 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` }: Props) { ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 73 | ` // ========================================== ` | Comentario o separador visual del código. |
| 74 | ` // BÚSQUEDA Y FILTROS ` | Comentario que describe ` BÚSQUEDA Y FILTROS `. |
| 75 | ` // ========================================== ` | Comentario o separador visual del código. |
| 77 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 78 | ` const [filtroEstado, setFiltroEstado] = ` | Declara ` [filtroEstado, setFiltroEstado] ` con el tipo o valor que sigue. |
| 79 | ` useState<EstadoFiltro>("TODOS"); ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 81 | ` const [limite, setLimite] = useState(5); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [limite, setLimite] `. |
| 83 | ` // ========================================== ` | Comentario o separador visual del código. |
| 84 | ` // ESTADÍSTICAS ` | Comentario que describe ` ESTADÍSTICAS `. |
| 85 | ` // ========================================== ` | Comentario o separador visual del código. |
| 87 | ` const estadisticas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 88 | ` return { ` | Devuelve ` { ` al llamador. |
| 89 | ` total: transportes.length, ` | Especifica el valor o tipo de ` total ` mediante ` transportes.length `. |
| 91 | ` programados: transportes.filter( ` | Especifica el valor o tipo de ` programados ` mediante ` transportes.filter( `. |
| 92 | ` (viaje) => viaje.estado === "PROGRAMADO" ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 93 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 95 | ` enRuta: transportes.filter( ` | Especifica el valor o tipo de ` enRuta ` mediante ` transportes.filter( `. |
| 96 | ` (viaje) => viaje.estado === "EN_RUTA" ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 97 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` finalizados: transportes.filter( ` | Especifica el valor o tipo de ` finalizados ` mediante ` transportes.filter( `. |
| 100 | ` (viaje) => viaje.estado === "FINALIZADO" ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 101 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 103 | ` cancelados: transportes.filter( ` | Especifica el valor o tipo de ` cancelados ` mediante ` transportes.filter( `. |
| 104 | ` (viaje) => viaje.estado === "CANCELADO" ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 105 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 106 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` }, [transportes]); ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 109 | ` // ========================================== ` | Comentario o separador visual del código. |
| 110 | ` // FILTRAR Y ORDENAR ` | Comentario que describe ` FILTRAR Y ORDENAR `. |
| 111 | ` // ========================================== ` | Comentario o separador visual del código. |
| 113 | ` const viajesFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` viajesFiltrados `. |
| 114 | ` const texto = normalizar(busqueda); ` | Invoca ` normalizar ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 116 | ` return transportes ` | Devuelve ` transportes ` al llamador. |
| 117 | ` .filter((viaje) => { ` | Filtra los resultados con los criterios indicados. |
| 118 | ` const informacion = normalizar( ` | Invoca ` normalizar ` con los argumentos indicados y guarda el resultado en ` informacion `. |
| 119 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` viaje.id, ` | Incluye ` viaje.id ` en la lista de elementos, argumentos o campos actual. |
| 121 | ` viaje.conductor, ` | Incluye ` viaje.conductor ` en la lista de elementos, argumentos o campos actual. |
| 122 | ` viaje.transportista, ` | Incluye ` viaje.transportista ` en la lista de elementos, argumentos o campos actual. |
| 123 | ` viaje.ruta?.origen, ` | Incluye ` viaje.ruta?.origen ` en la lista de elementos, argumentos o campos actual. |
| 124 | ` viaje.ruta?.destino, ` | Incluye ` viaje.ruta?.destino ` en la lista de elementos, argumentos o campos actual. |
| 125 | ` ].join(" ") ` | Invoca ` .join ` con los argumentos indicados. |
| 126 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` const coincideBusqueda = ` | Declara ` coincideBusqueda ` con el tipo o valor que sigue. |
| 129 | ` !texto \|\| informacion.includes(texto); ` | Invoca ` informacion.includes ` con los argumentos indicados. |
| 131 | ` const coincideEstado = ` | Declara ` coincideEstado ` con el tipo o valor que sigue. |
| 132 | ` filtroEstado === "TODOS" \|\| ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 133 | ` viaje.estado === filtroEstado; ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 135 | ` return coincideBusqueda && coincideEstado; ` | Devuelve ` coincideBusqueda && coincideEstado ` al llamador. |
| 136 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` .sort((a, b) => { ` | Ordena la colección de acuerdo con el criterio indicado. |
| 138 | ` const fechaA = new Date(a.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaA `. |
| 139 | ` const fechaB = new Date(b.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaB `. |
| 141 | ` const diferencia = ` | Declara ` diferencia ` con el tipo o valor que sigue. |
| 142 | ` (Number.isFinite(fechaB) ? fechaB : 0) - ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 143 | ` (Number.isFinite(fechaA) ? fechaA : 0); ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 145 | ` if (diferencia !== 0) { ` | Decide si ejecuta la rama según ` (diferencia !== 0) `. |
| 146 | ` return diferencia; ` | Devuelve ` diferencia ` al llamador. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` return Number(b.id) - Number(a.id); ` | Devuelve ` Number(b.id) - Number(a.id) ` al llamador. |
| 150 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` }, [transportes, busqueda, filtroEstado]); ` | Completa la declaración o expresión en ` PanelTransportes ` con el fragmento indicado. |
| 153 | ` const viajesVisibles = viajesFiltrados.slice(0, limite); ` | Invoca ` viajesFiltrados.slice ` con los argumentos indicados y guarda el resultado en ` viajesVisibles `. |
| 155 | ` function limpiarFiltros() { ` | Declara una función con el nombre ` limpiarFiltros `. |
| 156 | ` setBusqueda(""); ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 157 | ` setFiltroEstado("TODOS"); ` | Invoca ` setFiltroEstado ` con los argumentos indicados. |
| 158 | ` setLimite(5); ` | Invoca ` setLimite ` con los argumentos indicados. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` // ========================================== ` | Comentario o separador visual del código. |
| 162 | ` // TARJETAS DE ESTADÍSTICAS ` | Comentario que describe ` TARJETAS DE ESTADÍSTICAS `. |
| 163 | ` // ========================================== ` | Comentario o separador visual del código. |
| 165 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 166 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` titulo: "Total de viajes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total de viajes" `. |
| 168 | ` valor: estadisticas.total, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.total `. |
| 169 | ` icono: Truck, ` | Especifica el valor o tipo de ` icono ` mediante ` Truck `. |
| 170 | ` estilo: "bg-slate-100 text-slate-800", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-slate-100 text-slate-800" `. |
| 171 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` titulo: "Programados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Programados" `. |
| 174 | ` valor: estadisticas.programados, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.programados `. |
| 175 | ` icono: CalendarClock, ` | Especifica el valor o tipo de ` icono ` mediante ` CalendarClock `. |
| 176 | ` estilo: "bg-blue-50 text-blue-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-blue-50 text-blue-700" `. |
| 177 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` titulo: "En ruta", ` | Especifica el valor o tipo de ` titulo ` mediante ` "En ruta" `. |
| 180 | ` valor: estadisticas.enRuta, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.enRuta `. |
| 181 | ` icono: Route, ` | Especifica el valor o tipo de ` icono ` mediante ` Route `. |
| 182 | ` estilo: "bg-amber-50 text-amber-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-amber-50 text-amber-700" `. |
| 183 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` titulo: "Finalizados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Finalizados" `. |
| 186 | ` valor: estadisticas.finalizados, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.finalizados `. |
| 187 | ` icono: CircleCheck, ` | Especifica el valor o tipo de ` icono ` mediante ` CircleCheck `. |
| 188 | ` estilo: "bg-emerald-50 text-emerald-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-emerald-50 text-emerald-700" `. |
| 189 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` titulo: "Cancelados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Cancelados" `. |
| 192 | ` valor: estadisticas.cancelados, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.cancelados `. |
| 193 | ` icono: CircleX, ` | Especifica el valor o tipo de ` icono ` mediante ` CircleX `. |
| 194 | ` estilo: "bg-red-50 text-red-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-red-50 text-red-700" `. |
| 195 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` // ========================================== ` | Comentario o separador visual del código. |
| 199 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 200 | ` // ========================================== ` | Comentario o separador visual del código. |
| 202 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 203 | ` <section className="space-y-5"> ` | Abre el elemento ` section `. |
| 204 | ` <div> ` | Agrupa elementos en un contenedor. |
| 205 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 206 | ` Panel de estadísticas de transporte ` | Aporta texto o contenido al elemento abierto. |
| 207 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 209 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 210 | ` Resumen de los viajes registrados en BoviMec. ` | Aporta texto o contenido al elemento abierto. |
| 211 | ` </p> ` | Cierra el elemento ` p `. |
| 212 | ` </div> ` | Cierra el elemento ` div `. |
| 214 | ` {/* ESTADÍSTICAS */} ` | Comentario que describe ` ESTADÍSTICAS `. |
| 216 | ` <div className="grid grid-cols-2 gap-3 md:grid-cols-5"> ` | Agrupa elementos en un contenedor. |
| 217 | ` {tarjetas.map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 218 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 220 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 221 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 222 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 223 | `` className={`rounded-xl border p-4 ${tarjeta.estilo}`} `` | Aplica clases de estilo mediante `` {`rounded-xl border p-4 ${tarjeta.estilo}`} ``. |
| 224 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` <div className="mb-3 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 226 | ` <Icono size={19} /> ` | Renderiza el componente ` Icono `. |
| 228 | ` <span className="text-xs font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 229 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 230 | ` </span> ` | Cierra el elemento ` span `. |
| 231 | ` </div> ` | Cierra el elemento ` div `. |
| 233 | ` <p className="text-3xl font-bold"> ` | Añade un párrafo. |
| 234 | ` {tarjeta.valor} ` | Aporta texto o contenido al elemento abierto. |
| 235 | ` </p> ` | Cierra el elemento ` p `. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 237 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` </div> ` | Cierra el elemento ` div `. |
| 241 | ` {/* DISTRIBUCIÓN DE ESTADOS */} ` | Comentario que describe ` DISTRIBUCIÓN DE ESTADOS `. |
| 243 | ` <div className="rounded-2xl border bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 244 | ` <h3 className="mb-4 text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 245 | ` Distribución por estado ` | Aporta texto o contenido al elemento abierto. |
| 246 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 248 | ` {estadisticas.total === 0 ? ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 249 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 250 | ` Todavía no hay transportes registrados. ` | Aporta texto o contenido al elemento abierto. |
| 251 | ` </p> ` | Cierra el elemento ` p `. |
| 252 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` <div className="space-y-4"> ` | Agrupa elementos en un contenedor. |
| 254 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` nombre: "Programados", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Programados" `. |
| 257 | ` cantidad: estadisticas.programados, ` | Especifica el valor o tipo de ` cantidad ` mediante ` estadisticas.programados `. |
| 258 | ` color: "bg-blue-500", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-blue-500" `. |
| 259 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` nombre: "En ruta", ` | Especifica el valor o tipo de ` nombre ` mediante ` "En ruta" `. |
| 262 | ` cantidad: estadisticas.enRuta, ` | Especifica el valor o tipo de ` cantidad ` mediante ` estadisticas.enRuta `. |
| 263 | ` color: "bg-amber-500", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-amber-500" `. |
| 264 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` nombre: "Finalizados", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Finalizados" `. |
| 267 | ` cantidad: estadisticas.finalizados, ` | Especifica el valor o tipo de ` cantidad ` mediante ` estadisticas.finalizados `. |
| 268 | ` color: "bg-emerald-500", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-emerald-500" `. |
| 269 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` nombre: "Cancelados", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Cancelados" `. |
| 272 | ` cantidad: estadisticas.cancelados, ` | Especifica el valor o tipo de ` cantidad ` mediante ` estadisticas.cancelados `. |
| 273 | ` color: "bg-red-500", ` | Especifica el valor o tipo de ` color ` mediante ` "bg-red-500" `. |
| 274 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` ].map((estado) => { ` | Transforma cada elemento mediante la función indicada. |
| 276 | ` const porcentaje = ` | Declara ` porcentaje ` con el tipo o valor que sigue. |
| 277 | ` (estado.cantidad / estadisticas.total) * 100; ` | Aporta texto o contenido al elemento abierto. |
| 279 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 280 | ` <div key={estado.nombre}> ` | Agrupa elementos en un contenedor. |
| 281 | ` <div className="mb-2 flex items-center justify-between text-sm"> ` | Agrupa elementos en un contenedor. |
| 282 | ` <span className="font-medium text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 283 | ` {estado.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 284 | ` </span> ` | Cierra el elemento ` span `. |
| 286 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 287 | ` {estado.cantidad} ( ` | Aporta texto o contenido al elemento abierto. |
| 288 | ` {porcentaje.toFixed(1)}%) ` | Invoca ` porcentaje.toFixed ` con los argumentos indicados. |
| 289 | ` </span> ` | Cierra el elemento ` span `. |
| 290 | ` </div> ` | Cierra el elemento ` div `. |
| 292 | ` <div className="h-2 overflow-hidden rounded-full bg-slate-100"> ` | Agrupa elementos en un contenedor. |
| 293 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 294 | `` className={`h-full rounded-full ${estado.color}`} `` | Aplica clases de estilo mediante `` {`h-full rounded-full ${estado.color}`} ``. |
| 295 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 296 | `` width: `${porcentaje}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${porcentaje}%` ``. |
| 297 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` </div> ` | Cierra el elemento ` div `. |
| 300 | ` </div> ` | Cierra el elemento ` div `. |
| 301 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` </div> ` | Cierra el elemento ` div `. |
| 304 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` </div> ` | Cierra el elemento ` div `. |
| 307 | ` {/* HISTORIAL RECIENTE */} ` | Comentario que describe ` HISTORIAL RECIENTE `. |
| 309 | ` <div className="overflow-hidden rounded-2xl border bg-white shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 310 | ` <div className="border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 311 | ` <h3 className="text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 312 | ` Transportes recientes ` | Aporta texto o contenido al elemento abierto. |
| 313 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 315 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 316 | ` Consulta los viajes más recientes por conductor, ` | Aporta texto o contenido al elemento abierto. |
| 317 | ` transportista o ruta. ` | Aporta texto o contenido al elemento abierto. |
| 318 | ` </p> ` | Cierra el elemento ` p `. |
| 319 | ` </div> ` | Cierra el elemento ` div `. |
| 321 | ` {/* BUSCADOR */} ` | Comentario que describe ` BUSCADOR `. |
| 323 | ` <div className="grid gap-4 border-b bg-slate-50/50 p-5 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 324 | ` <label className="block"> ` | Etiqueta un campo. |
| 325 | ` <span className="mb-2 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 326 | ` Buscar viaje ` | Aporta texto o contenido al elemento abierto. |
| 327 | ` </span> ` | Cierra el elemento ` span `. |
| 329 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 330 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 331 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 332 | ` className="absolute left-3 top-3.5 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3.5 text-slate-400" `. |
| 333 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` <input ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 336 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 337 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 338 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 339 | ` setBusqueda(e.target.value); ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 340 | ` setLimite(5); ` | Invoca ` setLimite ` con los argumentos indicados. |
| 341 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` placeholder="Conductor, transportista, ruta..." ` | Asigna o pasa ` "Conductor, transportista, ruta..." ` al nombre ` placeholder `. |
| 343 | ` className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500" `. |
| 344 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` </div> ` | Cierra el elemento ` div `. |
| 346 | ` </label> ` | Cierra el elemento ` label `. |
| 348 | ` <label className="block"> ` | Etiqueta un campo. |
| 349 | ` <span className="mb-2 flex items-center gap-2 text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 350 | ` <Filter size={16} /> ` | Renderiza el componente ` Filter `. |
| 351 | ` Filtrar por estado ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </span> ` | Cierra el elemento ` span `. |
| 354 | ` <select ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 355 | ` value={filtroEstado} ` | Establece el valor mostrado o seleccionado mediante ` {filtroEstado} `. |
| 356 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 357 | ` setFiltroEstado( ` | Invoca ` setFiltroEstado ` con los argumentos indicados. |
| 358 | ` e.target.value as EstadoFiltro ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 359 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` setLimite(5); ` | Invoca ` setLimite ` con los argumentos indicados. |
| 361 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 363 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` <option value="TODOS"> ` | Define una opción seleccionable. |
| 365 | ` Todos los estados ` | Aporta texto o contenido al elemento abierto. |
| 366 | ` </option> ` | Cierra el elemento ` option `. |
| 367 | ` <option value="PROGRAMADO"> ` | Define una opción seleccionable. |
| 368 | ` Programados ` | Aporta texto o contenido al elemento abierto. |
| 369 | ` </option> ` | Cierra el elemento ` option `. |
| 370 | ` <option value="EN_RUTA"> ` | Define una opción seleccionable. |
| 371 | ` En ruta ` | Aporta texto o contenido al elemento abierto. |
| 372 | ` </option> ` | Cierra el elemento ` option `. |
| 373 | ` <option value="FINALIZADO"> ` | Define una opción seleccionable. |
| 374 | ` Finalizados ` | Aporta texto o contenido al elemento abierto. |
| 375 | ` </option> ` | Cierra el elemento ` option `. |
| 376 | ` <option value="CANCELADO"> ` | Define una opción seleccionable. |
| 377 | ` Cancelados ` | Aporta texto o contenido al elemento abierto. |
| 378 | ` </option> ` | Cierra el elemento ` option `. |
| 379 | ` </select> ` | Cierra el elemento ` select `. |
| 380 | ` </label> ` | Cierra el elemento ` label `. |
| 381 | ` </div> ` | Cierra el elemento ` div `. |
| 383 | ` <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"> ` | Agrupa elementos en un contenedor. |
| 384 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 385 | ` Mostrando {viajesVisibles.length} de{" "} ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` {viajesFiltrados.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 387 | ` </p> ` | Cierra el elemento ` p `. |
| 389 | ` <button ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 390 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 391 | ` onClick={limpiarFiltros} ` | Define la acción al pulsar mediante ` {limpiarFiltros} `. |
| 392 | ` className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-slate-50" `. |
| 393 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` <X size={15} /> ` | Renderiza el componente ` X `. |
| 395 | ` Limpiar filtros ` | Aporta texto o contenido al elemento abierto. |
| 396 | ` </button> ` | Cierra el elemento ` button `. |
| 397 | ` </div> ` | Cierra el elemento ` div `. |
| 399 | ` {/* LISTADO */} ` | Comentario que describe ` LISTADO `. |
| 401 | ` <div className="divide-y"> ` | Agrupa elementos en un contenedor. |
| 402 | ` {viajesVisibles.map((viaje) => ( ` | Transforma cada elemento mediante la función indicada. |
| 403 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 404 | ` key={viaje.id} ` | Identifica el elemento dentro de la lista de React mediante ` {viaje.id} `. |
| 405 | ` className="flex flex-wrap items-start justify-between gap-4 p-5 hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex flex-wrap items-start justify-between gap-4 p-5 hover:bg-slate-50" `. |
| 406 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` <div className="space-y-2"> ` | Agrupa elementos en un contenedor. |
| 408 | ` <p className="font-semibold text-slate-900"> ` | Añade un párrafo. |
| 409 | ` Transporte #{viaje.id} ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` </p> ` | Cierra el elemento ` p `. |
| 412 | ` <p className="flex items-center gap-2 text-sm text-slate-700"> ` | Añade un párrafo. |
| 413 | ` <MapPin ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` size={16} ` | Configura el atributo ` size ` mediante ` {16} `. |
| 415 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 416 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 418 | ` {viaje.ruta.origen} ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 419 | ` {" → "} ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 420 | ` {viaje.ruta.destino} ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 421 | ` </p> ` | Cierra el elemento ` p `. |
| 423 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 424 | ` Conductor: {viaje.conductor} ` | Especifica el valor o tipo de ` Conductor ` mediante ` {viaje.conductor} `. |
| 425 | ` </p> ` | Cierra el elemento ` p `. |
| 427 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 428 | ` Transportista: {viaje.transportista} ` | Especifica el valor o tipo de ` Transportista ` mediante ` {viaje.transportista} `. |
| 429 | ` </p> ` | Cierra el elemento ` p `. |
| 431 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 432 | ` {fechaBolivia(viaje.fecha)} ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 433 | ` </p> ` | Cierra el elemento ` p `. |
| 434 | ` </div> ` | Cierra el elemento ` div `. |
| 436 | ` <span ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 437 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado( `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado( ``. |
| 438 | ` viaje.estado ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 439 | `` )}`} `` | Abre o cierra los delimitadores de la estructura. |
| 440 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` {viaje.estado.replace("_", " ")} ` | Invoca ` viaje.estado.replace ` con los argumentos indicados. |
| 442 | ` </span> ` | Cierra el elemento ` span `. |
| 443 | ` </div> ` | Cierra el elemento ` div `. |
| 444 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` {viajesFiltrados.length === 0 && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 447 | ` <p className="p-8 text-center text-sm text-slate-500"> ` | Añade un párrafo. |
| 448 | ` {transportes.length === 0 ` | Aporta texto o contenido al elemento abierto. |
| 449 | ` ? "No hay transportes registrados." ` | Continúa la expresión con ` ? "No hay transportes registrados." `. |
| 450 | ` : "No se encontraron resultados."} ` | Continúa la expresión con ` : "No se encontraron resultados."} `. |
| 451 | ` </p> ` | Cierra el elemento ` p `. |
| 452 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` </div> ` | Cierra el elemento ` div `. |
| 455 | ` {/* MOSTRAR MÁS */} ` | Comentario que describe ` MOSTRAR MÁS `. |
| 457 | ` {viajesFiltrados.length > limite && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 458 | ` <div className="border-t p-4 text-center"> ` | Agrupa elementos en un contenedor. |
| 459 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 460 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 461 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 462 | ` setLimite((actual) => actual + 5) ` | Invoca ` setLimite ` con los argumentos indicados. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 464 | ` className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800" ` | Aplica clases de estilo mediante ` "rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800" `. |
| 465 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` Mostrar más transportes ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 467 | ` </button> ` | Cierra el elemento ` button `. |
| 468 | ` </div> ` | Cierra el elemento ` div `. |
| 469 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 470 | ` </div> ` | Cierra el elemento ` div `. |
| 471 | ` </section> ` | Cierra el elemento ` section `. |
| 472 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` } ` | Abre o cierra los delimitadores de la estructura. |
