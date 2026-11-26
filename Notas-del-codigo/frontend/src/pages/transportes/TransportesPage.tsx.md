# frontend/src/pages/transportes/TransportesPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/TransportesPage.tsx)

726 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` ArrowUpDown, ` | Incluye ` ArrowUpDown ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ChevronLeft, ` | Incluye ` ChevronLeft ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 14 | ` import ResumenTransporteFila from "./ResumenTransporteFila"; ` | Importa los símbolos indicados desde ` ./ResumenTransporteFila `. |
| 15 | ` import ReporteFinancieroTransportes from "./ReporteFinancieroTransportes"; ` | Importa los símbolos indicados desde ` ./ReporteFinancieroTransportes `. |
| 16 | ` import ReporteLogistica from "./ReporteLogistica"; ` | Importa los símbolos indicados desde ` ./ReporteLogistica `. |
| 17 | ` import ExportarTransportesCSV from "./ExportarTransportesCSV"; ` | Importa los símbolos indicados desde ` ./ExportarTransportesCSV `. |
| 18 | ` import ExportarDetalleTransporteCSV from "./ExportarDetalleTransporteCSV"; ` | Importa los símbolos indicados desde ` ./ExportarDetalleTransporteCSV `. |
| 19 | ` import OperacionesTransporte from "./OperacionesTransporte"; ` | Importa los símbolos indicados desde ` ./OperacionesTransporte `. |
| 20 | ` import PanelTransportes from "./PanelTransportes"; ` | Importa los símbolos indicados desde ` ./PanelTransportes `. |
| 22 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 23 | ` listarRutasTransporte, ` | Incluye ` listarRutasTransporte ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` listarTransportes, ` | Incluye ` listarTransportes ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` crearTransporte, ` | Incluye ` crearTransporte ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` type RutaTransporte, ` | Declara un tipo con el nombre ` RutaTransporte `. |
| 27 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 28 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 30 | ` // ========================================== ` | Comentario o separador visual del código. |
| 31 | ` // CONFIGURACIÓN ` | Comentario que describe ` CONFIGURACIÓN `. |
| 32 | ` // ========================================== ` | Comentario o separador visual del código. |
| 34 | ` type OrdenFecha = "reciente" \| "antiguo"; ` | Declara un tipo con el nombre ` OrdenFecha `. |
| 36 | ` const REGISTROS_POR_PAGINA = 5; ` | Declara ` REGISTROS_POR_PAGINA ` y le asigna ` 5 `. |
| 38 | ` // ========================================== ` | Comentario o separador visual del código. |
| 39 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 40 | ` // ========================================== ` | Comentario o separador visual del código. |
| 42 | ` function normalizar(texto: string): string { ` | Declara una función con el nombre ` normalizar `. |
| 43 | ` return texto ` | Devuelve ` texto ` al llamador. |
| 44 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 45 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 46 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 47 | ` .trim(); ` | Quita los espacios al inicio y al final del texto. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` function mostrarFecha(fecha: string): string { ` | Declara una función con el nombre ` mostrarFecha `. |
| 51 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 53 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 54 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 58 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 59 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` function estiloEstado(estado: string): string { ` | Declara una función con el nombre ` estiloEstado `. |
| 63 | ` switch (estado) { ` | Completa la declaración o expresión en ` estiloEstado ` con el fragmento indicado. |
| 64 | ` case "PROGRAMADO": ` | Selecciona la rama que corresponde a ` "PROGRAMADO" `. |
| 65 | ` return "bg-blue-100 text-blue-700"; ` | Devuelve ` "bg-blue-100 text-blue-700" ` al llamador. |
| 66 | ` case "EN_RUTA": ` | Selecciona la rama que corresponde a ` "EN_RUTA" `. |
| 67 | ` return "bg-amber-100 text-amber-700"; ` | Devuelve ` "bg-amber-100 text-amber-700" ` al llamador. |
| 68 | ` case "FINALIZADO": ` | Selecciona la rama que corresponde a ` "FINALIZADO" `. |
| 69 | ` return "bg-emerald-100 text-emerald-700"; ` | Devuelve ` "bg-emerald-100 text-emerald-700" ` al llamador. |
| 70 | ` case "CANCELADO": ` | Selecciona la rama que corresponde a ` "CANCELADO" `. |
| 71 | ` return "bg-red-100 text-red-700"; ` | Devuelve ` "bg-red-100 text-red-700" ` al llamador. |
| 72 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 73 | ` return "bg-slate-100 text-slate-700"; ` | Devuelve ` "bg-slate-100 text-slate-700" ` al llamador. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` // ========================================== ` | Comentario o separador visual del código. |
| 78 | ` // PÁGINA PRINCIPAL ` | Comentario que describe ` PÁGINA PRINCIPAL `. |
| 79 | ` // ========================================== ` | Comentario o separador visual del código. |
| 81 | ` export default function TransportesPage() { ` | Declara una función con el nombre ` TransportesPage `. |
| 82 | ` // ========================================== ` | Comentario o separador visual del código. |
| 83 | ` // DATOS PRINCIPALES ` | Comentario que describe ` DATOS PRINCIPALES `. |
| 84 | ` // ========================================== ` | Comentario o separador visual del código. |
| 86 | ` const [rutas, setRutas] = useState<RutaTransporte[]>([]); ` | Declara ` [rutas, setRutas] ` y le asigna ` useState<RutaTransporte[]>([]) `. |
| 87 | ` const [transportes, setTransportes] = useState<Transporte[]>([]); ` | Declara ` [transportes, setTransportes] ` y le asigna ` useState<Transporte[]>([]) `. |
| 89 | ` // ========================================== ` | Comentario o separador visual del código. |
| 90 | ` // FORMULARIO ` | Comentario que describe ` FORMULARIO `. |
| 91 | ` // ========================================== ` | Comentario o separador visual del código. |
| 93 | ` const [rutaId, setRutaId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [rutaId, setRutaId] `. |
| 94 | ` const [fecha, setFecha] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fecha, setFecha] `. |
| 95 | ` const [conductor, setConductor] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [conductor, setConductor] `. |
| 96 | ` const [transportista, setTransportista] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [transportista, setTransportista] `. |
| 98 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 99 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 101 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 102 | ` const [errorRutas, setErrorRutas] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorRutas, setErrorRutas] `. |
| 103 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 104 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 106 | ` // ========================================== ` | Comentario o separador visual del código. |
| 107 | ` // BÚSQUEDA Y FILTROS ` | Comentario que describe ` BÚSQUEDA Y FILTROS `. |
| 108 | ` // ========================================== ` | Comentario o separador visual del código. |
| 110 | ` const [buscarTransporte, setBuscarTransporte] = ` | Declara ` [buscarTransporte, setBuscarTransporte] ` con el tipo o valor que sigue. |
| 111 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 113 | ` const [filtrarEstado, setFiltrarEstado] = ` | Declara ` [filtrarEstado, setFiltrarEstado] ` con el tipo o valor que sigue. |
| 114 | ` useState("TODOS"); ` | Declara un estado de React y la función para actualizarlo. |
| 116 | ` const [ordenFecha, setOrdenFecha] = ` | Declara ` [ordenFecha, setOrdenFecha] ` con el tipo o valor que sigue. |
| 117 | ` useState<OrdenFecha>("reciente"); ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 119 | ` // ========================================== ` | Comentario o separador visual del código. |
| 120 | ` // PAGINACIÓN ` | Comentario que describe ` PAGINACIÓN `. |
| 121 | ` // ========================================== ` | Comentario o separador visual del código. |
| 123 | ` const [paginaActual, setPaginaActual] = useState(1); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [paginaActual, setPaginaActual] `. |
| 125 | ` // ========================================== ` | Comentario o separador visual del código. |
| 126 | ` // FILTRAR Y ORDENAR TRANSPORTES ` | Comentario que describe ` FILTRAR Y ORDENAR TRANSPORTES `. |
| 127 | ` // ========================================== ` | Comentario o separador visual del código. |
| 129 | ` const transportesOrdenados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` transportesOrdenados `. |
| 130 | ` const texto = normalizar(buscarTransporte); ` | Invoca ` normalizar ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 132 | ` return transportes ` | Devuelve ` transportes ` al llamador. |
| 133 | ` .filter((transporte) => { ` | Filtra los resultados con los criterios indicados. |
| 134 | ` const informacion = normalizar( ` | Invoca ` normalizar ` con los argumentos indicados y guarda el resultado en ` informacion `. |
| 135 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` transporte.id, ` | Incluye ` transporte.id ` en la lista de elementos, argumentos o campos actual. |
| 137 | ` transporte.conductor, ` | Incluye ` transporte.conductor ` en la lista de elementos, argumentos o campos actual. |
| 138 | ` transporte.transportista, ` | Incluye ` transporte.transportista ` en la lista de elementos, argumentos o campos actual. |
| 139 | ` transporte.ruta?.origen, ` | Incluye ` transporte.ruta?.origen ` en la lista de elementos, argumentos o campos actual. |
| 140 | ` transporte.ruta?.destino, ` | Incluye ` transporte.ruta?.destino ` en la lista de elementos, argumentos o campos actual. |
| 141 | ` ].join(" ") ` | Invoca ` .join ` con los argumentos indicados. |
| 142 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` const coincideBusqueda = ` | Declara ` coincideBusqueda ` con el tipo o valor que sigue. |
| 145 | ` !texto \|\| informacion.includes(texto); ` | Invoca ` informacion.includes ` con los argumentos indicados. |
| 147 | ` const coincideEstado = ` | Declara ` coincideEstado ` con el tipo o valor que sigue. |
| 148 | ` filtrarEstado === "TODOS" \|\| ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 149 | ` transporte.estado === filtrarEstado; ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 151 | ` return coincideBusqueda && coincideEstado; ` | Devuelve ` coincideBusqueda && coincideEstado ` al llamador. |
| 152 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` .sort((a, b) => { ` | Ordena la colección de acuerdo con el criterio indicado. |
| 154 | ` const fechaA = new Date(a.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaA `. |
| 155 | ` const fechaB = new Date(b.fecha).getTime(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaB `. |
| 157 | ` const valorA = Number.isFinite(fechaA) ? fechaA : 0; ` | Invoca ` Number.isFinite ` con los argumentos indicados y guarda el resultado en ` valorA `. |
| 158 | ` const valorB = Number.isFinite(fechaB) ? fechaB : 0; ` | Invoca ` Number.isFinite ` con los argumentos indicados y guarda el resultado en ` valorB `. |
| 160 | ` const diferencia = valorB - valorA; ` | Declara ` diferencia ` y le asigna ` valorB - valorA `. |
| 162 | ` if (diferencia === 0) { ` | Decide si ejecuta la rama según ` (diferencia === 0) `. |
| 163 | ` const diferenciaId = Number(b.id) - Number(a.id); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` diferenciaId `. |
| 165 | ` return ordenFecha === "reciente" ` | Devuelve ` ordenFecha === "reciente" ` al llamador. |
| 166 | ` ? diferenciaId ` | Continúa la expresión con ` ? diferenciaId `. |
| 167 | ` : -diferenciaId; ` | Continúa la expresión con ` : -diferenciaId; `. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` return ordenFecha === "reciente" ` | Devuelve ` ordenFecha === "reciente" ` al llamador. |
| 171 | ` ? diferencia ` | Continúa la expresión con ` ? diferencia `. |
| 172 | ` : -diferencia; ` | Continúa la expresión con ` : -diferencia; `. |
| 173 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` }, [ ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 176 | ` buscarTransporte, ` | Incluye ` buscarTransporte ` en la lista de elementos, argumentos o campos actual. |
| 177 | ` filtrarEstado, ` | Incluye ` filtrarEstado ` en la lista de elementos, argumentos o campos actual. |
| 178 | ` ordenFecha, ` | Incluye ` ordenFecha ` en la lista de elementos, argumentos o campos actual. |
| 179 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` // ========================================== ` | Comentario o separador visual del código. |
| 182 | ` // CALCULAR PAGINACIÓN ` | Comentario que describe ` CALCULAR PAGINACIÓN `. |
| 183 | ` // ========================================== ` | Comentario o separador visual del código. |
| 185 | ` const totalRegistros = transportesOrdenados.length; ` | Declara ` totalRegistros ` y le asigna ` transportesOrdenados.length `. |
| 187 | ` const totalPaginas = Math.max( ` | Invoca ` Math.max ` con los argumentos indicados y guarda el resultado en ` totalPaginas `. |
| 188 | ` 1, ` | Incluye ` 1 ` en la lista de elementos, argumentos o campos actual. |
| 189 | ` Math.ceil(totalRegistros / REGISTROS_POR_PAGINA) ` | Invoca ` Math.ceil ` con los argumentos indicados. |
| 190 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` const paginaSegura = Math.max( ` | Invoca ` Math.max ` con los argumentos indicados y guarda el resultado en ` paginaSegura `. |
| 193 | ` 1, ` | Incluye ` 1 ` en la lista de elementos, argumentos o campos actual. |
| 194 | ` Math.min(paginaActual, totalPaginas) ` | Invoca ` Math.min ` con los argumentos indicados. |
| 195 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` const indiceInicio = ` | Declara ` indiceInicio ` con el tipo o valor que sigue. |
| 198 | ` (paginaSegura - 1) * REGISTROS_POR_PAGINA; ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 200 | ` const transportesPaginados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` transportesPaginados `. |
| 201 | ` return transportesOrdenados.slice( ` | Devuelve ` transportesOrdenados.slice( ` al llamador. |
| 202 | ` indiceInicio, ` | Incluye ` indiceInicio ` en la lista de elementos, argumentos o campos actual. |
| 203 | ` indiceInicio + REGISTROS_POR_PAGINA ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 204 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` }, [transportesOrdenados, indiceInicio]); ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 207 | ` const primerRegistro = ` | Declara ` primerRegistro ` con el tipo o valor que sigue. |
| 208 | ` totalRegistros === 0 ? 0 : indiceInicio + 1; ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 210 | ` const ultimoRegistro = Math.min( ` | Invoca ` Math.min ` con los argumentos indicados y guarda el resultado en ` ultimoRegistro `. |
| 211 | ` indiceInicio + REGISTROS_POR_PAGINA, ` | Incluye ` indiceInicio + REGISTROS_POR_PAGINA ` en la lista de elementos, argumentos o campos actual. |
| 212 | ` totalRegistros ` | Completa la declaración o expresión en ` TransportesPage ` con el fragmento indicado. |
| 213 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` // ========================================== ` | Comentario o separador visual del código. |
| 216 | ` // PASO 86: CARGAR RUTAS AL ABRIR LA PÁGINA ` | Comentario que describe ` PASO 86: CARGAR RUTAS AL ABRIR LA PÁGINA `. |
| 217 | ` // ========================================== ` | Comentario o separador visual del código. |
| 219 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 220 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 222 | ` async function cargarRutas() { ` | Declara una función con el nombre ` cargarRutas `. |
| 223 | ` setErrorRutas(""); ` | Invoca ` setErrorRutas ` con los argumentos indicados. |
| 225 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 226 | ` const rutasObtenidas = ` | Declara ` rutasObtenidas ` con el tipo o valor que sigue. |
| 227 | ` await listarRutasTransporte(controller.signal); ` | Invoca ` listarRutasTransporte ` con los argumentos indicados. |
| 229 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 230 | ` setRutas(rutasObtenidas); ` | Invoca ` setRutas ` con los argumentos indicados. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 233 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 234 | ` setErrorRutas( ` | Invoca ` setErrorRutas ` con los argumentos indicados. |
| 235 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarRutas ` con el fragmento indicado. |
| 236 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 237 | ` : "No se pudieron cargar las rutas." ` | Continúa la expresión con ` : "No se pudieron cargar las rutas." `. |
| 238 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` void cargarRutas(); ` | Invoca ` cargarRutas ` con los argumentos indicados. |
| 245 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 246 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` // ========================================== ` | Comentario o separador visual del código. |
| 249 | ` // PASO 86: CONSULTAR SOLO TRANSPORTES ` | Comentario que describe ` PASO 86: CONSULTAR SOLO TRANSPORTES `. |
| 250 | ` // CUANDO SE NECESITE ACTUALIZAR ` | Comentario que describe ` CUANDO SE NECESITE ACTUALIZAR `. |
| 251 | ` // ========================================== ` | Comentario o separador visual del código. |
| 253 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 254 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 256 | ` async function cargarTransportes() { ` | Declara una función con el nombre ` cargarTransportes `. |
| 257 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 258 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 260 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 261 | ` const viajes = ` | Declara ` viajes ` con el tipo o valor que sigue. |
| 262 | ` await listarTransportes(controller.signal); ` | Invoca ` listarTransportes ` con los argumentos indicados. |
| 264 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 265 | ` setTransportes(viajes); ` | Invoca ` setTransportes ` con los argumentos indicados. |
| 266 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 268 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 269 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 270 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarTransportes ` con el fragmento indicado. |
| 271 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 272 | ` : "No se pudieron cargar los transportes." ` | Continúa la expresión con ` : "No se pudieron cargar los transportes." `. |
| 273 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 276 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 277 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 278 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` void cargarTransportes(); ` | Invoca ` cargarTransportes ` con los argumentos indicados. |
| 284 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 285 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargarTransportes ` con el fragmento indicado. |
| 287 | ` // ========================================== ` | Comentario o separador visual del código. |
| 288 | ` // ESCUCHAR ACTUALIZACIONES DE TRANSPORTES ` | Comentario que describe ` ESCUCHAR ACTUALIZACIONES DE TRANSPORTES `. |
| 289 | ` // ========================================== ` | Comentario o separador visual del código. |
| 291 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 292 | ` function actualizarDesdeEvento() { ` | Declara una función con el nombre ` actualizarDesdeEvento `. |
| 293 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 294 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` window.addEventListener( ` | Asocia la función indicada a un evento. |
| 297 | ` "bovimec:transportes-actualizados", ` | Especifica el valor o tipo de ` bovimec ` mediante ` transportes-actualizados" `. |
| 298 | ` actualizarDesdeEvento ` | Completa la declaración o expresión en ` actualizarDesdeEvento ` con el fragmento indicado. |
| 299 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 302 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 303 | ` "bovimec:transportes-actualizados", ` | Especifica el valor o tipo de ` bovimec ` mediante ` transportes-actualizados" `. |
| 304 | ` actualizarDesdeEvento ` | Completa la declaración o expresión en ` actualizarDesdeEvento ` con el fragmento indicado. |
| 305 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` // ========================================== ` | Comentario o separador visual del código. |
| 310 | ` // REGISTRAR TRANSPORTE ` | Comentario que describe ` REGISTRAR TRANSPORTE `. |
| 311 | ` // ========================================== ` | Comentario o separador visual del código. |
| 313 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 314 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 315 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 318 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 319 | ` !rutaId \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 320 | ` !fecha \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 321 | ` !conductor.trim() \|\| ` | Quita los espacios al inicio y al final del texto. |
| 322 | ` !transportista.trim() ` | Quita los espacios al inicio y al final del texto. |
| 323 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` setError("Completa todos los campos."); ` | Invoca ` setError ` con los argumentos indicados. |
| 325 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 326 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` const fechaConvertida = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaConvertida `. |
| 330 | ` if (Number.isNaN(fechaConvertida.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(fechaConvertida.getTime())) `. |
| 331 | ` setError("La fecha ingresada no es válida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 332 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 333 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 336 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 337 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 339 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 340 | ` const resultado = await crearTransporte({ ` | Invoca ` crearTransporte ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 341 | ` rutaId, ` | Incluye ` rutaId ` en la lista de elementos, argumentos o campos actual. |
| 342 | ` fecha: fechaConvertida.toISOString(), ` | Especifica el valor o tipo de ` fecha ` mediante ` fechaConvertida.toISOString() `. |
| 343 | ` conductor: conductor.trim(), ` | Especifica el valor o tipo de ` conductor ` mediante ` conductor.trim() `. |
| 344 | ` transportista: transportista.trim(), ` | Especifica el valor o tipo de ` transportista ` mediante ` transportista.trim() `. |
| 345 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 347 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 348 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 349 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 354 | ` setRutaId(""); ` | Invoca ` setRutaId ` con los argumentos indicados. |
| 355 | ` setFecha(""); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 356 | ` setConductor(""); ` | Invoca ` setConductor ` con los argumentos indicados. |
| 357 | ` setTransportista(""); ` | Invoca ` setTransportista ` con los argumentos indicados. |
| 359 | ` setPaginaActual(1); ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 361 | ` // Actualizar tabla, estadísticas y detalle ` | Comentario que describe ` Actualizar tabla, estadísticas y detalle `. |
| 362 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 363 | ` new Event("bovimec:transportes-actualizados") ` | Invoca ` Event ` con los argumentos indicados. |
| 364 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 366 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 367 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 368 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 369 | ` : "No se pudo registrar el transporte." ` | Continúa la expresión con ` : "No se pudo registrar el transporte." `. |
| 370 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 371 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 372 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 373 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` // ========================================== ` | Comentario o separador visual del código. |
| 377 | ` // LIMPIAR FILTROS ` | Comentario que describe ` LIMPIAR FILTROS `. |
| 378 | ` // ========================================== ` | Comentario o separador visual del código. |
| 380 | ` function limpiarFiltros() { ` | Declara una función con el nombre ` limpiarFiltros `. |
| 381 | ` setBuscarTransporte(""); ` | Invoca ` setBuscarTransporte ` con los argumentos indicados. |
| 382 | ` setFiltrarEstado("TODOS"); ` | Invoca ` setFiltrarEstado ` con los argumentos indicados. |
| 383 | ` setOrdenFecha("reciente"); ` | Invoca ` setOrdenFecha ` con los argumentos indicados. |
| 384 | ` setPaginaActual(1); ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 385 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` // ========================================== ` | Comentario o separador visual del código. |
| 388 | ` // INTERFAZ PRINCIPAL ` | Comentario que describe ` INTERFAZ PRINCIPAL `. |
| 389 | ` // ========================================== ` | Comentario o separador visual del código. |
| 391 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 392 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 394 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 396 | ` <div> ` | Agrupa elementos en un contenedor. |
| 397 | ` <p className="font-semibold text-emerald-700"> ` | Añade un párrafo. |
| 398 | ` Logística ganadera ` | Aporta texto o contenido al elemento abierto. |
| 399 | ` </p> ` | Cierra el elemento ` p `. |
| 401 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 402 | ` Transportes ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 405 | ` <p className="mt-2 text-slate-500"> ` | Añade un párrafo. |
| 406 | ` Programa viajes y consulta el historial de transportes. ` | Aporta texto o contenido al elemento abierto. |
| 407 | ` </p> ` | Cierra el elemento ` p `. |
| 408 | ` </div> ` | Cierra el elemento ` div `. |
| 410 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 412 | ` {errorRutas && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 413 | ` <p ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 414 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 415 | ` className="rounded-xl bg-red-50 p-4 text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-red-700" `. |
| 416 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` Error al cargar rutas: {errorRutas} ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 418 | ` </p> ` | Cierra el elemento ` p `. |
| 419 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` {error && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 422 | ` <p ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 423 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 424 | ` className="rounded-xl bg-red-50 p-4 text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-red-700" `. |
| 425 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 426 | ` {error} ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 427 | ` </p> ` | Cierra el elemento ` p `. |
| 428 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` {mensaje && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 431 | ` <p className="rounded-xl bg-emerald-50 p-4 text-emerald-700"> ` | Añade un párrafo. |
| 432 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 433 | ` </p> ` | Cierra el elemento ` p `. |
| 434 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 437 | ` REGISTRAR TRANSPORTE ` | Comentario que describe ` REGISTRAR TRANSPORTE `. |
| 438 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 440 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 442 | ` <div className="mb-5 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 443 | ` <Plus className="text-emerald-600" /> ` | Renderiza el componente ` Plus `. |
| 445 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 446 | ` Programar transporte ` | Aporta texto o contenido al elemento abierto. |
| 447 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 448 | ` </div> ` | Cierra el elemento ` div `. |
| 450 | ` <form ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 451 | ` onSubmit={guardar} ` | Define la acción al enviar el formulario mediante ` {guardar} `. |
| 452 | ` className="grid gap-4 md:grid-cols-2" ` | Aplica clases de estilo mediante ` "grid gap-4 md:grid-cols-2" `. |
| 453 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` {/* RUTA */} ` | Comentario que describe ` RUTA `. |
| 457 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 458 | ` Ruta ` | Aporta texto o contenido al elemento abierto. |
| 460 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 461 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 462 | ` value={rutaId} ` | Establece el valor mostrado o seleccionado mediante ` {rutaId} `. |
| 463 | ` onChange={(e) => setRutaId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setRutaId(e.target.value)} `. |
| 464 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 465 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` <option value="">Seleccionar ruta</option> ` | Define una opción seleccionable. |
| 468 | ` {rutas ` | Aporta texto o contenido al elemento abierto. |
| 469 | ` .filter((ruta) => ruta.estado === "ACTIVA") ` | Filtra los resultados con los criterios indicados. |
| 470 | ` .map((ruta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 471 | ` <option key={ruta.id} value={ruta.id}> ` | Define una opción seleccionable. |
| 472 | ` {ruta.origen} → {ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 473 | ` {" "}({ruta.distanciaKm} km) ` | Aporta texto o contenido al elemento abierto. |
| 474 | ` </option> ` | Cierra el elemento ` option `. |
| 475 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` </select> ` | Cierra el elemento ` select `. |
| 477 | ` </label> ` | Cierra el elemento ` label `. |
| 479 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 481 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 482 | ` Fecha y hora ` | Aporta texto o contenido al elemento abierto. |
| 484 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 485 | ` type="datetime-local" ` | Configura el atributo ` type ` mediante ` "datetime-local" `. |
| 486 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 487 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 488 | ` onChange={(e) => setFecha(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFecha(e.target.value)} `. |
| 489 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 490 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` </label> ` | Cierra el elemento ` label `. |
| 493 | ` {/* CONDUCTOR */} ` | Comentario que describe ` CONDUCTOR `. |
| 495 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 496 | ` Conductor ` | Aporta texto o contenido al elemento abierto. |
| 498 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 499 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 500 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 501 | ` value={conductor} ` | Establece el valor mostrado o seleccionado mediante ` {conductor} `. |
| 502 | ` onChange={(e) => setConductor(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setConductor(e.target.value)} `. |
| 503 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 504 | ` placeholder="Nombre del conductor" ` | Configura el atributo ` placeholder ` mediante ` "Nombre del conductor" `. |
| 505 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 506 | ` </label> ` | Cierra el elemento ` label `. |
| 508 | ` {/* TRANSPORTISTA */} ` | Comentario que describe ` TRANSPORTISTA `. |
| 510 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 511 | ` Transportista ` | Aporta texto o contenido al elemento abierto. |
| 513 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 514 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 515 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 516 | ` value={transportista} ` | Establece el valor mostrado o seleccionado mediante ` {transportista} `. |
| 517 | ` onChange={(e) => setTransportista(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setTransportista(e.target.value)} `. |
| 518 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 519 | ` placeholder="Nombre de la empresa o persona" ` | Configura el atributo ` placeholder ` mediante ` "Nombre de la empresa o persona" `. |
| 520 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` </label> ` | Cierra el elemento ` label `. |
| 523 | ` {/* BOTÓN GUARDAR */} ` | Comentario que describe ` BOTÓN GUARDAR `. |
| 525 | ` <div className="md:col-span-2"> ` | Agrupa elementos en un contenedor. |
| 526 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 527 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 528 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 529 | ` className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50" `. |
| 530 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` {guardando ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 532 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 533 | ` : "Registrar transporte"} ` | Continúa la expresión con ` : "Registrar transporte"} `. |
| 534 | ` </button> ` | Cierra el elemento ` button `. |
| 535 | ` </div> ` | Cierra el elemento ` div `. |
| 536 | ` </form> ` | Cierra el elemento ` form `. |
| 537 | ` </section> ` | Cierra el elemento ` section `. |
| 539 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 540 | ` TRANSPORTES REGISTRADOS ` | Comentario que describe ` TRANSPORTES REGISTRADOS `. |
| 541 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 543 | ` <section className="overflow-hidden rounded-2xl border bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 545 | ` {/* ENCABEZADO DE TABLA */} ` | Comentario que describe ` ENCABEZADO DE TABLA `. |
| 547 | ` <div className="flex items-center justify-between border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 548 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 549 | ` <Truck className="text-emerald-600" /> ` | Renderiza el componente ` Truck `. |
| 551 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 552 | ` key={transportes.length} ` | Identifica el elemento dentro de la lista de React mediante ` {transportes.length} `. |
| 553 | ` translate="no" ` | Configura el atributo ` translate ` mediante ` "no" `. |
| 554 | ` className="text-xl font-bold" ` | Aplica clases de estilo mediante ` "text-xl font-bold" `. |
| 555 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 556 | ` Transportes registrados ({transportes.length}) ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 557 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 558 | ` </div> ` | Cierra el elemento ` div `. |
| 560 | ` <button ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 561 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 562 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 563 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 564 | ` new Event("bovimec:transportes-actualizados") ` | Invoca ` Event ` con los argumentos indicados. |
| 565 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 566 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 567 | ` aria-label="Actualizar transportes" ` | Proporciona un nombre accesible mediante ` "Actualizar transportes" `. |
| 568 | ` title="Actualizar transportes" ` | Asigna o pasa ` "Actualizar transportes" ` al nombre ` title `. |
| 569 | ` className="rounded-lg border p-2 hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "rounded-lg border p-2 hover:bg-slate-50" `. |
| 570 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 571 | ` <RefreshCw size={18} /> ` | Renderiza el componente ` RefreshCw `. |
| 572 | ` </button> ` | Cierra el elemento ` button `. |
| 573 | ` </div> ` | Cierra el elemento ` div `. |
| 575 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 576 | ` BÚSQUEDA, FILTROS Y ORDEN ` | Comentario que describe ` BÚSQUEDA, FILTROS Y ORDEN `. |
| 577 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 579 | ` <div className="border-b bg-slate-50/50 p-5"> ` | Agrupa elementos en un contenedor. |
| 581 | ` <h3 className="mb-4 text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 582 | ` Buscar y ordenar transportes ` | Aporta texto o contenido al elemento abierto. |
| 583 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 585 | ` <div className="grid gap-4 md:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 587 | ` {/* BUSCAR */} ` | Comentario que describe ` BUSCAR `. |
| 589 | ` <label className="block"> ` | Etiqueta un campo. |
| 590 | ` <span className="mb-2 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 591 | ` Buscar transporte ` | Aporta texto o contenido al elemento abierto. |
| 592 | ` </span> ` | Cierra el elemento ` span `. |
| 594 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 595 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 596 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 597 | ` className="absolute left-3 top-3.5 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3.5 text-slate-400" `. |
| 598 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 600 | ` <input ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 601 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 602 | ` value={buscarTransporte} ` | Establece el valor mostrado o seleccionado mediante ` {buscarTransporte} `. |
| 603 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 604 | ` setBuscarTransporte(e.target.value); ` | Invoca ` setBuscarTransporte ` con los argumentos indicados. |
| 605 | ` setPaginaActual(1); ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 606 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 607 | ` placeholder="Conductor, ruta o número..." ` | Asigna o pasa ` "Conductor, ruta o número..." ` al nombre ` placeholder `. |
| 608 | ` className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500" `. |
| 609 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 610 | ` </div> ` | Cierra el elemento ` div `. |
| 611 | ` </label> ` | Cierra el elemento ` label `. |
| 613 | ` {/* FILTRAR ESTADO */} ` | Comentario que describe ` FILTRAR ESTADO `. |
| 615 | ` <label className="block"> ` | Etiqueta un campo. |
| 616 | ` <span className="mb-2 block text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 617 | ` Estado del transporte ` | Aporta texto o contenido al elemento abierto. |
| 618 | ` </span> ` | Cierra el elemento ` span `. |
| 620 | ` <select ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 621 | ` value={filtrarEstado} ` | Establece el valor mostrado o seleccionado mediante ` {filtrarEstado} `. |
| 622 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 623 | ` setFiltrarEstado(e.target.value); ` | Invoca ` setFiltrarEstado ` con los argumentos indicados. |
| 624 | ` setPaginaActual(1); ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 625 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 627 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 628 | ` <option value="TODOS"> ` | Define una opción seleccionable. |
| 629 | ` Todos los estados ` | Aporta texto o contenido al elemento abierto. |
| 630 | ` </option> ` | Cierra el elemento ` option `. |
| 632 | ` <option value="PROGRAMADO"> ` | Define una opción seleccionable. |
| 633 | ` Programados ` | Aporta texto o contenido al elemento abierto. |
| 634 | ` </option> ` | Cierra el elemento ` option `. |
| 636 | ` <option value="EN_RUTA"> ` | Define una opción seleccionable. |
| 637 | ` En ruta ` | Aporta texto o contenido al elemento abierto. |
| 638 | ` </option> ` | Cierra el elemento ` option `. |
| 640 | ` <option value="FINALIZADO"> ` | Define una opción seleccionable. |
| 641 | ` Finalizados ` | Aporta texto o contenido al elemento abierto. |
| 642 | ` </option> ` | Cierra el elemento ` option `. |
| 644 | ` <option value="CANCELADO"> ` | Define una opción seleccionable. |
| 645 | ` Cancelados ` | Aporta texto o contenido al elemento abierto. |
| 646 | ` </option> ` | Cierra el elemento ` option `. |
| 647 | ` </select> ` | Cierra el elemento ` select `. |
| 648 | ` </label> ` | Cierra el elemento ` label `. |
| 650 | ` {/* ORDENAR FECHA */} ` | Comentario que describe ` ORDENAR FECHA `. |
| 652 | ` <label className="block"> ` | Etiqueta un campo. |
| 653 | ` <span className="mb-2 flex items-center gap-2 text-sm font-medium"> ` | Agrupa contenido dentro de una línea. |
| 654 | ` <ArrowUpDown size={16} /> ` | Renderiza el componente ` ArrowUpDown `. |
| 655 | ` Ordenar por fecha ` | Aporta texto o contenido al elemento abierto. |
| 656 | ` </span> ` | Cierra el elemento ` span `. |
| 658 | ` <select ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 659 | ` value={ordenFecha} ` | Establece el valor mostrado o seleccionado mediante ` {ordenFecha} `. |
| 660 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 661 | ` setOrdenFecha( ` | Invoca ` setOrdenFecha ` con los argumentos indicados. |
| 662 | ` e.target.value as OrdenFecha ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 663 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 664 | ` setPaginaActual(1); ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 665 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 666 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 667 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 668 | ` <option value="reciente"> ` | Define una opción seleccionable. |
| 669 | ` Más recientes primero ` | Aporta texto o contenido al elemento abierto. |
| 670 | ` </option> ` | Cierra el elemento ` option `. |
| 672 | ` <option value="antiguo"> ` | Define una opción seleccionable. |
| 673 | ` Más antiguos primero ` | Aporta texto o contenido al elemento abierto. |
| 674 | ` </option> ` | Cierra el elemento ` option `. |
| 675 | ` </select> ` | Cierra el elemento ` select `. |
| 676 | ` </label> ` | Cierra el elemento ` label `. |
| 677 | ` </div> ` | Cierra el elemento ` div `. |
| 679 | ` {/* CONTADOR Y EXPORTACIÓN */} ` | Comentario que describe ` CONTADOR Y EXPORTACIÓN `. |
| 681 | ` <div className="mt-4 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 682 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 683 | ` Se encontraron{" "} ` | Aporta texto o contenido al elemento abierto. |
| 684 | ` <strong>{totalRegistros}</strong> ` | Abre el elemento ` strong `. |
| 685 | ` {" "}de {transportes.length} transportes ` | Aporta texto o contenido al elemento abierto. |
| 686 | ` </p> ` | Cierra el elemento ` p `. |
| 688 | ` <ExportarTransportesCSV ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 689 | ` transportes={transportesOrdenados} ` | Asigna o pasa ` {transportesOrdenados} ` al nombre ` transportes `. |
| 690 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 692 | ` <button ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 693 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 694 | ` onClick={limpiarFiltros} ` | Define la acción al pulsar mediante ` {limpiarFiltros} `. |
| 695 | ` className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800" `. |
| 696 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` <X size={16} /> ` | Renderiza el componente ` X `. |
| 698 | ` Limpiar filtros ` | Aporta texto o contenido al elemento abierto. |
| 699 | ` </button> ` | Cierra el elemento ` button `. |
| 700 | ` </div> ` | Cierra el elemento ` div `. |
| 701 | ` </div> ` | Cierra el elemento ` div `. |
| 703 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 704 | ` TABLA DE TRANSPORTES ` | Comentario que describe ` TABLA DE TRANSPORTES `. |
| 705 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 708 | ` {/* TABLA PRINCIPAL CON GANADO Y COSTOS */} ` | Comentario que describe ` TABLA PRINCIPAL CON GANADO Y COSTOS `. |
| 710 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 711 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 712 | ` <thead className="bg-slate-50"> ` | Agrupa las filas de encabezado. |
| 713 | ` <tr> ` | Define una fila de la tabla. |
| 714 | ` <th className="p-4">Ruta</th> ` | Define una celda de encabezado. |
| 715 | ` <th className="p-4">Fecha</th> ` | Define una celda de encabezado. |
| 716 | ` <th className="p-4">Conductor</th> ` | Define una celda de encabezado. |
| 717 | ` <th className="p-4">Transportista</th> ` | Define una celda de encabezado. |
| 718 | ` <th className="p-4">Estado</th> ` | Define una celda de encabezado. |
| 720 | ` <th className="p-4 text-center"> ` | Define una celda de encabezado. |
| 721 | ` Ganado asignado ` | Aporta texto o contenido al elemento abierto. |
| 722 | ` </th> ` | Cierra el elemento ` th `. |
| 724 | ` <th className="p-4 text-right"> ` | Define una celda de encabezado. |
| 725 | ` Costo total ` | Aporta texto o contenido al elemento abierto. |
| 726 | ` </th> ` | Cierra el elemento ` th `. |
| 727 | ` </tr> ` | Cierra el elemento ` tr `. |
| 728 | ` </thead> ` | Cierra el elemento ` thead `. |
| 730 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 731 | ` {/* TRANSPORTES DE LA PÁGINA ACTUAL */} ` | Comentario que describe ` TRANSPORTES DE LA PÁGINA ACTUAL `. |
| 733 | ` {!cargando && ` | Aporta texto o contenido al elemento abierto. |
| 734 | ` transportesPaginados.map((viaje) => ( ` | Transforma cada elemento mediante la función indicada. |
| 735 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 736 | ` key={viaje.id} ` | Identifica el elemento dentro de la lista de React mediante ` {viaje.id} `. |
| 737 | ` className="hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "hover:bg-slate-50" `. |
| 738 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 739 | ` {/* RUTA */} ` | Comentario que describe ` RUTA `. |
| 741 | ` <td className="p-4"> ` | Define una celda de datos. |
| 742 | ` {viaje.ruta.origen} ` | Aporta texto o contenido al elemento abierto. |
| 743 | ` {" → "} ` | Aporta texto o contenido al elemento abierto. |
| 744 | ` {viaje.ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 745 | ` </td> ` | Cierra el elemento ` td `. |
| 747 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 749 | ` <td className="p-4"> ` | Define una celda de datos. |
| 750 | ` {mostrarFecha(viaje.fecha)} ` | Invoca ` mostrarFecha ` con los argumentos indicados. |
| 751 | ` </td> ` | Cierra el elemento ` td `. |
| 753 | ` {/* CONDUCTOR */} ` | Comentario que describe ` CONDUCTOR `. |
| 755 | ` <td className="p-4"> ` | Define una celda de datos. |
| 756 | ` {viaje.conductor} ` | Aporta texto o contenido al elemento abierto. |
| 757 | ` </td> ` | Cierra el elemento ` td `. |
| 759 | ` {/* TRANSPORTISTA */} ` | Comentario que describe ` TRANSPORTISTA `. |
| 761 | ` <td className="p-4"> ` | Define una celda de datos. |
| 762 | ` {viaje.transportista} ` | Aporta texto o contenido al elemento abierto. |
| 763 | ` </td> ` | Cierra el elemento ` td `. |
| 765 | ` {/* ESTADO */} ` | Comentario que describe ` ESTADO `. |
| 767 | ` <td className="p-4"> ` | Define una celda de datos. |
| 768 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 769 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado( `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado( ``. |
| 770 | ` viaje.estado ` | Aporta texto o contenido al elemento abierto. |
| 771 | `` )}`} `` | Abre o cierra los delimitadores de la estructura. |
| 772 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 773 | ` {viaje.estado.replace("_", " ")} ` | Invoca ` viaje.estado.replace ` con los argumentos indicados. |
| 774 | ` </span> ` | Cierra el elemento ` span `. |
| 775 | ` </td> ` | Cierra el elemento ` td `. |
| 777 | ` {/* GANADO ASIGNADO Y COSTO TOTAL */} ` | Comentario que describe ` GANADO ASIGNADO Y COSTO TOTAL `. |
| 779 | ` <ResumenTransporteFila ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 780 | ` transporteId={String(viaje.id)} ` | Asigna o pasa ` {String(viaje.id)} ` al nombre ` transporteId `. |
| 781 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 782 | ` </tr> ` | Cierra el elemento ` tr `. |
| 783 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 785 | ` {/* SIN RESULTADOS */} ` | Comentario que describe ` SIN RESULTADOS `. |
| 787 | ` {!cargando && totalRegistros === 0 && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 788 | ` <tr> ` | Define una fila de la tabla. |
| 789 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 790 | ` colSpan={7} ` | Configura el atributo ` colSpan ` mediante ` {7} `. |
| 791 | ` className="p-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "p-8 text-center text-slate-500" `. |
| 792 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 793 | ` {transportes.length === 0 ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 794 | ` ? "Todavía no hay transportes registrados." ` | Continúa la expresión con ` ? "Todavía no hay transportes registrados." `. |
| 795 | ` : "No se encontraron transportes con esos filtros."} ` | Continúa la expresión con ` : "No se encontraron transportes con esos filtros."} `. |
| 796 | ` </td> ` | Cierra el elemento ` td `. |
| 797 | ` </tr> ` | Cierra el elemento ` tr `. |
| 798 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 800 | ` {/* CARGANDO TRANSPORTES */} ` | Comentario que describe ` CARGANDO TRANSPORTES `. |
| 802 | ` {cargando && ( ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 803 | ` <tr> ` | Define una fila de la tabla. |
| 804 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 805 | ` colSpan={7} ` | Configura el atributo ` colSpan ` mediante ` {7} `. |
| 806 | ` className="p-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "p-8 text-center text-slate-500" `. |
| 807 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 808 | ` Cargando transportes... ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 809 | ` </td> ` | Cierra el elemento ` td `. |
| 810 | ` </tr> ` | Cierra el elemento ` tr `. |
| 811 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 812 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 813 | ` </table> ` | Cierra el elemento ` table `. |
| 814 | ` </div> ` | Cierra el elemento ` div `. |
| 816 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 817 | ` CONTROLES DE PAGINACIÓN ` | Comentario que describe ` CONTROLES DE PAGINACIÓN `. |
| 818 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 820 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-4"> ` | Agrupa elementos en un contenedor. |
| 822 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 823 | ` Mostrando{" "} ` | Aporta texto o contenido al elemento abierto. |
| 824 | ` <strong>{cargando ? 0 : primerRegistro}</strong> ` | Abre el elemento ` strong `. |
| 825 | ` {" - "} ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` <strong>{cargando ? 0 : ultimoRegistro}</strong> ` | Abre el elemento ` strong `. |
| 827 | ` {" "}de {totalRegistros} transportes ` | Aporta texto o contenido al elemento abierto. |
| 828 | ` </p> ` | Cierra el elemento ` p `. |
| 830 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 832 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 833 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 834 | ` disabled={paginaSegura <= 1 \|\| cargando} ` | Determina si el control está deshabilitado mediante ` {paginaSegura <= 1 \|\| cargando} `. |
| 835 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 836 | ` setPaginaActual(paginaSegura - 1) ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 837 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 838 | ` className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:curs… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dis… `. |
| 839 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 840 | ` <ChevronLeft size={16} /> ` | Renderiza el componente ` ChevronLeft `. |
| 841 | ` Anterior ` | Aporta texto o contenido al elemento abierto. |
| 842 | ` </button> ` | Cierra el elemento ` button `. |
| 844 | ` <span className="text-sm font-semibold text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 845 | ` Página {paginaSegura} de {totalPaginas} ` | Aporta texto o contenido al elemento abierto. |
| 846 | ` </span> ` | Cierra el elemento ` span `. |
| 848 | ` <button ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 849 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 850 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 851 | ` paginaSegura >= totalPaginas \|\| cargando ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 852 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 853 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 854 | ` setPaginaActual(paginaSegura + 1) ` | Invoca ` setPaginaActual ` con los argumentos indicados. |
| 855 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 856 | ` className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed … ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-no… `. |
| 857 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 858 | ` Siguiente ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 859 | ` <ChevronRight size={16} /> ` | Renderiza el componente ` ChevronRight `. |
| 860 | ` </button> ` | Cierra el elemento ` button `. |
| 861 | ` </div> ` | Cierra el elemento ` div `. |
| 862 | ` </div> ` | Cierra el elemento ` div `. |
| 863 | ` </section> ` | Cierra el elemento ` section `. |
| 865 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 866 | ` REPORTE GENERAL DE LOGÍSTICA ` | Comentario que describe ` REPORTE GENERAL DE LOGÍSTICA `. |
| 867 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 869 | ` <ReporteLogistica transportes={transportes} /> ` | Renderiza el componente ` ReporteLogistica `. |
| 871 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 872 | ` PANEL DE ESTADÍSTICAS ` | Comentario que describe ` PANEL DE ESTADÍSTICAS `. |
| 873 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 875 | ` <PanelTransportes transportes={transportes} /> ` | Renderiza el componente ` PanelTransportes `. |
| 877 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 878 | ` EXPORTACIÓN DETALLADA ` | Comentario que describe ` EXPORTACIÓN DETALLADA `. |
| 879 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 881 | ` <ExportarDetalleTransporteCSV ` | Aporta texto o contenido al elemento abierto. |
| 882 | ` transportes={transportes} ` | Configura el atributo ` transportes ` mediante ` {transportes} `. |
| 883 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 885 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 886 | ` REPORTE FINANCIERO ` | Comentario que describe ` REPORTE FINANCIERO `. |
| 887 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 889 | ` <ReporteFinancieroTransportes ` | Completa la declaración o expresión en ` limpiarFiltros ` con el fragmento indicado. |
| 890 | ` transportes={transportes} ` | Asigna o pasa ` {transportes} ` al nombre ` transportes `. |
| 891 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 893 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 894 | ` OPERACIONES DE TRANSPORTE ` | Comentario que describe ` OPERACIONES DE TRANSPORTE `. |
| 895 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 897 | ` <OperacionesTransporte transportes={transportes} /> ` | Renderiza el componente ` OperacionesTransporte `. |
| 899 | ` </div> ` | Cierra el elemento ` div `. |
| 900 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 901 | ` } ` | Abre o cierra los delimitadores de la estructura. |
