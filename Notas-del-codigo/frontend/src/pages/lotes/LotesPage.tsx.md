# frontend/src/pages/lotes/LotesPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/lotes/LotesPage.tsx)

522 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` useNavigate, ` | Incluye ` useNavigate ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useSearchParams, ` | Incluye ` useSearchParams ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` } from "react-router-dom"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 8 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 9 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` CircleAlert, ` | Incluye ` CircleAlert ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Layers3, ` | Incluye ` Layers3 ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` Warehouse, ` | Incluye ` Warehouse ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 23 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 24 | ` obtenerLotesAdministrativos, ` | Incluye ` obtenerLotesAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 26 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` LoteAdministrativo ` con el fragmento indicado. |
| 28 | ` import FormularioLote from "../../components/lotes/FormularioLote"; ` | Importa los símbolos indicados desde ` ../../components/lotes/FormularioLote `. |
| 29 | ` import FormularioEditarLote from "../../components/lotes/FormularioEditarLote"; ` | Importa los símbolos indicados desde ` ../../components/lotes/FormularioEditarLote `. |
| 31 | ` type FiltroEstado = "TODOS" \| "ACTIVO" \| "INACTIVO"; ` | Declara un tipo con el nombre ` FiltroEstado `. |
| 33 | ` function formatearFecha(valor: string): string { ` | Declara una función con el nombre ` formatearFecha `. |
| 34 | ` if (!valor) return "Sin fecha"; ` | Decide si ejecuta la rama según ` (!valor) return "Sin fecha"; `. |
| 36 | ` const fecha = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 38 | ` if (Number.isNaN(fecha.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(fecha.getTime())) `. |
| 39 | ` return "Sin fecha"; ` | Devuelve ` "Sin fecha" ` al llamador. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` return fecha.toLocaleDateString("es-BO", { ` | Devuelve ` fecha.toLocaleDateString("es-BO", { ` al llamador. |
| 43 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 44 | ` month: "short", ` | Especifica el valor o tipo de ` month ` mediante ` "short" `. |
| 45 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 46 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` export default function LotesPage() { ` | Declara una función con el nombre ` LotesPage `. |
| 50 | ` const navegar = useNavigate(); ` | Obtiene la función de navegación de React Router y guarda el resultado en ` navegar `. |
| 51 | ` const [parametros] = useSearchParams(); ` | Accede a los parámetros de la URL y guarda el resultado en ` [parametros] `. |
| 53 | ` // ========================================== ` | Comentario o separador visual del código. |
| 54 | ` // DATOS REALES DESDE GRAPHQL ` | Comentario que describe ` DATOS REALES DESDE GRAPHQL `. |
| 55 | ` // ========================================== ` | Comentario o separador visual del código. |
| 57 | ` const [lotes, setLotes] = ` | Declara ` [lotes, setLotes] ` con el tipo o valor que sigue. |
| 58 | ` useState<LoteAdministrativo[]>([]); ` | Completa la declaración o expresión en ` LotesPage ` con el fragmento indicado. |
| 60 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 61 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 62 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 64 | ` // ========================================== ` | Comentario o separador visual del código. |
| 65 | ` // BÚSQUEDA Y FILTROS ` | Comentario que describe ` BÚSQUEDA Y FILTROS `. |
| 66 | ` // ========================================== ` | Comentario o separador visual del código. |
| 68 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 69 | ` const [filtro, setFiltro] = ` | Declara ` [filtro, setFiltro] ` con el tipo o valor que sigue. |
| 70 | ` useState<FiltroEstado>("TODOS"); ` | Completa la declaración o expresión en ` LotesPage ` con el fragmento indicado. |
| 72 | ` // ========================================== ` | Comentario o separador visual del código. |
| 73 | ` // FORMULARIOS ` | Comentario que describe ` FORMULARIOS `. |
| 74 | ` // ========================================== ` | Comentario o separador visual del código. |
| 76 | ` const [formularioAbierto, setFormularioAbierto] = ` | Declara ` [formularioAbierto, setFormularioAbierto] ` con el tipo o valor que sigue. |
| 77 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 79 | ` const [loteEditar, setLoteEditar] = ` | Declara ` [loteEditar, setLoteEditar] ` con el tipo o valor que sigue. |
| 80 | ` useState<LoteAdministrativo \| null>(null); ` | Completa la declaración o expresión en ` LotesPage ` con el fragmento indicado. |
| 82 | ` const [mensajeExito, setMensajeExito] = ` | Declara ` [mensajeExito, setMensajeExito] ` con el tipo o valor que sigue. |
| 83 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 85 | ` // ========================================== ` | Comentario o separador visual del código. |
| 86 | ` // CONSULTAR LOTES EN DJANGO ` | Comentario que describe ` CONSULTAR LOTES EN DJANGO `. |
| 87 | ` // ========================================== ` | Comentario o separador visual del código. |
| 89 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 90 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 92 | ` async function cargarLotes() { ` | Declara una función con el nombre ` cargarLotes `. |
| 93 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 94 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 96 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 97 | ` const datos = await obtenerLotesAdministrativos( ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 98 | ` controller.signal ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 99 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 102 | ` setLotes(datos); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 103 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 105 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 106 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 107 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 108 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 109 | ` : "No se pudieron cargar los lotes." ` | Continúa la expresión con ` : "No se pudieron cargar los lotes." `. |
| 110 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 113 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 114 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` void cargarLotes(); ` | Invoca ` cargarLotes ` con los argumentos indicados. |
| 121 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 122 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 124 | ` // ========================================== ` | Comentario o separador visual del código. |
| 125 | ` // COMPATIBILIDAD CON ENLACES ANTERIORES ` | Comentario que describe ` COMPATIBILIDAD CON ENLACES ANTERIORES `. |
| 126 | ` // /lotes?detalle=1 ` | Comentario que describe ` lotes?detalle=1 `. |
| 127 | ` // ========================================== ` | Comentario o separador visual del código. |
| 129 | ` const detalleSolicitado = parametros.get("detalle"); ` | Invoca ` parametros.get ` con los argumentos indicados y guarda el resultado en ` detalleSolicitado `. |
| 131 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 132 | ` if (!detalleSolicitado \|\| cargando \|\| error) { ` | Decide si ejecuta la rama según ` (!detalleSolicitado \|\| cargando \|\| error) `. |
| 133 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` const loteEncontrado = lotes.find( ` | Invoca ` lotes.find ` con los argumentos indicados y guarda el resultado en ` loteEncontrado `. |
| 137 | ` (lote) => String(lote.id) === detalleSolicitado ` | Invoca ` String ` con los argumentos indicados. |
| 138 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` if (loteEncontrado) { ` | Decide si ejecuta la rama según ` (loteEncontrado) `. |
| 141 | ` navegar( ` | Invoca ` navegar ` con los argumentos indicados. |
| 142 | `` `/lotes/${encodeURIComponent( `` | Invoca ` encodeURIComponent ` con los argumentos indicados. |
| 143 | ` String(loteEncontrado.id) ` | Invoca ` String ` con los argumentos indicados. |
| 144 | `` )}`, `` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` { replace: true } ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` }, [ ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` detalleSolicitado, ` | Incluye ` detalleSolicitado ` en la lista de elementos, argumentos o campos actual. |
| 150 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 151 | ` cargando, ` | Incluye ` cargando ` en la lista de elementos, argumentos o campos actual. |
| 152 | ` error, ` | Incluye ` error ` en la lista de elementos, argumentos o campos actual. |
| 153 | ` navegar, ` | Incluye ` navegar ` en la lista de elementos, argumentos o campos actual. |
| 154 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` // ========================================== ` | Comentario o separador visual del código. |
| 157 | ` // ESTADÍSTICAS REALES ` | Comentario que describe ` ESTADÍSTICAS REALES `. |
| 158 | ` // ========================================== ` | Comentario o separador visual del código. |
| 160 | ` const estadisticas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 161 | ` return { ` | Devuelve ` { ` al llamador. |
| 162 | ` total: lotes.length, ` | Especifica el valor o tipo de ` total ` mediante ` lotes.length `. |
| 164 | ` activos: lotes.filter( ` | Especifica el valor o tipo de ` activos ` mediante ` lotes.filter( `. |
| 165 | ` (lote) => lote.estado === "ACTIVO" ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 166 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 168 | ` inactivos: lotes.filter( ` | Especifica el valor o tipo de ` inactivos ` mediante ` lotes.filter( `. |
| 169 | ` (lote) => lote.estado === "INACTIVO" ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 170 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 172 | ` animales: lotes.reduce( ` | Especifica el valor o tipo de ` animales ` mediante ` lotes.reduce( `. |
| 173 | ` (total, lote) => ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 174 | ` total + Number(lote.totalAnimales \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 175 | ` 0 ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 176 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` }, [lotes]); ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 180 | ` // ========================================== ` | Comentario o separador visual del código. |
| 181 | ` // FILTRAR LOTES ` | Comentario que describe ` FILTRAR LOTES `. |
| 182 | ` // ========================================== ` | Comentario o separador visual del código. |
| 184 | ` const lotesFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` lotesFiltrados `. |
| 185 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 187 | ` return lotes.filter((lote) => { ` | Devuelve ` lotes.filter((lote) => { ` al llamador. |
| 188 | ` const coincideBusqueda = ` | Declara ` coincideBusqueda ` con el tipo o valor que sigue. |
| 189 | ` lote.codigo.toLowerCase().includes(texto) \|\| ` | Invoca ` lote.codigo.toLowerCase ` con los argumentos indicados. |
| 190 | ` lote.nombre.toLowerCase().includes(texto) \|\| ` | Invoca ` lote.nombre.toLowerCase ` con los argumentos indicados. |
| 191 | ` (lote.descripcion ?? "") ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 192 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 193 | ` .includes(texto); ` | Invoca ` .includes ` con los argumentos indicados. |
| 195 | ` const coincideEstado = ` | Declara ` coincideEstado ` con el tipo o valor que sigue. |
| 196 | ` filtro === "TODOS" \|\| lote.estado === filtro; ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 198 | ` return coincideBusqueda && coincideEstado; ` | Devuelve ` coincideBusqueda && coincideEstado ` al llamador. |
| 199 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` }, [lotes, busqueda, filtro]); ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 202 | ` // ========================================== ` | Comentario o separador visual del código. |
| 203 | ` // ACCIONES ` | Comentario que describe ` ACCIONES `. |
| 204 | ` // ========================================== ` | Comentario o separador visual del código. |
| 206 | ` function actualizarLotes() { ` | Declara una función con el nombre ` actualizarLotes `. |
| 207 | ` setMensajeExito(""); ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 208 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` function loteCreado() { ` | Declara una función con el nombre ` loteCreado `. |
| 212 | ` setFormularioAbierto(false); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 213 | ` setMensajeExito( ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 214 | ` "El nuevo lote se registró correctamente." ` | Completa la declaración o expresión en ` loteCreado ` con el fragmento indicado. |
| 215 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` setBusqueda(""); ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 217 | ` setFiltro("TODOS"); ` | Invoca ` setFiltro ` con los argumentos indicados. |
| 218 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 219 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` function loteActualizado() { ` | Declara una función con el nombre ` loteActualizado `. |
| 222 | ` setLoteEditar(null); ` | Invoca ` setLoteEditar ` con los argumentos indicados. |
| 223 | ` setMensajeExito( ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 224 | ` "Los cambios del lote se guardaron correctamente." ` | Completa la declaración o expresión en ` loteActualizado ` con el fragmento indicado. |
| 225 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 227 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` function abrirLote(lote: LoteAdministrativo) { ` | Declara una función con el nombre ` abrirLote `. |
| 230 | ` const id = String(lote.id); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` id `. |
| 232 | ` if (!id \|\| id === "undefined" \|\| id === "null") { ` | Decide si ejecuta la rama según ` (!id \|\| id === "undefined" \|\| id === "null") `. |
| 233 | ` setError("El identificador del lote no es válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 234 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 235 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 237 | `` navegar(`/lotes/${encodeURIComponent(id)}`); `` | Invoca ` navegar ` con los argumentos indicados. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` // ========================================== ` | Comentario o separador visual del código. |
| 241 | ` // INTERFAZ PRINCIPAL ` | Comentario que describe ` INTERFAZ PRINCIPAL `. |
| 242 | ` // ========================================== ` | Comentario o separador visual del código. |
| 244 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 245 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 247 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 248 | ` <section className="rounded-3xl bg-amber-400 p-6 text-slate-950 shadow-sm sm:p-8"> ` | Abre el elemento ` section `. |
| 249 | ` <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"> ` | Agrupa elementos en un contenedor. |
| 251 | ` <div> ` | Agrupa elementos en un contenedor. |
| 252 | ` <div className="mb-3 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 253 | ` <Warehouse size={21} /> ` | Renderiza el componente ` Warehouse `. |
| 255 | ` <span className="text-sm font-bold"> ` | Agrupa contenido dentro de una línea. |
| 256 | ` Mi Granja ` | Aporta texto o contenido al elemento abierto. |
| 257 | ` </span> ` | Cierra el elemento ` span `. |
| 258 | ` </div> ` | Cierra el elemento ` div `. |
| 260 | ` <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl"> ` | Muestra el encabezado principal. |
| 261 | ` Mis Lotes ` | Aporta texto o contenido al elemento abierto. |
| 262 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 264 | ` <p className="mt-2 max-w-xl text-sm text-slate-800 sm:text-base"> ` | Añade un párrafo. |
| 265 | ` Administra tus lotes ganaderos, consulta ` | Aporta texto o contenido al elemento abierto. |
| 266 | ` los animales y lleva el control de cada ` | Aporta texto o contenido al elemento abierto. |
| 267 | ` etapa de su crianza. ` | Aporta texto o contenido al elemento abierto. |
| 268 | ` </p> ` | Cierra el elemento ` p `. |
| 269 | ` </div> ` | Cierra el elemento ` div `. |
| 271 | ` <button ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 272 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 273 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 274 | ` setMensajeExito(""); ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 275 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 276 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800" `. |
| 278 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 280 | ` Nuevo lote ` | Aporta texto o contenido al elemento abierto. |
| 281 | ` </button> ` | Cierra el elemento ` button `. |
| 282 | ` </div> ` | Cierra el elemento ` div `. |
| 283 | ` </section> ` | Cierra el elemento ` section `. |
| 285 | ` {/* ESTADÍSTICAS */} ` | Comentario que describe ` ESTADÍSTICAS `. |
| 286 | ` <section className="grid grid-cols-2 gap-3 lg:grid-cols-4"> ` | Abre el elemento ` section `. |
| 288 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 289 | ` <Layers3 ` | Aporta texto o contenido al elemento abierto. |
| 290 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 291 | ` className="text-blue-600" ` | Aplica clases de estilo mediante ` "text-blue-600" `. |
| 292 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` <p className="mt-4 text-3xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 294 | ` {estadisticas.total} ` | Aporta texto o contenido al elemento abierto. |
| 295 | ` </p> ` | Cierra el elemento ` p `. |
| 296 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 297 | ` Total de lotes ` | Aporta texto o contenido al elemento abierto. |
| 298 | ` </p> ` | Cierra el elemento ` p `. |
| 299 | ` </div> ` | Cierra el elemento ` div `. |
| 301 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 302 | ` <CheckCircle2 ` | Aporta texto o contenido al elemento abierto. |
| 303 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 304 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 305 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` <p className="mt-4 text-3xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 307 | ` {estadisticas.activos} ` | Aporta texto o contenido al elemento abierto. |
| 308 | ` </p> ` | Cierra el elemento ` p `. |
| 309 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 310 | ` Lotes activos ` | Aporta texto o contenido al elemento abierto. |
| 311 | ` </p> ` | Cierra el elemento ` p `. |
| 312 | ` </div> ` | Cierra el elemento ` div `. |
| 314 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 315 | ` <Layers3 ` | Aporta texto o contenido al elemento abierto. |
| 316 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 317 | ` className="text-amber-600" ` | Aplica clases de estilo mediante ` "text-amber-600" `. |
| 318 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` <p className="mt-4 text-3xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 320 | ` {estadisticas.inactivos} ` | Aporta texto o contenido al elemento abierto. |
| 321 | ` </p> ` | Cierra el elemento ` p `. |
| 322 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 323 | ` Lotes inactivos ` | Aporta texto o contenido al elemento abierto. |
| 324 | ` </p> ` | Cierra el elemento ` p `. |
| 325 | ` </div> ` | Cierra el elemento ` div `. |
| 327 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 328 | ` <Beef ` | Aporta texto o contenido al elemento abierto. |
| 329 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 330 | ` className="text-violet-600" ` | Aplica clases de estilo mediante ` "text-violet-600" `. |
| 331 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 332 | ` <p className="mt-4 text-3xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 333 | ` {estadisticas.animales} ` | Aporta texto o contenido al elemento abierto. |
| 334 | ` </p> ` | Cierra el elemento ` p `. |
| 335 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 336 | ` Animales en lotes ` | Aporta texto o contenido al elemento abierto. |
| 337 | ` </p> ` | Cierra el elemento ` p `. |
| 338 | ` </div> ` | Cierra el elemento ` div `. |
| 340 | ` </section> ` | Cierra el elemento ` section `. |
| 342 | ` {/* MENSAJE DE ÉXITO */} ` | Comentario que describe ` MENSAJE DE ÉXITO `. |
| 343 | ` {mensajeExito && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 344 | ` <div ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 345 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 346 | ` className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800" `. |
| 347 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 348 | ` <CheckCircle2 size={21} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 350 | ` <span className="flex-1"> ` | Agrupa contenido dentro de una línea. |
| 351 | ` {mensajeExito} ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </span> ` | Cierra el elemento ` span `. |
| 354 | ` <button ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 355 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 356 | ` aria-label="Cerrar mensaje" ` | Proporciona un nombre accesible mediante ` "Cerrar mensaje" `. |
| 357 | ` onClick={() => setMensajeExito("")} ` | Define la acción al pulsar mediante ` {() => setMensajeExito("")} `. |
| 358 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` <X size={19} /> ` | Renderiza el componente ` X `. |
| 360 | ` </button> ` | Cierra el elemento ` button `. |
| 361 | ` </div> ` | Cierra el elemento ` div `. |
| 362 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` {/* FILTROS */} ` | Comentario que describe ` FILTROS `. |
| 365 | ` <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"> ` | Abre el elemento ` section `. |
| 366 | ` <div className="flex flex-col gap-3 sm:flex-row sm:items-center"> ` | Agrupa elementos en un contenedor. |
| 368 | ` <div className="relative flex-1"> ` | Agrupa elementos en un contenedor. |
| 369 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 370 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 371 | ` className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" `. |
| 372 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` <input ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 375 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 376 | ` placeholder="Buscar por nombre, código o descripción..." ` | Asigna o pasa ` "Buscar por nombre, código o descripción..." ` al nombre ` placeholder `. |
| 377 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 378 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 379 | ` setBusqueda(evento.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 380 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-amber-400" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-amber-400" `. |
| 382 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 383 | ` </div> ` | Cierra el elemento ` div `. |
| 385 | ` <select ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 386 | ` value={filtro} ` | Establece el valor mostrado o seleccionado mediante ` {filtro} `. |
| 387 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 388 | ` setFiltro( ` | Invoca ` setFiltro ` con los argumentos indicados. |
| 389 | ` evento.target.value as FiltroEstado ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 390 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-400" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-400" `. |
| 393 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` <option value="TODOS"> ` | Define una opción seleccionable. |
| 395 | ` Todos los lotes ` | Aporta texto o contenido al elemento abierto. |
| 396 | ` </option> ` | Cierra el elemento ` option `. |
| 398 | ` <option value="ACTIVO"> ` | Define una opción seleccionable. |
| 399 | ` Activos ` | Aporta texto o contenido al elemento abierto. |
| 400 | ` </option> ` | Cierra el elemento ` option `. |
| 402 | ` <option value="INACTIVO"> ` | Define una opción seleccionable. |
| 403 | ` Inactivos ` | Aporta texto o contenido al elemento abierto. |
| 404 | ` </option> ` | Cierra el elemento ` option `. |
| 405 | ` </select> ` | Cierra el elemento ` select `. |
| 407 | ` <button ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 408 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 409 | ` onClick={actualizarLotes} ` | Define la acción al pulsar mediante ` {actualizarLotes} `. |
| 410 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 411 | ` className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-… ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover… `. |
| 412 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` <RefreshCw ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 414 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 415 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 416 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` Actualizar ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 418 | ` </button> ` | Cierra el elemento ` button `. |
| 420 | ` </div> ` | Cierra el elemento ` div `. |
| 421 | ` </section> ` | Cierra el elemento ` section `. |
| 423 | ` {/* ERROR DE GRAPHQL */} ` | Comentario que describe ` ERROR DE GRAPHQL `. |
| 424 | ` {error && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 425 | ` <div ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 426 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 427 | ` className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700" `. |
| 428 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` <CircleAlert size={21} /> ` | Renderiza el componente ` CircleAlert `. |
| 430 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 431 | ` </div> ` | Cierra el elemento ` div `. |
| 432 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` {/* CARGANDO */} ` | Comentario que describe ` CARGANDO `. |
| 435 | ` {cargando && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 436 | ` <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 437 | ` <RefreshCw ` | Aporta texto o contenido al elemento abierto. |
| 438 | ` size={30} ` | Configura el atributo ` size ` mediante ` {30} `. |
| 439 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 440 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` <p>Cargando lotes...</p> ` | Añade un párrafo. |
| 442 | ` </div> ` | Cierra el elemento ` div `. |
| 443 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` {/* SIN LOTES */} ` | Comentario que describe ` SIN LOTES `. |
| 446 | ` {!cargando && !error && lotesFiltrados.length === 0 && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 447 | ` <section className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center"> ` | Abre el elemento ` section `. |
| 448 | ` <Warehouse ` | Aporta texto o contenido al elemento abierto. |
| 449 | ` size={44} ` | Configura el atributo ` size ` mediante ` {44} `. |
| 450 | ` className="text-slate-300" ` | Aplica clases de estilo mediante ` "text-slate-300" `. |
| 451 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` <h2 className="mt-4 text-xl font-bold text-slate-800"> ` | Muestra el encabezado de una sección. |
| 454 | ` No se encontraron lotes ` | Aporta texto o contenido al elemento abierto. |
| 455 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 457 | ` <p className="mt-2 max-w-sm text-sm text-slate-500"> ` | Añade un párrafo. |
| 458 | ` Registra tu primer lote o modifica los ` | Aporta texto o contenido al elemento abierto. |
| 459 | ` filtros para encontrar uno existente. ` | Aporta texto o contenido al elemento abierto. |
| 460 | ` </p> ` | Cierra el elemento ` p `. |
| 462 | ` <button ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 463 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 464 | ` onClick={() => setFormularioAbierto(true)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(true)} `. |
| 465 | ` className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800" `. |
| 466 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` <Plus size={19} /> ` | Renderiza el componente ` Plus `. |
| 468 | ` Crear lote ` | Aporta texto o contenido al elemento abierto. |
| 469 | ` </button> ` | Cierra el elemento ` button `. |
| 470 | ` </section> ` | Cierra el elemento ` section `. |
| 471 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` {/* TARJETAS DE LOTES */} ` | Comentario que describe ` TARJETAS DE LOTES `. |
| 474 | ` {!cargando && !error && lotesFiltrados.length > 0 && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 475 | ` <section className="space-y-4"> ` | Abre el elemento ` section `. |
| 477 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 478 | ` <h2 className="text-xl font-extrabold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 479 | ` Lotes registrados ` | Aporta texto o contenido al elemento abierto. |
| 480 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 482 | ` <span className="text-sm text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 483 | ` {lotesFiltrados.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 484 | ` </span> ` | Cierra el elemento ` span `. |
| 485 | ` </div> ` | Cierra el elemento ` div `. |
| 487 | ` <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 488 | ` {lotesFiltrados.map((lote) => { ` | Transforma cada elemento mediante la función indicada. |
| 489 | ` const activo = lote.estado === "ACTIVO"; ` | Declara ` activo ` y le asigna ` lote.estado === "ACTIVO" `. |
| 491 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 492 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 493 | ` key={lote.id} ` | Identifica el elemento dentro de la lista de React mediante ` {lote.id} `. |
| 494 | ` className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md" ` | Aplica clases de estilo mediante ` "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md" `. |
| 495 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` {/* CABECERA DE TARJETA */} ` | Comentario que describe ` CABECERA DE TARJETA `. |
| 498 | ` <div className="flex items-start justify-between gap-3 bg-slate-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 499 | ` <div className="flex min-w-0 items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 500 | ` <div className="rounded-2xl bg-amber-100 p-3 text-amber-800"> ` | Agrupa elementos en un contenedor. |
| 501 | ` <Beef size={26} /> ` | Renderiza el componente ` Beef `. |
| 502 | ` </div> ` | Cierra el elemento ` div `. |
| 504 | ` <div className="min-w-0"> ` | Agrupa elementos en un contenedor. |
| 505 | ` <p className="truncate text-xs font-bold uppercase tracking-wide text-slate-500"> ` | Añade un párrafo. |
| 506 | ` {lote.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 507 | ` </p> ` | Cierra el elemento ` p `. |
| 509 | ` <h3 className="mt-1 break-words text-lg font-extrabold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 510 | ` {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 511 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 512 | ` </div> ` | Cierra el elemento ` div `. |
| 513 | ` </div> ` | Cierra el elemento ` div `. |
| 515 | ` <span ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 516 | `` className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${ `` | Aplica clases de estilo mediante `` {`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${ ``. |
| 517 | ` activo ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 518 | ` ? "bg-emerald-100 text-emerald-800" ` | Continúa la expresión con ` ? "bg-emerald-100 text-emerald-800" `. |
| 519 | ` : "bg-amber-100 text-amber-800" ` | Continúa la expresión con ` : "bg-amber-100 text-amber-800" `. |
| 520 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 522 | ` {activo ? "Activo" : "Inactivo"} ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 523 | ` </span> ` | Cierra el elemento ` span `. |
| 524 | ` </div> ` | Cierra el elemento ` div `. |
| 526 | ` {/* INFORMACIÓN DEL LOTE */} ` | Comentario que describe ` INFORMACIÓN DEL LOTE `. |
| 527 | ` <div className="space-y-4 p-5"> ` | Agrupa elementos en un contenedor. |
| 529 | ` <p className="min-h-10 text-sm leading-6 text-slate-600"> ` | Añade un párrafo. |
| 530 | ` {lote.descripcion \|\| ` | Aporta texto o contenido al elemento abierto. |
| 531 | ` "Lote ganadero sin descripción registrada."} ` | Aporta texto o contenido al elemento abierto. |
| 532 | ` </p> ` | Cierra el elemento ` p `. |
| 534 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 535 | ` <div className="rounded-2xl bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 536 | ` <Beef ` | Aporta texto o contenido al elemento abierto. |
| 537 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 538 | ` className="text-emerald-700" ` | Aplica clases de estilo mediante ` "text-emerald-700" `. |
| 539 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` <p className="mt-2 text-2xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 542 | ` {lote.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 543 | ` </p> ` | Cierra el elemento ` p `. |
| 545 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 546 | ` Animales actuales ` | Aporta texto o contenido al elemento abierto. |
| 547 | ` </p> ` | Cierra el elemento ` p `. |
| 548 | ` </div> ` | Cierra el elemento ` div `. |
| 550 | ` <div className="rounded-2xl bg-slate-100 p-4"> ` | Agrupa elementos en un contenedor. |
| 551 | ` <CalendarDays ` | Aporta texto o contenido al elemento abierto. |
| 552 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 553 | ` className="text-slate-600" ` | Aplica clases de estilo mediante ` "text-slate-600" `. |
| 554 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 556 | ` <p className="mt-3 text-xs font-bold text-slate-800"> ` | Añade un párrafo. |
| 557 | ` {formatearFecha( ` | Invoca ` formatearFecha ` con los argumentos indicados. |
| 558 | ` lote.fechaCreacion ` | Aporta texto o contenido al elemento abierto. |
| 559 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` </p> ` | Cierra el elemento ` p `. |
| 562 | ` <p className="mt-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 563 | ` Fecha de creación ` | Aporta texto o contenido al elemento abierto. |
| 564 | ` </p> ` | Cierra el elemento ` p `. |
| 565 | ` </div> ` | Cierra el elemento ` div `. |
| 566 | ` </div> ` | Cierra el elemento ` div `. |
| 568 | ` {/* ACCIONES */} ` | Comentario que describe ` ACCIONES `. |
| 569 | ` <div className="grid grid-cols-[1fr_auto] gap-2 pt-2"> ` | Agrupa elementos en un contenedor. |
| 571 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 572 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 573 | ` onClick={() => abrirLote(lote)} ` | Define la acción al pulsar mediante ` {() => abrirLote(lote)} `. |
| 574 | ` className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-em… `. |
| 575 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` Administrar lote ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 577 | ` <ChevronRight size={18} /> ` | Renderiza el componente ` ChevronRight `. |
| 578 | ` </button> ` | Cierra el elemento ` button `. |
| 580 | ` <button ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 581 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 582 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 583 | ` setMensajeExito(""); ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 584 | ` setLoteEditar(lote); ` | Invoca ` setLoteEditar ` con los argumentos indicados. |
| 585 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 586 | `` aria-label={`Editar lote ${lote.nombre}`} `` | Proporciona un nombre accesible mediante `` {`Editar lote ${lote.nombre}`} ``. |
| 587 | ` title="Editar lote" ` | Asigna o pasa ` "Editar lote" ` al nombre ` title `. |
| 588 | ` className="rounded-xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-100" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-100" `. |
| 589 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 590 | ` <Pencil size={18} /> ` | Renderiza el componente ` Pencil `. |
| 591 | ` </button> ` | Cierra el elemento ` button `. |
| 593 | ` </div> ` | Cierra el elemento ` div `. |
| 594 | ` </div> ` | Cierra el elemento ` div `. |
| 595 | ` </article> ` | Cierra el elemento ` article `. |
| 596 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 597 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` </div> ` | Cierra el elemento ` div `. |
| 599 | ` </section> ` | Cierra el elemento ` section `. |
| 600 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 602 | ` {/* MODAL CREAR LOTE */} ` | Comentario que describe ` MODAL CREAR LOTE `. |
| 603 | ` {formularioAbierto && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 604 | ` <FormularioLote ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 605 | ` onCerrar={() => ` | Asigna o pasa ` {() => ` al nombre ` onCerrar `. |
| 606 | ` setFormularioAbierto(false) ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 607 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 608 | ` onGuardado={loteCreado} ` | Asigna o pasa ` {loteCreado} ` al nombre ` onGuardado `. |
| 609 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 610 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 612 | ` {/* MODAL EDITAR LOTE */} ` | Comentario que describe ` MODAL EDITAR LOTE `. |
| 613 | ` {loteEditar && ( ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 614 | ` <FormularioEditarLote ` | Completa la declaración o expresión en ` abrirLote ` con el fragmento indicado. |
| 615 | ` lote={loteEditar} ` | Asigna o pasa ` {loteEditar} ` al nombre ` lote `. |
| 616 | ` onCerrar={() => ` | Asigna o pasa ` {() => ` al nombre ` onCerrar `. |
| 617 | ` setLoteEditar(null) ` | Invoca ` setLoteEditar ` con los argumentos indicados. |
| 618 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 619 | ` onGuardado={loteActualizado} ` | Asigna o pasa ` {loteActualizado} ` al nombre ` onGuardado `. |
| 620 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 621 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 623 | ` </div> ` | Cierra el elemento ` div `. |
| 624 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 625 | ` } ` | Abre o cierra los delimitadores de la estructura. |
