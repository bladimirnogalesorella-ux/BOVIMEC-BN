# frontend/src/pages/reservas/ReservasPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/reservas/ReservasPage.tsx)

990 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 9 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 10 | ` CalendarClock, ` | Incluye ` CalendarClock ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` XCircle, ` | Incluye ` XCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` Ban, ` | Incluye ` Ban ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 25 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 26 | ` obtenerReservasAdministrativas, ` | Incluye ` obtenerReservasAdministrativas ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` obtenerDetalleReserva, ` | Incluye ` obtenerDetalleReserva ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` crearReservaAdministrativa, ` | Incluye ` crearReservaAdministrativa ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` cancelarReservaAdministrativa, ` | Incluye ` cancelarReservaAdministrativa ` en la lista de elementos, argumentos o campos actual. |
| 30 | ` type ReservaAdministrativa, ` | Declara un tipo con el nombre ` ReservaAdministrativa `. |
| 31 | ` type DetalleReservaAdministrativa, ` | Declara un tipo con el nombre ` DetalleReservaAdministrativa `. |
| 32 | ` type EstadoReserva, ` | Declara un tipo con el nombre ` EstadoReserva `. |
| 33 | ` } from "../../services/reservasService"; ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 35 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 36 | ` obtenerCompradoresAdministrativos, ` | Incluye ` obtenerCompradoresAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` } from "../../services/compradoresService"; ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 39 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 40 | ` obtenerGanadoAdministrativo, ` | Incluye ` obtenerGanadoAdministrativo ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` } from "../../services/ganadoService"; ` | Completa la declaración o expresión en ` EstadoReserva ` con el fragmento indicado. |
| 43 | ` type FiltroEstado = "TODAS" \| EstadoReserva; ` | Declara un tipo con el nombre ` FiltroEstado `. |
| 45 | ` interface OpcionComprador { ` | Declara una interfaz con el nombre ` OpcionComprador `. |
| 46 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 47 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 48 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` interface OpcionAnimal { ` | Declara una interfaz con el nombre ` OpcionAnimal `. |
| 52 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 53 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 54 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 55 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 56 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` function fechaLegible(valor: string): string { ` | Declara una función con el nombre ` fechaLegible `. |
| 59 | ` const fecha = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 61 | ` if (Number.isNaN(fecha.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(fecha.getTime())) `. |
| 62 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 63 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` return fecha.toLocaleString("es-BO", { ` | Devuelve ` fecha.toLocaleString("es-BO", { ` al llamador. |
| 66 | ` dateStyle: "short", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "short" `. |
| 67 | ` timeStyle: "short", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "short" `. |
| 68 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` function precioLegible(valor: string): string { ` | Declara una función con el nombre ` precioLegible `. |
| 72 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 74 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 75 | ` return valor; ` | Devuelve ` valor ` al llamador. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` return numero.toLocaleString("es-BO", { ` | Devuelve ` numero.toLocaleString("es-BO", { ` al llamador. |
| 79 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 80 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 81 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` function estiloEstado(estado: EstadoReserva): string { ` | Declara una función con el nombre ` estiloEstado `. |
| 85 | ` switch (estado) { ` | Completa la declaración o expresión en ` estiloEstado ` con el fragmento indicado. |
| 86 | ` case "ACTIVA": ` | Selecciona la rama que corresponde a ` "ACTIVA" `. |
| 87 | ` return "bg-emerald-50 text-emerald-700"; ` | Devuelve ` "bg-emerald-50 text-emerald-700" ` al llamador. |
| 88 | ` case "VENCIDA": ` | Selecciona la rama que corresponde a ` "VENCIDA" `. |
| 89 | ` return "bg-amber-50 text-amber-700"; ` | Devuelve ` "bg-amber-50 text-amber-700" ` al llamador. |
| 90 | ` case "CANCELADA": ` | Selecciona la rama que corresponde a ` "CANCELADA" `. |
| 91 | ` return "bg-red-50 text-red-700"; ` | Devuelve ` "bg-red-50 text-red-700" ` al llamador. |
| 92 | ` case "CONCRETADA": ` | Selecciona la rama que corresponde a ` "CONCRETADA" `. |
| 93 | ` return "bg-blue-50 text-blue-700"; ` | Devuelve ` "bg-blue-50 text-blue-700" ` al llamador. |
| 94 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 95 | ` return "bg-slate-100 text-slate-600"; ` | Devuelve ` "bg-slate-100 text-slate-600" ` al llamador. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` function nombreComprador(reserva: ReservaAdministrativa) { ` | Declara una función con el nombre ` nombreComprador `. |
| 100 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 101 | ` reserva.comprador.nombres + ` | Completa la declaración o expresión en ` nombreComprador ` con el fragmento indicado. |
| 102 | ` " " + ` | Completa la declaración o expresión en ` nombreComprador ` con el fragmento indicado. |
| 103 | ` reserva.comprador.apellidos ` | Completa la declaración o expresión en ` nombreComprador ` con el fragmento indicado. |
| 104 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` export default function ReservasPage() { ` | Declara una función con el nombre ` ReservasPage `. |
| 108 | ` const [reservas, setReservas] = useState< ` | Declara ` [reservas, setReservas] ` y le asigna ` useState< `. |
| 109 | ` ReservaAdministrativa[] ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 110 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 113 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 114 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 115 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 117 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 118 | ` const [filtro, setFiltro] = ` | Declara ` [filtro, setFiltro] ` con el tipo o valor que sigue. |
| 119 | ` useState<FiltroEstado>("TODAS"); ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 121 | ` const [detalleId, setDetalleId] = ` | Declara ` [detalleId, setDetalleId] ` con el tipo o valor que sigue. |
| 122 | ` useState<number \| null>(null); ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 124 | ` const [detalle, setDetalle] = useState< ` | Declara ` [detalle, setDetalle] ` y le asigna ` useState< `. |
| 125 | ` DetalleReservaAdministrativa \| null ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 126 | ` >(null); ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 128 | ` const [cargandoDetalle, setCargandoDetalle] = ` | Declara ` [cargandoDetalle, setCargandoDetalle] ` con el tipo o valor que sigue. |
| 129 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 131 | ` const [errorDetalle, setErrorDetalle] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorDetalle, setErrorDetalle] `. |
| 133 | ` const [mostrarRegistro, setMostrarRegistro] = ` | Declara ` [mostrarRegistro, setMostrarRegistro] ` con el tipo o valor que sigue. |
| 134 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 136 | ` const [compradores, setCompradores] = useState< ` | Declara ` [compradores, setCompradores] ` y le asigna ` useState< `. |
| 137 | ` OpcionComprador[] ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 138 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` const [animales, setAnimales] = useState< ` | Declara ` [animales, setAnimales] ` y le asigna ` useState< `. |
| 141 | ` OpcionAnimal[] ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 142 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` const [compradorId, setCompradorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [compradorId, setCompradorId] `. |
| 145 | ` const [animalesIds, setAnimalesIds] = ` | Declara ` [animalesIds, setAnimalesIds] ` con el tipo o valor que sigue. |
| 146 | ` useState<number[]>([]); ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 148 | ` const [fechaVencimiento, setFechaVencimiento] = ` | Declara ` [fechaVencimiento, setFechaVencimiento] ` con el tipo o valor que sigue. |
| 149 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 151 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 153 | ` const [cargandoOpciones, setCargandoOpciones] = ` | Declara ` [cargandoOpciones, setCargandoOpciones] ` con el tipo o valor que sigue. |
| 154 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 156 | ` const [reservaCancelar, setReservaCancelar] = ` | Declara ` [reservaCancelar, setReservaCancelar] ` con el tipo o valor que sigue. |
| 157 | ` useState<ReservaAdministrativa \| null>(null); ` | Completa la declaración o expresión en ` ReservasPage ` con el fragmento indicado. |
| 159 | ` const [motivoCancelacion, setMotivoCancelacion] = ` | Declara ` [motivoCancelacion, setMotivoCancelacion] ` con el tipo o valor que sigue. |
| 160 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 162 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 163 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 164 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 166 | ` // ========================================== ` | Comentario o separador visual del código. |
| 167 | ` // CARGAR RESERVAS ` | Comentario que describe ` CARGAR RESERVAS `. |
| 168 | ` // ========================================== ` | Comentario o separador visual del código. |
| 170 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 171 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 173 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 174 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 175 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 177 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 178 | ` const datos = ` | Declara ` datos ` con el tipo o valor que sigue. |
| 179 | ` await obtenerReservasAdministrativas( ` | Invoca ` obtenerReservasAdministrativas ` con los argumentos indicados. |
| 180 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 181 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 184 | ` setReservas(datos); ` | Invoca ` setReservas ` con los argumentos indicados. |
| 185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 187 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 188 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 189 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 190 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 191 | ` : "No se pudieron cargar las reservas." ` | Continúa la expresión con ` : "No se pudieron cargar las reservas." `. |
| 192 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 195 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 196 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 203 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 204 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 206 | ` // ========================================== ` | Comentario o separador visual del código. |
| 207 | ` // CARGAR DETALLE ` | Comentario que describe ` CARGAR DETALLE `. |
| 208 | ` // ========================================== ` | Comentario o separador visual del código. |
| 210 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 211 | ` if (detalleId === null) return; ` | Decide si ejecuta la rama según ` (detalleId === null) return; `. |
| 213 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 215 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 216 | ` setCargandoDetalle(true); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 217 | ` setErrorDetalle(""); ` | Invoca ` setErrorDetalle ` con los argumentos indicados. |
| 218 | ` setDetalle(null); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 220 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 221 | ` const datos = await obtenerDetalleReserva( ` | Invoca ` obtenerDetalleReserva ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 222 | ` detalleId!, ` | Incluye ` detalleId! ` en la lista de elementos, argumentos o campos actual. |
| 223 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 227 | ` setDetalle(datos); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 230 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 231 | ` setErrorDetalle( ` | Invoca ` setErrorDetalle ` con los argumentos indicados. |
| 232 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 233 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 234 | ` : "No se pudo cargar el detalle." ` | Continúa la expresión con ` : "No se pudo cargar el detalle." `. |
| 235 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 238 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 239 | ` setCargandoDetalle(false); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 246 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 247 | ` }, [detalleId]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 249 | ` // ========================================== ` | Comentario o separador visual del código. |
| 250 | ` // ESTADISTICAS ` | Comentario que describe ` ESTADISTICAS `. |
| 251 | ` // ========================================== ` | Comentario o separador visual del código. |
| 253 | ` const estadisticas = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 254 | ` () => ({ ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` total: reservas.length, ` | Especifica el valor o tipo de ` total ` mediante ` reservas.length `. |
| 256 | ` activas: reservas.filter( ` | Especifica el valor o tipo de ` activas ` mediante ` reservas.filter( `. |
| 257 | ` (r) => r.estado === "ACTIVA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 258 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 259 | ` vencidas: reservas.filter( ` | Especifica el valor o tipo de ` vencidas ` mediante ` reservas.filter( `. |
| 260 | ` (r) => r.estado === "VENCIDA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 261 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 262 | ` canceladas: reservas.filter( ` | Especifica el valor o tipo de ` canceladas ` mediante ` reservas.filter( `. |
| 263 | ` (r) => r.estado === "CANCELADA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 264 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 265 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` [reservas] ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 267 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` const reservasFiltradas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` reservasFiltradas `. |
| 270 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 272 | ` return reservas.filter((reserva) => { ` | Devuelve ` reservas.filter((reserva) => { ` al llamador. |
| 273 | ` const coincideBusqueda = [ ` | Declara ` coincideBusqueda ` y le asigna ` [ `. |
| 274 | ` reserva.id, ` | Incluye ` reserva.id ` en la lista de elementos, argumentos o campos actual. |
| 275 | ` reserva.comprador.nombres, ` | Incluye ` reserva.comprador.nombres ` en la lista de elementos, argumentos o campos actual. |
| 276 | ` reserva.comprador.apellidos, ` | Incluye ` reserva.comprador.apellidos ` en la lista de elementos, argumentos o campos actual. |
| 277 | ` reserva.comprador.telefono, ` | Incluye ` reserva.comprador.telefono ` en la lista de elementos, argumentos o campos actual. |
| 278 | ` ].some((valor) => ` | Invoca ` .some ` con los argumentos indicados. |
| 279 | ` valor.toLowerCase().includes(texto) ` | Invoca ` valor.toLowerCase ` con los argumentos indicados. |
| 280 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` const coincideFiltro = ` | Declara ` coincideFiltro ` con el tipo o valor que sigue. |
| 283 | ` filtro === "TODAS" \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 284 | ` reserva.estado === filtro; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 286 | ` return coincideBusqueda && coincideFiltro; ` | Devuelve ` coincideBusqueda && coincideFiltro ` al llamador. |
| 287 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` }, [reservas, busqueda, filtro]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 290 | ` // ========================================== ` | Comentario o separador visual del código. |
| 291 | ` // NUEVA RESERVA ` | Comentario que describe ` NUEVA RESERVA `. |
| 292 | ` // ========================================== ` | Comentario o separador visual del código. |
| 294 | ` async function abrirRegistro() { ` | Declara una función con el nombre ` abrirRegistro `. |
| 295 | ` setMostrarRegistro(true); ` | Invoca ` setMostrarRegistro ` con los argumentos indicados. |
| 296 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 297 | ` setCompradorId(""); ` | Invoca ` setCompradorId ` con los argumentos indicados. |
| 298 | ` setAnimalesIds([]); ` | Invoca ` setAnimalesIds ` con los argumentos indicados. |
| 299 | ` setFechaVencimiento(""); ` | Invoca ` setFechaVencimiento ` con los argumentos indicados. |
| 300 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 301 | ` setCompradores([]); ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 302 | ` setAnimales([]); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 303 | ` setCargandoOpciones(true); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 305 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 306 | ` const [listaCompradores, listaAnimales] = ` | Declara ` [listaCompradores, listaAnimales] ` con el tipo o valor que sigue. |
| 307 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 308 | ` obtenerCompradoresAdministrativos(), ` | Invoca ` obtenerCompradoresAdministrativos ` con los argumentos indicados. |
| 309 | ` obtenerGanadoAdministrativo(), ` | Invoca ` obtenerGanadoAdministrativo ` con los argumentos indicados. |
| 310 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` setCompradores( ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 313 | ` listaCompradores ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 314 | ` .filter((c) => c.estado === "ACTIVO") ` | Filtra los resultados con los criterios indicados. |
| 315 | ` .map((c) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 316 | ` id: c.id, ` | Especifica el valor o tipo de ` id ` mediante ` c.id `. |
| 317 | ` nombres: c.nombres, ` | Especifica el valor o tipo de ` nombres ` mediante ` c.nombres `. |
| 318 | ` apellidos: c.apellidos, ` | Especifica el valor o tipo de ` apellidos ` mediante ` c.apellidos `. |
| 319 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 322 | ` setAnimales( ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 323 | ` listaAnimales ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 324 | ` .filter((a) => a.estado === "DISPONIBLE") ` | Filtra los resultados con los criterios indicados. |
| 325 | ` .map((a) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 326 | ` id: a.id, ` | Especifica el valor o tipo de ` id ` mediante ` a.id `. |
| 327 | ` codigo: a.codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` a.codigo `. |
| 328 | ` nombreIdentificador: ` | Especifica el valor o tipo de ` nombreIdentificador ` con el contenido que sigue. |
| 329 | ` a.nombreIdentificador, ` | Incluye ` a.nombreIdentificador ` en la lista de elementos, argumentos o campos actual. |
| 330 | ` precio: a.precio, ` | Especifica el valor o tipo de ` precio ` mediante ` a.precio `. |
| 331 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 332 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 334 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 335 | ` err instanceof Error ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 336 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 337 | ` : "Error al cargar compradores y animales." ` | Continúa la expresión con ` : "Error al cargar compradores y animales." `. |
| 338 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 340 | ` setCargandoOpciones(false); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 341 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` function alternarAnimal(id: number) { ` | Declara una función con el nombre ` alternarAnimal `. |
| 345 | ` setAnimalesIds((actuales) => ` | Invoca ` setAnimalesIds ` con los argumentos indicados. |
| 346 | ` actuales.includes(id) ` | Invoca ` actuales.includes ` con los argumentos indicados. |
| 347 | ` ? actuales.filter((valor) => valor !== id) ` | Filtra los resultados con los criterios indicados. |
| 348 | ` : [...actuales, id] ` | Continúa la expresión con ` : [...actuales, id] `. |
| 349 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 350 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` async function guardarReserva( ` | Declara una función con el nombre ` guardarReserva `. |
| 353 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 354 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 357 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 359 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 361 | ` const idComprador = Number(compradorId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` idComprador `. |
| 363 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 364 | ` !Number.isSafeInteger(idComprador) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 365 | ` idComprador <= 0 ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 366 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 368 | ` "Selecciona un comprador válido." ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 369 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 371 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` if (animalesIds.length === 0) { ` | Decide si ejecuta la rama según ` (animalesIds.length === 0) `. |
| 374 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 375 | ` "Debes seleccionar al menos un animal." ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 376 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 377 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 378 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` if (!fechaVencimiento) { ` | Decide si ejecuta la rama según ` (!fechaVencimiento) `. |
| 381 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 382 | ` "Selecciona la fecha de vencimiento." ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 383 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 384 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 385 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` // datetime-local representa la hora local ` | Comentario que describe ` datetime-local representa la hora local `. |
| 388 | ` // del navegador; GraphQL recibirá ISO 8601. ` | Comentario que describe ` del navegador; GraphQL recibirá ISO 8601. `. |
| 389 | ` const fecha = new Date(fechaVencimiento); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 391 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 392 | ` Number.isNaN(fecha.getTime()) \|\| ` | Invoca ` Number.isNaN ` con los argumentos indicados. |
| 393 | ` fecha.getTime() <= Date.now() ` | Invoca ` fecha.getTime ` con los argumentos indicados. |
| 394 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 395 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 396 | ` "La fecha de vencimiento debe ser futura." ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 397 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 398 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 399 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 403 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 404 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 405 | ` await crearReservaAdministrativa({ ` | Invoca ` crearReservaAdministrativa ` con los argumentos indicados. |
| 406 | ` compradorId: idComprador, ` | Especifica el valor o tipo de ` compradorId ` mediante ` idComprador `. |
| 407 | ` ganadoIds: animalesIds, ` | Especifica el valor o tipo de ` ganadoIds ` mediante ` animalesIds `. |
| 408 | ` fechaVencimiento: fecha.toISOString(), ` | Especifica el valor o tipo de ` fechaVencimiento ` mediante ` fecha.toISOString() `. |
| 409 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 410 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 412 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 413 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 414 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 415 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` setMostrarRegistro(false); ` | Invoca ` setMostrarRegistro ` con los argumentos indicados. |
| 418 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 419 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 420 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 421 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 422 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardarReserva ` con el fragmento indicado. |
| 423 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 424 | ` : "No se pudo crear la reserva." ` | Continúa la expresión con ` : "No se pudo crear la reserva." `. |
| 425 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 426 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 427 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 428 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` // ========================================== ` | Comentario o separador visual del código. |
| 432 | ` // CANCELAR RESERVA ` | Comentario que describe ` CANCELAR RESERVA `. |
| 433 | ` // ========================================== ` | Comentario o separador visual del código. |
| 435 | ` function abrirCancelacion( ` | Declara una función con el nombre ` abrirCancelacion `. |
| 436 | ` reserva: ReservaAdministrativa ` | Especifica el valor o tipo de ` reserva ` mediante ` ReservaAdministrativa `. |
| 437 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` setReservaCancelar(reserva); ` | Invoca ` setReservaCancelar ` con los argumentos indicados. |
| 439 | ` setMotivoCancelacion(""); ` | Invoca ` setMotivoCancelacion ` con los argumentos indicados. |
| 440 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 441 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` async function confirmarCancelacion( ` | Declara una función con el nombre ` confirmarCancelacion `. |
| 444 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 445 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 448 | ` if (!reservaCancelar \|\| guardando) return; ` | Decide si ejecuta la rama según ` (!reservaCancelar \|\| guardando) return; `. |
| 450 | ` if (!motivoCancelacion.trim()) { ` | Decide si ejecuta la rama según ` (!motivoCancelacion.trim()) `. |
| 451 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 452 | ` "Indica el motivo de cancelación." ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 453 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 454 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 455 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 458 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 460 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 461 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 462 | ` await cancelarReservaAdministrativa({ ` | Invoca ` cancelarReservaAdministrativa ` con los argumentos indicados. |
| 463 | ` reservaId: Number(reservaCancelar.id), ` | Especifica el valor o tipo de ` reservaId ` mediante ` Number(reservaCancelar.id) `. |
| 464 | ` motivo: motivoCancelacion.trim(), ` | Especifica el valor o tipo de ` motivo ` mediante ` motivoCancelacion.trim() `. |
| 465 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 468 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 469 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 470 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` setReservaCancelar(null); ` | Invoca ` setReservaCancelar ` con los argumentos indicados. |
| 473 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 474 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 475 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 476 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 477 | ` err instanceof Error ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 478 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 479 | ` : "No se pudo cancelar la reserva." ` | Continúa la expresión con ` : "No se pudo cancelar la reserva." `. |
| 480 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 482 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 483 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 484 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 487 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 488 | ` titulo: "Total reservas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total reservas" `. |
| 489 | ` valor: estadisticas.total, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.total `. |
| 490 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 491 | ` estilo: "bg-blue-50 text-blue-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-blue-50 text-blue-700" `. |
| 492 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 493 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 494 | ` titulo: "Activas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Activas" `. |
| 495 | ` valor: estadisticas.activas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.activas `. |
| 496 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 497 | ` estilo: "bg-emerald-50 text-emerald-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-emerald-50 text-emerald-700" `. |
| 498 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` titulo: "Vencidas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Vencidas" `. |
| 501 | ` valor: estadisticas.vencidas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.vencidas `. |
| 502 | ` icono: CalendarClock, ` | Especifica el valor o tipo de ` icono ` mediante ` CalendarClock `. |
| 503 | ` estilo: "bg-amber-50 text-amber-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-amber-50 text-amber-700" `. |
| 504 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 506 | ` titulo: "Canceladas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Canceladas" `. |
| 507 | ` valor: estadisticas.canceladas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.canceladas `. |
| 508 | ` icono: XCircle, ` | Especifica el valor o tipo de ` icono ` mediante ` XCircle `. |
| 509 | ` estilo: "bg-red-50 text-red-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-red-50 text-red-700" `. |
| 510 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 511 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 514 | ` <div className="space-y-7"> ` | Agrupa elementos en un contenedor. |
| 515 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 516 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 517 | ` <div> ` | Agrupa elementos en un contenedor. |
| 518 | ` <p className="text-sm font-semibold text-emerald-600"> ` | Añade un párrafo. |
| 519 | ` Administración comercial ` | Aporta texto o contenido al elemento abierto. |
| 520 | ` </p> ` | Cierra el elemento ` p `. |
| 522 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 523 | ` Gestión de Reservas ` | Aporta texto o contenido al elemento abierto. |
| 524 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 526 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 527 | ` Administra los animales reservados, ` | Aporta texto o contenido al elemento abierto. |
| 528 | ` vencimientos y cancelaciones. ` | Aporta texto o contenido al elemento abierto. |
| 529 | ` </p> ` | Cierra el elemento ` p `. |
| 530 | ` </div> ` | Cierra el elemento ` div `. |
| 532 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 533 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 534 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 535 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 536 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 537 | ` className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-5… `. |
| 538 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 539 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 540 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 541 | ` </button> ` | Cierra el elemento ` button `. |
| 543 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 544 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 545 | ` onClick={() => void abrirRegistro()} ` | Define la acción al pulsar mediante ` {() => void abrirRegistro()} `. |
| 546 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" `. |
| 547 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 548 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 549 | ` Nueva reserva ` | Aporta texto o contenido al elemento abierto. |
| 550 | ` </button> ` | Cierra el elemento ` button `. |
| 551 | ` </div> ` | Cierra el elemento ` div `. |
| 552 | ` </div> ` | Cierra el elemento ` div `. |
| 554 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 555 | ` {mensaje && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 556 | ` <div ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 557 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 558 | ` className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 559 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 561 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 563 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 564 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 565 | ` onClick={() => setMensaje("")} ` | Define la acción al pulsar mediante ` {() => setMensaje("")} `. |
| 566 | ` className="ml-auto" ` | Aplica clases de estilo mediante ` "ml-auto" `. |
| 567 | ` aria-label="Cerrar aviso" ` | Proporciona un nombre accesible mediante ` "Cerrar aviso" `. |
| 568 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 569 | ` <X size={18} /> ` | Renderiza el componente ` X `. |
| 570 | ` </button> ` | Cierra el elemento ` button `. |
| 571 | ` </div> ` | Cierra el elemento ` div `. |
| 572 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 574 | ` {error && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 575 | ` <div ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 576 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 577 | ` className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 578 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 579 | ` <AlertCircle size={19} /> ` | Renderiza el componente ` AlertCircle `. |
| 580 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 581 | ` </div> ` | Cierra el elemento ` div `. |
| 582 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 584 | ` {/* TARJETAS */} ` | Comentario que describe ` TARJETAS `. |
| 585 | ` <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"> ` | Agrupa elementos en un contenedor. |
| 586 | ` {tarjetas.map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 587 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 589 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 590 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 591 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 592 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 593 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 595 | ` <span className="text-sm text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 596 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 597 | ` </span> ` | Cierra el elemento ` span `. |
| 599 | ` <span ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 600 | `` className={`rounded-xl p-3 ${tarjeta.estilo}`} `` | Aplica clases de estilo mediante `` {`rounded-xl p-3 ${tarjeta.estilo}`} ``. |
| 601 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 602 | ` <Icono size={21} /> ` | Renderiza el componente ` Icono `. |
| 603 | ` </span> ` | Cierra el elemento ` span `. |
| 604 | ` </div> ` | Cierra el elemento ` div `. |
| 606 | ` <p className="mt-4 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 607 | ` {tarjeta.valor} ` | Aporta texto o contenido al elemento abierto. |
| 608 | ` </p> ` | Cierra el elemento ` p `. |
| 609 | ` </div> ` | Cierra el elemento ` div `. |
| 610 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 611 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 612 | ` </div> ` | Cierra el elemento ` div `. |
| 614 | ` {/* LISTADO */} ` | Comentario que describe ` LISTADO `. |
| 615 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 616 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 617 | ` <div> ` | Agrupa elementos en un contenedor. |
| 618 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 619 | ` Reservas registradas ` | Aporta texto o contenido al elemento abierto. |
| 620 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 622 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 623 | ` {reservasFiltradas.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 624 | ` </p> ` | Cierra el elemento ` p `. |
| 625 | ` </div> ` | Cierra el elemento ` div `. |
| 627 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 628 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 629 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 630 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 631 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 632 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` <input ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 635 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 636 | ` placeholder="Buscar reserva..." ` | Asigna o pasa ` "Buscar reserva..." ` al nombre ` placeholder `. |
| 637 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 638 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 639 | ` setBusqueda(e.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 640 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 641 | ` className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" `. |
| 642 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 643 | ` </div> ` | Cierra el elemento ` div `. |
| 645 | ` <select ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 646 | ` value={filtro} ` | Establece el valor mostrado o seleccionado mediante ` {filtro} `. |
| 647 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 648 | ` setFiltro(e.target.value as FiltroEstado) ` | Invoca ` setFiltro ` con los argumentos indicados. |
| 649 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 650 | ` className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-4 py-2.5 text-sm" `. |
| 651 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` <option value="TODAS">Todos los estados</option> ` | Define una opción seleccionable. |
| 653 | ` <option value="ACTIVA">Activas</option> ` | Define una opción seleccionable. |
| 654 | ` <option value="VENCIDA">Vencidas</option> ` | Define una opción seleccionable. |
| 655 | ` <option value="CANCELADA">Canceladas</option> ` | Define una opción seleccionable. |
| 656 | ` <option value="CONCRETADA">Concretadas</option> ` | Define una opción seleccionable. |
| 657 | ` </select> ` | Cierra el elemento ` select `. |
| 658 | ` </div> ` | Cierra el elemento ` div `. |
| 659 | ` </div> ` | Cierra el elemento ` div `. |
| 661 | ` {cargando ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 662 | ` <div className="flex items-center justify-center gap-3 p-16 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 663 | ` <Loader2 ` | Aporta texto o contenido al elemento abierto. |
| 664 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 665 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 666 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 667 | ` Cargando reservas... ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 668 | ` </div> ` | Cierra el elemento ` div `. |
| 669 | ` ) : !error && reservasFiltradas.length === 0 ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 670 | ` <div className="p-12 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 671 | ` No se encontraron reservas. ` | Aporta texto o contenido al elemento abierto. |
| 672 | ` </div> ` | Cierra el elemento ` div `. |
| 673 | ` ) : !error ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 674 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 675 | ` <table className="w-full min-w-[950px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 676 | ` <thead className="bg-slate-50 text-xs uppercase text-slate-500"> ` | Agrupa las filas de encabezado. |
| 677 | ` <tr> ` | Define una fila de la tabla. |
| 678 | ` <th className="px-5 py-4">Reserva</th> ` | Define una celda de encabezado. |
| 679 | ` <th className="px-5 py-4">Comprador</th> ` | Define una celda de encabezado. |
| 680 | ` <th className="px-5 py-4">Registro</th> ` | Define una celda de encabezado. |
| 681 | ` <th className="px-5 py-4">Vencimiento</th> ` | Define una celda de encabezado. |
| 682 | ` <th className="px-5 py-4">Animales</th> ` | Define una celda de encabezado. |
| 683 | ` <th className="px-5 py-4">Estado</th> ` | Define una celda de encabezado. |
| 684 | ` <th className="px-5 py-4 text-right"> ` | Define una celda de encabezado. |
| 685 | ` Acciones ` | Aporta texto o contenido al elemento abierto. |
| 686 | ` </th> ` | Cierra el elemento ` th `. |
| 687 | ` </tr> ` | Cierra el elemento ` tr `. |
| 688 | ` </thead> ` | Cierra el elemento ` thead `. |
| 690 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 691 | ` {reservasFiltradas.map((reserva) => ( ` | Transforma cada elemento mediante la función indicada. |
| 692 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 693 | ` key={reserva.id} ` | Identifica el elemento dentro de la lista de React mediante ` {reserva.id} `. |
| 694 | ` className="hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "hover:bg-slate-50" `. |
| 695 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 696 | ` <td className="px-5 py-4 font-bold text-slate-900"> ` | Define una celda de datos. |
| 697 | ` #{reserva.id} ` | Comentario que describe ` reserva.id `. |
| 698 | ` </td> ` | Cierra el elemento ` td `. |
| 700 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 701 | ` <p className="font-semibold text-slate-900"> ` | Añade un párrafo. |
| 702 | ` {nombreComprador(reserva)} ` | Invoca ` nombreComprador ` con los argumentos indicados. |
| 703 | ` </p> ` | Cierra el elemento ` p `. |
| 705 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 706 | ` {reserva.comprador.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 707 | ` </p> ` | Cierra el elemento ` p `. |
| 708 | ` </td> ` | Cierra el elemento ` td `. |
| 710 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 711 | ` {fechaLegible(reserva.fechaReserva)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 712 | ` </td> ` | Cierra el elemento ` td `. |
| 714 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 715 | ` {fechaLegible(reserva.fechaVencimiento)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 716 | ` </td> ` | Cierra el elemento ` td `. |
| 718 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 719 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 720 | ` <Beef size={16} /> ` | Renderiza el componente ` Beef `. |
| 721 | ` {reserva.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 722 | ` </span> ` | Cierra el elemento ` span `. |
| 723 | ` </td> ` | Cierra el elemento ` td `. |
| 725 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 726 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 727 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado(reserva.estado)}`} `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado(reserva.estado)}`} ``. |
| 728 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 729 | ` {reserva.estado} ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 730 | ` </span> ` | Cierra el elemento ` span `. |
| 731 | ` </td> ` | Cierra el elemento ` td `. |
| 733 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 734 | ` <div className="flex justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 735 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 736 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 737 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 738 | ` setDetalleId(Number(reserva.id)) ` | Invoca ` setDetalleId ` con los argumentos indicados. |
| 739 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 740 | ` className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700" `. |
| 741 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 742 | ` <Eye size={15} /> ` | Renderiza el componente ` Eye `. |
| 743 | ` Detalle ` | Aporta texto o contenido al elemento abierto. |
| 744 | ` </button> ` | Cierra el elemento ` button `. |
| 746 | ` {reserva.estado === "ACTIVA" && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 747 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 748 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 749 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 750 | ` abrirCancelacion(reserva) ` | Invoca ` abrirCancelacion ` con los argumentos indicados. |
| 751 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 752 | ` className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" `. |
| 753 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 754 | ` <Ban size={15} /> ` | Renderiza el componente ` Ban `. |
| 755 | ` Cancelar ` | Aporta texto o contenido al elemento abierto. |
| 756 | ` </button> ` | Cierra el elemento ` button `. |
| 757 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 758 | ` </div> ` | Cierra el elemento ` div `. |
| 759 | ` </td> ` | Cierra el elemento ` td `. |
| 760 | ` </tr> ` | Cierra el elemento ` tr `. |
| 761 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 763 | ` </table> ` | Cierra el elemento ` table `. |
| 764 | ` </div> ` | Cierra el elemento ` div `. |
| 765 | ` ) : null} ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 766 | ` </section> ` | Cierra el elemento ` section `. |
| 768 | ` {/* DETALLE DE RESERVA */} ` | Comentario que describe ` DETALLE DE RESERVA `. |
| 769 | ` {detalleId !== null && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 770 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 771 | ` <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 772 | ` <div className="mb-5 flex justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 773 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 774 | ` Detalle de reserva #{detalleId} ` | Aporta texto o contenido al elemento abierto. |
| 775 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 777 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 778 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 779 | ` onClick={() => setDetalleId(null)} ` | Define la acción al pulsar mediante ` {() => setDetalleId(null)} `. |
| 780 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 781 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 782 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 783 | ` </button> ` | Cierra el elemento ` button `. |
| 784 | ` </div> ` | Cierra el elemento ` div `. |
| 786 | ` {cargandoDetalle ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 787 | ` <p className="py-10 text-center text-slate-500"> ` | Añade un párrafo. |
| 788 | ` Cargando información... ` | Aporta texto o contenido al elemento abierto. |
| 789 | ` </p> ` | Cierra el elemento ` p `. |
| 790 | ` ) : errorDetalle ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 791 | ` <p role="alert" className="text-red-600"> ` | Añade un párrafo. |
| 792 | ` {errorDetalle} ` | Aporta texto o contenido al elemento abierto. |
| 793 | ` </p> ` | Cierra el elemento ` p `. |
| 794 | ` ) : !detalle ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 795 | ` <p>No se encontró la reserva.</p> ` | Añade un párrafo. |
| 796 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 797 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 798 | ` <div className="mb-6 space-y-2 rounded-xl bg-slate-50 p-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 799 | ` <p> ` | Añade un párrafo. |
| 800 | ` <strong>Comprador:</strong>{" "} ` | Abre el elemento ` strong `. |
| 801 | ` {nombreComprador(detalle.reserva)} ` | Invoca ` nombreComprador ` con los argumentos indicados. |
| 802 | ` </p> ` | Cierra el elemento ` p `. |
| 803 | ` <p> ` | Añade un párrafo. |
| 804 | ` <strong>Teléfono:</strong>{" "} ` | Abre el elemento ` strong `. |
| 805 | ` {detalle.reserva.comprador.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 806 | ` </p> ` | Cierra el elemento ` p `. |
| 807 | ` <p> ` | Añade un párrafo. |
| 808 | ` <strong>Fecha de registro:</strong>{" "} ` | Abre el elemento ` strong `. |
| 809 | ` {fechaLegible( ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 810 | ` detalle.reserva.fechaReserva ` | Aporta texto o contenido al elemento abierto. |
| 811 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 812 | ` </p> ` | Cierra el elemento ` p `. |
| 813 | ` <p> ` | Añade un párrafo. |
| 814 | ` <strong>Vencimiento:</strong>{" "} ` | Abre el elemento ` strong `. |
| 815 | ` {fechaLegible( ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 816 | ` detalle.reserva.fechaVencimiento ` | Aporta texto o contenido al elemento abierto. |
| 817 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 818 | ` </p> ` | Cierra el elemento ` p `. |
| 819 | ` <p> ` | Añade un párrafo. |
| 820 | ` <strong>Estado:</strong>{" "} ` | Abre el elemento ` strong `. |
| 821 | ` {detalle.reserva.estado} ` | Aporta texto o contenido al elemento abierto. |
| 822 | ` </p> ` | Cierra el elemento ` p `. |
| 823 | ` <p> ` | Añade un párrafo. |
| 824 | ` <strong>Observación:</strong>{" "} ` | Abre el elemento ` strong `. |
| 825 | ` {detalle.reserva.observacion \|\| ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` "Sin observación"} ` | Aporta texto o contenido al elemento abierto. |
| 827 | ` </p> ` | Cierra el elemento ` p `. |
| 828 | ` </div> ` | Cierra el elemento ` div `. |
| 830 | ` <h3 className="mb-3 font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 831 | ` Animales de la reserva ` | Aporta texto o contenido al elemento abierto. |
| 832 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 834 | ` <div className="overflow-x-auto rounded-xl border border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 835 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 836 | ` <thead className="bg-slate-50 text-slate-600"> ` | Agrupa las filas de encabezado. |
| 837 | ` <tr> ` | Define una fila de la tabla. |
| 838 | ` <th className="px-4 py-3">Código</th> ` | Define una celda de encabezado. |
| 839 | ` <th className="px-4 py-3">Animal</th> ` | Define una celda de encabezado. |
| 840 | ` <th className="px-4 py-3">Raza</th> ` | Define una celda de encabezado. |
| 841 | ` <th className="px-4 py-3">Precio (Bs)</th> ` | Define una celda de encabezado. |
| 842 | ` <th className="px-4 py-3">Estado</th> ` | Define una celda de encabezado. |
| 843 | ` </tr> ` | Cierra el elemento ` tr `. |
| 844 | ` </thead> ` | Cierra el elemento ` thead `. |
| 846 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 847 | ` {detalle.animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 848 | ` <tr key={animal.id}> ` | Define una fila de la tabla. |
| 849 | ` <td className="px-4 py-3 font-semibold"> ` | Define una celda de datos. |
| 850 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 851 | ` </td> ` | Cierra el elemento ` td `. |
| 852 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 853 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 854 | ` </td> ` | Cierra el elemento ` td `. |
| 855 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 856 | ` {animal.raza} ` | Aporta texto o contenido al elemento abierto. |
| 857 | ` </td> ` | Cierra el elemento ` td `. |
| 858 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 859 | ` {precioLegible(animal.precio)} ` | Invoca ` precioLegible ` con los argumentos indicados. |
| 860 | ` </td> ` | Cierra el elemento ` td `. |
| 861 | ` <td className="px-4 py-3"> ` | Define una celda de datos. |
| 862 | ` {animal.estado} ` | Aporta texto o contenido al elemento abierto. |
| 863 | ` </td> ` | Cierra el elemento ` td `. |
| 864 | ` </tr> ` | Cierra el elemento ` tr `. |
| 865 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 866 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 867 | ` </table> ` | Cierra el elemento ` table `. |
| 868 | ` </div> ` | Cierra el elemento ` div `. |
| 869 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 870 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 871 | ` </div> ` | Cierra el elemento ` div `. |
| 872 | ` </div> ` | Cierra el elemento ` div `. |
| 873 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 875 | ` {/* REGISTRAR RESERVA */} ` | Comentario que describe ` REGISTRAR RESERVA `. |
| 876 | ` {mostrarRegistro && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 877 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 878 | ` <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 879 | ` <div className="mb-5 flex justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 880 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 881 | ` Nueva reserva ` | Aporta texto o contenido al elemento abierto. |
| 882 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 884 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 885 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 886 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 887 | ` onClick={() => setMostrarRegistro(false)} ` | Define la acción al pulsar mediante ` {() => setMostrarRegistro(false)} `. |
| 888 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 889 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 890 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 891 | ` </button> ` | Cierra el elemento ` button `. |
| 892 | ` </div> ` | Cierra el elemento ` div `. |
| 894 | ` {cargandoOpciones ? ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 895 | ` <p className="py-8 text-center text-slate-500"> ` | Añade un párrafo. |
| 896 | ` Cargando compradores y animales... ` | Aporta texto o contenido al elemento abierto. |
| 897 | ` </p> ` | Cierra el elemento ` p `. |
| 898 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 899 | ` <form ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 900 | ` onSubmit={guardarReserva} ` | Define la acción al enviar el formulario mediante ` {guardarReserva} `. |
| 901 | ` className="space-y-4" ` | Aplica clases de estilo mediante ` "space-y-4" `. |
| 902 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 903 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 904 | ` Comprador ` | Aporta texto o contenido al elemento abierto. |
| 906 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 907 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 908 | ` value={compradorId} ` | Establece el valor mostrado o seleccionado mediante ` {compradorId} `. |
| 909 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 910 | ` setCompradorId(e.target.value) ` | Invoca ` setCompradorId ` con los argumentos indicados. |
| 911 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 912 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 913 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 914 | ` <option value=""> ` | Define una opción seleccionable. |
| 915 | ` Selecciona un comprador ` | Aporta texto o contenido al elemento abierto. |
| 916 | ` </option> ` | Cierra el elemento ` option `. |
| 918 | ` {compradores.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 919 | ` <option key={c.id} value={c.id}> ` | Define una opción seleccionable. |
| 920 | ` {c.nombres} {c.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 921 | ` </option> ` | Cierra el elemento ` option `. |
| 922 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 923 | ` </select> ` | Cierra el elemento ` select `. |
| 924 | ` </label> ` | Cierra el elemento ` label `. |
| 926 | ` <div> ` | Agrupa elementos en un contenedor. |
| 927 | ` <p className="mb-2 text-sm font-medium"> ` | Añade un párrafo. |
| 928 | ` Animales disponibles ` | Aporta texto o contenido al elemento abierto. |
| 929 | ` </p> ` | Cierra el elemento ` p `. |
| 931 | ` <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 932 | ` {animales.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 933 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 934 | ` No hay animales disponibles. ` | Aporta texto o contenido al elemento abierto. |
| 935 | ` </p> ` | Cierra el elemento ` p `. |
| 936 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 937 | ` animales.map((animal) => { ` | Transforma cada elemento mediante la función indicada. |
| 938 | ` const id = Number(animal.id); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` id `. |
| 940 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 941 | ` <label ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 942 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 943 | ` className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50" `. |
| 944 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 945 | ` <input ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 946 | ` type="checkbox" ` | Asigna o pasa ` "checkbox" ` al nombre ` type `. |
| 947 | ` checked={animalesIds.includes(id)} ` | Asigna o pasa ` {animalesIds.includes(id)} ` al nombre ` checked `. |
| 948 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 949 | ` alternarAnimal(id) ` | Invoca ` alternarAnimal ` con los argumentos indicados. |
| 950 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 951 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 953 | ` <span className="text-sm"> ` | Agrupa contenido dentro de una línea. |
| 954 | ` {animal.codigo} —{" "} ` | Aporta texto o contenido al elemento abierto. |
| 955 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 956 | ` <span className="ml-2 text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 957 | ` Bs{" "} ` | Aporta texto o contenido al elemento abierto. |
| 958 | ` {precioLegible( ` | Invoca ` precioLegible ` con los argumentos indicados. |
| 959 | ` animal.precio ` | Aporta texto o contenido al elemento abierto. |
| 960 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 961 | ` </span> ` | Cierra el elemento ` span `. |
| 962 | ` </span> ` | Cierra el elemento ` span `. |
| 963 | ` </label> ` | Cierra el elemento ` label `. |
| 964 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 965 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 966 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 967 | ` </div> ` | Cierra el elemento ` div `. |
| 969 | ` <p className="mt-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 970 | ` Seleccionados: {animalesIds.length} ` | Especifica el valor o tipo de ` Seleccionados ` mediante ` {animalesIds.length} `. |
| 971 | ` </p> ` | Cierra el elemento ` p `. |
| 972 | ` </div> ` | Cierra el elemento ` div `. |
| 974 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 975 | ` Fecha y hora de vencimiento ` | Aporta texto o contenido al elemento abierto. |
| 977 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 978 | ` type="datetime-local" ` | Configura el atributo ` type ` mediante ` "datetime-local" `. |
| 979 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 980 | ` value={fechaVencimiento} ` | Establece el valor mostrado o seleccionado mediante ` {fechaVencimiento} `. |
| 981 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 982 | ` setFechaVencimiento(e.target.value) ` | Invoca ` setFechaVencimiento ` con los argumentos indicados. |
| 983 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 984 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 985 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 986 | ` </label> ` | Cierra el elemento ` label `. |
| 988 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 989 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 991 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 992 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 993 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 994 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 995 | ` setObservacion(e.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 996 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 997 | ` placeholder="Información de la reserva..." ` | Configura el atributo ` placeholder ` mediante ` "Información de la reserva..." `. |
| 998 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 999 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` </label> ` | Cierra el elemento ` label `. |
| 1002 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800"> ` | Añade un párrafo. |
| 1003 | ` Al registrar, los animales pasarán al ` | Aporta texto o contenido al elemento abierto. |
| 1004 | ` estado RESERVADO. Esta operación todavía ` | Aporta texto o contenido al elemento abierto. |
| 1005 | ` no registra ninguna venta. ` | Aporta texto o contenido al elemento abierto. |
| 1006 | ` </p> ` | Cierra el elemento ` p `. |
| 1008 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1009 | ` <p ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1010 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1011 | ` className="text-sm text-red-600" ` | Aplica clases de estilo mediante ` "text-sm text-red-600" `. |
| 1012 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1013 | ` {errorFormulario} ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1014 | ` </p> ` | Cierra el elemento ` p `. |
| 1015 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1017 | ` <div className="flex justify-end gap-3 pt-3"> ` | Agrupa elementos en un contenedor. |
| 1018 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1019 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1020 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1021 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1022 | ` setMostrarRegistro(false) ` | Invoca ` setMostrarRegistro ` con los argumentos indicados. |
| 1023 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1024 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1025 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1026 | ` Volver ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1027 | ` </button> ` | Cierra el elemento ` button `. |
| 1029 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1030 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1031 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1032 | ` guardando \|\| ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1033 | ` cargandoOpciones \|\| ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1034 | ` animales.length === 0 ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1035 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1036 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1037 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` {guardando ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1039 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 1040 | ` : "Registrar reserva"} ` | Continúa la expresión con ` : "Registrar reserva"} `. |
| 1041 | ` </button> ` | Cierra el elemento ` button `. |
| 1042 | ` </div> ` | Cierra el elemento ` div `. |
| 1043 | ` </form> ` | Cierra el elemento ` form `. |
| 1044 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1045 | ` </div> ` | Cierra el elemento ` div `. |
| 1046 | ` </div> ` | Cierra el elemento ` div `. |
| 1047 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1049 | ` {/* CANCELAR RESERVA */} ` | Comentario que describe ` CANCELAR RESERVA `. |
| 1050 | ` {reservaCancelar && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1051 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 1052 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 1053 | ` <div className="mb-5 flex justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 1054 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 1055 | ` Cancelar reserva #{reservaCancelar.id} ` | Aporta texto o contenido al elemento abierto. |
| 1056 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1058 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1059 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1060 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1061 | ` onClick={() => setReservaCancelar(null)} ` | Define la acción al pulsar mediante ` {() => setReservaCancelar(null)} `. |
| 1062 | ` aria-label="Cerrar cancelación" ` | Proporciona un nombre accesible mediante ` "Cerrar cancelación" `. |
| 1063 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1064 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 1065 | ` </button> ` | Cierra el elemento ` button `. |
| 1066 | ` </div> ` | Cierra el elemento ` div `. |
| 1068 | ` <p className="mb-4 text-sm text-slate-600"> ` | Añade un párrafo. |
| 1069 | ` Vas a cancelar la reserva de{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1070 | ` <strong> ` | Abre el elemento ` strong `. |
| 1071 | ` {nombreComprador(reservaCancelar)} ` | Invoca ` nombreComprador ` con los argumentos indicados. |
| 1072 | ` </strong>. ` | Cierra el elemento ` strong `. |
| 1073 | ` Los animales reservados volverán a estar ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1074 | ` disponibles si cumplen las condiciones ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1075 | ` del sistema. ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1076 | ` </p> ` | Cierra el elemento ` p `. |
| 1078 | ` <form ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1079 | ` onSubmit={confirmarCancelacion} ` | Define la acción al enviar el formulario mediante ` {confirmarCancelacion} `. |
| 1080 | ` className="space-y-4" ` | Aplica clases de estilo mediante ` "space-y-4" `. |
| 1081 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1082 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1083 | ` Motivo de cancelación ` | Aporta texto o contenido al elemento abierto. |
| 1085 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1086 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1087 | ` rows={4} ` | Configura el atributo ` rows ` mediante ` {4} `. |
| 1088 | ` value={motivoCancelacion} ` | Establece el valor mostrado o seleccionado mediante ` {motivoCancelacion} `. |
| 1089 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1090 | ` setMotivoCancelacion(e.target.value) ` | Invoca ` setMotivoCancelacion ` con los argumentos indicados. |
| 1091 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1092 | ` placeholder="Explica por qué se cancela..." ` | Configura el atributo ` placeholder ` mediante ` "Explica por qué se cancela..." `. |
| 1093 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 1094 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1095 | ` </label> ` | Cierra el elemento ` label `. |
| 1097 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1098 | ` <p ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1099 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1100 | ` className="text-sm text-red-600" ` | Aplica clases de estilo mediante ` "text-sm text-red-600" `. |
| 1101 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1102 | ` {errorFormulario} ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1103 | ` </p> ` | Cierra el elemento ` p `. |
| 1104 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1106 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 1107 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1108 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1109 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1110 | ` onClick={() => setReservaCancelar(null)} ` | Define la acción al pulsar mediante ` {() => setReservaCancelar(null)} `. |
| 1111 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1112 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1113 | ` Volver ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1114 | ` </button> ` | Cierra el elemento ` button `. |
| 1116 | ` <button ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1117 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1118 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1119 | ` className="rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1120 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1121 | ` {guardando ` | Completa la declaración o expresión en ` confirmarCancelacion ` con el fragmento indicado. |
| 1122 | ` ? "Cancelando..." ` | Continúa la expresión con ` ? "Cancelando..." `. |
| 1123 | ` : "Confirmar cancelación"} ` | Continúa la expresión con ` : "Confirmar cancelación"} `. |
| 1124 | ` </button> ` | Cierra el elemento ` button `. |
| 1125 | ` </div> ` | Cierra el elemento ` div `. |
| 1126 | ` </form> ` | Cierra el elemento ` form `. |
| 1127 | ` </div> ` | Cierra el elemento ` div `. |
| 1128 | ` </div> ` | Cierra el elemento ` div `. |
| 1129 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` </div> ` | Cierra el elemento ` div `. |
| 1131 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
