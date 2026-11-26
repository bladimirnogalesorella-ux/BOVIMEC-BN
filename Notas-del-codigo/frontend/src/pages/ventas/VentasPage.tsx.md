# frontend/src/pages/ventas/VentasPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/ventas/VentasPage.tsx)

985 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import VentaReservadaModal from "./VentaReservadaModal"; ` | Importa los símbolos indicados desde ` ./VentaReservadaModal `. |
| 2 | ` import { useEffect, useMemo, useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Clock3, ` | Incluye ` Clock3 ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` XCircle, ` | Incluye ` XCircle ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 17 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 18 | ` obtenerVentasAdministrativas, ` | Incluye ` obtenerVentasAdministrativas ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` obtenerDetalleVenta, ` | Incluye ` obtenerDetalleVenta ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` registrarVentaPendiente, ` | Incluye ` registrarVentaPendiente ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` confirmarVentaAdministrativa, ` | Incluye ` confirmarVentaAdministrativa ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` cancelarVentaAdministrativa, ` | Incluye ` cancelarVentaAdministrativa ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` type VentaAdministrativa, ` | Declara un tipo con el nombre ` VentaAdministrativa `. |
| 24 | ` type DetalleVentaAdministrativa, ` | Declara un tipo con el nombre ` DetalleVentaAdministrativa `. |
| 25 | ` type EstadoVenta, ` | Declara un tipo con el nombre ` EstadoVenta `. |
| 26 | ` } from "../../services/ventasService"; ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 28 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 29 | ` obtenerCompradoresAdministrativos, ` | Incluye ` obtenerCompradoresAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 30 | ` } from "../../services/compradoresService"; ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 32 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 33 | ` obtenerGanadoAdministrativo, ` | Incluye ` obtenerGanadoAdministrativo ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` } from "../../services/ganadoService"; ` | Completa la declaración o expresión en ` EstadoVenta ` con el fragmento indicado. |
| 36 | ` interface OpcionComprador { ` | Declara una interfaz con el nombre ` OpcionComprador `. |
| 37 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 38 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 39 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` interface OpcionAnimal { ` | Declara una interfaz con el nombre ` OpcionAnimal `. |
| 43 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 44 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 45 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 46 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` type FiltroVenta = "TODAS" \| EstadoVenta; ` | Declara un tipo con el nombre ` FiltroVenta `. |
| 51 | ` function moneda(valor: string \| number): string { ` | Declara una función con el nombre ` moneda `. |
| 52 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 54 | ` if (!Number.isFinite(numero)) return String(valor); ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) return String(valor); `. |
| 56 | ` return numero.toLocaleString("es-BO", { ` | Devuelve ` numero.toLocaleString("es-BO", { ` al llamador. |
| 57 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 58 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 59 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` function fechaLegible(valor: string): string { ` | Declara una función con el nombre ` fechaLegible `. |
| 63 | ` const fecha = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 65 | ` if (Number.isNaN(fecha.getTime())) return "Sin fecha"; ` | Decide si ejecuta la rama según ` (Number.isNaN(fecha.getTime())) return "Sin fecha"; `. |
| 67 | ` return fecha.toLocaleString("es-BO", { ` | Devuelve ` fecha.toLocaleString("es-BO", { ` al llamador. |
| 68 | ` dateStyle: "short", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "short" `. |
| 69 | ` timeStyle: "short", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "short" `. |
| 70 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` function estadoEstilo(estado: EstadoVenta): string { ` | Declara una función con el nombre ` estadoEstilo `. |
| 74 | ` switch (estado) { ` | Completa la declaración o expresión en ` estadoEstilo ` con el fragmento indicado. |
| 75 | ` case "PENDIENTE": ` | Selecciona la rama que corresponde a ` "PENDIENTE" `. |
| 76 | ` return "bg-amber-50 text-amber-700"; ` | Devuelve ` "bg-amber-50 text-amber-700" ` al llamador. |
| 77 | ` case "CONFIRMADA": ` | Selecciona la rama que corresponde a ` "CONFIRMADA" `. |
| 78 | ` return "bg-emerald-50 text-emerald-700"; ` | Devuelve ` "bg-emerald-50 text-emerald-700" ` al llamador. |
| 79 | ` case "CANCELADA": ` | Selecciona la rama que corresponde a ` "CANCELADA" `. |
| 80 | ` return "bg-red-50 text-red-700"; ` | Devuelve ` "bg-red-50 text-red-700" ` al llamador. |
| 81 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 82 | ` return "bg-slate-100 text-slate-700"; ` | Devuelve ` "bg-slate-100 text-slate-700" ` al llamador. |
| 83 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` export default function VentasPage() { ` | Declara una función con el nombre ` VentasPage `. |
| 87 | ` const [ventas, setVentas] = useState<VentaAdministrativa[]>([]); ` | Declara ` [ventas, setVentas] ` y le asigna ` useState<VentaAdministrativa[]>([]) `. |
| 88 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 89 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 90 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 91 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 93 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 94 | ` const [filtro, setFiltro] = useState<FiltroVenta>("TODAS"); ` | Declara ` [filtro, setFiltro] ` y le asigna ` useState<FiltroVenta>("TODAS") `. |
| 96 | ` const [detalleId, setDetalleId] = useState<number \| null>(null); ` | Declara ` [detalleId, setDetalleId] ` y le asigna ` useState<number \| null>(null) `. |
| 97 | ` const [detalle, setDetalle] = ` | Declara ` [detalle, setDetalle] ` con el tipo o valor que sigue. |
| 98 | ` useState<DetalleVentaAdministrativa \| null>(null); ` | Completa la declaración o expresión en ` VentasPage ` con el fragmento indicado. |
| 99 | ` const [cargandoDetalle, setCargandoDetalle] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoDetalle, setCargandoDetalle] `. |
| 101 | ` const [mostrarRegistro, setMostrarRegistro] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mostrarRegistro, setMostrarRegistro] `. |
| 102 | ` const [mostrarVentaReservada, setMostrarVentaReservada] = ` | Declara ` [mostrarVentaReservada, setMostrarVentaReservada] ` con el tipo o valor que sigue. |
| 103 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 104 | ` const [compradores, setCompradores] = useState<OpcionComprador[]>([]); ` | Declara ` [compradores, setCompradores] ` y le asigna ` useState<OpcionComprador[]>([]) `. |
| 105 | ` const [animales, setAnimales] = useState<OpcionAnimal[]>([]); ` | Declara ` [animales, setAnimales] ` y le asigna ` useState<OpcionAnimal[]>([]) `. |
| 106 | ` const [compradorId, setCompradorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [compradorId, setCompradorId] `. |
| 107 | ` const [seleccionados, setSeleccionados] = useState<Record<string, string>>( ` | Declara ` [seleccionados, setSeleccionados] ` y le asigna ` useState<Record<string, string>>( `. |
| 108 | ` {} ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 111 | ` const [cargandoOpciones, setCargandoOpciones] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoOpciones, setCargandoOpciones] `. |
| 113 | ` const [ventaConfirmar, setVentaConfirmar] = ` | Declara ` [ventaConfirmar, setVentaConfirmar] ` con el tipo o valor que sigue. |
| 114 | ` useState<VentaAdministrativa \| null>(null); ` | Completa la declaración o expresión en ` VentasPage ` con el fragmento indicado. |
| 115 | ` const [ventaCancelar, setVentaCancelar] = ` | Declara ` [ventaCancelar, setVentaCancelar] ` con el tipo o valor que sigue. |
| 116 | ` useState<VentaAdministrativa \| null>(null); ` | Completa la declaración o expresión en ` VentasPage ` con el fragmento indicado. |
| 117 | ` const [motivoCancelacion, setMotivoCancelacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [motivoCancelacion, setMotivoCancelacion] `. |
| 119 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 120 | ` const [errorFormulario, setErrorFormulario] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorFormulario, setErrorFormulario] `. |
| 122 | ` // CARGAR VENTAS ` | Comentario que describe ` CARGAR VENTAS `. |
| 124 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 125 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 127 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 128 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 129 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 131 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 132 | ` const datos = await obtenerVentasAdministrativas( ` | Invoca ` obtenerVentasAdministrativas ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 133 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 134 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` if (!controlador.signal.aborted) setVentas(datos); ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) setVentas(datos); `. |
| 137 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 138 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 139 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 140 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 141 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 142 | ` : "No se pudieron cargar las ventas." ` | Continúa la expresión con ` : "No se pudieron cargar las ventas." `. |
| 143 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 146 | ` if (!controlador.signal.aborted) setCargando(false); ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) setCargando(false); `. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 152 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 153 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 155 | ` // CARGAR DETALLE ` | Comentario que describe ` CARGAR DETALLE `. |
| 157 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 158 | ` if (detalleId === null) return; ` | Decide si ejecuta la rama según ` (detalleId === null) return; `. |
| 160 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 162 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 163 | ` setCargandoDetalle(true); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 164 | ` setDetalle(null); ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 166 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 167 | ` const datos = await obtenerDetalleVenta( ` | Invoca ` obtenerDetalleVenta ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 168 | ` detalleId!, ` | Incluye ` detalleId! ` en la lista de elementos, argumentos o campos actual. |
| 169 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 170 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` if (!controlador.signal.aborted) setDetalle(datos); ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) setDetalle(datos); `. |
| 173 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 174 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 175 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 176 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 177 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 178 | ` : "No se pudo consultar el detalle." ` | Continúa la expresión con ` : "No se pudo consultar el detalle." `. |
| 179 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` setDetalleId(null); ` | Invoca ` setDetalleId ` con los argumentos indicados. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 183 | ` if (!controlador.signal.aborted) setCargandoDetalle(false); ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) setCargandoDetalle(false); `. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 189 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 190 | ` }, [detalleId]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 192 | ` // ESTADÍSTICAS ` | Comentario que describe ` ESTADÍSTICAS `. |
| 194 | ` const estadisticas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 195 | ` const confirmadas = ventas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` confirmadas `. |
| 196 | ` (v) => v.estado === "CONFIRMADA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 197 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` return { ` | Devuelve ` { ` al llamador. |
| 200 | ` total: ventas.length, ` | Especifica el valor o tipo de ` total ` mediante ` ventas.length `. |
| 201 | ` pendientes: ventas.filter( ` | Especifica el valor o tipo de ` pendientes ` mediante ` ventas.filter( `. |
| 202 | ` (v) => v.estado === "PENDIENTE" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 203 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 204 | ` confirmadas: confirmadas.length, ` | Especifica el valor o tipo de ` confirmadas ` mediante ` confirmadas.length `. |
| 205 | ` canceladas: ventas.filter( ` | Especifica el valor o tipo de ` canceladas ` mediante ` ventas.filter( `. |
| 206 | ` (v) => v.estado === "CANCELADA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 207 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 208 | ` ingresos: confirmadas.reduce( ` | Especifica el valor o tipo de ` ingresos ` mediante ` confirmadas.reduce( `. |
| 209 | ` (suma, venta) => suma + Number(venta.total), ` | Invoca ` Number ` con los argumentos indicados. |
| 210 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 211 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` }, [ventas]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 215 | ` const ventasFiltradas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` ventasFiltradas `. |
| 216 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 218 | ` return ventas.filter((venta) => { ` | Devuelve ` ventas.filter((venta) => { ` al llamador. |
| 219 | ` const coincide = [ ` | Declara ` coincide ` y le asigna ` [ `. |
| 220 | ` venta.numeroVenta, ` | Incluye ` venta.numeroVenta ` en la lista de elementos, argumentos o campos actual. |
| 221 | ` venta.id, ` | Incluye ` venta.id ` en la lista de elementos, argumentos o campos actual. |
| 222 | ` venta.comprador.nombres, ` | Incluye ` venta.comprador.nombres ` en la lista de elementos, argumentos o campos actual. |
| 223 | ` venta.comprador.apellidos, ` | Incluye ` venta.comprador.apellidos ` en la lista de elementos, argumentos o campos actual. |
| 224 | ` venta.comprador.telefono, ` | Incluye ` venta.comprador.telefono ` en la lista de elementos, argumentos o campos actual. |
| 225 | ` ].some((valor) => String(valor).toLowerCase().includes(texto)); ` | Invoca ` .some ` con los argumentos indicados. |
| 227 | ` return coincide && ( ` | Devuelve ` coincide && ( ` al llamador. |
| 228 | ` filtro === "TODAS" \|\| venta.estado === filtro ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 229 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` }, [ventas, busqueda, filtro]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 233 | ` const animalesSeleccionados = animales.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` animalesSeleccionados `. |
| 234 | ` (animal) => seleccionados[animal.id] !== undefined ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 235 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` const totalEstimado = animalesSeleccionados.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalEstimado `. |
| 238 | ` (suma, animal) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 239 | ` suma + (Number(seleccionados[animal.id]) \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 240 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 241 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` // FORMULARIO DE REGISTRO ` | Comentario que describe ` FORMULARIO DE REGISTRO `. |
| 245 | ` async function abrirRegistro() { ` | Declara una función con el nombre ` abrirRegistro `. |
| 246 | ` setMostrarRegistro(true); ` | Invoca ` setMostrarRegistro ` con los argumentos indicados. |
| 247 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 248 | ` setCompradorId(""); ` | Invoca ` setCompradorId ` con los argumentos indicados. |
| 249 | ` setSeleccionados({}); ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 250 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 251 | ` setCompradores([]); ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 252 | ` setAnimales([]); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 253 | ` setCargandoOpciones(true); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 255 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 256 | ` const [listaCompradores, listaGanado] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` [listaCompradores, listaGanado] `. |
| 257 | ` obtenerCompradoresAdministrativos(), ` | Invoca ` obtenerCompradoresAdministrativos ` con los argumentos indicados. |
| 258 | ` obtenerGanadoAdministrativo(), ` | Invoca ` obtenerGanadoAdministrativo ` con los argumentos indicados. |
| 259 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` setCompradores( ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 262 | ` listaCompradores ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 263 | ` .filter((c) => c.estado === "ACTIVO") ` | Filtra los resultados con los criterios indicados. |
| 264 | ` .map((c) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 265 | ` id: c.id, ` | Especifica el valor o tipo de ` id ` mediante ` c.id `. |
| 266 | ` nombres: c.nombres, ` | Especifica el valor o tipo de ` nombres ` mediante ` c.nombres `. |
| 267 | ` apellidos: c.apellidos, ` | Especifica el valor o tipo de ` apellidos ` mediante ` c.apellidos `. |
| 268 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` setAnimales( ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 272 | ` listaGanado ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 273 | ` .filter((a) => a.estado === "DISPONIBLE") ` | Filtra los resultados con los criterios indicados. |
| 274 | ` .map((a) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 275 | ` id: a.id, ` | Especifica el valor o tipo de ` id ` mediante ` a.id `. |
| 276 | ` codigo: a.codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` a.codigo `. |
| 277 | ` nombreIdentificador: a.nombreIdentificador, ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` a.nombreIdentificador `. |
| 278 | ` precio: a.precio, ` | Especifica el valor o tipo de ` precio ` mediante ` a.precio `. |
| 279 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 282 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 283 | ` err instanceof Error ` | Completa la declaración o expresión en ` abrirRegistro ` con el fragmento indicado. |
| 284 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 285 | ` : "No se pudieron cargar compradores y animales." ` | Continúa la expresión con ` : "No se pudieron cargar compradores y animales." `. |
| 286 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 288 | ` setCargandoOpciones(false); ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 289 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` function alternarAnimal(animal: OpcionAnimal) { ` | Declara una función con el nombre ` alternarAnimal `. |
| 293 | ` setSeleccionados((actual) => { ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 294 | ` const nuevo = { ...actual }; ` | Declara ` nuevo ` y le asigna ` { ...actual } `. |
| 296 | ` if (nuevo[animal.id] !== undefined) { ` | Decide si ejecuta la rama según ` (nuevo[animal.id] !== undefined) `. |
| 297 | ` delete nuevo[animal.id]; ` | Completa la declaración o expresión en ` alternarAnimal ` con el fragmento indicado. |
| 298 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 299 | ` nuevo[animal.id] = animal.precio; ` | Completa la declaración o expresión en ` alternarAnimal ` con el fragmento indicado. |
| 300 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` return nuevo; ` | Devuelve ` nuevo ` al llamador. |
| 303 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` async function guardarVenta(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardarVenta `. |
| 307 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 308 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 310 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 312 | ` const idComprador = Number(compradorId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` idComprador `. |
| 314 | ` if (!Number.isSafeInteger(idComprador) \|\| idComprador <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(idComprador) \|\| idComprador <= 0) `. |
| 315 | ` setErrorFormulario("Selecciona un comprador."); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 316 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 317 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` if (animalesSeleccionados.length === 0) { ` | Decide si ejecuta la rama según ` (animalesSeleccionados.length === 0) `. |
| 320 | ` setErrorFormulario("Selecciona al menos un animal."); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 321 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 322 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` const detalles = animalesSeleccionados.map((animal) => ({ ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` detalles `. |
| 325 | ` ganadoId: Number(animal.id), ` | Especifica el valor o tipo de ` ganadoId ` mediante ` Number(animal.id) `. |
| 326 | ` precioVenta: seleccionados[animal.id], ` | Especifica el valor o tipo de ` precioVenta ` mediante ` seleccionados[animal.id] `. |
| 327 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 329 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 330 | ` detalles.some( ` | Invoca ` detalles.some ` con los argumentos indicados. |
| 331 | ` (d) => ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 332 | ` !Number.isSafeInteger(d.ganadoId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 333 | ` d.ganadoId <= 0 \|\| ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 334 | ` !/^\d+(\.\d{1,2})?$/.test(d.precioVenta) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 335 | ` !Number.isFinite(Number(d.precioVenta)) ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 336 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 338 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 339 | ` "Verifica los precios. Deben ser positivos o cero y tener hasta dos decimales." ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 340 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 342 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 346 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 347 | ` const resultado = await registrarVentaPendiente({ ` | Invoca ` registrarVentaPendiente ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 348 | ` compradorId: idComprador, ` | Especifica el valor o tipo de ` compradorId ` mediante ` idComprador `. |
| 349 | ` detalles, ` | Incluye ` detalles ` en la lista de elementos, argumentos o campos actual. |
| 350 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 351 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 354 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 355 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 356 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` setMostrarRegistro(false); ` | Invoca ` setMostrarRegistro ` con los argumentos indicados. |
| 359 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 360 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 361 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 362 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 363 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 364 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 365 | ` : "No se pudo registrar la venta." ` | Continúa la expresión con ` : "No se pudo registrar la venta." `. |
| 366 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 368 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 369 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` // CONFIRMAR VENTA ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 374 | ` async function confirmarVenta() { ` | Declara una función con el nombre ` confirmarVenta `. |
| 375 | ` if (!ventaConfirmar \|\| guardando) return; ` | Decide si ejecuta la rama según ` (!ventaConfirmar \|\| guardando) return; `. |
| 377 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 378 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 380 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 381 | ` const resultado = await confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 382 | ` Number(ventaConfirmar.id) ` | Invoca ` Number ` con los argumentos indicados. |
| 383 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 386 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 387 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 388 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` setVentaConfirmar(null); ` | Invoca ` setVentaConfirmar ` con los argumentos indicados. |
| 391 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 392 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 393 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 394 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 395 | ` err instanceof Error ` | Completa la declaración o expresión en ` confirmarVenta ` con el fragmento indicado. |
| 396 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 397 | ` : "No se pudo confirmar la venta." ` | Continúa la expresión con ` : "No se pudo confirmar la venta." `. |
| 398 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 399 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 400 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 402 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` // CANCELAR VENTA ` | Comentario que describe ` CANCELAR VENTA `. |
| 406 | ` async function cancelarVenta(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` cancelarVenta `. |
| 407 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 408 | ` if (!ventaCancelar \|\| guardando) return; ` | Decide si ejecuta la rama según ` (!ventaCancelar \|\| guardando) return; `. |
| 410 | ` if (!motivoCancelacion.trim()) { ` | Decide si ejecuta la rama según ` (!motivoCancelacion.trim()) `. |
| 411 | ` setErrorFormulario("Indica el motivo de cancelación."); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 412 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 413 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 416 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 418 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 419 | ` const resultado = await cancelarVentaAdministrativa({ ` | Invoca ` cancelarVentaAdministrativa ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 420 | ` ventaId: Number(ventaCancelar.id), ` | Especifica el valor o tipo de ` ventaId ` mediante ` Number(ventaCancelar.id) `. |
| 421 | ` motivo: motivoCancelacion.trim(), ` | Especifica el valor o tipo de ` motivo ` mediante ` motivoCancelacion.trim() `. |
| 422 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 425 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 426 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 427 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` setVentaCancelar(null); ` | Invoca ` setVentaCancelar ` con los argumentos indicados. |
| 430 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 431 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 432 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 433 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 434 | ` err instanceof Error ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 435 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 436 | ` : "No se pudo cancelar la venta." ` | Continúa la expresión con ` : "No se pudo cancelar la venta." `. |
| 437 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 439 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 440 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 444 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` titulo: "Total de ventas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total de ventas" `. |
| 446 | ` valor: estadisticas.total, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.total `. |
| 447 | ` icono: ShoppingCart, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingCart `. |
| 448 | ` estilo: "bg-blue-50 text-blue-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-blue-50 text-blue-700" `. |
| 449 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 451 | ` titulo: "Pendientes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Pendientes" `. |
| 452 | ` valor: estadisticas.pendientes, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.pendientes `. |
| 453 | ` icono: Clock3, ` | Especifica el valor o tipo de ` icono ` mediante ` Clock3 `. |
| 454 | ` estilo: "bg-amber-50 text-amber-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-amber-50 text-amber-700" `. |
| 455 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` titulo: "Confirmadas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Confirmadas" `. |
| 458 | ` valor: estadisticas.confirmadas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.confirmadas `. |
| 459 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 460 | ` estilo: "bg-emerald-50 text-emerald-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-emerald-50 text-emerald-700" `. |
| 461 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` titulo: "Canceladas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Canceladas" `. |
| 464 | ` valor: estadisticas.canceladas, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.canceladas `. |
| 465 | ` icono: XCircle, ` | Especifica el valor o tipo de ` icono ` mediante ` XCircle `. |
| 466 | ` estilo: "bg-red-50 text-red-700", ` | Especifica el valor o tipo de ` estilo ` mediante ` "bg-red-50 text-red-700" `. |
| 467 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 470 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 471 | ` <div className="space-y-7"> ` | Agrupa elementos en un contenedor. |
| 472 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 474 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 475 | ` <div> ` | Agrupa elementos en un contenedor. |
| 476 | ` <p className="text-sm font-semibold text-emerald-600"> ` | Añade un párrafo. |
| 477 | ` Administración comercial ` | Aporta texto o contenido al elemento abierto. |
| 478 | ` </p> ` | Cierra el elemento ` p `. |
| 479 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 480 | ` Gestión de Ventas ` | Aporta texto o contenido al elemento abierto. |
| 481 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 482 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 483 | ` Registra ventas de ganado y administra sus confirmaciones. ` | Aporta texto o contenido al elemento abierto. |
| 484 | ` </p> ` | Cierra el elemento ` p `. |
| 485 | ` </div> ` | Cierra el elemento ` div `. |
| 487 | ` <div className="flex gap-3"> ` | Agrupa elementos en un contenedor. |
| 488 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 489 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 490 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 491 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 492 | ` className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-5… `. |
| 493 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 494 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 495 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 496 | ` </button> ` | Cierra el elemento ` button `. |
| 497 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 498 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 499 | ` onClick={() => void abrirRegistro()} ` | Define la acción al pulsar mediante ` {() => void abrirRegistro()} `. |
| 500 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white" `. |
| 501 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 503 | ` Nueva venta ` | Aporta texto o contenido al elemento abierto. |
| 504 | ` </button> ` | Cierra el elemento ` button `. |
| 505 | ` </div> ` | Cierra el elemento ` div `. |
| 506 | ` </div> ` | Cierra el elemento ` div `. |
| 507 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 508 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 509 | ` onClick={() => setMostrarVentaReservada(true)} ` | Define la acción al pulsar mediante ` {() => setMostrarVentaReservada(true)} `. |
| 510 | ` className="flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800" `. |
| 511 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 512 | ` <ShoppingCart size={18} /> ` | Renderiza el componente ` ShoppingCart `. |
| 513 | ` Vender desde reserva ` | Aporta texto o contenido al elemento abierto. |
| 514 | ` </button> ` | Cierra el elemento ` button `. |
| 515 | ` {mensaje && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 516 | ` <div ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 517 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 518 | ` className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700" `. |
| 519 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 521 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 522 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 523 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 524 | ` onClick={() => setMensaje("")} ` | Define la acción al pulsar mediante ` {() => setMensaje("")} `. |
| 525 | ` className="ml-auto" ` | Aplica clases de estilo mediante ` "ml-auto" `. |
| 526 | ` aria-label="Cerrar mensaje" ` | Proporciona un nombre accesible mediante ` "Cerrar mensaje" `. |
| 527 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 528 | ` <X size={18} /> ` | Renderiza el componente ` X `. |
| 529 | ` </button> ` | Cierra el elemento ` button `. |
| 530 | ` </div> ` | Cierra el elemento ` div `. |
| 531 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` {error && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 534 | ` <div ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 535 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 536 | ` className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 537 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 538 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 539 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 540 | ` </div> ` | Cierra el elemento ` div `. |
| 541 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` {/* ESTADÍSTICAS */} ` | Comentario que describe ` ESTADÍSTICAS `. |
| 545 | ` <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"> ` | Agrupa elementos en un contenedor. |
| 546 | ` {tarjetas.map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 547 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 549 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 550 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 551 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 552 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 553 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 555 | ` <span className="text-sm text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 556 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 557 | ` </span> ` | Cierra el elemento ` span `. |
| 558 | `` <span className={`rounded-xl p-3 ${tarjeta.estilo}`}> `` | Agrupa contenido dentro de una línea. |
| 559 | ` <Icono size={21} /> ` | Renderiza el componente ` Icono `. |
| 560 | ` </span> ` | Cierra el elemento ` span `. |
| 561 | ` </div> ` | Cierra el elemento ` div `. |
| 562 | ` <p className="mt-4 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 563 | ` {tarjeta.valor} ` | Aporta texto o contenido al elemento abierto. |
| 564 | ` </p> ` | Cierra el elemento ` p `. |
| 565 | ` </div> ` | Cierra el elemento ` div `. |
| 566 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 567 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` </div> ` | Cierra el elemento ` div `. |
| 570 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 571 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 572 | ` Total de ventas confirmadas ` | Aporta texto o contenido al elemento abierto. |
| 573 | ` </p> ` | Cierra el elemento ` p `. |
| 574 | ` <p className="mt-2 text-2xl font-bold text-emerald-700"> ` | Añade un párrafo. |
| 575 | ` Bs {moneda(estadisticas.ingresos)} ` | Invoca ` moneda ` con los argumentos indicados. |
| 576 | ` </p> ` | Cierra el elemento ` p `. |
| 577 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 578 | ` Importe vendido; no representa ganancia neta. ` | Aporta texto o contenido al elemento abierto. |
| 579 | ` </p> ` | Cierra el elemento ` p `. |
| 580 | ` </div> ` | Cierra el elemento ` div `. |
| 582 | ` {/* TABLA */} ` | Comentario que describe ` TABLA `. |
| 584 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 585 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 586 | ` <div> ` | Agrupa elementos en un contenedor. |
| 587 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 588 | ` Ventas registradas ` | Aporta texto o contenido al elemento abierto. |
| 589 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 590 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 591 | ` {ventasFiltradas.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 592 | ` </p> ` | Cierra el elemento ` p `. |
| 593 | ` </div> ` | Cierra el elemento ` div `. |
| 595 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 596 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 597 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 598 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 599 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 600 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 601 | ` <input ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 602 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 603 | ` placeholder="Buscar venta..." ` | Asigna o pasa ` "Buscar venta..." ` al nombre ` placeholder `. |
| 604 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 605 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 606 | ` className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" `. |
| 607 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 608 | ` </div> ` | Cierra el elemento ` div `. |
| 610 | ` <select ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 611 | ` value={filtro} ` | Establece el valor mostrado o seleccionado mediante ` {filtro} `. |
| 612 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 613 | ` setFiltro(e.target.value as FiltroVenta) ` | Invoca ` setFiltro ` con los argumentos indicados. |
| 614 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 615 | ` className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-4 py-2.5 text-sm" `. |
| 616 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 617 | ` <option value="TODAS">Todos los estados</option> ` | Define una opción seleccionable. |
| 618 | ` <option value="PENDIENTE">Pendientes</option> ` | Define una opción seleccionable. |
| 619 | ` <option value="CONFIRMADA">Confirmadas</option> ` | Define una opción seleccionable. |
| 620 | ` <option value="CANCELADA">Canceladas</option> ` | Define una opción seleccionable. |
| 621 | ` </select> ` | Cierra el elemento ` select `. |
| 622 | ` </div> ` | Cierra el elemento ` div `. |
| 623 | ` </div> ` | Cierra el elemento ` div `. |
| 625 | ` {cargando ? ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 626 | ` <div className="flex items-center justify-center gap-3 p-12 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 627 | ` <Loader2 className="animate-spin" /> ` | Renderiza el componente ` Loader2 `. |
| 628 | ` Cargando ventas... ` | Aporta texto o contenido al elemento abierto. |
| 629 | ` </div> ` | Cierra el elemento ` div `. |
| 630 | ` ) : ventasFiltradas.length === 0 ? ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 631 | ` <p className="p-12 text-center text-slate-500"> ` | Añade un párrafo. |
| 632 | ` No se encontraron ventas. ` | Aporta texto o contenido al elemento abierto. |
| 633 | ` </p> ` | Cierra el elemento ` p `. |
| 634 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 636 | ` <table className="w-full min-w-[950px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 637 | ` <thead className="bg-slate-50 text-xs uppercase text-slate-500"> ` | Agrupa las filas de encabezado. |
| 638 | ` <tr> ` | Define una fila de la tabla. |
| 639 | ` <th className="px-5 py-4">N.º venta</th> ` | Define una celda de encabezado. |
| 640 | ` <th className="px-5 py-4">Comprador</th> ` | Define una celda de encabezado. |
| 641 | ` <th className="px-5 py-4">Fecha</th> ` | Define una celda de encabezado. |
| 642 | ` <th className="px-5 py-4">Animales</th> ` | Define una celda de encabezado. |
| 643 | ` <th className="px-5 py-4">Total (Bs)</th> ` | Define una celda de encabezado. |
| 644 | ` <th className="px-5 py-4">Estado</th> ` | Define una celda de encabezado. |
| 645 | ` <th className="px-5 py-4 text-right">Acciones</th> ` | Define una celda de encabezado. |
| 646 | ` </tr> ` | Cierra el elemento ` tr `. |
| 647 | ` </thead> ` | Cierra el elemento ` thead `. |
| 649 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 650 | ` {ventasFiltradas.map((venta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 651 | ` <tr key={venta.id} className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 652 | ` <td className="px-5 py-4 font-semibold"> ` | Define una celda de datos. |
| 653 | ` {venta.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 654 | ` </td> ` | Cierra el elemento ` td `. |
| 655 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 656 | ` {venta.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 657 | ` {venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 658 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 659 | ` {venta.comprador.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 660 | ` </p> ` | Cierra el elemento ` p `. |
| 661 | ` </td> ` | Cierra el elemento ` td `. |
| 662 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 663 | ` {fechaLegible(venta.fecha)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 664 | ` </td> ` | Cierra el elemento ` td `. |
| 665 | ` <td className="px-5 py-4">{venta.totalAnimales}</td> ` | Define una celda de datos. |
| 666 | ` <td className="px-5 py-4 font-semibold"> ` | Define una celda de datos. |
| 667 | ` {moneda(venta.total)} ` | Invoca ` moneda ` con los argumentos indicados. |
| 668 | ` </td> ` | Cierra el elemento ` td `. |
| 669 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 670 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 671 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${estadoEstilo(venta.estado)}`} `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${estadoEstilo(venta.estado)}`} ``. |
| 672 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` {venta.estado} ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 674 | ` </span> ` | Cierra el elemento ` span `. |
| 675 | ` </td> ` | Cierra el elemento ` td `. |
| 676 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 677 | ` <div className="flex justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 678 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 679 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 680 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 681 | ` setDetalleId(Number(venta.id)) ` | Invoca ` setDetalleId ` con los argumentos indicados. |
| 682 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 683 | ` className="rounded-lg bg-blue-50 px-3 py-2 text-blue-700" ` | Aplica clases de estilo mediante ` "rounded-lg bg-blue-50 px-3 py-2 text-blue-700" `. |
| 684 | ` title="Ver detalle" ` | Configura el atributo ` title ` mediante ` "Ver detalle" `. |
| 685 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 686 | ` <Eye size={17} /> ` | Renderiza el componente ` Eye `. |
| 687 | ` </button> ` | Cierra el elemento ` button `. |
| 689 | ` {venta.estado === "PENDIENTE" && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 690 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 691 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 692 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 693 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 694 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 695 | ` setVentaConfirmar(venta); ` | Invoca ` setVentaConfirmar ` con los argumentos indicados. |
| 696 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" ` | Aplica clases de estilo mediante ` "rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" `. |
| 698 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 699 | ` Confirmar ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 700 | ` </button> ` | Cierra el elemento ` button `. |
| 702 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 703 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 704 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 705 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 706 | ` setMotivoCancelacion(""); ` | Invoca ` setMotivoCancelacion ` con los argumentos indicados. |
| 707 | ` setVentaCancelar(venta); ` | Invoca ` setVentaCancelar ` con los argumentos indicados. |
| 708 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 709 | ` className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" ` | Aplica clases de estilo mediante ` "rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" `. |
| 710 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 711 | ` Cancelar ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 712 | ` </button> ` | Cierra el elemento ` button `. |
| 713 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 714 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 715 | ` </div> ` | Cierra el elemento ` div `. |
| 716 | ` </td> ` | Cierra el elemento ` td `. |
| 717 | ` </tr> ` | Cierra el elemento ` tr `. |
| 718 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 720 | ` </table> ` | Cierra el elemento ` table `. |
| 721 | ` </div> ` | Cierra el elemento ` div `. |
| 722 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 723 | ` </section> ` | Cierra el elemento ` section `. |
| 725 | ` {/* DETALLE DE VENTA */} ` | Comentario que describe ` DETALLE DE VENTA `. |
| 727 | ` {detalleId !== null && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 728 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 729 | ` <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 730 | ` <div className="mb-5 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 731 | ` <h2 className="text-xl font-bold">Detalle de venta</h2> ` | Muestra el encabezado de una sección. |
| 732 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 733 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 734 | ` onClick={() => setDetalleId(null)} ` | Define la acción al pulsar mediante ` {() => setDetalleId(null)} `. |
| 735 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 736 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 738 | ` </button> ` | Cierra el elemento ` button `. |
| 739 | ` </div> ` | Cierra el elemento ` div `. |
| 741 | ` {cargandoDetalle ? ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 742 | ` <p>Cargando detalle...</p> ` | Añade un párrafo. |
| 743 | ` ) : !detalle ? ( ` | Aporta texto o contenido al elemento abierto. |
| 744 | ` <p>No se encontró la venta.</p> ` | Añade un párrafo. |
| 745 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 746 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 747 | ` <div className="mb-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 748 | ` <p> ` | Añade un párrafo. |
| 749 | ` <strong>N.º:</strong>{" "} ` | Abre el elemento ` strong `. |
| 750 | ` {detalle.venta.numeroVenta} ` | Aporta texto o contenido al elemento abierto. |
| 751 | ` </p> ` | Cierra el elemento ` p `. |
| 752 | ` <p> ` | Añade un párrafo. |
| 753 | ` <strong>Comprador:</strong>{" "} ` | Abre el elemento ` strong `. |
| 754 | ` {detalle.venta.comprador.nombres}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 755 | ` {detalle.venta.comprador.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 756 | ` </p> ` | Cierra el elemento ` p `. |
| 757 | ` <p> ` | Añade un párrafo. |
| 758 | ` <strong>Estado:</strong> {detalle.venta.estado} ` | Abre el elemento ` strong `. |
| 759 | ` </p> ` | Cierra el elemento ` p `. |
| 760 | ` <p> ` | Añade un párrafo. |
| 761 | ` <strong>Observación:</strong>{" "} ` | Abre el elemento ` strong `. |
| 762 | ` {detalle.venta.observacion \|\| "Sin observación"} ` | Aporta texto o contenido al elemento abierto. |
| 763 | ` </p> ` | Cierra el elemento ` p `. |
| 764 | ` </div> ` | Cierra el elemento ` div `. |
| 766 | ` <div className="overflow-x-auto rounded-xl border border-slate-200"> ` | Agrupa elementos en un contenedor. |
| 767 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 768 | ` <thead className="bg-slate-50"> ` | Agrupa las filas de encabezado. |
| 769 | ` <tr> ` | Define una fila de la tabla. |
| 770 | ` <th className="p-3">Código</th> ` | Define una celda de encabezado. |
| 771 | ` <th className="p-3">Animal</th> ` | Define una celda de encabezado. |
| 772 | ` <th className="p-3">Raza</th> ` | Define una celda de encabezado. |
| 773 | ` <th className="p-3">Precio (Bs)</th> ` | Define una celda de encabezado. |
| 774 | ` <th className="p-3">Estado</th> ` | Define una celda de encabezado. |
| 775 | ` </tr> ` | Cierra el elemento ` tr `. |
| 776 | ` </thead> ` | Cierra el elemento ` thead `. |
| 777 | ` <tbody> ` | Agrupa las filas de datos. |
| 778 | ` {detalle.animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 779 | ` <tr key={animal.id} className="border-t"> ` | Define una fila de la tabla. |
| 780 | ` <td className="p-3">{animal.codigo}</td> ` | Define una celda de datos. |
| 781 | ` <td className="p-3"> ` | Define una celda de datos. |
| 782 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 783 | ` </td> ` | Cierra el elemento ` td `. |
| 784 | ` <td className="p-3">{animal.raza}</td> ` | Define una celda de datos. |
| 785 | ` <td className="p-3"> ` | Define una celda de datos. |
| 786 | ` {moneda(animal.precioVenta)} ` | Invoca ` moneda ` con los argumentos indicados. |
| 787 | ` </td> ` | Cierra el elemento ` td `. |
| 788 | ` <td className="p-3">{animal.estado}</td> ` | Define una celda de datos. |
| 789 | ` </tr> ` | Cierra el elemento ` tr `. |
| 790 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 791 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 792 | ` </table> ` | Cierra el elemento ` table `. |
| 793 | ` </div> ` | Cierra el elemento ` div `. |
| 795 | ` <p className="mt-5 text-right text-xl font-bold"> ` | Añade un párrafo. |
| 796 | ` Total: Bs {moneda(detalle.venta.total)} ` | Especifica el valor o tipo de ` Total ` mediante ` Bs {moneda(detalle.venta.total)} `. |
| 797 | ` </p> ` | Cierra el elemento ` p `. |
| 798 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 799 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 800 | ` </div> ` | Cierra el elemento ` div `. |
| 801 | ` </div> ` | Cierra el elemento ` div `. |
| 802 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 804 | ` {/* NUEVA VENTA */} ` | Comentario que describe ` NUEVA VENTA `. |
| 806 | ` {mostrarRegistro && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 807 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 808 | ` <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 809 | ` <div className="mb-5 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 810 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 811 | ` Registrar venta pendiente ` | Aporta texto o contenido al elemento abierto. |
| 812 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 813 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 814 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 815 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 816 | ` onClick={() => setMostrarRegistro(false)} ` | Define la acción al pulsar mediante ` {() => setMostrarRegistro(false)} `. |
| 817 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 818 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 820 | ` </button> ` | Cierra el elemento ` button `. |
| 821 | ` </div> ` | Cierra el elemento ` div `. |
| 823 | ` {cargandoOpciones ? ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 824 | ` <p className="py-8 text-center"> ` | Añade un párrafo. |
| 825 | ` Cargando compradores y animales... ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` </p> ` | Cierra el elemento ` p `. |
| 827 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 828 | ` <form onSubmit={guardarVenta} className="space-y-5"> ` | Agrupa los controles y el envío del formulario. |
| 829 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 830 | ` Comprador ` | Aporta texto o contenido al elemento abierto. |
| 831 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 832 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 833 | ` value={compradorId} ` | Establece el valor mostrado o seleccionado mediante ` {compradorId} `. |
| 834 | ` onChange={(e) => setCompradorId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setCompradorId(e.target.value)} `. |
| 835 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 836 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` <option value="">Seleccionar comprador</option> ` | Define una opción seleccionable. |
| 838 | ` {compradores.map((comprador) => ( ` | Transforma cada elemento mediante la función indicada. |
| 839 | ` <option ` | Aporta texto o contenido al elemento abierto. |
| 840 | ` key={comprador.id} ` | Identifica el elemento dentro de la lista de React mediante ` {comprador.id} `. |
| 841 | ` value={comprador.id} ` | Establece el valor mostrado o seleccionado mediante ` {comprador.id} `. |
| 842 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 843 | ` {comprador.nombres} {comprador.apellidos} ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 844 | ` </option> ` | Cierra el elemento ` option `. |
| 845 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 846 | ` </select> ` | Cierra el elemento ` select `. |
| 847 | ` </label> ` | Cierra el elemento ` label `. |
| 849 | ` <div> ` | Agrupa elementos en un contenedor. |
| 850 | ` <p className="mb-2 text-sm font-medium"> ` | Añade un párrafo. |
| 851 | ` Seleccionar animales disponibles ` | Aporta texto o contenido al elemento abierto. |
| 852 | ` </p> ` | Cierra el elemento ` p `. |
| 854 | ` <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 855 | ` {animales.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 856 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 857 | ` No hay animales disponibles. ` | Aporta texto o contenido al elemento abierto. |
| 858 | ` </p> ` | Cierra el elemento ` p `. |
| 859 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 860 | ` animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 861 | ` <div ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 862 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 863 | ` className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3" ` | Aplica clases de estilo mediante ` "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3" `. |
| 864 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 865 | ` <label className="flex items-center gap-3 text-sm"> ` | Etiqueta un campo. |
| 866 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 867 | ` type="checkbox" ` | Configura el atributo ` type ` mediante ` "checkbox" `. |
| 868 | ` checked={ ` | Configura el atributo ` checked ` mediante ` { `. |
| 869 | ` seleccionados[animal.id] !== undefined ` | Aporta texto o contenido al elemento abierto. |
| 870 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 871 | ` onChange={() => alternarAnimal(animal)} ` | Define la acción al cambiar el valor mediante ` {() => alternarAnimal(animal)} `. |
| 872 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 873 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 874 | ` <strong>{animal.codigo}</strong> ` | Abre el elemento ` strong `. |
| 875 | ` {" — "} ` | Aporta texto o contenido al elemento abierto. |
| 876 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 877 | ` </span> ` | Cierra el elemento ` span `. |
| 878 | ` </label> ` | Cierra el elemento ` label `. |
| 880 | ` {seleccionados[animal.id] !== undefined && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 881 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 882 | ` <span className="text-xs">Bs</span> ` | Agrupa contenido dentro de una línea. |
| 883 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 884 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 885 | ` min="0" ` | Configura el atributo ` min ` mediante ` "0" `. |
| 886 | ` step="0.01" ` | Configura el atributo ` step ` mediante ` "0.01" `. |
| 887 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 888 | ` value={seleccionados[animal.id]} ` | Establece el valor mostrado o seleccionado mediante ` {seleccionados[animal.id]} `. |
| 889 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 890 | ` setSeleccionados((actual) => ({ ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 891 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 892 | ` [animal.id]: e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 893 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 894 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 895 | ` className="w-32 rounded-lg border border-slate-200 p-2 text-sm" ` | Aplica clases de estilo mediante ` "w-32 rounded-lg border border-slate-200 p-2 text-sm" `. |
| 896 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 897 | ` </div> ` | Cierra el elemento ` div `. |
| 898 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 899 | ` </div> ` | Cierra el elemento ` div `. |
| 900 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 901 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 902 | ` </div> ` | Cierra el elemento ` div `. |
| 903 | ` </div> ` | Cierra el elemento ` div `. |
| 905 | ` <div className="rounded-xl bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 906 | ` <p className="text-sm text-emerald-700"> ` | Añade un párrafo. |
| 907 | ` Animales seleccionados:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 908 | ` {animalesSeleccionados.length} ` | Aporta texto o contenido al elemento abierto. |
| 909 | ` </p> ` | Cierra el elemento ` p `. |
| 910 | ` <p className="mt-2 text-2xl font-bold text-emerald-800"> ` | Añade un párrafo. |
| 911 | ` Total: Bs {moneda(totalEstimado)} ` | Especifica el valor o tipo de ` Total ` mediante ` Bs {moneda(totalEstimado)} `. |
| 912 | ` </p> ` | Cierra el elemento ` p `. |
| 913 | ` </div> ` | Cierra el elemento ` div `. |
| 915 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 916 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 917 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 918 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 919 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 920 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 921 | ` setObservacion(e.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 922 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 923 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 924 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` </label> ` | Cierra el elemento ` label `. |
| 927 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800"> ` | Añade un párrafo. |
| 928 | ` Esta operación registra una venta PENDIENTE. ` | Aporta texto o contenido al elemento abierto. |
| 929 | ` El ganado seguirá disponible hasta que se confirme ` | Aporta texto o contenido al elemento abierto. |
| 930 | ` la venta. La confirmación comprobará nuevamente ` | Aporta texto o contenido al elemento abierto. |
| 931 | ` su disponibilidad. ` | Aporta texto o contenido al elemento abierto. |
| 932 | ` </p> ` | Cierra el elemento ` p `. |
| 934 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 935 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 936 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 937 | ` </p> ` | Cierra el elemento ` p `. |
| 938 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 940 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 941 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 942 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 943 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 944 | ` onClick={() => setMostrarRegistro(false)} ` | Define la acción al pulsar mediante ` {() => setMostrarRegistro(false)} `. |
| 945 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 946 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 947 | ` Volver ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 948 | ` </button> ` | Cierra el elemento ` button `. |
| 949 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 950 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 951 | ` disabled={guardando \|\| cargandoOpciones} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| cargandoOpciones} `. |
| 952 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 953 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 954 | ` {guardando ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 955 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 956 | ` : "Registrar venta"} ` | Continúa la expresión con ` : "Registrar venta"} `. |
| 957 | ` </button> ` | Cierra el elemento ` button `. |
| 958 | ` </div> ` | Cierra el elemento ` div `. |
| 959 | ` </form> ` | Cierra el elemento ` form `. |
| 960 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 961 | ` </div> ` | Cierra el elemento ` div `. |
| 962 | ` </div> ` | Cierra el elemento ` div `. |
| 963 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 965 | ` {/* CONFIRMAR VENTA */} ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 967 | ` {ventaConfirmar && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 968 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 969 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 970 | ` <div className="mb-4 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 971 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 972 | ` Confirmar venta ` | Aporta texto o contenido al elemento abierto. |
| 973 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 974 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 975 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 976 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 977 | ` onClick={() => setVentaConfirmar(null)} ` | Define la acción al pulsar mediante ` {() => setVentaConfirmar(null)} `. |
| 978 | ` aria-label="Cerrar confirmación" ` | Proporciona un nombre accesible mediante ` "Cerrar confirmación" `. |
| 979 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 980 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 981 | ` </button> ` | Cierra el elemento ` button `. |
| 982 | ` </div> ` | Cierra el elemento ` div `. |
| 984 | ` <p className="mb-4 text-sm text-slate-600"> ` | Añade un párrafo. |
| 985 | ` Vas a confirmar la venta{" "} ` | Aporta texto o contenido al elemento abierto. |
| 986 | ` <strong>{ventaConfirmar.numeroVenta}</strong> por{" "} ` | Abre el elemento ` strong `. |
| 987 | ` <strong>Bs {moneda(ventaConfirmar.total)}</strong>. ` | Abre el elemento ` strong `. |
| 988 | ` </p> ` | Cierra el elemento ` p `. |
| 990 | ` <p className="mb-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"> ` | Añade un párrafo. |
| 991 | ` Esta operación marcará los animales como VENDIDO, ` | Aporta texto o contenido al elemento abierto. |
| 992 | ` los retirará de sus lotes y los quitará del catálogo. ` | Aporta texto o contenido al elemento abierto. |
| 993 | ` </p> ` | Cierra el elemento ` p `. |
| 995 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 996 | ` <p role="alert" className="mb-4 text-sm text-red-600"> ` | Añade un párrafo. |
| 997 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 998 | ` </p> ` | Cierra el elemento ` p `. |
| 999 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1001 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 1002 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1003 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1004 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1005 | ` onClick={() => setVentaConfirmar(null)} ` | Define la acción al pulsar mediante ` {() => setVentaConfirmar(null)} `. |
| 1006 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1007 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1008 | ` Volver ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1009 | ` </button> ` | Cierra el elemento ` button `. |
| 1010 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1011 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1012 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1013 | ` onClick={() => void confirmarVenta()} ` | Define la acción al pulsar mediante ` {() => void confirmarVenta()} `. |
| 1014 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1015 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1016 | ` {guardando ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1017 | ` ? "Confirmando..." ` | Continúa la expresión con ` ? "Confirmando..." `. |
| 1018 | ` : "Confirmar venta"} ` | Continúa la expresión con ` : "Confirmar venta"} `. |
| 1019 | ` </button> ` | Cierra el elemento ` button `. |
| 1020 | ` </div> ` | Cierra el elemento ` div `. |
| 1021 | ` </div> ` | Cierra el elemento ` div `. |
| 1022 | ` </div> ` | Cierra el elemento ` div `. |
| 1023 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1025 | ` {/* CANCELAR VENTA */} ` | Comentario que describe ` CANCELAR VENTA `. |
| 1027 | ` {ventaCancelar && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1028 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 1029 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 1030 | ` <div className="mb-4 flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 1031 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 1032 | ` Cancelar venta ` | Aporta texto o contenido al elemento abierto. |
| 1033 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1034 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1035 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1036 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1037 | ` onClick={() => setVentaCancelar(null)} ` | Define la acción al pulsar mediante ` {() => setVentaCancelar(null)} `. |
| 1038 | ` aria-label="Cerrar cancelación" ` | Proporciona un nombre accesible mediante ` "Cerrar cancelación" `. |
| 1039 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1040 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 1041 | ` </button> ` | Cierra el elemento ` button `. |
| 1042 | ` </div> ` | Cierra el elemento ` div `. |
| 1044 | ` <p className="mb-4 text-sm text-slate-600"> ` | Añade un párrafo. |
| 1045 | ` Venta: <strong>{ventaCancelar.numeroVenta}</strong> ` | Especifica el valor o tipo de ` Venta ` mediante ` <strong>{ventaCancelar.numeroVenta}</strong> `. |
| 1046 | ` </p> ` | Cierra el elemento ` p `. |
| 1048 | ` <form onSubmit={cancelarVenta} className="space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 1049 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 1050 | ` Motivo de cancelación ` | Aporta texto o contenido al elemento abierto. |
| 1051 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1052 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1053 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 1054 | ` value={motivoCancelacion} ` | Establece el valor mostrado o seleccionado mediante ` {motivoCancelacion} `. |
| 1055 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1056 | ` setMotivoCancelacion(e.target.value) ` | Invoca ` setMotivoCancelacion ` con los argumentos indicados. |
| 1057 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1058 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 1059 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1060 | ` </label> ` | Cierra el elemento ` label `. |
| 1062 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1063 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 1064 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1065 | ` </p> ` | Cierra el elemento ` p `. |
| 1066 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1068 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 1069 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1070 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1071 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1072 | ` onClick={() => setVentaCancelar(null)} ` | Define la acción al pulsar mediante ` {() => setVentaCancelar(null)} `. |
| 1073 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 1074 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1075 | ` Volver ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1076 | ` </button> ` | Cierra el elemento ` button `. |
| 1077 | ` <button ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1078 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1079 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1080 | ` className="rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 1081 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1082 | ` {guardando ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1083 | ` ? "Cancelando..." ` | Continúa la expresión con ` ? "Cancelando..." `. |
| 1084 | ` : "Confirmar cancelación"} ` | Continúa la expresión con ` : "Confirmar cancelación"} `. |
| 1085 | ` </button> ` | Cierra el elemento ` button `. |
| 1086 | ` </div> ` | Cierra el elemento ` div `. |
| 1087 | ` </form> ` | Cierra el elemento ` form `. |
| 1088 | ` </div> ` | Cierra el elemento ` div `. |
| 1089 | ` </div> ` | Cierra el elemento ` div `. |
| 1090 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1091 | ` {/* FORMULARIO DE VENTA DESDE RESERVA */} ` | Comentario que describe ` FORMULARIO DE VENTA DESDE RESERVA `. |
| 1092 | ` {mostrarVentaReservada && ( ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1093 | ` <VentaReservadaModal ` | Completa la declaración o expresión en ` cancelarVenta ` con el fragmento indicado. |
| 1094 | ` onClose={() => setMostrarVentaReservada(false)} ` | Asigna o pasa ` {() => setMostrarVentaReservada(false)} ` al nombre ` onClose `. |
| 1095 | ` onSuccess={(mensaje) => { ` | Asigna o pasa ` {(mensaje) => { ` al nombre ` onSuccess `. |
| 1096 | ` setMostrarVentaReservada(false); ` | Invoca ` setMostrarVentaReservada ` con los argumentos indicados. |
| 1097 | ` setMensaje(mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1098 | ` setRecarga((anterior) => anterior + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 1099 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1100 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1101 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1103 | ` </div> ` | Cierra el elemento ` div `. |
| 1104 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
