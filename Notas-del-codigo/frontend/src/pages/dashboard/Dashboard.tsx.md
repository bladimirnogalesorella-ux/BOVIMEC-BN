# frontend/src/pages/dashboard/Dashboard.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/dashboard/Dashboard.tsx)

578 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Layers, ` | Incluye ` Layers ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` ShoppingBag, ` | Incluye ` ShoppingBag ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` type LucideIcon, ` | Declara un tipo con el nombre ` LucideIcon `. |
| 20 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` LucideIcon ` con el fragmento indicado. |
| 22 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 23 | ` obtenerEstadisticasDashboard, ` | Incluye ` obtenerEstadisticasDashboard ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` type EstadisticasDashboard, ` | Declara un tipo con el nombre ` EstadisticasDashboard `. |
| 25 | ` } from "../../services/dashboardService"; ` | Completa la declaración o expresión en ` EstadisticasDashboard ` con el fragmento indicado. |
| 27 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 28 | ` obtenerLotesAdministrativos, ` | Incluye ` obtenerLotesAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 30 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` LoteAdministrativo ` con el fragmento indicado. |
| 32 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 33 | ` obtenerReporteGastosMensual, ` | Incluye ` obtenerReporteGastosMensual ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` type ResumenGastosMensual, ` | Declara un tipo con el nombre ` ResumenGastosMensual `. |
| 35 | ` } from "../../services/reportesGastosService"; ` | Completa la declaración o expresión en ` ResumenGastosMensual ` con el fragmento indicado. |
| 37 | ` // ========================================== ` | Comentario o separador visual del código. |
| 38 | ` // CONFIGURACIÓN ` | Comentario que describe ` CONFIGURACIÓN `. |
| 39 | ` // ========================================== ` | Comentario o separador visual del código. |
| 41 | ` const indicadores = [ ` | Declara ` indicadores ` y le asigna ` [ `. |
| 42 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` titulo: "Ganado registrado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ganado registrado" `. |
| 44 | ` campo: "ganadoRegistrado", ` | Especifica el valor o tipo de ` campo ` mediante ` "ganadoRegistrado" `. |
| 45 | ` icono: Beef, ` | Especifica el valor o tipo de ` icono ` mediante ` Beef `. |
| 46 | ` ruta: "/ganado", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/ganado" `. |
| 47 | ` descripcion: "Animales en el sistema", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Animales en el sistema" `. |
| 48 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` titulo: "Lotes registrados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Lotes registrados" `. |
| 51 | ` campo: "lotesRegistrados", ` | Especifica el valor o tipo de ` campo ` mediante ` "lotesRegistrados" `. |
| 52 | ` icono: Layers, ` | Especifica el valor o tipo de ` icono ` mediante ` Layers `. |
| 53 | ` ruta: "/lotes", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/lotes" `. |
| 54 | ` descripcion: "Grupos de ganado", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Grupos de ganado" `. |
| 55 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` titulo: "Solicitudes pendientes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Solicitudes pendientes" `. |
| 58 | ` campo: "solicitudesPendientes", ` | Especifica el valor o tipo de ` campo ` mediante ` "solicitudesPendientes" `. |
| 59 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 60 | ` ruta: "/solicitudes", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/solicitudes" `. |
| 61 | ` descripcion: "Por revisar", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Por revisar" `. |
| 62 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` titulo: "Ventas realizadas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ventas realizadas" `. |
| 65 | ` campo: "ventasRealizadas", ` | Especifica el valor o tipo de ` campo ` mediante ` "ventasRealizadas" `. |
| 66 | ` icono: ShoppingCart, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingCart `. |
| 67 | ` ruta: "/ventas", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/ventas" `. |
| 68 | ` descripcion: "Operaciones registradas", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Operaciones registradas" `. |
| 69 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` ] as const; ` | Completa la declaración o expresión en ` ResumenGastosMensual ` con el fragmento indicado. |
| 72 | ` type AccesoRapido = { ` | Declara un tipo con el nombre ` AccesoRapido `. |
| 73 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 74 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 75 | ` ruta: string; ` | Especifica el valor o tipo de ` ruta ` mediante ` string `. |
| 76 | ` icono: LucideIcon; ` | Especifica el valor o tipo de ` icono ` mediante ` LucideIcon `. |
| 77 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 79 | ` const accesos: AccesoRapido[] = [ ` | Declara ` accesos ` y le asigna ` [ `. |
| 80 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` titulo: "Gestionar ganado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gestionar ganado" `. |
| 82 | ` descripcion: "Consultar y registrar animales", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Consultar y registrar animales" `. |
| 83 | ` ruta: "/ganado", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/ganado" `. |
| 84 | ` icono: Beef, ` | Especifica el valor o tipo de ` icono ` mediante ` Beef `. |
| 85 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` titulo: "Compras de ganado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Compras de ganado" `. |
| 88 | ` descripcion: "Registrar adquisiciones", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Registrar adquisiciones" `. |
| 89 | ` ruta: "/finanzas/compras", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/finanzas/compras" `. |
| 90 | ` icono: ShoppingBag, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingBag `. |
| 91 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` titulo: "Gastos operativos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos operativos" `. |
| 94 | ` descripcion: "Registrar costos de la finca", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Registrar costos de la finca" `. |
| 95 | ` ruta: "/finanzas/gastos", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/finanzas/gastos" `. |
| 96 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 97 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` function periodoBolivia() { ` | Declara una función con el nombre ` periodoBolivia `. |
| 101 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 102 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 103 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 104 | ` month: "numeric", ` | Especifica el valor o tipo de ` month ` mediante ` "numeric" `. |
| 105 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 107 | ` const buscar = (tipo: string) => ` | Declara ` buscar ` y le asigna ` (tipo: string) => `. |
| 108 | ` partes.find((parte) => parte.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 110 | ` return { ` | Devuelve ` { ` al llamador. |
| 111 | ` anio: Number(buscar("year")), ` | Especifica el valor o tipo de ` anio ` mediante ` Number(buscar("year")) `. |
| 112 | ` mes: Number(buscar("month")), ` | Especifica el valor o tipo de ` mes ` mediante ` Number(buscar("month")) `. |
| 113 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` function fechaBonita(): string { ` | Declara una función con el nombre ` fechaBonita `. |
| 117 | ` return new Intl.DateTimeFormat("es-BO", { ` | Devuelve ` new Intl.DateTimeFormat("es-BO", { ` al llamador. |
| 118 | ` weekday: "long", ` | Especifica el valor o tipo de ` weekday ` mediante ` "long" `. |
| 119 | ` day: "numeric", ` | Especifica el valor o tipo de ` day ` mediante ` "numeric" `. |
| 120 | ` month: "long", ` | Especifica el valor o tipo de ` month ` mediante ` "long" `. |
| 121 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 122 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 123 | ` }).format(new Date()); ` | Invoca ` .format ` con los argumentos indicados. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` function moneda(valor: string): string { ` | Declara una función con el nombre ` moneda `. |
| 127 | ` const partes = ` | Declara ` partes ` con el tipo o valor que sigue. |
| 128 | ` /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(valor.trim()); ` | Invoca ` . ` con los argumentos indicados. |
| 130 | ` if (!partes) return "Bs —"; ` | Decide si ejecuta la rama según ` (!partes) return "Bs —"; `. |
| 132 | ` const entero = partes[2].replace( ` | Invoca ` .replace ` con los argumentos indicados y guarda el resultado en ` entero `. |
| 133 | ` /\B(?=(\d{3})+(?!\d))/g, ` | Invoca ` B ` con los argumentos indicados. |
| 134 | ` "." ` | Completa la declaración o expresión en ` moneda ` con el fragmento indicado. |
| 135 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` const decimales = (partes[3] ?? "").padEnd(2, "0"); ` | Invoca ` .padEnd ` con los argumentos indicados y guarda el resultado en ` decimales `. |
| 139 | `` return `Bs ${partes[1]}${entero},${decimales}`; `` | Devuelve `` `Bs ${partes[1]}${entero},${decimales}` `` al llamador. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` function cantidad( ` | Declara una función con el nombre ` cantidad `. |
| 143 | ` valor: number \| null, ` | Especifica el valor o tipo de ` valor ` mediante ` number \| null `. |
| 144 | ` cargando: boolean ` | Especifica el valor o tipo de ` cargando ` mediante ` boolean `. |
| 145 | ` ): string { ` | Completa la declaración o expresión en ` cantidad ` con el fragmento indicado. |
| 146 | ` if (cargando) return "…"; ` | Decide si ejecuta la rama según ` (cargando) return "…"; `. |
| 147 | ` if (valor === null) return "—"; ` | Decide si ejecuta la rama según ` (valor === null) return "—"; `. |
| 149 | ` return valor.toLocaleString("es-BO"); ` | Devuelve ` valor.toLocaleString("es-BO") ` al llamador. |
| 150 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` // ========================================== ` | Comentario o separador visual del código. |
| 153 | ` // DASHBOARD ` | Comentario que describe ` DASHBOARD `. |
| 154 | ` // ========================================== ` | Comentario o separador visual del código. |
| 156 | ` export default function Dashboard() { ` | Declara una función con el nombre ` Dashboard `. |
| 157 | ` const [estadisticas, setEstadisticas] = ` | Declara ` [estadisticas, setEstadisticas] ` con el tipo o valor que sigue. |
| 158 | ` useState<EstadisticasDashboard \| null>(null); ` | Completa la declaración o expresión en ` Dashboard ` con el fragmento indicado. |
| 160 | ` const [lotes, setLotes] = ` | Declara ` [lotes, setLotes] ` con el tipo o valor que sigue. |
| 161 | ` useState<LoteAdministrativo[]>([]); ` | Completa la declaración o expresión en ` Dashboard ` con el fragmento indicado. |
| 163 | ` const [reporte, setReporte] = ` | Declara ` [reporte, setReporte] ` con el tipo o valor que sigue. |
| 164 | ` useState<ResumenGastosMensual \| null>(null); ` | Completa la declaración o expresión en ` Dashboard ` con el fragmento indicado. |
| 166 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 167 | ` const [errorGeneral, setErrorGeneral] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorGeneral, setErrorGeneral] `. |
| 168 | ` const [errorFinanzas, setErrorFinanzas] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorFinanzas, setErrorFinanzas] `. |
| 169 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 171 | ` const [periodo] = useState(periodoBolivia); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [periodo] `. |
| 173 | ` // ======================================== ` | Comentario o separador visual del código. |
| 174 | ` // DATOS REALES ` | Comentario que describe ` DATOS REALES `. |
| 175 | ` // ======================================== ` | Comentario o separador visual del código. |
| 177 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 178 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 180 | ` async function cargarDatos() { ` | Declara una función con el nombre ` cargarDatos `. |
| 181 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 182 | ` setErrorGeneral(""); ` | Invoca ` setErrorGeneral ` con los argumentos indicados. |
| 183 | ` setErrorFinanzas(""); ` | Invoca ` setErrorFinanzas ` con los argumentos indicados. |
| 185 | ` const resultados = await Promise.allSettled([ ` | Invoca ` Promise.allSettled ` con los argumentos indicados y guarda el resultado en ` resultados `. |
| 186 | ` obtenerEstadisticasDashboard( ` | Invoca ` obtenerEstadisticasDashboard ` con los argumentos indicados. |
| 187 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 188 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` obtenerLotesAdministrativos( ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados. |
| 190 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 191 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` obtenerReporteGastosMensual( ` | Invoca ` obtenerReporteGastosMensual ` con los argumentos indicados. |
| 193 | ` periodo.anio, ` | Incluye ` periodo.anio ` en la lista de elementos, argumentos o campos actual. |
| 194 | ` periodo.mes, ` | Incluye ` periodo.mes ` en la lista de elementos, argumentos o campos actual. |
| 195 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 196 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 201 | ` const [rEstadisticas, rLotes, rReporte] = ` | Declara ` [rEstadisticas, rLotes, rReporte] ` con el tipo o valor que sigue. |
| 202 | ` resultados; ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 204 | ` if (rEstadisticas.status === "fulfilled") { ` | Decide si ejecuta la rama según ` (rEstadisticas.status === "fulfilled") `. |
| 205 | ` setEstadisticas(rEstadisticas.value); ` | Invoca ` setEstadisticas ` con los argumentos indicados. |
| 206 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 207 | ` setEstadisticas(null); ` | Invoca ` setEstadisticas ` con los argumentos indicados. |
| 208 | ` setErrorGeneral( ` | Invoca ` setErrorGeneral ` con los argumentos indicados. |
| 209 | ` "No se pudieron consultar los indicadores de la finca." ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 210 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` if (rLotes.status === "fulfilled") { ` | Decide si ejecuta la rama según ` (rLotes.status === "fulfilled") `. |
| 214 | ` setLotes(rLotes.value); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 215 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 216 | ` setLotes([]); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 217 | ` setErrorGeneral( ` | Invoca ` setErrorGeneral ` con los argumentos indicados. |
| 218 | ` "No se pudieron cargar todos los datos ganaderos." ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 219 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` if (rReporte.status === "fulfilled") { ` | Decide si ejecuta la rama según ` (rReporte.status === "fulfilled") `. |
| 223 | ` setReporte(rReporte.value); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 224 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 225 | ` setReporte(null); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 226 | ` setErrorFinanzas( ` | Invoca ` setErrorFinanzas ` con los argumentos indicados. |
| 227 | ` rReporte.reason instanceof Error ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 228 | ` ? rReporte.reason.message ` | Continúa la expresión con ` ? rReporte.reason.message `. |
| 229 | ` : "No se pudo consultar el reporte financiero." ` | Continúa la expresión con ` : "No se pudo consultar el reporte financiero." `. |
| 230 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 234 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` void cargarDatos(); ` | Invoca ` cargarDatos ` con los argumentos indicados. |
| 238 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 239 | ` }, [periodo.anio, periodo.mes, recarga]); ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 241 | ` // ======================================== ` | Comentario o separador visual del código. |
| 242 | ` // LOTES DESTACADOS ` | Comentario que describe ` LOTES DESTACADOS `. |
| 243 | ` // ======================================== ` | Comentario o separador visual del código. |
| 245 | ` const lotesDestacados = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` lotesDestacados `. |
| 246 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` [...lotes] ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 248 | ` .sort((a, b) => b.totalAnimales - a.totalAnimales) ` | Ordena la colección de acuerdo con el criterio indicado. |
| 249 | ` .slice(0, 4), ` | Invoca ` .slice ` con los argumentos indicados. |
| 250 | ` [lotes] ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 251 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` const totalAnimalesLotes = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalAnimalesLotes `. |
| 254 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` lotes.reduce( ` | Acumula los elementos en un resultado. |
| 256 | ` (total, lote) => total + lote.totalAnimales, ` | Incluye ` (total, lote) => total + lote.totalAnimales ` en la lista de elementos, argumentos o campos actual. |
| 257 | ` 0 ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 258 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` [lotes] ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 260 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` // ======================================== ` | Comentario o separador visual del código. |
| 263 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 264 | ` // ======================================== ` | Comentario o separador visual del código. |
| 266 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 267 | ` <div className="mx-auto max-w-[1440px] space-y-8 pb-12"> ` | Agrupa elementos en un contenedor. |
| 269 | ` {/* HERO PRINCIPAL */} ` | Comentario que describe ` HERO PRINCIPAL `. |
| 271 | ` <section className="relative overflow-hidden rounded-[30px] bg-[#19294F] px-6 py-9 text-white shadow-[0_15px_45px_rgba(21,72,52,0.12)] sm:px-9 sm:py-11"> ` | Abre el elemento ` section `. |
| 273 | ` {/* FORMAS DECORATIVAS */} ` | Comentario que describe ` FORMAS DECORATIVAS `. |
| 275 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 276 | ` aria-hidden="true" ` | Configura el atributo ` aria-hidden ` mediante ` "true" `. |
| 277 | ` className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border border-white/10" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border border-white/10" `. |
| 278 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` <div ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 281 | ` aria-hidden="true" ` | Configura el atributo ` aria-hidden ` mediante ` "true" `. |
| 282 | ` className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-white/10" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-white/10" `. |
| 283 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` <div ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 286 | ` aria-hidden="true" ` | Configura el atributo ` aria-hidden ` mediante ` "true" `. |
| 287 | ` className="pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-[#344B88]/40 blur-3xl" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-[#344B88]/40 blur-3xl" `. |
| 288 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` <div className="relative z-10"> ` | Agrupa elementos en un contenedor. |
| 292 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 293 | ` <p className="flex items-center gap-2 text-xs font-medium capitalize tracking-wide text-[#CAD9F7]"> ` | Añade un párrafo. |
| 294 | ` <CalendarDays size={16} /> ` | Renderiza el componente ` CalendarDays `. |
| 295 | ` {fechaBonita()} ` | Invoca ` fechaBonita ` con los argumentos indicados. |
| 296 | ` </p> ` | Cierra el elemento ` p `. |
| 298 | ` <button ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 299 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 300 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 301 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 302 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 304 | ` className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold transition hover:bg-white/20 dis… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold transition hover:bg-wh… `. |
| 305 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 307 | ` size={15} ` | Asigna o pasa ` {15} ` al nombre ` size `. |
| 308 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 309 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` Actualizar datos ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 311 | ` </button> ` | Cierra el elemento ` button `. |
| 312 | ` </div> ` | Cierra el elemento ` div `. |
| 314 | ` <div className="mt-9 max-w-2xl"> ` | Agrupa elementos en un contenedor. |
| 315 | ` <p className="text-sm font-semibold text-[#CBD9FF]"> ` | Añade un párrafo. |
| 316 | ` Panel de administración ` | Aporta texto o contenido al elemento abierto. |
| 317 | ` </p> ` | Cierra el elemento ` p `. |
| 319 | ` <h1 className="mt-3 text-3xl font-black leading-tight tracking-[-1px] sm:text-4xl lg:text-[42px]"> ` | Muestra el encabezado principal. |
| 320 | ` Tu finca, bajo control. ` | Aporta texto o contenido al elemento abierto. |
| 321 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 323 | ` <p className="mt-4 max-w-xl text-sm leading-7 text-[#DCE6FA] sm:text-base"> ` | Añade un párrafo. |
| 324 | ` Consulta tus animales, administra los lotes ` | Aporta texto o contenido al elemento abierto. |
| 325 | ` y mantén organizadas las operaciones ` | Aporta texto o contenido al elemento abierto. |
| 326 | ` comerciales y económicas de tu finca. ` | Aporta texto o contenido al elemento abierto. |
| 327 | ` </p> ` | Cierra el elemento ` p `. |
| 328 | ` </div> ` | Cierra el elemento ` div `. |
| 330 | ` <div className="mt-8 flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 331 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 332 | ` to="/ganado" ` | Indica la ruta de destino mediante ` "/ganado" `. |
| 333 | ` className="inline-flex items-center gap-2 rounded-xl bg-[#A8D8FF] px-5 py-3 text-sm font-bold text-[#1D315C] transition hover:bg-[#D2E9FF]" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-[#A8D8FF] px-5 py-3 text-sm font-bold text-[#1D315C] transition hover:bg-[#D2E9FF]" `. |
| 334 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` <Beef size={18} /> ` | Renderiza el componente ` Beef `. |
| 336 | ` Ver mi ganado ` | Aporta texto o contenido al elemento abierto. |
| 337 | ` <ArrowRight size={17} /> ` | Renderiza el componente ` ArrowRight `. |
| 338 | ` </Link> ` | Cierra el elemento ` Link `. |
| 340 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 341 | ` to="/lotes" ` | Indica la ruta de destino mediante ` "/lotes" `. |
| 342 | ` className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-whi… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition ho… `. |
| 343 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` <Layers size={18} /> ` | Renderiza el componente ` Layers `. |
| 345 | ` Gestionar lotes ` | Aporta texto o contenido al elemento abierto. |
| 346 | ` </Link> ` | Cierra el elemento ` Link `. |
| 347 | ` </div> ` | Cierra el elemento ` div `. |
| 348 | ` </div> ` | Cierra el elemento ` div `. |
| 349 | ` </section> ` | Cierra el elemento ` section `. |
| 351 | ` {/* ERRORES */} ` | Comentario que describe ` ERRORES `. |
| 353 | ` {errorGeneral && ( ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 354 | ` <div ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 355 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 356 | ` className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" `. |
| 357 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` <AlertCircle size={19} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 359 | ` {errorGeneral} ` | Aporta texto o contenido al elemento abierto. |
| 360 | ` </div> ` | Cierra el elemento ` div `. |
| 361 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` {/* ESTADÍSTICAS PRINCIPALES */} ` | Comentario que describe ` ESTADÍSTICAS PRINCIPALES `. |
| 365 | ` <section> ` | Abre el elemento ` section `. |
| 366 | ` <div className="mb-5"> ` | Agrupa elementos en un contenedor. |
| 367 | ` <h2 className="text-[22px] font-black tracking-tight text-[#1C2D50]"> ` | Muestra el encabezado de una sección. |
| 368 | ` Resumen general ` | Aporta texto o contenido al elemento abierto. |
| 369 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 371 | ` <p className="mt-1 text-sm text-[#8291AD]"> ` | Añade un párrafo. |
| 372 | ` Información actual de tu actividad ganadera ` | Aporta texto o contenido al elemento abierto. |
| 373 | ` </p> ` | Cierra el elemento ` p `. |
| 374 | ` </div> ` | Cierra el elemento ` div `. |
| 376 | ` <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"> ` | Agrupa elementos en un contenedor. |
| 377 | ` {indicadores.map((item) => { ` | Transforma cada elemento mediante la función indicada. |
| 378 | ` const Icono = item.icono; ` | Declara ` Icono ` y le asigna ` item.icono `. |
| 380 | ` const valor = ` | Declara ` valor ` con el tipo o valor que sigue. |
| 381 | ` estadisticas === null ` | Aporta texto o contenido al elemento abierto. |
| 382 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 383 | ` : estadisticas[item.campo]; ` | Continúa la expresión con ` : estadisticas[item.campo]; `. |
| 385 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 386 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 387 | ` key={item.campo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.campo} `. |
| 388 | ` to={item.ruta} ` | Indica la ruta de destino mediante ` {item.ruta} `. |
| 389 | ` className="group rounded-[22px] border border-[#E4EAF5] bg-white p-5 shadow-[0_3px_16px_rgba(25,58,39,0.035)] transition-all duration-200 hover:-translate… ` | Aplica clases de estilo mediante ` "group rounded-[22px] border border-[#E4EAF5] bg-white p-5 shadow-[0_3px_16px_rgba(25,58,39,0.035)] transition-all duration-200 hover:… `. |
| 390 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 392 | ` <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF0FF] text-[#4867D8]"> ` | Agrupa contenido dentro de una línea. |
| 393 | ` <Icono size={22} /> ` | Renderiza el componente ` Icono `. |
| 394 | ` </span> ` | Cierra el elemento ` span `. |
| 396 | ` <ArrowRight ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 397 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 398 | ` className="text-[#A6B5AB] transition group-hover:translate-x-1 group-hover:text-[#4867D8]" ` | Aplica clases de estilo mediante ` "text-[#A6B5AB] transition group-hover:translate-x-1 group-hover:text-[#4867D8]" `. |
| 399 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 400 | ` </div> ` | Cierra el elemento ` div `. |
| 402 | ` <p className="mt-5 text-3xl font-black tracking-tight text-[#1C2D50]"> ` | Añade un párrafo. |
| 403 | ` {cantidad(valor, cargando)} ` | Invoca ` cantidad ` con los argumentos indicados. |
| 404 | ` </p> ` | Cierra el elemento ` p `. |
| 406 | ` <p className="mt-2 text-sm font-bold text-[#40516E]"> ` | Añade un párrafo. |
| 407 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 408 | ` </p> ` | Cierra el elemento ` p `. |
| 410 | ` <p className="mt-1 text-xs text-[#96A4BC]"> ` | Añade un párrafo. |
| 411 | ` {item.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 412 | ` </p> ` | Cierra el elemento ` p `. |
| 413 | ` </Link> ` | Cierra el elemento ` Link `. |
| 414 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` </div> ` | Cierra el elemento ` div `. |
| 417 | ` </section> ` | Cierra el elemento ` section `. |
| 419 | ` {/* LOTES Y ACCIONES */} ` | Comentario que describe ` LOTES Y ACCIONES `. |
| 421 | ` <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_310px]"> ` | Agrupa elementos en un contenedor. |
| 423 | ` {/* LOTES */} ` | Comentario que describe ` LOTES `. |
| 425 | ` <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-7"> ` | Abre el elemento ` section `. |
| 427 | ` <div className="mb-6 flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 428 | ` <div> ` | Agrupa elementos en un contenedor. |
| 429 | ` <h2 className="text-[21px] font-black text-[#1C2D50]"> ` | Muestra el encabezado de una sección. |
| 430 | ` Mis lotes ` | Aporta texto o contenido al elemento abierto. |
| 431 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 433 | ` <p className="mt-1 text-xs text-[#8A99B4]"> ` | Añade un párrafo. |
| 434 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 435 | ` ? "Consultando lotes..." ` | Continúa la expresión con ` ? "Consultando lotes..." `. |
| 436 | ` : errorGeneral ` | Continúa la expresión con ` : errorGeneral `. |
| 437 | ` ? "Consulta los lotes en su módulo" ` | Continúa la expresión con ` ? "Consulta los lotes en su módulo" `. |
| 438 | `` : `${lotes.length} lotes · ${totalAnimalesLotes} animales asignados`} `` | Continúa la expresión con `` : `${lotes.length} lotes · ${totalAnimalesLotes} animales asignados`} ``. |
| 439 | ` </p> ` | Cierra el elemento ` p `. |
| 440 | ` </div> ` | Cierra el elemento ` div `. |
| 442 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 443 | ` to="/lotes" ` | Indica la ruta de destino mediante ` "/lotes" `. |
| 444 | ` className="inline-flex items-center gap-2 text-sm font-bold text-[#4867D8] hover:text-[#19294F]" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 text-sm font-bold text-[#4867D8] hover:text-[#19294F]" `. |
| 445 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` Ver todos ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 447 | ` <ArrowRight size={17} /> ` | Renderiza el componente ` ArrowRight `. |
| 448 | ` </Link> ` | Cierra el elemento ` Link `. |
| 449 | ` </div> ` | Cierra el elemento ` div `. |
| 451 | ` {cargando ? ( ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 452 | ` <div className="flex min-h-44 items-center justify-center gap-3 text-[#8291AD]"> ` | Agrupa elementos en un contenedor. |
| 453 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 454 | ` size={22} ` | Configura el atributo ` size ` mediante ` {22} `. |
| 455 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 456 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` Cargando lotes... ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 458 | ` </div> ` | Cierra el elemento ` div `. |
| 459 | ` ) : lotesDestacados.length === 0 ? ( ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 460 | ` <div className="rounded-2xl bg-[#F5F7FD] px-6 py-9 text-center"> ` | Agrupa elementos en un contenedor. |
| 461 | ` <Layers ` | Aporta texto o contenido al elemento abierto. |
| 462 | ` size={35} ` | Configura el atributo ` size ` mediante ` {35} `. |
| 463 | ` className="mx-auto text-[#AABAD7]" ` | Aplica clases de estilo mediante ` "mx-auto text-[#AABAD7]" `. |
| 464 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` <h3 className="mt-3 font-bold text-[#40516E]"> ` | Abre el elemento ` h3 `. |
| 467 | ` No hay lotes para mostrar ` | Aporta texto o contenido al elemento abierto. |
| 468 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 470 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 471 | ` to="/lotes" ` | Indica la ruta de destino mediante ` "/lotes" `. |
| 472 | ` className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#19294F] px-4 py-2.5 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "mt-4 inline-flex items-center gap-2 rounded-xl bg-[#19294F] px-4 py-2.5 text-sm font-semibold text-white" `. |
| 473 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 474 | ` Ir a lotes ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 475 | ` <ArrowRight size={16} /> ` | Renderiza el componente ` ArrowRight `. |
| 476 | ` </Link> ` | Cierra el elemento ` Link `. |
| 477 | ` </div> ` | Cierra el elemento ` div `. |
| 478 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 480 | ` {lotesDestacados.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 481 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 482 | ` key={lote.id} ` | Identifica el elemento dentro de la lista de React mediante ` {lote.id} `. |
| 483 | `` to={`/lotes?detalle=${encodeURIComponent( `` | Indica la ruta de destino mediante `` {`/lotes?detalle=${encodeURIComponent( ``. |
| 484 | ` String(lote.id) ` | Invoca ` String ` con los argumentos indicados. |
| 485 | `` )}`} `` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` className="group rounded-2xl border border-[#E6ECF6] bg-[#FAFBFF] p-4 transition hover:border-[#CAD8F4] hover:bg-[#F1F5FF]" ` | Aplica clases de estilo mediante ` "group rounded-2xl border border-[#E6ECF6] bg-[#FAFBFF] p-4 transition hover:border-[#CAD8F4] hover:bg-[#F1F5FF]" `. |
| 487 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 488 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 489 | ` <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#4B65CA]"> ` | Agrupa contenido dentro de una línea. |
| 490 | ` <Layers size={21} /> ` | Renderiza el componente ` Layers `. |
| 491 | ` </span> ` | Cierra el elemento ` span `. |
| 493 | ` <ArrowRight ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 494 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 495 | ` className="text-[#A4B2CF] transition group-hover:translate-x-1" ` | Aplica clases de estilo mediante ` "text-[#A4B2CF] transition group-hover:translate-x-1" `. |
| 496 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` </div> ` | Cierra el elemento ` div `. |
| 499 | ` <p className="mt-4 text-xs font-bold text-[#7990C4]"> ` | Añade un párrafo. |
| 500 | ` {lote.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 501 | ` </p> ` | Cierra el elemento ` p `. |
| 503 | ` <h3 className="mt-1 line-clamp-1 text-base font-black text-[#22365E]"> ` | Abre el elemento ` h3 `. |
| 504 | ` {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 505 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 507 | ` <div className="mt-4 flex flex-wrap items-center justify-between gap-2"> ` | Agrupa elementos en un contenedor. |
| 508 | ` <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#72809E]"> ` | Agrupa contenido dentro de una línea. |
| 509 | ` <Beef size={15} /> ` | Renderiza el componente ` Beef `. |
| 510 | ` {lote.totalAnimales} animales ` | Aporta texto o contenido al elemento abierto. |
| 511 | ` </span> ` | Cierra el elemento ` span `. |
| 513 | ` <span ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 514 | `` className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-2.5 py-1 text-[10px] font-bold ${ ``. |
| 515 | ` lote.estado === "ACTIVO" ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 516 | ` ? "bg-[#E5EDFF] text-[#3D61C3]" ` | Continúa la expresión con ` ? "bg-[#E5EDFF] text-[#3D61C3]" `. |
| 517 | ` : "bg-[#F1ECFF] text-[#6C5BA6]" ` | Continúa la expresión con ` : "bg-[#F1ECFF] text-[#6C5BA6]" `. |
| 518 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 519 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` {lote.estado === "ACTIVO" ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 521 | ` ? "Activo" ` | Continúa la expresión con ` ? "Activo" `. |
| 522 | ` : "Inactivo"} ` | Continúa la expresión con ` : "Inactivo"} `. |
| 523 | ` </span> ` | Cierra el elemento ` span `. |
| 524 | ` </div> ` | Cierra el elemento ` div `. |
| 525 | ` </Link> ` | Cierra el elemento ` Link `. |
| 526 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 527 | ` </div> ` | Cierra el elemento ` div `. |
| 528 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 529 | ` </section> ` | Cierra el elemento ` section `. |
| 531 | ` {/* ACCIONES RÁPIDAS */} ` | Comentario que describe ` ACCIONES RÁPIDAS `. |
| 533 | ` <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-6"> ` | Abre el elemento ` section `. |
| 534 | ` <div> ` | Agrupa elementos en un contenedor. |
| 535 | ` <h2 className="text-[21px] font-black text-[#1C2D50]"> ` | Muestra el encabezado de una sección. |
| 536 | ` Acciones rápidas ` | Aporta texto o contenido al elemento abierto. |
| 537 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 539 | ` <p className="mt-1 text-xs text-[#8A99B4]"> ` | Añade un párrafo. |
| 540 | ` Accede a lo que más utilizas ` | Aporta texto o contenido al elemento abierto. |
| 541 | ` </p> ` | Cierra el elemento ` p `. |
| 542 | ` </div> ` | Cierra el elemento ` div `. |
| 544 | ` <div className="mt-6 space-y-3"> ` | Agrupa elementos en un contenedor. |
| 545 | ` {accesos.map((acceso) => { ` | Transforma cada elemento mediante la función indicada. |
| 546 | ` const Icono = acceso.icono; ` | Declara ` Icono ` y le asigna ` acceso.icono `. |
| 548 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 549 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 550 | ` key={acceso.ruta} ` | Identifica el elemento dentro de la lista de React mediante ` {acceso.ruta} `. |
| 551 | ` to={acceso.ruta} ` | Indica la ruta de destino mediante ` {acceso.ruta} `. |
| 552 | ` className="group flex items-center gap-3 rounded-2xl border border-[#E7ECF6] p-3.5 transition hover:border-[#CAD7F2] hover:bg-[#F5F9F4]" ` | Aplica clases de estilo mediante ` "group flex items-center gap-3 rounded-2xl border border-[#E7ECF6] p-3.5 transition hover:border-[#CAD7F2] hover:bg-[#F5F9F4]" `. |
| 553 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF2FF] text-[#4968D1]"> ` | Agrupa contenido dentro de una línea. |
| 555 | ` <Icono size={20} /> ` | Renderiza el componente ` Icono `. |
| 556 | ` </span> ` | Cierra el elemento ` span `. |
| 558 | ` <span className="min-w-0 flex-1"> ` | Agrupa contenido dentro de una línea. |
| 559 | ` <span className="block text-sm font-bold text-[#2C3C61]"> ` | Agrupa contenido dentro de una línea. |
| 560 | ` {acceso.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 561 | ` </span> ` | Cierra el elemento ` span `. |
| 563 | ` <span className="mt-1 block text-[11px] text-[#93A1BA]"> ` | Agrupa contenido dentro de una línea. |
| 564 | ` {acceso.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 565 | ` </span> ` | Cierra el elemento ` span `. |
| 566 | ` </span> ` | Cierra el elemento ` span `. |
| 568 | ` <ArrowRight ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 569 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 570 | ` className="text-[#A4B0C9] transition group-hover:translate-x-1" ` | Aplica clases de estilo mediante ` "text-[#A4B0C9] transition group-hover:translate-x-1" `. |
| 571 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 572 | ` </Link> ` | Cierra el elemento ` Link `. |
| 573 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 574 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 575 | ` </div> ` | Cierra el elemento ` div `. |
| 577 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 578 | ` to="/lotes" ` | Indica la ruta de destino mediante ` "/lotes" `. |
| 579 | ` className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#19294F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#344DA7]" ` | Aplica clases de estilo mediante ` "mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#19294F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#344D… `. |
| 580 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 582 | ` Gestionar mis lotes ` | Aporta texto o contenido al elemento abierto. |
| 583 | ` </Link> ` | Cierra el elemento ` Link `. |
| 584 | ` </section> ` | Cierra el elemento ` section `. |
| 585 | ` </div> ` | Cierra el elemento ` div `. |
| 587 | ` {/* RESUMEN ECONÓMICO */} ` | Comentario que describe ` RESUMEN ECONÓMICO `. |
| 589 | ` <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-7"> ` | Abre el elemento ` section `. |
| 590 | ` <div className="flex flex-wrap items-start justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 591 | ` <div> ` | Agrupa elementos en un contenedor. |
| 592 | ` <p className="text-xs font-bold uppercase tracking-wider text-[#8396D7]"> ` | Añade un párrafo. |
| 593 | ` Control financiero ` | Aporta texto o contenido al elemento abierto. |
| 594 | ` </p> ` | Cierra el elemento ` p `. |
| 596 | ` <h2 className="mt-2 text-[22px] font-black text-[#1C2D50]"> ` | Muestra el encabezado de una sección. |
| 597 | ` Gastos de la finca ` | Aporta texto o contenido al elemento abierto. |
| 598 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 600 | ` <p className="mt-1 text-sm text-[#8291AD]"> ` | Añade un párrafo. |
| 601 | ` Resumen de gastos operativos del mes actual ` | Aporta texto o contenido al elemento abierto. |
| 602 | ` </p> ` | Cierra el elemento ` p `. |
| 603 | ` </div> ` | Cierra el elemento ` div `. |
| 605 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 606 | ` to="/finanzas/reportes/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/reportes/gastos" `. |
| 607 | ` className="inline-flex items-center gap-2 rounded-xl bg-[#EDF1FF] px-4 py-2.5 text-xs font-bold text-[#445FC3] transition hover:bg-[#E0E8FF]" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-[#EDF1FF] px-4 py-2.5 text-xs font-bold text-[#445FC3] transition hover:bg-[#E0E8FF]" `. |
| 608 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 609 | ` <BarChart3 size={17} /> ` | Renderiza el componente ` BarChart3 `. |
| 610 | ` Reporte completo ` | Aporta texto o contenido al elemento abierto. |
| 611 | ` <ArrowRight size={15} /> ` | Renderiza el componente ` ArrowRight `. |
| 612 | ` </Link> ` | Cierra el elemento ` Link `. |
| 613 | ` </div> ` | Cierra el elemento ` div `. |
| 615 | ` {cargando ? ( ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 616 | ` <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#F8F9F5] p-6 text-sm text-[#8291AD]"> ` | Agrupa elementos en un contenedor. |
| 617 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 618 | ` size={21} ` | Configura el atributo ` size ` mediante ` {21} `. |
| 619 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 620 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 621 | ` Consultando gastos... ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 622 | ` </div> ` | Cierra el elemento ` div `. |
| 623 | ` ) : reporte ? ( ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 624 | ` <div className="mt-6 grid gap-4 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 625 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` titulo: "Total registrado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total registrado" `. |
| 628 | ` valor: reporte.montoTotal, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoTotal `. |
| 629 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 630 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 631 | ` titulo: "Costo asignado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Costo asignado" `. |
| 632 | ` valor: reporte.montoAsignado, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoAsignado `. |
| 633 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` titulo: "Pendiente de asignar", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Pendiente de asignar" `. |
| 636 | ` valor: reporte.montoSinAsignar, ` | Especifica el valor o tipo de ` valor ` mediante ` reporte.montoSinAsignar `. |
| 637 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 638 | ` ].map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 639 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 640 | ` key={item.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.titulo} `. |
| 641 | ` className="rounded-2xl bg-[#F4F6FC] p-5" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-[#F4F6FC] p-5" `. |
| 642 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 643 | ` <p className="text-xs font-semibold text-[#8795AE]"> ` | Añade un párrafo. |
| 644 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 645 | ` </p> ` | Cierra el elemento ` p `. |
| 647 | ` <p className="mt-3 break-words text-2xl font-black text-[#263A68]"> ` | Añade un párrafo. |
| 648 | ` {moneda(item.valor)} ` | Invoca ` moneda ` con los argumentos indicados. |
| 649 | ` </p> ` | Cierra el elemento ` p `. |
| 650 | ` </div> ` | Cierra el elemento ` div `. |
| 651 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` </div> ` | Cierra el elemento ` div `. |
| 653 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 654 | ` <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Agrupa elementos en un contenedor. |
| 655 | ` <AlertCircle size={18} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 656 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 657 | ` {errorFinanzas \|\| ` | Aporta texto o contenido al elemento abierto. |
| 658 | ` "No está disponible el resumen económico."} ` | Aporta texto o contenido al elemento abierto. |
| 659 | ` </span> ` | Cierra el elemento ` span `. |
| 660 | ` </div> ` | Cierra el elemento ` div `. |
| 661 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 663 | ` <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EDF6] pt-5"> ` | Agrupa elementos en un contenedor. |
| 664 | ` <p className="text-xs leading-5 text-[#8E9CB4]"> ` | Añade un párrafo. |
| 665 | ` Estos importes representan gastos operativos, ` | Aporta texto o contenido al elemento abierto. |
| 666 | ` no ganancias ni saldo de caja. ` | Aporta texto o contenido al elemento abierto. |
| 667 | ` </p> ` | Cierra el elemento ` p `. |
| 669 | ` <Link ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 670 | ` to="/finanzas/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/gastos" `. |
| 671 | ` className="inline-flex items-center gap-2 text-xs font-bold text-[#4867D8]" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 text-xs font-bold text-[#4867D8]" `. |
| 672 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` Registrar gasto ` | Completa la declaración o expresión en ` cargarDatos ` con el fragmento indicado. |
| 674 | ` <ArrowRight size={16} /> ` | Renderiza el componente ` ArrowRight `. |
| 675 | ` </Link> ` | Cierra el elemento ` Link `. |
| 676 | ` </div> ` | Cierra el elemento ` div `. |
| 677 | ` </section> ` | Cierra el elemento ` section `. |
| 678 | ` </div> ` | Cierra el elemento ` div `. |
| 679 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 680 | ` } ` | Abre o cierra los delimitadores de la estructura. |
