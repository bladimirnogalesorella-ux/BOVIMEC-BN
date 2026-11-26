# frontend/src/pages/solicitudes/SolicitudesPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/solicitudes/SolicitudesPage.tsx)

1.043 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Clock3, ` | Incluye ` Clock3 ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 19 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 20 | ` obtenerSolicitudesAdministrativas, ` | Incluye ` obtenerSolicitudesAdministrativas ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` obtenerDetalleSolicitud, ` | Incluye ` obtenerDetalleSolicitud ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` crearSolicitudAdministrativa, ` | Incluye ` crearSolicitudAdministrativa ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` actualizarEstadoSolicitud, ` | Incluye ` actualizarEstadoSolicitud ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` aprobarSolicitudCompra, ` | Incluye ` aprobarSolicitudCompra ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` type SolicitudAdministrativa, ` | Declara un tipo con el nombre ` SolicitudAdministrativa `. |
| 26 | ` type DetalleSolicitudAdministrativa, ` | Declara un tipo con el nombre ` DetalleSolicitudAdministrativa `. |
| 27 | ` type EstadoSolicitud, ` | Declara un tipo con el nombre ` EstadoSolicitud `. |
| 28 | ` } from "../../services/solicitudesService"; ` | Completa la declaración o expresión en ` EstadoSolicitud ` con el fragmento indicado. |
| 30 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 31 | ` obtenerCompradoresAdministrativos, ` | Incluye ` obtenerCompradoresAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` type CompradorAdministrativo, ` | Declara un tipo con el nombre ` CompradorAdministrativo `. |
| 33 | ` } from "../../services/compradoresService"; ` | Completa la declaración o expresión en ` CompradorAdministrativo ` con el fragmento indicado. |
| 35 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 36 | ` obtenerGanadoAdministrativo, ` | Incluye ` obtenerGanadoAdministrativo ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` } from "../../services/ganadoService"; ` | Completa la declaración o expresión en ` CompradorAdministrativo ` con el fragmento indicado. |
| 39 | ` type FiltroEstado = "TODOS" \| EstadoSolicitud; ` | Declara un tipo con el nombre ` FiltroEstado `. |
| 41 | ` interface AnimalSeleccionable { ` | Declara una interfaz con el nombre ` AnimalSeleccionable `. |
| 42 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 43 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 44 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 45 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 46 | ` publicado: boolean; ` | Especifica el valor o tipo de ` publicado ` mediante ` boolean `. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` function formatearFecha(valor: string) { ` | Declara una función con el nombre ` formatearFecha `. |
| 50 | ` const fecha = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 52 | ` return Number.isNaN(fecha.getTime()) ` | Devuelve ` Number.isNaN(fecha.getTime()) ` al llamador. |
| 53 | ` ? "Sin fecha" ` | Continúa la expresión con ` ? "Sin fecha" `. |
| 54 | ` : fecha.toLocaleString("es-BO", { ` | Invoca ` fecha.toLocaleString ` con los argumentos indicados. |
| 55 | ` dateStyle: "short", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "short" `. |
| 56 | ` timeStyle: "short", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "short" `. |
| 57 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` function formatearPrecio(valor: string) { ` | Declara una función con el nombre ` formatearPrecio `. |
| 61 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 63 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 64 | ` return valor; ` | Devuelve ` valor ` al llamador. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` return new Intl.NumberFormat("es-BO", { ` | Devuelve ` new Intl.NumberFormat("es-BO", { ` al llamador. |
| 68 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 69 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 70 | ` }).format(numero); ` | Invoca ` .format ` con los argumentos indicados. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` function colorEstado(estado: EstadoSolicitud) { ` | Declara una función con el nombre ` colorEstado `. |
| 74 | ` switch (estado) { ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 75 | ` case "PENDIENTE": ` | Selecciona la rama que corresponde a ` "PENDIENTE" `. |
| 76 | ` return "bg-amber-50 text-amber-700"; ` | Devuelve ` "bg-amber-50 text-amber-700" ` al llamador. |
| 77 | ` case "REVISADA": ` | Selecciona la rama que corresponde a ` "REVISADA" `. |
| 78 | ` return "bg-blue-50 text-blue-700"; ` | Devuelve ` "bg-blue-50 text-blue-700" ` al llamador. |
| 79 | ` case "ACEPTADA": ` | Selecciona la rama que corresponde a ` "ACEPTADA" `. |
| 80 | ` return "bg-emerald-50 text-emerald-700"; ` | Devuelve ` "bg-emerald-50 text-emerald-700" ` al llamador. |
| 81 | ` case "RECHAZADA": ` | Selecciona la rama que corresponde a ` "RECHAZADA" `. |
| 82 | ` return "bg-red-50 text-red-700"; ` | Devuelve ` "bg-red-50 text-red-700" ` al llamador. |
| 83 | ` case "CANCELADA": ` | Selecciona la rama que corresponde a ` "CANCELADA" `. |
| 84 | ` return "bg-slate-100 text-slate-600"; ` | Devuelve ` "bg-slate-100 text-slate-600" ` al llamador. |
| 85 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 86 | ` return "bg-slate-100 text-slate-600"; ` | Devuelve ` "bg-slate-100 text-slate-600" ` al llamador. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` export default function SolicitudesPage() { ` | Declara una función con el nombre ` SolicitudesPage `. |
| 91 | ` const [solicitudes, setSolicitudes] = useState< ` | Declara ` [solicitudes, setSolicitudes] ` y le asigna ` useState< `. |
| 92 | ` SolicitudAdministrativa[] ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 93 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 96 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 97 | ` const [exito, setExito] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [exito, setExito] `. |
| 99 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 100 | ` const [filtro, setFiltro] = useState<FiltroEstado>("TODOS"); ` | Declara ` [filtro, setFiltro] ` y le asigna ` useState<FiltroEstado>("TODOS") `. |
| 101 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 103 | ` const [detalleId, setDetalleId] = useState<number \| null>( ` | Declara ` [detalleId, setDetalleId] ` y le asigna ` useState<number \| null>( `. |
| 104 | ` null ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` const [detalle, setDetalle] = useState< ` | Declara ` [detalle, setDetalle] ` y le asigna ` useState< `. |
| 108 | ` DetalleSolicitudAdministrativa \| null ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 109 | ` >(null); ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 111 | ` const [cargandoDetalle, setCargandoDetalle] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoDetalle, setCargandoDetalle] `. |
| 112 | ` const [errorDetalle, setErrorDetalle] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorDetalle, setErrorDetalle] `. |
| 114 | ` const [solicitudEditar, setSolicitudEditar] = useState< ` | Declara ` [solicitudEditar, setSolicitudEditar] ` y le asigna ` useState< `. |
| 115 | ` SolicitudAdministrativa \| null ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 116 | ` >(null); ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 118 | ` const [estadoEditar, setEstadoEditar] = ` | Declara ` [estadoEditar, setEstadoEditar] ` con el tipo o valor que sigue. |
| 119 | ` useState<EstadoSolicitud>("PENDIENTE"); ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 121 | ` const [observacionEditar, setObservacionEditar] = ` | Declara ` [observacionEditar, setObservacionEditar] ` con el tipo o valor que sigue. |
| 122 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 124 | ` const [formularioAbierto, setFormularioAbierto] = ` | Declara ` [formularioAbierto, setFormularioAbierto] ` con el tipo o valor que sigue. |
| 125 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 127 | ` const [compradores, setCompradores] = useState< ` | Declara ` [compradores, setCompradores] ` y le asigna ` useState< `. |
| 128 | ` CompradorAdministrativo[] ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 129 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` const [animales, setAnimales] = useState< ` | Declara ` [animales, setAnimales] ` y le asigna ` useState< `. |
| 132 | ` AnimalSeleccionable[] ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 133 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` const [compradorId, setCompradorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [compradorId, setCompradorId] `. |
| 136 | ` const [animalesIds, setAnimalesIds] = useState<number[]>([]); ` | Declara ` [animalesIds, setAnimalesIds] ` y le asigna ` useState<number[]>([]) `. |
| 137 | ` const [observacionNueva, setObservacionNueva] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacionNueva, setObservacionNueva] `. |
| 139 | ` const [cargandoOpciones, setCargandoOpciones] = ` | Declara ` [cargandoOpciones, setCargandoOpciones] ` con el tipo o valor que sigue. |
| 140 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 141 | ` const [solicitudAprobar, setSolicitudAprobar] = ` | Declara ` [solicitudAprobar, setSolicitudAprobar] ` con el tipo o valor que sigue. |
| 142 | ` useState<SolicitudAdministrativa \| null>(null); ` | Completa la declaración o expresión en ` SolicitudesPage ` con el fragmento indicado. |
| 144 | ` const [fechaAprobacion, setFechaAprobacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fechaAprobacion, setFechaAprobacion] `. |
| 145 | ` const [observacionAprobacion, setObservacionAprobacion] = ` | Declara ` [observacionAprobacion, setObservacionAprobacion] ` con el tipo o valor que sigue. |
| 146 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 147 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 148 | ` const [errorFormulario, setErrorFormulario] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorFormulario, setErrorFormulario] `. |
| 150 | ` // ========================================== ` | Comentario o separador visual del código. |
| 151 | ` // LISTADO DE SOLICITUDES ` | Comentario que describe ` LISTADO DE SOLICITUDES `. |
| 152 | ` // ========================================== ` | Comentario o separador visual del código. |
| 154 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 155 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 157 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 158 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 159 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 161 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 162 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 163 | ` await obtenerSolicitudesAdministrativas( ` | Invoca ` obtenerSolicitudesAdministrativas ` con los argumentos indicados. |
| 164 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 165 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 168 | ` setSolicitudes(resultado); ` | Invoca ` setSolicitudes ` con los argumentos indicados. |
| 169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 171 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 172 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 173 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 174 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 175 | ` : "No se pudieron cargar las solicitudes." ` | Continúa la expresión con ` : "No se pudieron cargar las solicitudes." `. |
| 176 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 179 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 180 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 187 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 188 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 190 | ` // ========================================== ` | Comentario o separador visual del código. |
| 191 | ` // DETALLE DE SOLICITUD ` | Comentario que describe ` DETALLE DE SOLICITUD `. |
| 192 | ` // ========================================== ` | Comentario o separador visual del código. |
| 194 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 195 | ` if (detalleId === null) { ` | Decide si ejecuta la rama según ` (detalleId === null) `. |
| 196 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 201 | ` async function cargarDetalle() { ` | Declara una función con el nombre ` cargarDetalle `. |
| 202 | ` setCargandoDetalle(true); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 203 | ` setErrorDetalle(""); ` | Invoca ` setErrorDetalle ` con los argumentos indicados. |
| 204 | ` setDetalle(null); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 206 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 207 | ` const resultado = await obtenerDetalleSolicitud( ` | Invoca ` obtenerDetalleSolicitud ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 208 | ` detalleId!, ` | Incluye ` detalleId! ` en la lista de elementos, argumentos o campos actual. |
| 209 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 210 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 213 | ` setDetalle(resultado); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 216 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 217 | ` setErrorDetalle( ` | Invoca ` setErrorDetalle ` con los argumentos indicados. |
| 218 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 219 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 220 | ` : "No se pudo cargar el detalle." ` | Continúa la expresión con ` : "No se pudo cargar el detalle." `. |
| 221 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 224 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 225 | ` setCargandoDetalle(false); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` void cargarDetalle(); ` | Invoca ` cargarDetalle ` con los argumentos indicados. |
| 232 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 233 | ` }, [detalleId]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 235 | ` // ========================================== ` | Comentario o separador visual del código. |
| 236 | ` // ESTADÍSTICAS ` | Comentario que describe ` ESTADÍSTICAS `. |
| 237 | ` // ========================================== ` | Comentario o separador visual del código. |
| 239 | ` const estadisticas = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 240 | ` () => ({ ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` total: solicitudes.length, ` | Especifica el valor o tipo de ` total ` mediante ` solicitudes.length `. |
| 242 | ` pendientes: solicitudes.filter( ` | Especifica el valor o tipo de ` pendientes ` mediante ` solicitudes.filter( `. |
| 243 | ` (s) => s.estado === "PENDIENTE" ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 244 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 245 | ` revisadas: solicitudes.filter( ` | Especifica el valor o tipo de ` revisadas ` mediante ` solicitudes.filter( `. |
| 246 | ` (s) => s.estado === "REVISADA" ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 247 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 248 | ` aceptadas: solicitudes.filter( ` | Especifica el valor o tipo de ` aceptadas ` mediante ` solicitudes.filter( `. |
| 249 | ` (s) => s.estado === "ACEPTADA" ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 250 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 251 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` [solicitudes] ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` // ========================================== ` | Comentario o separador visual del código. |
| 256 | ` // BUSCADOR Y FILTROS ` | Comentario que describe ` BUSCADOR Y FILTROS `. |
| 257 | ` // ========================================== ` | Comentario o separador visual del código. |
| 259 | ` const filtradas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` filtradas `. |
| 260 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 262 | ` return solicitudes.filter((s) => { ` | Devuelve ` solicitudes.filter((s) => { ` al llamador. |
| 263 | ` const comprador = s.comprador; ` | Declara ` comprador ` y le asigna ` s.comprador `. |
| 265 | ` const coincideBusqueda = [ ` | Declara ` coincideBusqueda ` y le asigna ` [ `. |
| 266 | ` s.id, ` | Incluye ` s.id ` en la lista de elementos, argumentos o campos actual. |
| 267 | ` comprador.nombres, ` | Incluye ` comprador.nombres ` en la lista de elementos, argumentos o campos actual. |
| 268 | ` comprador.apellidos, ` | Incluye ` comprador.apellidos ` en la lista de elementos, argumentos o campos actual. |
| 269 | ` comprador.telefono, ` | Incluye ` comprador.telefono ` en la lista de elementos, argumentos o campos actual. |
| 270 | ` comprador.ciNit \|\| "", ` | Incluye ` comprador.ciNit \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 271 | ` ].some((valor) => ` | Invoca ` .some ` con los argumentos indicados. |
| 272 | ` valor.toLowerCase().includes(texto) ` | Invoca ` valor.toLowerCase ` con los argumentos indicados. |
| 273 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` const coincideEstado = ` | Declara ` coincideEstado ` con el tipo o valor que sigue. |
| 276 | ` filtro === "TODOS" \|\| s.estado === filtro; ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 278 | ` return coincideBusqueda && coincideEstado; ` | Devuelve ` coincideBusqueda && coincideEstado ` al llamador. |
| 279 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` }, [solicitudes, busqueda, filtro]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 282 | ` // ========================================== ` | Comentario o separador visual del código. |
| 283 | ` // ABRIR REGISTRO MANUAL ` | Comentario que describe ` ABRIR REGISTRO MANUAL `. |
| 284 | ` // ========================================== ` | Comentario o separador visual del código. |
| 286 | ` async function abrirRegistro() { ` | Declara una función con el nombre ` abrirRegistro `. |
| 287 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 288 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 289 | ` setCompradorId(""); ` | Invoca ` setCompradorId ` con los argumentos indicados. |
| 290 | ` setAnimalesIds([]); ` | Invoca ` setAnimalesIds ` con los argumentos indicados. |
| 291 | ` setObservacionNueva(""); ` | Invoca ` setObservacionNueva ` con los argumentos indicados. |
| 292 | ` setCargandoOpciones(true); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 294 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 295 | ` const [listaCompradores, listaAnimales] = ` | Declara ` [listaCompradores, listaAnimales] ` con el tipo o valor que sigue. |
| 296 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 297 | ` obtenerCompradoresAdministrativos(), ` | Invoca ` obtenerCompradoresAdministrativos ` con los argumentos indicados. |
| 298 | ` obtenerGanadoAdministrativo(), ` | Invoca ` obtenerGanadoAdministrativo ` con los argumentos indicados. |
| 299 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` setCompradores( ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 302 | ` listaCompradores.filter( ` | Filtra los resultados con los criterios indicados. |
| 303 | ` (c) => c.estado === "ACTIVO" ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 304 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` setAnimales( ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 308 | ` listaAnimales ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 309 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 310 | ` (a) => ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 311 | ` a.estado === "DISPONIBLE" && ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 312 | ` a.publicado ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 313 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 314 | ` .map((a) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 315 | ` id: a.id, ` | Especifica el valor o tipo de ` id ` mediante ` a.id `. |
| 316 | ` codigo: a.codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` a.codigo `. |
| 317 | ` nombreIdentificador: a.nombreIdentificador, ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` a.nombreIdentificador `. |
| 318 | ` estado: a.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` a.estado `. |
| 319 | ` publicado: a.publicado, ` | Especifica el valor o tipo de ` publicado ` mediante ` a.publicado `. |
| 320 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 323 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 324 | ` err instanceof Error ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 325 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 326 | ` : "No se pudieron cargar los datos." ` | Continúa la expresión con ` : "No se pudieron cargar los datos." `. |
| 327 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 329 | ` setCargandoOpciones(false); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 330 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 331 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` function alternarAnimal(id: number) { ` | Declara una función con el nombre ` alternarAnimal `. |
| 334 | ` setAnimalesIds((actual) => ` | Invoca ` setAnimalesIds ` con los argumentos indicados. |
| 335 | ` actual.includes(id) ` | Invoca ` actual.includes ` con los argumentos indicados. |
| 336 | ` ? actual.filter((valor) => valor !== id) ` | Filtra los resultados con los criterios indicados. |
| 337 | ` : [...actual, id] ` | Continúa la expresión con ` : [...actual, id] `. |
| 338 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` async function guardarSolicitud( ` | Declara una función con el nombre ` guardarSolicitud `. |
| 342 | ` evento: React.FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` React.FormEvent<HTMLFormElement> `. |
| 343 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 346 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 348 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 350 | ` const comprador = Number(compradorId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` comprador `. |
| 352 | ` if (!Number.isSafeInteger(comprador) \|\| comprador <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(comprador) \|\| comprador <= 0) `. |
| 353 | ` setErrorFormulario("Selecciona un comprador."); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 354 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 355 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` if (animalesIds.length === 0) { ` | Decide si ejecuta la rama según ` (animalesIds.length === 0) `. |
| 358 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 359 | ` "Selecciona al menos un animal." ` | Completa la declaración o expresión en ` guardarSolicitud ` con el fragmento indicado. |
| 360 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 366 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 367 | ` const resultado = await crearSolicitudAdministrativa({ ` | Invoca ` crearSolicitudAdministrativa ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 368 | ` compradorId: comprador, ` | Especifica el valor o tipo de ` compradorId ` mediante ` comprador `. |
| 369 | ` ganadoIds: animalesIds, ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` animalesIds `. |
| 370 | ` observacion: observacionNueva.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacionNueva.trim() `. |
| 371 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 374 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 375 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 376 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` setFormularioAbierto(false); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 379 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 380 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 381 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 382 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 383 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardarSolicitud ` con el fragmento indicado. |
| 384 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 385 | ` : "No se pudo registrar la solicitud." ` | Continúa la expresión con ` : "No se pudo registrar la solicitud." `. |
| 386 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 388 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` // ========================================== ` | Comentario o separador visual del código. |
| 393 | ` // ACTUALIZAR ESTADO ` | Comentario que describe ` ACTUALIZAR ESTADO `. |
| 394 | ` // ========================================== ` | Comentario o separador visual del código. |
| 396 | ` function abrirEdicion(s: SolicitudAdministrativa) { ` | Declara una función con el nombre ` abrirEdicion `. |
| 397 | ` setSolicitudEditar(s); ` | Invoca ` setSolicitudEditar ` con los argumentos indicados. |
| 398 | ` setEstadoEditar(s.estado); ` | Invoca ` setEstadoEditar ` con los argumentos indicados. |
| 399 | ` setObservacionEditar(s.observacion \|\| ""); ` | Invoca ` setObservacionEditar ` con los argumentos indicados. |
| 400 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` async function guardarEstado( ` | Declara una función con el nombre ` guardarEstado `. |
| 404 | ` evento: React.FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` React.FormEvent<HTMLFormElement> `. |
| 405 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 408 | ` if (!solicitudEditar \|\| guardando) { ` | Decide si ejecuta la rama según ` (!solicitudEditar \|\| guardando) `. |
| 409 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 410 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 412 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 413 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 415 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 416 | ` const resultado = await actualizarEstadoSolicitud({ ` | Invoca ` actualizarEstadoSolicitud ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 417 | ` solicitudId: Number(solicitudEditar.id), ` | Especifica el valor o tipo de ` solicitudId ` mediante ` Number(solicitudEditar.id) `. |
| 418 | ` estado: estadoEditar, ` | Especifica el valor o tipo de ` estado ` mediante ` estadoEditar `. |
| 419 | ` observacion: observacionEditar.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacionEditar.trim() `. |
| 420 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 423 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 424 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` setSolicitudEditar(null); ` | Invoca ` setSolicitudEditar ` con los argumentos indicados. |
| 428 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 429 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 430 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 431 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 432 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardarEstado ` con el fragmento indicado. |
| 433 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 434 | ` : "No se pudo actualizar la solicitud." ` | Continúa la expresión con ` : "No se pudo actualizar la solicitud." `. |
| 435 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 437 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 438 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` // ========================================== ` | Comentario o separador visual del código. |
| 442 | ` // APROBAR SOLICITUD Y GENERAR RESERVA ` | Comentario que describe ` APROBAR SOLICITUD Y GENERAR RESERVA `. |
| 443 | ` // ========================================== ` | Comentario o separador visual del código. |
| 445 | ` function abrirAprobacion(solicitud: SolicitudAdministrativa) { ` | Declara una función con el nombre ` abrirAprobacion `. |
| 446 | ` setSolicitudAprobar(solicitud); ` | Invoca ` setSolicitudAprobar ` con los argumentos indicados. |
| 447 | ` setFechaAprobacion(""); ` | Invoca ` setFechaAprobacion ` con los argumentos indicados. |
| 448 | ` setObservacionAprobacion(""); ` | Invoca ` setObservacionAprobacion ` con los argumentos indicados. |
| 449 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 450 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` async function confirmarAprobacion( ` | Declara una función con el nombre ` confirmarAprobacion `. |
| 453 | ` evento: React.FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` React.FormEvent<HTMLFormElement> `. |
| 454 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 457 | ` if (!solicitudAprobar \|\| guardando) return; ` | Decide si ejecuta la rama según ` (!solicitudAprobar \|\| guardando) return; `. |
| 459 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 461 | ` const fecha = new Date(fechaAprobacion); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 463 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 464 | ` Number.isNaN(fecha.getTime()) \|\| ` | Invoca ` Number.isNaN ` con los argumentos indicados. |
| 465 | ` fecha.getTime() <= Date.now() ` | Invoca ` fecha.getTime ` con los argumentos indicados. |
| 466 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 468 | ` "Selecciona una fecha de vencimiento futura." ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 469 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 470 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 471 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 475 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 476 | ` const resultado = await aprobarSolicitudCompra({ ` | Invoca ` aprobarSolicitudCompra ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 477 | ` solicitudId: Number(solicitudAprobar.id), ` | Especifica el valor o tipo de ` solicitudId ` mediante ` Number(solicitudAprobar.id) `. |
| 478 | ` fechaVencimiento: fecha.toISOString(), ` | Especifica el valor o tipo de ` fechaVencimiento ` mediante ` fecha.toISOString() `. |
| 479 | ` observacion: observacionAprobacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacionAprobacion.trim() `. |
| 480 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 482 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 483 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 484 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` setSolicitudAprobar(null); ` | Invoca ` setSolicitudAprobar ` con los argumentos indicados. |
| 488 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 489 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 490 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 491 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 492 | ` err instanceof Error ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 493 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 494 | ` : "No se pudo aprobar la solicitud." ` | Continúa la expresión con ` : "No se pudo aprobar la solicitud." `. |
| 495 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 496 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 497 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 498 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 503 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 504 | ` titulo: "Total solicitudes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total solicitudes" `. |
| 505 | ` valor: estadisticas.total, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.total `. |
| 506 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 507 | ` fondo: "bg-blue-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-blue-50" `. |
| 508 | ` color: "text-blue-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-blue-600" `. |
| 509 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 511 | ` titulo: "Pendientes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Pendientes" `. |
| 512 | ` valor: estadisticas.pendientes, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.pendientes `. |
| 513 | ` icono: Clock3, ` | Especifica el valor o tipo de ` icono ` mediante ` Clock3 `. |
| 514 | ` fondo: "bg-amber-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-amber-50" `. |
| 515 | ` color: "text-amber-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-amber-600" `. |
| 516 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 517 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 518 | ` titulo: "Revisadas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Revisadas" `. |
| 519 | ` valor: estadisticas.revisadas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.revisadas `. |
| 520 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 521 | ` fondo: "bg-indigo-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-indigo-50" `. |
| 522 | ` color: "text-indigo-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-indigo-600" `. |
| 523 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 525 | ` titulo: "Aceptadas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Aceptadas" `. |
| 526 | ` valor: estadisticas.aceptadas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.aceptadas `. |
| 527 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 528 | ` fondo: "bg-emerald-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-emerald-50" `. |
| 529 | ` color: "text-emerald-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-emerald-600" `. |
| 530 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 534 | ` <div className="space-y-7"> ` | Agrupa elementos en un contenedor. |
| 535 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 537 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 538 | ` <div> ` | Agrupa elementos en un contenedor. |
| 539 | ` <p className="text-sm font-semibold text-emerald-600"> ` | Añade un párrafo. |
| 540 | ` Administración comercial ` | Aporta texto o contenido al elemento abierto. |
| 541 | ` </p> ` | Cierra el elemento ` p `. |
| 543 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 544 | ` Solicitudes de compra ` | Aporta texto o contenido al elemento abierto. |
| 545 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 547 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 548 | ` Consulta y gestiona las solicitudes de ganado. ` | Aporta texto o contenido al elemento abierto. |
| 549 | ` </p> ` | Cierra el elemento ` p `. |
| 550 | ` </div> ` | Cierra el elemento ` div `. |
| 552 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 553 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 554 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 555 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 556 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 557 | ` className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-5… `. |
| 558 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 559 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 560 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 561 | ` </button> ` | Cierra el elemento ` button `. |
| 563 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 564 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 565 | ` onClick={() => void abrirRegistro()} ` | Define la acción al pulsar mediante ` {() => void abrirRegistro()} `. |
| 566 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" `. |
| 567 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 569 | ` Nueva solicitud ` | Aporta texto o contenido al elemento abierto. |
| 570 | ` </button> ` | Cierra el elemento ` button `. |
| 571 | ` </div> ` | Cierra el elemento ` div `. |
| 572 | ` </div> ` | Cierra el elemento ` div `. |
| 574 | ` {/* MENSAJE DE ÉXITO */} ` | Comentario que describe ` MENSAJE DE ÉXITO `. |
| 576 | ` {exito && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 577 | ` <div ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 578 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 579 | ` className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 580 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 582 | ` <span>{exito}</span> ` | Agrupa contenido dentro de una línea. |
| 583 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 584 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 585 | ` onClick={() => setExito("")} ` | Define la acción al pulsar mediante ` {() => setExito("")} `. |
| 586 | ` aria-label="Cerrar mensaje" ` | Proporciona un nombre accesible mediante ` "Cerrar mensaje" `. |
| 587 | ` className="ml-auto" ` | Aplica clases de estilo mediante ` "ml-auto" `. |
| 588 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` <X size={18} /> ` | Renderiza el componente ` X `. |
| 590 | ` </button> ` | Cierra el elemento ` button `. |
| 591 | ` </div> ` | Cierra el elemento ` div `. |
| 592 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` {/* ESTADÍSTICAS */} ` | Comentario que describe ` ESTADÍSTICAS `. |
| 596 | ` <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"> ` | Agrupa elementos en un contenedor. |
| 597 | ` {tarjetas.map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 598 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 600 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 601 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 602 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 603 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 604 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 606 | ` <span className="text-sm text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 607 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 608 | ` </span> ` | Cierra el elemento ` span `. |
| 610 | ` <span ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 611 | `` className={`rounded-xl p-3 ${tarjeta.fondo} ${tarjeta.color}`} `` | Aplica clases de estilo mediante `` {`rounded-xl p-3 ${tarjeta.fondo} ${tarjeta.color}`} ``. |
| 612 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 613 | ` <Icono size={21} /> ` | Renderiza el componente ` Icono `. |
| 614 | ` </span> ` | Cierra el elemento ` span `. |
| 615 | ` </div> ` | Cierra el elemento ` div `. |
| 617 | ` <p className="mt-4 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 618 | ` {tarjeta.valor} ` | Aporta texto o contenido al elemento abierto. |
| 619 | ` </p> ` | Cierra el elemento ` p `. |
| 620 | ` </div> ` | Cierra el elemento ` div `. |
| 621 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 622 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 623 | ` </div> ` | Cierra el elemento ` div `. |
| 625 | ` {/* LISTADO */} ` | Comentario que describe ` LISTADO `. |
| 627 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 628 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 629 | ` <div> ` | Agrupa elementos en un contenedor. |
| 630 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 631 | ` Solicitudes registradas ` | Aporta texto o contenido al elemento abierto. |
| 632 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 633 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 634 | ` {filtradas.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 635 | ` </p> ` | Cierra el elemento ` p `. |
| 636 | ` </div> ` | Cierra el elemento ` div `. |
| 638 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 639 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 640 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 641 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 642 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 643 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 644 | ` <input ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 645 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 646 | ` placeholder="Buscar solicitud..." ` | Asigna o pasa ` "Buscar solicitud..." ` al nombre ` placeholder `. |
| 647 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 648 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 649 | ` className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" `. |
| 650 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 651 | ` </div> ` | Cierra el elemento ` div `. |
| 653 | ` <select ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 654 | ` value={filtro} ` | Establece el valor mostrado o seleccionado mediante ` {filtro} `. |
| 655 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 656 | ` setFiltro(e.target.value as FiltroEstado) ` | Invoca ` setFiltro ` con los argumentos indicados. |
| 657 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-4 py-2.5 text-sm" `. |
| 659 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 660 | ` <option value="TODOS">Todos los estados</option> ` | Define una opción seleccionable. |
| 661 | ` <option value="PENDIENTE">Pendientes</option> ` | Define una opción seleccionable. |
| 662 | ` <option value="REVISADA">Revisadas</option> ` | Define una opción seleccionable. |
| 663 | ` <option value="ACEPTADA">Aceptadas</option> ` | Define una opción seleccionable. |
| 664 | ` <option value="RECHAZADA">Rechazadas</option> ` | Define una opción seleccionable. |
| 665 | ` <option value="CANCELADA">Canceladas</option> ` | Define una opción seleccionable. |
| 666 | ` </select> ` | Cierra el elemento ` select `. |
| 667 | ` </div> ` | Cierra el elemento ` div `. |
| 668 | ` </div> ` | Cierra el elemento ` div `. |
| 670 | ` {error && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 671 | ` <div className="flex items-center gap-2 p-5 text-sm text-red-600"> ` | Agrupa elementos en un contenedor. |
| 672 | ` <AlertCircle size={19} /> ` | Renderiza el componente ` AlertCircle `. |
| 673 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 674 | ` </div> ` | Cierra el elemento ` div `. |
| 675 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 677 | ` {cargando ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 678 | ` <div className="flex items-center justify-center gap-3 p-16 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 679 | ` <Loader2 size={24} className="animate-spin" /> ` | Renderiza el componente ` Loader2 `. |
| 680 | ` Cargando solicitudes... ` | Aporta texto o contenido al elemento abierto. |
| 681 | ` </div> ` | Cierra el elemento ` div `. |
| 682 | ` ) : !error && filtradas.length === 0 ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 683 | ` <div className="p-12 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 684 | ` No se encontraron solicitudes de compra. ` | Aporta texto o contenido al elemento abierto. |
| 685 | ` </div> ` | Cierra el elemento ` div `. |
| 686 | ` ) : !error ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 687 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 688 | ` <table className="w-full min-w-[900px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 689 | ` <thead className="bg-slate-50 text-xs uppercase text-slate-500"> ` | Agrupa las filas de encabezado. |
| 690 | ` <tr> ` | Define una fila de la tabla. |
| 691 | ` <th className="px-5 py-4">Solicitud</th> ` | Define una celda de encabezado. |
| 692 | ` <th className="px-5 py-4">Comprador</th> ` | Define una celda de encabezado. |
| 693 | ` <th className="px-5 py-4">Fecha</th> ` | Define una celda de encabezado. |
| 694 | ` <th className="px-5 py-4">Animales</th> ` | Define una celda de encabezado. |
| 695 | ` <th className="px-5 py-4">Estado</th> ` | Define una celda de encabezado. |
| 696 | ` <th className="px-5 py-4 text-right"> ` | Define una celda de encabezado. |
| 697 | ` Acciones ` | Aporta texto o contenido al elemento abierto. |
| 698 | ` </th> ` | Cierra el elemento ` th `. |
| 699 | ` </tr> ` | Cierra el elemento ` tr `. |
| 700 | ` </thead> ` | Cierra el elemento ` thead `. |
| 702 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 703 | ` {filtradas.map((s) => ( ` | Transforma cada elemento mediante la función indicada. |
| 704 | ` <tr key={s.id} className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 705 | ` <td className="px-5 py-4 font-bold"> ` | Define una celda de datos. |
| 706 | ` #{s.id} ` | Comentario que describe ` s.id `. |
| 707 | ` </td> ` | Cierra el elemento ` td `. |
| 709 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 710 | ` <p className="font-semibold text-slate-900"> ` | Añade un párrafo. |
| 711 | ` {s.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 712 | ` {s.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 713 | ` </p> ` | Cierra el elemento ` p `. |
| 714 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 715 | ` {s.comprador.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 716 | ` </p> ` | Cierra el elemento ` p `. |
| 717 | ` </td> ` | Cierra el elemento ` td `. |
| 719 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 720 | ` {formatearFecha(s.fecha)} ` | Invoca ` formatearFecha ` con los argumentos indicados. |
| 721 | ` </td> ` | Cierra el elemento ` td `. |
| 723 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 724 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 725 | ` <Beef size={16} /> ` | Renderiza el componente ` Beef `. |
| 726 | ` {s.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 727 | ` </span> ` | Cierra el elemento ` span `. |
| 728 | ` </td> ` | Cierra el elemento ` td `. |
| 730 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 731 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 732 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado(s.estado)}`} `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado(s.estado)}`} ``. |
| 733 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 734 | ` {s.estado} ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 735 | ` </span> ` | Cierra el elemento ` span `. |
| 736 | ` </td> ` | Cierra el elemento ` td `. |
| 738 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 739 | ` <div className="flex justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 740 | ` {(s.estado === "PENDIENTE" \|\| ` | Aporta texto o contenido al elemento abierto. |
| 741 | ` s.estado === "REVISADA") && ( ` | Aporta texto o contenido al elemento abierto. |
| 742 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 743 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 744 | ` onClick={() => abrirAprobacion(s)} ` | Define la acción al pulsar mediante ` {() => abrirAprobacion(s)} `. |
| 745 | ` className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100" `. |
| 746 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 747 | ` <CheckCircle2 size={15} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 748 | ` Aprobar y reservar ` | Aporta texto o contenido al elemento abierto. |
| 749 | ` </button> ` | Cierra el elemento ` button `. |
| 750 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 751 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 752 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 753 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 754 | ` setDetalleId(Number(s.id)) ` | Invoca ` setDetalleId ` con los argumentos indicados. |
| 755 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 756 | ` className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" `. |
| 757 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 758 | ` <Eye size={15} /> ` | Renderiza el componente ` Eye `. |
| 759 | ` Detalle ` | Aporta texto o contenido al elemento abierto. |
| 760 | ` </button> ` | Cierra el elemento ` button `. |
| 762 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 763 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 764 | ` onClick={() => abrirEdicion(s)} ` | Define la acción al pulsar mediante ` {() => abrirEdicion(s)} `. |
| 765 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 766 | ` s.estado === "ACEPTADA" \|\| ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 767 | ` s.estado === "RECHAZADA" \|\| ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 768 | ` s.estado === "CANCELADA" ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 769 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 770 | ` className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 disabled:cursor-not-allowed disabled:opacity… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 disabled:cursor-not-allowed disabl… `. |
| 771 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 772 | ` <Pencil size={15} /> ` | Renderiza el componente ` Pencil `. |
| 773 | ` Gestionar ` | Aporta texto o contenido al elemento abierto. |
| 774 | ` </button> ` | Cierra el elemento ` button `. |
| 775 | ` </div> ` | Cierra el elemento ` div `. |
| 776 | ` </td> ` | Cierra el elemento ` td `. |
| 777 | ` </tr> ` | Cierra el elemento ` tr `. |
| 778 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 779 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 780 | ` </table> ` | Cierra el elemento ` table `. |
| 781 | ` </div> ` | Cierra el elemento ` div `. |
| 782 | ` ) : null} ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 783 | ` </section> ` | Cierra el elemento ` section `. |
| 785 | ` {/* DETALLE */} ` | Comentario que describe ` DETALLE `. |
| 787 | ` {detalleId !== null && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 788 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 789 | ` <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 790 | ` <div className="mb-5 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 791 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 792 | ` Detalle de solicitud #{detalleId} ` | Aporta texto o contenido al elemento abierto. |
| 793 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 794 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 795 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 796 | ` onClick={() => setDetalleId(null)} ` | Define la acción al pulsar mediante ` {() => setDetalleId(null)} `. |
| 797 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 798 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 799 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 800 | ` </button> ` | Cierra el elemento ` button `. |
| 801 | ` </div> ` | Cierra el elemento ` div `. |
| 803 | ` {cargandoDetalle ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 804 | ` <p className="py-10 text-center text-slate-500"> ` | Añade un párrafo. |
| 805 | ` Cargando detalle... ` | Aporta texto o contenido al elemento abierto. |
| 806 | ` </p> ` | Cierra el elemento ` p `. |
| 807 | ` ) : errorDetalle ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 808 | ` <p className="text-red-600">{errorDetalle}</p> ` | Añade un párrafo. |
| 809 | ` ) : !detalle ? ( ` | Aporta texto o contenido al elemento abierto. |
| 810 | ` <p>No se encontró la solicitud.</p> ` | Añade un párrafo. |
| 811 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 812 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 813 | ` <div className="mb-6 rounded-xl bg-slate-50 p-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 814 | ` <p> ` | Añade un párrafo. |
| 815 | ` <strong>Comprador:</strong>{" "} ` | Abre el elemento ` strong `. |
| 816 | ` {detalle.solicitud.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 817 | ` {detalle.solicitud.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 818 | ` </p> ` | Cierra el elemento ` p `. |
| 819 | ` <p className="mt-2"> ` | Añade un párrafo. |
| 820 | ` <strong>Teléfono:</strong>{" "} ` | Abre el elemento ` strong `. |
| 821 | ` {detalle.solicitud.comprador.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 822 | ` </p> ` | Cierra el elemento ` p `. |
| 823 | ` <p className="mt-2"> ` | Añade un párrafo. |
| 824 | ` <strong>Estado:</strong>{" "} ` | Abre el elemento ` strong `. |
| 825 | ` {detalle.solicitud.estado} ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` </p> ` | Cierra el elemento ` p `. |
| 827 | ` <p className="mt-2"> ` | Añade un párrafo. |
| 828 | ` <strong>Observación:</strong>{" "} ` | Abre el elemento ` strong `. |
| 829 | ` {detalle.solicitud.observacion \|\| "Sin observación"} ` | Aporta texto o contenido al elemento abierto. |
| 830 | ` </p> ` | Cierra el elemento ` p `. |
| 831 | ` </div> ` | Cierra el elemento ` div `. |
| 833 | ` <h3 className="mb-3 font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 834 | ` Animales solicitados ` | Aporta texto o contenido al elemento abierto. |
| 835 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 837 | ` {detalle.animales.length === 0 ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 838 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700"> ` | Añade un párrafo. |
| 839 | ` Esta solicitud no tiene animales asociados. ` | Aporta texto o contenido al elemento abierto. |
| 840 | ` </p> ` | Cierra el elemento ` p `. |
| 841 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 842 | ` <div className="overflow-x-auto rounded-xl border border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 843 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 844 | ` <thead className="bg-slate-50 text-slate-600"> ` | Agrupa las filas de encabezado. |
| 845 | ` <tr> ` | Define una fila de la tabla. |
| 846 | ` <th className="px-4 py-3">Código</th> ` | Define una celda de encabezado. |
| 847 | ` <th className="px-4 py-3">Animal</th> ` | Define una celda de encabezado. |
| 848 | ` <th className="px-4 py-3">Raza</th> ` | Define una celda de encabezado. |
| 849 | ` <th className="px-4 py-3">Precio (Bs)</th> ` | Define una celda de encabezado. |
| 850 | ` <th className="px-4 py-3">Estado actual</th> ` | Define una celda de encabezado. |
| 851 | ` </tr> ` | Cierra el elemento ` tr `. |
| 852 | ` </thead> ` | Cierra el elemento ` thead `. |
| 853 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 854 | ` {detalle.animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 855 | ` <tr key={animal.id}> ` | Define una fila de la tabla. |
| 856 | ` <td className="px-4 py-3 font-semibold"> ` | Define una celda de datos. |
| 857 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 858 | ` </td> ` | Cierra el elemento ` td `. |
| 859 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 860 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 861 | ` </td> ` | Cierra el elemento ` td `. |
| 862 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 863 | ` {animal.raza} ` | Aporta texto o contenido al elemento abierto. |
| 864 | ` </td> ` | Cierra el elemento ` td `. |
| 865 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 866 | ` {formatearPrecio(animal.precio)} ` | Invoca ` formatearPrecio ` con los argumentos indicados. |
| 867 | ` </td> ` | Cierra el elemento ` td `. |
| 868 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 869 | ` {animal.estado} ` | Aporta texto o contenido al elemento abierto. |
| 870 | ` </td> ` | Cierra el elemento ` td `. |
| 871 | ` </tr> ` | Cierra el elemento ` tr `. |
| 872 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 873 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 874 | ` </table> ` | Cierra el elemento ` table `. |
| 875 | ` </div> ` | Cierra el elemento ` div `. |
| 876 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 877 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 878 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 879 | ` </div> ` | Cierra el elemento ` div `. |
| 880 | ` </div> ` | Cierra el elemento ` div `. |
| 881 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 883 | ` {/* FORMULARIO DE REGISTRO */} ` | Comentario que describe ` FORMULARIO DE REGISTRO `. |
| 885 | ` {formularioAbierto && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 886 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 887 | ` <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 888 | ` <div className="mb-5 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 889 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 890 | ` Nueva solicitud ` | Aporta texto o contenido al elemento abierto. |
| 891 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 892 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 893 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 894 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 895 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 896 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 897 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 898 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 899 | ` </button> ` | Cierra el elemento ` button `. |
| 900 | ` </div> ` | Cierra el elemento ` div `. |
| 902 | ` {cargandoOpciones ? ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 903 | ` <p className="py-8 text-center text-slate-500"> ` | Añade un párrafo. |
| 904 | ` Cargando compradores y animales... ` | Aporta texto o contenido al elemento abierto. |
| 905 | ` </p> ` | Cierra el elemento ` p `. |
| 906 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 907 | ` <form onSubmit={guardarSolicitud} className="space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 908 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 909 | ` Comprador ` | Aporta texto o contenido al elemento abierto. |
| 910 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 911 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 912 | ` value={compradorId} ` | Establece el valor mostrado o seleccionado mediante ` {compradorId} `. |
| 913 | ` onChange={(e) => setCompradorId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCompradorId(e.target.value)} `. |
| 914 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 915 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 916 | ` <option value="">Selecciona un comprador</option> ` | Define una opción seleccionable. |
| 917 | ` {compradores.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 918 | ` <option key={c.id} value={c.id}> ` | Define una opción seleccionable. |
| 919 | ` {c.nombres} {c.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 920 | ` </option> ` | Cierra el elemento ` option `. |
| 921 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` </select> ` | Cierra el elemento ` select `. |
| 923 | ` </label> ` | Cierra el elemento ` label `. |
| 925 | ` <div> ` | Agrupa elementos en un contenedor. |
| 926 | ` <p className="mb-2 text-sm font-medium"> ` | Añade un párrafo. |
| 927 | ` Animales disponibles y publicados ` | Aporta texto o contenido al elemento abierto. |
| 928 | ` </p> ` | Cierra el elemento ` p `. |
| 930 | ` <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 931 | ` {animales.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 932 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 933 | ` No hay animales disponibles y publicados. ` | Aporta texto o contenido al elemento abierto. |
| 934 | ` </p> ` | Cierra el elemento ` p `. |
| 935 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 936 | ` animales.map((animal) => { ` | Transforma cada elemento mediante la función indicada. |
| 937 | ` const id = Number(animal.id); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` id `. |
| 939 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 940 | ` <label ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 941 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 942 | ` className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50" `. |
| 943 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 944 | ` <input ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 945 | ` type="checkbox" ` | Asigna o pasa ` "checkbox" ` al nombre ` type `. |
| 946 | ` checked={animalesIds.includes(id)} ` | Asigna o pasa ` {animalesIds.includes(id)} ` al nombre ` checked `. |
| 947 | ` onChange={() => alternarAnimal(id)} ` | Define la acción al cambiar el valor mediante ` {() => alternarAnimal(id)} `. |
| 948 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 949 | ` <span className="text-sm"> ` | Agrupa contenido dentro de una línea. |
| 950 | ` {animal.codigo} —{" "} ` | Aporta texto o contenido al elemento abierto. |
| 951 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 952 | ` </span> ` | Cierra el elemento ` span `. |
| 953 | ` </label> ` | Cierra el elemento ` label `. |
| 954 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 955 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 956 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 957 | ` </div> ` | Cierra el elemento ` div `. |
| 958 | ` </div> ` | Cierra el elemento ` div `. |
| 960 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 961 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 962 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 963 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 964 | ` value={observacionNueva} ` | Establece el valor mostrado o seleccionado mediante ` {observacionNueva} `. |
| 965 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 966 | ` setObservacionNueva(e.target.value) ` | Invoca ` setObservacionNueva ` con los argumentos indicados. |
| 967 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 968 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 969 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` </label> ` | Cierra el elemento ` label `. |
| 972 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 973 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 974 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 975 | ` </p> ` | Cierra el elemento ` p `. |
| 976 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 978 | ` <div className="flex justify-end gap-3 pt-3"> ` | Agrupa elementos en un contenedor. |
| 979 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 980 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 981 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 982 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 983 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 984 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 985 | ` Cancelar ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 986 | ` </button> ` | Cierra el elemento ` button `. |
| 988 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 989 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 990 | ` disabled={guardando \|\| animales.length === 0} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| animales.length === 0} `. |
| 991 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 992 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 993 | ` {guardando ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 994 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 995 | ` : "Registrar solicitud"} ` | Continúa la expresión con ` : "Registrar solicitud"} `. |
| 996 | ` </button> ` | Cierra el elemento ` button `. |
| 997 | ` </div> ` | Cierra el elemento ` div `. |
| 998 | ` </form> ` | Cierra el elemento ` form `. |
| 999 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` </div> ` | Cierra el elemento ` div `. |
| 1001 | ` </div> ` | Cierra el elemento ` div `. |
| 1002 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1004 | ` {/* FORMULARIO DE GESTIÓN */} ` | Comentario que describe ` FORMULARIO DE GESTIÓN `. |
| 1006 | ` {solicitudEditar && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1007 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 1008 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 1009 | ` <div className="mb-5 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 1010 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 1011 | ` Gestionar solicitud #{solicitudEditar.id} ` | Aporta texto o contenido al elemento abierto. |
| 1012 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1013 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1014 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1015 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1016 | ` onClick={() => setSolicitudEditar(null)} ` | Define la acción al pulsar mediante ` {() => setSolicitudEditar(null)} `. |
| 1017 | ` aria-label="Cerrar gestión" ` | Proporciona un nombre accesible mediante ` "Cerrar gestión" `. |
| 1018 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1019 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 1020 | ` </button> ` | Cierra el elemento ` button `. |
| 1021 | ` </div> ` | Cierra el elemento ` div `. |
| 1023 | ` <form onSubmit={guardarEstado} className="space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 1024 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1025 | ` Estado ` | Aporta texto o contenido al elemento abierto. |
| 1026 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 1027 | ` value={estadoEditar} ` | Establece el valor mostrado o seleccionado mediante ` {estadoEditar} `. |
| 1028 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1029 | ` setEstadoEditar( ` | Invoca ` setEstadoEditar ` con los argumentos indicados. |
| 1030 | ` e.target.value as EstadoSolicitud ` | Aporta texto o contenido al elemento abierto. |
| 1031 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1032 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1033 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 1034 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1035 | ` <option value="PENDIENTE">Pendiente</option> ` | Define una opción seleccionable. |
| 1036 | ` <option value="REVISADA">Revisada</option> ` | Define una opción seleccionable. |
| 1037 | ` <option value="RECHAZADA">Rechazada</option> ` | Define una opción seleccionable. |
| 1038 | ` <option value="CANCELADA">Cancelada</option> ` | Define una opción seleccionable. |
| 1039 | ` </select> ` | Cierra el elemento ` select `. |
| 1040 | ` </label> ` | Cierra el elemento ` label `. |
| 1042 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1043 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 1044 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1045 | ` rows={4} ` | Configura el atributo ` rows ` mediante ` {4} `. |
| 1046 | ` value={observacionEditar} ` | Establece el valor mostrado o seleccionado mediante ` {observacionEditar} `. |
| 1047 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1048 | ` setObservacionEditar(e.target.value) ` | Invoca ` setObservacionEditar ` con los argumentos indicados. |
| 1049 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1050 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 1051 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1052 | ` </label> ` | Cierra el elemento ` label `. |
| 1054 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800"> ` | Añade un párrafo. |
| 1055 | ` La aceptación requiere el proceso de reservas. ` | Aporta texto o contenido al elemento abierto. |
| 1056 | ` Cambiar el estado aquí no reserva animales. ` | Aporta texto o contenido al elemento abierto. |
| 1057 | ` </p> ` | Cierra el elemento ` p `. |
| 1059 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1060 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 1061 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1062 | ` </p> ` | Cierra el elemento ` p `. |
| 1063 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1065 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 1066 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1067 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1068 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1069 | ` onClick={() => setSolicitudEditar(null)} ` | Define la acción al pulsar mediante ` {() => setSolicitudEditar(null)} `. |
| 1070 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1071 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1072 | ` Cancelar ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1073 | ` </button> ` | Cierra el elemento ` button `. |
| 1075 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1076 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1077 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1078 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1079 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1080 | ` {guardando ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1081 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1082 | ` : "Guardar cambios"} ` | Continúa la expresión con ` : "Guardar cambios"} `. |
| 1083 | ` </button> ` | Cierra el elemento ` button `. |
| 1084 | ` </div> ` | Cierra el elemento ` div `. |
| 1085 | ` </form> ` | Cierra el elemento ` form `. |
| 1086 | ` </div> ` | Cierra el elemento ` div `. |
| 1087 | ` </div> ` | Cierra el elemento ` div `. |
| 1088 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1090 | ` {/* FORMULARIO DE APROBACIÓN */} ` | Comentario que describe ` FORMULARIO DE APROBACIÓN `. |
| 1092 | ` {solicitudAprobar && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1093 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 1094 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 1095 | ` <div className="mb-5 flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1096 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 1097 | ` Aprobar solicitud #{solicitudAprobar.id} ` | Aporta texto o contenido al elemento abierto. |
| 1098 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1100 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1101 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1102 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1103 | ` onClick={() => setSolicitudAprobar(null)} ` | Define la acción al pulsar mediante ` {() => setSolicitudAprobar(null)} `. |
| 1104 | ` aria-label="Cerrar aprobación" ` | Proporciona un nombre accesible mediante ` "Cerrar aprobación" `. |
| 1105 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1106 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 1107 | ` </button> ` | Cierra el elemento ` button `. |
| 1108 | ` </div> ` | Cierra el elemento ` div `. |
| 1110 | ` <div className="mb-5 rounded-xl bg-slate-50 p-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 1111 | ` <p> ` | Añade un párrafo. |
| 1112 | ` <strong>Comprador:</strong>{" "} ` | Abre el elemento ` strong `. |
| 1113 | ` {solicitudAprobar.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1114 | ` {solicitudAprobar.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 1115 | ` </p> ` | Cierra el elemento ` p `. |
| 1117 | ` <p className="mt-2"> ` | Añade un párrafo. |
| 1118 | ` <strong>Animales solicitados:</strong>{" "} ` | Abre el elemento ` strong `. |
| 1119 | ` {solicitudAprobar.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 1120 | ` </p> ` | Cierra el elemento ` p `. |
| 1121 | ` </div> ` | Cierra el elemento ` div `. |
| 1123 | ` <form ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1124 | ` onSubmit={confirmarAprobacion} ` | Define la acción al enviar el formulario mediante ` {confirmarAprobacion} `. |
| 1125 | ` className="space-y-4" ` | Aplica clases de estilo mediante ` "space-y-4" `. |
| 1126 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1127 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1128 | ` Fecha y hora de vencimiento de la reserva ` | Aporta texto o contenido al elemento abierto. |
| 1130 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1131 | ` type="datetime-local" ` | Configura el atributo ` type ` mediante ` "datetime-local" `. |
| 1132 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1133 | ` value={fechaAprobacion} ` | Establece el valor mostrado o seleccionado mediante ` {fechaAprobacion} `. |
| 1134 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1135 | ` setFechaAprobacion(e.target.value) ` | Invoca ` setFechaAprobacion ` con los argumentos indicados. |
| 1136 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1137 | ` className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 1138 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1139 | ` </label> ` | Cierra el elemento ` label `. |
| 1141 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1142 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 1144 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1145 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 1146 | ` value={observacionAprobacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacionAprobacion} `. |
| 1147 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1148 | ` setObservacionAprobacion(e.target.value) ` | Invoca ` setObservacionAprobacion ` con los argumentos indicados. |
| 1149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1150 | ` placeholder="Condiciones de la reserva..." ` | Configura el atributo ` placeholder ` mediante ` "Condiciones de la reserva..." `. |
| 1151 | ` className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 1152 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1153 | ` </label> ` | Cierra el elemento ` label `. |
| 1155 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Añade un párrafo. |
| 1156 | ` Al confirmar, se creará una reserva activa, ` | Aporta texto o contenido al elemento abierto. |
| 1157 | ` la solicitud pasará a ACEPTADA y los animales ` | Aporta texto o contenido al elemento abierto. |
| 1158 | ` pasarán a RESERVADO. No se registrará ninguna venta. ` | Aporta texto o contenido al elemento abierto. |
| 1159 | ` </p> ` | Cierra el elemento ` p `. |
| 1161 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1162 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 1163 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1164 | ` </p> ` | Cierra el elemento ` p `. |
| 1165 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1167 | ` <div className="flex justify-end gap-3 pt-3"> ` | Agrupa elementos en un contenedor. |
| 1168 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1169 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1170 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1171 | ` onClick={() => setSolicitudAprobar(null)} ` | Define la acción al pulsar mediante ` {() => setSolicitudAprobar(null)} `. |
| 1172 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1173 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1174 | ` Volver ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1175 | ` </button> ` | Cierra el elemento ` button `. |
| 1177 | ` <button ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1178 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1179 | ` disabled={guardando \|\| !fechaAprobacion} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| !fechaAprobacion} `. |
| 1180 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1181 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1182 | ` {guardando ` | Completa la declaración o expresión en ` confirmarAprobacion ` con el fragmento indicado. |
| 1183 | ` ? "Aprobando..." ` | Continúa la expresión con ` ? "Aprobando..." `. |
| 1184 | ` : "Confirmar aprobación"} ` | Continúa la expresión con ` : "Confirmar aprobación"} `. |
| 1185 | ` </button> ` | Cierra el elemento ` button `. |
| 1186 | ` </div> ` | Cierra el elemento ` div `. |
| 1187 | ` </form> ` | Cierra el elemento ` form `. |
| 1188 | ` </div> ` | Cierra el elemento ` div `. |
| 1189 | ` </div> ` | Cierra el elemento ` div `. |
| 1190 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1192 | ` </div> ` | Cierra el elemento ` div `. |
| 1193 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
