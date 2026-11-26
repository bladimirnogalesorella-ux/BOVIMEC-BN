# frontend/src/components/dashboard/ResumenFinancieroDashboard.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/dashboard/ResumenFinancieroDashboard.tsx)

309 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ShoppingBag, ` | Incluye ` ShoppingBag ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 17 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 18 | ` obtenerReporteGastosMensual, ` | Incluye ` obtenerReporteGastosMensual ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` type ResumenGastosMensual, ` | Declara un tipo con el nombre ` ResumenGastosMensual `. |
| 20 | ` } from "../../services/reportesGastosService"; ` | Completa la declaración o expresión en ` ResumenGastosMensual ` con el fragmento indicado. |
| 22 | ` // ========================================== ` | Comentario o separador visual del código. |
| 23 | ` // PERIODO ACTUAL EN BOLIVIA ` | Comentario que describe ` PERIODO ACTUAL EN BOLIVIA `. |
| 24 | ` // ========================================== ` | Comentario o separador visual del código. |
| 26 | ` function obtenerPeriodoBolivia() { ` | Declara una función con el nombre ` obtenerPeriodoBolivia `. |
| 27 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 28 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 29 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 30 | ` month: "numeric", ` | Especifica el valor o tipo de ` month ` mediante ` "numeric" `. |
| 31 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 33 | ` const obtener = (tipo: string) => ` | Declara ` obtener ` y le asigna ` (tipo: string) => `. |
| 34 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 35 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` obtenerPeriodoBolivia ` con el fragmento indicado. |
| 36 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` obtenerPeriodoBolivia ` con el fragmento indicado. |
| 38 | ` return { ` | Devuelve ` { ` al llamador. |
| 39 | ` anio: Number(obtener("year")), ` | Especifica el valor o tipo de ` anio ` mediante ` Number(obtener("year")) `. |
| 40 | ` mes: Number(obtener("month")), ` | Especifica el valor o tipo de ` mes ` mediante ` Number(obtener("month")) `. |
| 41 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` // ========================================== ` | Comentario o separador visual del código. |
| 45 | ` // FORMATO DE IMPORTES ` | Comentario que describe ` FORMATO DE IMPORTES `. |
| 46 | ` // ========================================== ` | Comentario o separador visual del código. |
| 48 | ` function mostrarDinero(valor: string): string { ` | Declara una función con el nombre ` mostrarDinero `. |
| 49 | ` const partes = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec( ` | Invoca ` . ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 50 | ` valor ` | Completa la declaración o expresión en ` mostrarDinero ` con el fragmento indicado. |
| 51 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` if (!partes) return "Bs —"; ` | Decide si ejecuta la rama según ` (!partes) return "Bs —"; `. |
| 55 | ` const signo = partes[1]; ` | Declara ` signo ` y le asigna ` partes[1] `. |
| 57 | ` const entero = partes[2].replace( ` | Invoca ` .replace ` con los argumentos indicados y guarda el resultado en ` entero `. |
| 58 | ` /\B(?=(\d{3})+(?!\d))/g, ` | Invoca ` B ` con los argumentos indicados. |
| 59 | ` "." ` | Completa la declaración o expresión en ` mostrarDinero ` con el fragmento indicado. |
| 60 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` const decimales = ( ` | Declara ` decimales ` y le asigna ` ( `. |
| 63 | ` partes[3] ?? "" ` | Completa la declaración o expresión en ` mostrarDinero ` con el fragmento indicado. |
| 64 | ` ).padEnd(2, "0"); ` | Invoca ` .padEnd ` con los argumentos indicados. |
| 66 | `` return `Bs ${signo}${entero},${decimales}`; `` | Devuelve `` `Bs ${signo}${entero},${decimales}` `` al llamador. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` const nombresMeses = [ ` | Declara ` nombresMeses ` y le asigna ` [ `. |
| 70 | ` "Enero", ` | Incluye ` "Enero" ` en la lista de elementos, argumentos o campos actual. |
| 71 | ` "Febrero", ` | Incluye ` "Febrero" ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` "Marzo", ` | Incluye ` "Marzo" ` en la lista de elementos, argumentos o campos actual. |
| 73 | ` "Abril", ` | Incluye ` "Abril" ` en la lista de elementos, argumentos o campos actual. |
| 74 | ` "Mayo", ` | Incluye ` "Mayo" ` en la lista de elementos, argumentos o campos actual. |
| 75 | ` "Junio", ` | Incluye ` "Junio" ` en la lista de elementos, argumentos o campos actual. |
| 76 | ` "Julio", ` | Incluye ` "Julio" ` en la lista de elementos, argumentos o campos actual. |
| 77 | ` "Agosto", ` | Incluye ` "Agosto" ` en la lista de elementos, argumentos o campos actual. |
| 78 | ` "Septiembre", ` | Incluye ` "Septiembre" ` en la lista de elementos, argumentos o campos actual. |
| 79 | ` "Octubre", ` | Incluye ` "Octubre" ` en la lista de elementos, argumentos o campos actual. |
| 80 | ` "Noviembre", ` | Incluye ` "Noviembre" ` en la lista de elementos, argumentos o campos actual. |
| 81 | ` "Diciembre", ` | Incluye ` "Diciembre" ` en la lista de elementos, argumentos o campos actual. |
| 82 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` // ========================================== ` | Comentario o separador visual del código. |
| 85 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 86 | ` // ========================================== ` | Comentario o separador visual del código. |
| 88 | ` export default function ResumenFinancieroDashboard() { ` | Declara una función con el nombre ` ResumenFinancieroDashboard `. |
| 89 | ` const [reporte, setReporte] = ` | Declara ` [reporte, setReporte] ` con el tipo o valor que sigue. |
| 90 | ` useState<ResumenGastosMensual \| null>(null); ` | Completa la declaración o expresión en ` ResumenFinancieroDashboard ` con el fragmento indicado. |
| 92 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 93 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 94 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 96 | ` const [periodo] = useState(obtenerPeriodoBolivia); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [periodo] `. |
| 98 | `` const nombrePeriodo = `${ `` | Declara ` nombrePeriodo ` y le asigna `` `${ ``. |
| 99 | ` nombresMeses[periodo.mes - 1] ` | Completa la declaración o expresión en ` ResumenFinancieroDashboard ` con el fragmento indicado. |
| 100 | `` } ${periodo.anio}`; `` | Completa la declaración o expresión en ` ResumenFinancieroDashboard ` con el fragmento indicado. |
| 102 | ` // ======================================== ` | Comentario o separador visual del código. |
| 103 | ` // CARGAR REPORTE DESDE GRAPHQL ` | Comentario que describe ` CARGAR REPORTE DESDE GRAPHQL `. |
| 104 | ` // ======================================== ` | Comentario o separador visual del código. |
| 106 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 107 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 109 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 110 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 111 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 112 | ` setReporte(null); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 114 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 115 | ` const datos = ` | Declara ` datos ` con el tipo o valor que sigue. |
| 116 | ` await obtenerReporteGastosMensual( ` | Invoca ` obtenerReporteGastosMensual ` con los argumentos indicados. |
| 117 | ` periodo.anio, ` | Incluye ` periodo.anio ` en la lista de elementos, argumentos o campos actual. |
| 118 | ` periodo.mes, ` | Incluye ` periodo.mes ` en la lista de elementos, argumentos o campos actual. |
| 119 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 120 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 123 | ` setReporte(datos); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 126 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 127 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 128 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 129 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 130 | ` : "No se pudo consultar el reporte." ` | Continúa la expresión con ` : "No se pudo consultar el reporte." `. |
| 131 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 134 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 135 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 136 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 142 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 143 | ` }, [periodo.anio, periodo.mes, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 145 | ` // ======================================== ` | Comentario o separador visual del código. |
| 146 | ` // TARJETAS FINANCIERAS ` | Comentario que describe ` TARJETAS FINANCIERAS `. |
| 147 | ` // ======================================== ` | Comentario o separador visual del código. |
| 149 | ` const tarjetas = reporte ` | Declara ` tarjetas ` y le asigna ` reporte `. |
| 150 | ` ? [ ` | Continúa la expresión con ` ? [ `. |
| 151 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` titulo: "Gastos operativos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos operativos" `. |
| 153 | ` valor: reporte.montoTotal, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoTotal `. |
| 154 | ` descripcion: ` | Especifica el valor o tipo de ` descripcion ` con el contenido que sigue. |
| 155 | ` "Gastos registrados durante el mes.", ` | Incluye ` "Gastos registrados durante el mes." ` en la lista de elementos, argumentos o campos actual. |
| 156 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 157 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` titulo: "Costos asignados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Costos asignados" `. |
| 160 | ` valor: reporte.montoAsignado, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoAsignado `. |
| 161 | ` descripcion: ` | Especifica el valor o tipo de ` descripcion ` con el contenido que sigue. |
| 162 | ` "Distribuidos entre animales y lotes.", ` | Incluye ` "Distribuidos entre animales y lotes." ` en la lista de elementos, argumentos o campos actual. |
| 163 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 164 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` titulo: "Sin asignar", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Sin asignar" `. |
| 167 | ` valor: reporte.montoSinAsignar, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoSinAsignar `. |
| 168 | ` descripcion: ` | Especifica el valor o tipo de ` descripcion ` con el contenido que sigue. |
| 169 | ` "Gastos pendientes de atribución.", ` | Incluye ` "Gastos pendientes de atribución." ` en la lista de elementos, argumentos o campos actual. |
| 170 | ` icono: BarChart3, ` | Especifica el valor o tipo de ` icono ` mediante ` BarChart3 `. |
| 171 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` : []; ` | Continúa la expresión con ` : []; `. |
| 175 | ` // ======================================== ` | Comentario o separador visual del código. |
| 176 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 177 | ` // ======================================== ` | Comentario o separador visual del código. |
| 179 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 180 | ` <section className="space-y-5"> ` | Abre el elemento ` section `. |
| 181 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 183 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 184 | ` <div> ` | Agrupa elementos en un contenedor. |
| 185 | ` <p className="text-sm font-semibold text-amber-700"> ` | Añade un párrafo. |
| 186 | ` Control económico ` | Aporta texto o contenido al elemento abierto. |
| 187 | ` </p> ` | Cierra el elemento ` p `. |
| 189 | ` <h2 className="mt-1 text-2xl font-black text-slate-950"> ` | Muestra el encabezado de una sección. |
| 190 | ` Finanzas de mi finca ` | Aporta texto o contenido al elemento abierto. |
| 191 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 193 | ` <p className="mt-2 flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 194 | ` <CalendarDays size={16} /> ` | Renderiza el componente ` CalendarDays `. |
| 195 | ` {nombrePeriodo} ` | Aporta texto o contenido al elemento abierto. |
| 196 | ` </p> ` | Cierra el elemento ` p `. |
| 197 | ` </div> ` | Cierra el elemento ` div `. |
| 199 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 200 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 201 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 202 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 203 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 205 | ` className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:op… `. |
| 206 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 208 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 209 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 210 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 211 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 214 | ` Actualizar ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 215 | ` </button> ` | Cierra el elemento ` button `. |
| 216 | ` </div> ` | Cierra el elemento ` div `. |
| 218 | ` {/* ESTADO DE CARGA */} ` | Comentario que describe ` ESTADO DE CARGA `. |
| 220 | ` {cargando && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 221 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 222 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 223 | ` className="flex min-h-36 items-center justify-center gap-3 rounded-3xl bg-white text-slate-500" ` | Aplica clases de estilo mediante ` "flex min-h-36 items-center justify-center gap-3 rounded-3xl bg-white text-slate-500" `. |
| 224 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` <LoaderCircle ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 226 | ` size={24} ` | Asigna o pasa ` {24} ` al nombre ` size `. |
| 227 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 228 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` Consultando datos económicos... ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 231 | ` </div> ` | Cierra el elemento ` div `. |
| 232 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` {/* ERROR */} ` | Comentario que describe ` ERROR `. |
| 236 | ` {!cargando && error && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 237 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 238 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 239 | ` className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700" `. |
| 240 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` <AlertCircle ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 242 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 243 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 244 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` <div> ` | Agrupa elementos en un contenedor. |
| 247 | ` <p className="font-bold"> ` | Añade un párrafo. |
| 248 | ` No se pudo cargar el resumen financiero ` | Aporta texto o contenido al elemento abierto. |
| 249 | ` </p> ` | Cierra el elemento ` p `. |
| 251 | ` <p className="mt-2">{error}</p> ` | Añade un párrafo. |
| 252 | ` </div> ` | Cierra el elemento ` div `. |
| 253 | ` </div> ` | Cierra el elemento ` div `. |
| 254 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` {/* TARJETAS CON IMPORTES REALES */} ` | Comentario que describe ` TARJETAS CON IMPORTES REALES `. |
| 258 | ` {!cargando && reporte && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 259 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 261 | ` {tarjetas.map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 262 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 264 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 265 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 266 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 267 | ` className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 268 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 270 | ` <p className="text-sm font-semibold text-slate-500"> ` | Añade un párrafo. |
| 271 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 272 | ` </p> ` | Cierra el elemento ` p `. |
| 274 | ` <span className="rounded-2xl bg-yellow-100 p-3"> ` | Agrupa contenido dentro de una línea. |
| 275 | ` <Icono ` | Aporta texto o contenido al elemento abierto. |
| 276 | ` size={22} ` | Configura el atributo ` size ` mediante ` {22} `. |
| 277 | ` className="text-slate-900" ` | Aplica clases de estilo mediante ` "text-slate-900" `. |
| 278 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` </span> ` | Cierra el elemento ` span `. |
| 280 | ` </div> ` | Cierra el elemento ` div `. |
| 282 | ` <p className="mt-5 break-words text-2xl font-black text-slate-950 sm:text-3xl"> ` | Añade un párrafo. |
| 283 | ` {mostrarDinero(tarjeta.valor)} ` | Invoca ` mostrarDinero ` con los argumentos indicados. |
| 284 | ` </p> ` | Cierra el elemento ` p `. |
| 286 | ` <p className="mt-2 text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 287 | ` {tarjeta.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 288 | ` </p> ` | Cierra el elemento ` p `. |
| 289 | ` </div> ` | Cierra el elemento ` div `. |
| 290 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` </div> ` | Cierra el elemento ` div `. |
| 294 | ` {/* CANTIDAD DE GASTOS */} ` | Comentario que describe ` CANTIDAD DE GASTOS `. |
| 296 | ` <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-yellow-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 297 | ` <div> ` | Agrupa elementos en un contenedor. |
| 298 | ` <p className="text-sm font-semibold text-slate-600"> ` | Añade un párrafo. |
| 299 | ` Gastos registrados este mes ` | Aporta texto o contenido al elemento abierto. |
| 300 | ` </p> ` | Cierra el elemento ` p `. |
| 302 | ` <p className="mt-2 text-2xl font-black text-slate-950"> ` | Añade un párrafo. |
| 303 | ` {reporte.cantidadGastos} ` | Aporta texto o contenido al elemento abierto. |
| 304 | ` </p> ` | Cierra el elemento ` p `. |
| 305 | ` </div> ` | Cierra el elemento ` div `. |
| 307 | ` <Link ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 308 | ` to="/finanzas/reportes/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/reportes/gastos" `. |
| 309 | ` className="inline-flex items-center gap-2 font-bold text-amber-800 hover:text-amber-900" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 font-bold text-amber-800 hover:text-amber-900" `. |
| 310 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` Ver reporte completo ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 312 | ` <ArrowRight size={18} /> ` | Renderiza el componente ` ArrowRight `. |
| 313 | ` </Link> ` | Cierra el elemento ` Link `. |
| 314 | ` </div> ` | Cierra el elemento ` div `. |
| 315 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` {/* ACCESOS DIRECTOS */} ` | Comentario que describe ` ACCESOS DIRECTOS `. |
| 320 | ` <div className="grid gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 321 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 322 | ` to="/finanzas/compras" ` | Indica la ruta de destino mediante ` "/finanzas/compras" `. |
| 323 | ` className="flex items-center justify-between gap-3 rounded-2xl bg-[#DDE7FF] p-5 font-bold text-slate-950 transition hover:bg-yellow-300" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-2xl bg-[#DDE7FF] p-5 font-bold text-slate-950 transition hover:bg-yellow-300" `. |
| 324 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 326 | ` <ShoppingBag size={21} /> ` | Renderiza el componente ` ShoppingBag `. |
| 327 | ` Compras ` | Aporta texto o contenido al elemento abierto. |
| 328 | ` </span> ` | Cierra el elemento ` span `. |
| 330 | ` <ArrowRight size={18} /> ` | Renderiza el componente ` ArrowRight `. |
| 331 | ` </Link> ` | Cierra el elemento ` Link `. |
| 333 | ` <Link ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 334 | ` to="/finanzas/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/gastos" `. |
| 335 | ` className="flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50" `. |
| 336 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 338 | ` <Wallet size={21} /> ` | Renderiza el componente ` Wallet `. |
| 339 | ` Gastos ` | Aporta texto o contenido al elemento abierto. |
| 340 | ` </span> ` | Cierra el elemento ` span `. |
| 342 | ` <ArrowRight size={18} /> ` | Renderiza el componente ` ArrowRight `. |
| 343 | ` </Link> ` | Cierra el elemento ` Link `. |
| 345 | ` <Link ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 346 | ` to="/finanzas/reportes/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/reportes/gastos" `. |
| 347 | ` className="flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50" `. |
| 348 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 350 | ` <BarChart3 size={21} /> ` | Renderiza el componente ` BarChart3 `. |
| 351 | ` Reportes ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </span> ` | Cierra el elemento ` span `. |
| 354 | ` <ArrowRight size={18} /> ` | Renderiza el componente ` ArrowRight `. |
| 355 | ` </Link> ` | Cierra el elemento ` Link `. |
| 356 | ` </div> ` | Cierra el elemento ` div `. |
| 358 | ` {/* ACLARACIÓN FINANCIERA */} ` | Comentario que describe ` ACLARACIÓN FINANCIERA `. |
| 360 | ` <div className="rounded-2xl bg-slate-900 p-5 text-sm leading-6 text-slate-200"> ` | Agrupa elementos en un contenedor. |
| 361 | ` Este resumen incluye únicamente gastos operativos ` | Aporta texto o contenido al elemento abierto. |
| 362 | ` registrados. Todavía no representa el balance ` | Aporta texto o contenido al elemento abierto. |
| 363 | ` general ni la ganancia de la finca. ` | Aporta texto o contenido al elemento abierto. |
| 365 | ` Las compras de ganado, los ingresos por ventas ` | Aporta texto o contenido al elemento abierto. |
| 366 | ` y los costos de transporte se integrarán en ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` los reportes correspondientes, evitando ` | Aporta texto o contenido al elemento abierto. |
| 368 | ` contabilizar el mismo importe dos veces. ` | Aporta texto o contenido al elemento abierto. |
| 369 | ` </div> ` | Cierra el elemento ` div `. |
| 370 | ` </section> ` | Cierra el elemento ` section `. |
| 371 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` } ` | Abre o cierra los delimitadores de la estructura. |
