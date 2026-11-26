# frontend/src/App.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../frontend/src/App.tsx)

2.277 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import "./styles/BoviMecControlV2.css"; ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` import "./styles/InicioGanadero.css"; ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` Link, ` | Incluye ` Link ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Navigate, ` | Incluye ` Navigate ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Route, ` | Incluye ` Route ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Routes, ` | Incluye ` Routes ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` useNavigate, ` | Incluye ` useNavigate ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` useParams, ` | Incluye ` useParams ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` useSearchParams, ` | Incluye ` useSearchParams ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "react-router-dom"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 14 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 15 | ` Activity, ` | Incluye ` Activity ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Bell, ` | Incluye ` Bell ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` BookOpen, ` | Incluye ` BookOpen ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` Calculator, ` | Incluye ` Calculator ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` CircleHelp, ` | Incluye ` CircleHelp ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` HeartPulse, ` | Incluye ` HeartPulse ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` House, ` | Incluye ` House ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` LayoutGrid, ` | Incluye ` LayoutGrid ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` Lightbulb, ` | Incluye ` Lightbulb ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` LogOut, ` | Incluye ` LogOut ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` Menu, ` | Incluye ` Menu ` en la lista de elementos, argumentos o campos actual. |
| 30 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 31 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` Receipt, ` | Incluye ` Receipt ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 35 | ` Scale, ` | Incluye ` Scale ` en la lista de elementos, argumentos o campos actual. |
| 36 | ` Settings, ` | Incluye ` Settings ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` Shield, ` | Incluye ` Shield ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 40 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 42 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 43 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 50 | ` import ResumenConversionRealV2 from "./components/lotes/ResumenConversionRealV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ResumenConversionRealV2 `. |
| 54 | ` import BalanceGeneralInicioV2 from "./components/inicio/BalanceGeneralInicioV2"; ` | Importa los símbolos indicados desde ` ./components/inicio/BalanceGeneralInicioV2 `. |
| 55 | ` import GestionReportesV2 from "./components/lotes/GestionReportesV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/GestionReportesV2 `. |
| 56 | ` import ComprasGanadoPage from "./pages/compras/ComprasGanadoPage"; ` | Importa los símbolos indicados desde ` ./pages/compras/ComprasGanadoPage `. |
| 57 | ` import BalanceEconomicoLoteV2 from "./components/lotes/BalanceEconomicoLoteV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/BalanceEconomicoLoteV2 `. |
| 58 | ` import IngresosLoteV2 from "./components/lotes/IngresosLoteV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/IngresosLoteV2 `. |
| 59 | ` import VentasLoteV2 from "./components/lotes/VentasLoteV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/VentasLoteV2 `. |
| 60 | ` import GastosLoteV2 from "./components/lotes/GastosLoteV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/GastosLoteV2 `. |
| 61 | ` import GestionBodegaV2 from "./components/lotes/GestionBodegaV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/GestionBodegaV2 `. |
| 62 | ` import ControlConversionV2 from "./components/lotes/ControlConversionV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ControlConversionV2 `. |
| 63 | ` import InformeControlConversionV2, { InformeSemanalConversionV2 } from "./components/lotes/InformeControlConversionV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/InformeControlConversionV2 `. |
| 64 | ` import { ResumenSexoInicialLote } from "./components/lotes/SexoInicialLote"; ` | Importa los símbolos indicados desde ` ./components/lotes/SexoInicialLote `. |
| 65 | ` import ControlTratamientosV2 from "./components/lotes/ControlTratamientosV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ControlTratamientosV2 `. |
| 66 | ` import ControlMortalidadV2 from "./components/lotes/ControlMortalidadV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ControlMortalidadV2 `. |
| 67 | ` import ControlAlimentacionV2 from "./components/lotes/ControlAlimentacionV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ControlAlimentacionV2 `. |
| 68 | ` import ControlPesosV2 from "./components/lotes/ControlPesosV2"; ` | Importa los símbolos indicados desde ` ./components/lotes/ControlPesosV2 `. |
| 70 | ` import Login from "./pages/auth/Login"; ` | Importa los símbolos indicados desde ` ./pages/auth/Login `. |
| 71 | ` import RutaProtegida from "./components/layout/RutaProtegida"; ` | Importa los símbolos indicados desde ` ./components/layout/RutaProtegida `. |
| 72 | ` import EnlaceVolver from "./components/layout/EnlaceVolver"; ` | Importa los símbolos indicados desde ` ./components/layout/EnlaceVolver `. |
| 73 | ` import GanadoPage from "./pages/ganado/GanadoPage"; ` | Importa los símbolos indicados desde ` ./pages/ganado/GanadoPage `. |
| 74 | ` import RecursosBoviMec from "./pages/recursos/RecursosBoviMec"; ` | Importa los símbolos indicados desde ` ./pages/recursos/RecursosBoviMec `. |
| 75 | ` import { cerrarSesion } from "./services/authService"; ` | Importa los símbolos indicados desde ` ./services/authService `. |
| 77 | ` import FormularioLote from "./components/lotes/FormularioLote"; ` | Importa los símbolos indicados desde ` ./components/lotes/FormularioLote `. |
| 78 | ` import FormularioEditarLote from "./components/lotes/FormularioEditarLote"; ` | Importa los símbolos indicados desde ` ./components/lotes/FormularioEditarLote `. |
| 79 | ` import DetalleAnimales from "./components/lotes/DetalleLote"; ` | Importa los símbolos indicados desde ` ./components/lotes/DetalleLote `. |
| 81 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 82 | ` archivarLote, ` | Incluye ` archivarLote ` en la lista de elementos, argumentos o campos actual. |
| 83 | ` obtenerLotesAdministrativos, ` | Incluye ` obtenerLotesAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 84 | ` obtenerResumenCabezasLoteV2, ` | Incluye ` obtenerResumenCabezasLoteV2 ` en la lista de elementos, argumentos o campos actual. |
| 85 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 86 | ` type ResumenCabezasLoteV2, ` | Declara un tipo con el nombre ` ResumenCabezasLoteV2 `. |
| 87 | ` } from "./services/lotesService"; ` | Completa la declaración o expresión en ` ResumenCabezasLoteV2 ` con el fragmento indicado. |
| 89 | ` // ============================================ ` | Comentario o separador visual del código. |
| 90 | ` // CONSULTA CENTRAL DE LOTES ` | Comentario que describe ` CONSULTA CENTRAL DE LOTES `. |
| 91 | ` // ============================================ ` | Comentario o separador visual del código. |
| 93 | ` function useLotes() { ` | Declara una función con el nombre ` useLotes `. |
| 94 | ` const [lotes, setLotes] = useState<LoteAdministrativo[]>([]); ` | Declara ` [lotes, setLotes] ` y le asigna ` useState<LoteAdministrativo[]>([]) `. |
| 95 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 96 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 97 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 99 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 100 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 102 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 103 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 104 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 106 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 107 | ` const datos = await obtenerLotesAdministrativos( ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 108 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 109 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 112 | ` setLotes(datos); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 113 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 115 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 116 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 117 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 118 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 119 | ` : "No se pudieron consultar los lotes." ` | Continúa la expresión con ` : "No se pudieron consultar los lotes." `. |
| 120 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 123 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 124 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 130 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 131 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 133 | ` return { ` | Devuelve ` { ` al llamador. |
| 134 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 135 | ` cargando, ` | Incluye ` cargando ` en la lista de elementos, argumentos o campos actual. |
| 136 | ` error, ` | Incluye ` error ` en la lista de elementos, argumentos o campos actual. |
| 137 | ` actualizar: () => setRecarga((n) => n + 1), ` | Especifica el valor o tipo de ` actualizar ` mediante ` () => setRecarga((n) => n + 1) `. |
| 138 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` // ============================================ ` | Comentario o separador visual del código. |
| 142 | ` // MENÚ DESPLEGABLE DEL INICIO ` | Comentario que describe ` MENÚ DESPLEGABLE DEL INICIO `. |
| 143 | ` // ============================================ ` | Comentario o separador visual del código. |
| 145 | ` const opcionesMenu = [ ` | Declara ` opcionesMenu ` y le asigna ` [ `. |
| 146 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` grupo: "APRENDER", ` | Especifica el valor o tipo de ` grupo ` mediante ` "APRENDER" `. |
| 148 | ` opciones: [ ` | Especifica el valor o tipo de ` opciones ` mediante ` [ `. |
| 149 | ` ["Manejo de Ganado", BookOpen, "/recursos/manejo"], ` | Incluye ` ["Manejo de Ganado", BookOpen, "/recursos/manejo"] ` en la lista de elementos, argumentos o campos actual. |
| 150 | ` ["Preguntas y Respuestas", CircleHelp, "/recursos/preguntas"], ` | Incluye ` ["Preguntas y Respuestas", CircleHelp, "/recursos/preguntas"] ` en la lista de elementos, argumentos o campos actual. |
| 151 | ` ["Recomendaciones", Lightbulb, "/recursos/recomendaciones"], ` | Incluye ` ["Recomendaciones", Lightbulb, "/recursos/recomendaciones"] ` en la lista de elementos, argumentos o campos actual. |
| 152 | ` ["Enfermedades comunes", HeartPulse, "/recursos/enfermedades"], ` | Incluye ` ["Enfermedades comunes", HeartPulse, "/recursos/enfermedades"] ` en la lista de elementos, argumentos o campos actual. |
| 153 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` ] as const; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 157 | ` function MenuInicio({ ` | Declara una función con el nombre ` MenuInicio `. |
| 158 | ` cerrar, ` | Incluye ` cerrar ` en la lista de elementos, argumentos o campos actual. |
| 159 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` cerrar: () => void; ` | Especifica el valor o tipo de ` cerrar ` mediante ` () => void `. |
| 161 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 163 | ` <div className="fixed inset-0 z-50 flex items-end"> ` | Agrupa elementos en un contenedor. |
| 164 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 165 | ` aria-label="Cerrar menú" ` | Proporciona un nombre accesible mediante ` "Cerrar menú" `. |
| 166 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 167 | ` className="absolute inset-0 bg-black/60" ` | Aplica clases de estilo mediante ` "absolute inset-0 bg-black/60" `. |
| 168 | ` onClick={cerrar} ` | Define la acción al pulsar mediante ` {cerrar} `. |
| 169 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` <section ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 172 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 173 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 174 | ` aria-labelledby="menu-inicio-titulo" ` | Configura el atributo ` aria-labelledby ` mediante ` "menu-inicio-titulo" `. |
| 175 | ` onKeyDown={(evento) => { if (evento.key === "Escape") cerrar(); }} ` | Asigna o pasa ` {(evento) => { if (evento.key === "Escape") cerrar(); }} ` al nombre ` onKeyDown `. |
| 176 | ` className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[36px] bg-white px-6 pb-10 pt-4 shadow-xl" ` | Aplica clases de estilo mediante ` "relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[36px] bg-white px-6 pb-10 pt-4 shadow-xl" `. |
| 177 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-slate-300" /> ` | Agrupa elementos en un contenedor. |
| 180 | ` <div className="mx-auto max-w-xl"> ` | Agrupa elementos en un contenedor. |
| 181 | ` <div className="mb-4 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 182 | ` <h2 id="menu-inicio-titulo" className="text-lg font-bold">Menú</h2> ` | Muestra el encabezado de una sección. |
| 183 | ` <button type="button" autoFocus onClick={cerrar} aria-label="Cerrar menú" ` | Presenta un botón de acción. |
| 184 | ` className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"> ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-700 hover:bg-slate-100"> `. |
| 185 | ` <X size={21} /> ` | Renderiza el componente ` X `. |
| 186 | ` </button> ` | Cierra el elemento ` button `. |
| 187 | ` </div> ` | Cierra el elemento ` div `. |
| 188 | ` {/* COMPRAS EN EL MENÚ PRINCIPAL */} ` | Comentario que describe ` COMPRAS EN EL MENÚ PRINCIPAL `. |
| 189 | ` <div className="mb-5 border-b border-slate-200 pb-4"> ` | Agrupa elementos en un contenedor. |
| 190 | ` <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 191 | ` GESTIÓN GANADERA ` | Aporta texto o contenido al elemento abierto. |
| 192 | ` </p> ` | Cierra el elemento ` p `. |
| 194 | ` <Link ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 195 | ` to="/compras" ` | Indica la ruta de destino mediante ` "/compras" `. |
| 196 | ` className="flex items-center gap-4 rounded-2xl bg-yellow-50 p-3 text-left transition hover:bg-yellow-100" ` | Aplica clases de estilo mediante ` "flex items-center gap-4 rounded-2xl bg-yellow-50 p-3 text-left transition hover:bg-yellow-100" `. |
| 197 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` <span className="rounded-xl bg-yellow-200 p-3 text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 199 | ` <ShoppingCart size={21} /> ` | Renderiza el componente ` ShoppingCart `. |
| 200 | ` </span> ` | Cierra el elemento ` span `. |
| 202 | ` <span className="flex-1 text-base font-semibold text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 203 | ` Compras de ganado ` | Aporta texto o contenido al elemento abierto. |
| 204 | ` </span> ` | Cierra el elemento ` span `. |
| 206 | ` <ChevronRight ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 207 | ` size={19} ` | Asigna o pasa ` {19} ` al nombre ` size `. |
| 208 | ` className="text-slate-500" ` | Aplica clases de estilo mediante ` "text-slate-500" `. |
| 209 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 210 | ` </Link> ` | Cierra el elemento ` Link `. |
| 211 | ` </div> ` | Cierra el elemento ` div `. |
| 213 | ` {/* OPCIONES EXISTENTES */} ` | Comentario que describe ` OPCIONES EXISTENTES `. |
| 214 | ` {opcionesMenu.map((grupo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 215 | ` <div ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 216 | ` key={grupo.grupo} ` | Identifica el elemento dentro de la lista de React mediante ` {grupo.grupo} `. |
| 217 | ` className="mb-5 border-b border-slate-200 pb-4" ` | Aplica clases de estilo mediante ` "mb-5 border-b border-slate-200 pb-4" `. |
| 218 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400"> ` | Añade un párrafo. |
| 220 | ` {grupo.grupo} ` | Aporta texto o contenido al elemento abierto. |
| 221 | ` </p> ` | Cierra el elemento ` p `. |
| 223 | ` {grupo.opciones.map(([nombre, Icono, ruta]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 224 | ` <Link ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 225 | ` to={ruta} ` | Indica la ruta de destino mediante ` {ruta} `. |
| 226 | ` key={nombre} ` | Identifica el elemento dentro de la lista de React mediante ` {nombre} `. |
| 227 | ` className="flex w-full items-center gap-4 rounded-lg py-3 text-left hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center gap-4 rounded-lg py-3 text-left hover:bg-slate-50" `. |
| 228 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` <span className="rounded-xl bg-slate-100 p-3 text-sky-600"> ` | Agrupa contenido dentro de una línea. |
| 230 | ` <Icono size={21} /> ` | Renderiza el componente ` Icono `. |
| 231 | ` </span> ` | Cierra el elemento ` span `. |
| 233 | ` <span className="flex-1 text-base font-semibold text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 234 | ` {nombre} ` | Aporta texto o contenido al elemento abierto. |
| 235 | ` </span> ` | Cierra el elemento ` span `. |
| 237 | ` <ChevronRight ` | Completa la declaración o expresión en ` MenuInicio ` con el fragmento indicado. |
| 238 | ` size={19} ` | Asigna o pasa ` {19} ` al nombre ` size `. |
| 239 | ` className="text-slate-400" ` | Aplica clases de estilo mediante ` "text-slate-400" `. |
| 240 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` </Link> ` | Cierra el elemento ` Link `. |
| 242 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` </div> ` | Cierra el elemento ` div `. |
| 244 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` </div> ` | Cierra el elemento ` div `. |
| 247 | ` </section> ` | Cierra el elemento ` section `. |
| 248 | ` </div> ` | Cierra el elemento ` div `. |
| 249 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` // ============================================ ` | Comentario o separador visual del código. |
| 253 | ` // INICIO - BOVIMEC V2 ` | Comentario que describe ` INICIO - BOVIMEC V2 `. |
| 254 | ` // ============================================ ` | Comentario o separador visual del código. |
| 255 | ` // =========================================== ` | Comentario o separador visual del código. |
| 256 | ` // TARJETA DEL LOTE - CONTEO REAL DE CABEZAS ` | Comentario que describe ` TARJETA DEL LOTE - CONTEO REAL DE CABEZAS `. |
| 257 | ` // =========================================== ` | Comentario o separador visual del código. |
| 259 | ` function ConteoCabezasTarjetaV2({ ` | Declara una función con el nombre ` ConteoCabezasTarjetaV2 `. |
| 260 | ` lote, ` | Incluye ` lote ` en la lista de elementos, argumentos o campos actual. |
| 261 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` lote: LoteAdministrativo; ` | Especifica el valor o tipo de ` lote ` mediante ` LoteAdministrativo `. |
| 263 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` const [resumen, setResumen] = ` | Declara ` [resumen, setResumen] ` con el tipo o valor que sigue. |
| 265 | ` useState<ResumenCabezasLoteV2 \| null>(null); ` | Completa la declaración o expresión en ` ConteoCabezasTarjetaV2 ` con el fragmento indicado. |
| 267 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 268 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 269 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 271 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 272 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 274 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 275 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 276 | ` setResumen(null); ` | Invoca ` setResumen ` con los argumentos indicados. |
| 278 | ` void obtenerResumenCabezasLoteV2( ` | Invoca ` obtenerResumenCabezasLoteV2 ` con los argumentos indicados. |
| 279 | ` lote.id, ` | Incluye ` lote.id ` en la lista de elementos, argumentos o campos actual. |
| 280 | ` controlador.signal ` | Completa la declaración o expresión en ` ConteoCabezasTarjetaV2 ` con el fragmento indicado. |
| 281 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` .then((datos) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 283 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 284 | ` setResumen(datos); ` | Invoca ` setResumen ` con los argumentos indicados. |
| 285 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 288 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 289 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 290 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ConteoCabezasTarjetaV2 ` con el fragmento indicado. |
| 291 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 292 | ` : "No se pudo consultar el conteo." ` | Continúa la expresión con ` : "No se pudo consultar el conteo." `. |
| 293 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 297 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 298 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 299 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 300 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 303 | ` }, [lote.id, recarga]); ` | Completa la declaración o expresión en ` ConteoCabezasTarjetaV2 ` con el fragmento indicado. |
| 305 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 306 | ` function actualizar(evento: Event) { ` | Declara una función con el nombre ` actualizar `. |
| 307 | ` const detalle = ( ` | Declara ` detalle ` y le asigna ` ( `. |
| 308 | ` evento as CustomEvent<{ loteId?: string \| number }> ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 309 | ` ).detail; ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 311 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 312 | ` !detalle?.loteId \|\| ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 313 | ` String(detalle.loteId) === String(lote.id) ` | Invoca ` String ` con los argumentos indicados. |
| 314 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` setRecarga((n) => n + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` window.addEventListener( ` | Asocia la función indicada a un evento. |
| 320 | ` "bovimec:lote-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` lote-actualizado" `. |
| 321 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 322 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 325 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 326 | ` "bovimec:lote-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` lote-actualizado" `. |
| 327 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 328 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 329 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 330 | ` }, [lote.id]); ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 332 | ` const inicial = lote.cantidadInicial; ` | Declara ` inicial ` y le asigna ` lote.cantidadInicial `. |
| 334 | ` if (cargando) { ` | Decide si ejecuta la rama según ` (cargando) `. |
| 335 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 336 | ` <p className="mt-3 flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 337 | ` <RefreshCw size={15} className="animate-spin" /> ` | Renderiza el componente ` RefreshCw `. |
| 338 | ` Consultando cabezas... ` | Aporta texto o contenido al elemento abierto. |
| 339 | ` </p> ` | Cierra el elemento ` p `. |
| 340 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 343 | ` if (error \|\| !resumen) { ` | Decide si ejecuta la rama según ` (error \|\| !resumen) `. |
| 344 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 345 | ` <div className="mt-3 space-y-1"> ` | Agrupa elementos en un contenedor. |
| 346 | ` <p className="font-semibold text-slate-700"> ` | Añade un párrafo. |
| 347 | ` {inicial} bovinos iniciados ` | Aporta texto o contenido al elemento abierto. |
| 348 | ` </p> ` | Cierra el elemento ` p `. |
| 350 | ` <p className="text-xs text-amber-700"> ` | Añade un párrafo. |
| 351 | ` Conteo actual sin verificar. ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </p> ` | Cierra el elemento ` p `. |
| 354 | ` <button ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 355 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 356 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 357 | ` className="text-xs font-bold text-emerald-700 underline" ` | Aplica clases de estilo mediante ` "text-xs font-bold text-emerald-700 underline" `. |
| 358 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` Reintentar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 360 | ` </button> ` | Cierra el elemento ` button `. |
| 361 | ` </div> ` | Cierra el elemento ` div `. |
| 362 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` if (!resumen.modoCompatible) { ` | Decide si ejecuta la rama según ` (!resumen.modoCompatible) `. |
| 366 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 367 | ` <div className="mt-3 space-y-1"> ` | Agrupa elementos en un contenedor. |
| 368 | ` <p className="font-semibold text-slate-700"> ` | Añade un párrafo. |
| 369 | ` {resumen.cantidadInicial} bovinos iniciados ` | Aporta texto o contenido al elemento abierto. |
| 370 | ` </p> ` | Cierra el elemento ` p `. |
| 372 | ` <p className="text-xs text-amber-700"> ` | Añade un párrafo. |
| 373 | ` Inventario pendiente de conciliación. ` | Aporta texto o contenido al elemento abierto. |
| 374 | ` </p> ` | Cierra el elemento ` p `. |
| 375 | ` </div> ` | Cierra el elemento ` div `. |
| 376 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 377 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 380 | ` <div className="mt-3 space-y-2"> ` | Agrupa elementos en un contenedor. |
| 382 | ` <p className="flex items-center gap-2 text-sm font-semibold text-slate-700"> ` | Añade un párrafo. |
| 383 | ` <Beef size={16} /> ` | Renderiza el componente ` Beef `. |
| 385 | ` {resumen.cantidadInicial} iniciados ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` <span className="text-emerald-700"> ` | Agrupa contenido dentro de una línea. |
| 387 | ` {resumen.cabezasActuales} vivos ` | Aporta texto o contenido al elemento abierto. |
| 388 | ` </span> ` | Cierra el elemento ` span `. |
| 389 | ` </p> ` | Cierra el elemento ` p `. |
| 391 | ` <p className="text-sm font-extrabold text-amber-600"> ` | Añade un párrafo. |
| 392 | ` {resumen.cabezasActuales} por vender ` | Aporta texto o contenido al elemento abierto. |
| 393 | ` </p> ` | Cierra el elemento ` p `. |
| 395 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 396 | ` {resumen.bajas} bajas ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 397 | ` {resumen.ventasConfirmadas} vendidos ` | Aporta texto o contenido al elemento abierto. |
| 398 | ` </p> ` | Cierra el elemento ` p `. |
| 400 | ` {resumen.ventasPendientes > 0 && ( ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 401 | ` <p className="text-xs text-violet-700"> ` | Añade un párrafo. |
| 402 | ` {resumen.ventasPendientes} cabezas en ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` ventas pendientes de confirmar ` | Aporta texto o contenido al elemento abierto. |
| 404 | ` </p> ` | Cierra el elemento ` p `. |
| 405 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` </div> ` | Cierra el elemento ` div `. |
| 407 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` function InicioV2() { ` | Declara una función con el nombre ` InicioV2 `. |
| 410 | ` const { lotes, cargando, error, actualizar } = useLotes(); ` | Invoca ` useLotes ` con los argumentos indicados y guarda el resultado en ` { lotes, cargando, error, actualizar } `. |
| 411 | ` const navegar = useNavigate(); ` | Obtiene la función de navegación de React Router y guarda el resultado en ` navegar `. |
| 413 | ` const [parametros, setParametros] = useSearchParams(); ` | Accede a los parámetros de la URL y guarda el resultado en ` [parametros, setParametros] `. |
| 414 | ` const menuAbierto = parametros.get("menu") === "abierto"; ` | Invoca ` parametros.get ` con los argumentos indicados y guarda el resultado en ` menuAbierto `. |
| 415 | ` const verReportes = parametros.get("vista") === "reportes"; ` | Invoca ` parametros.get ` con los argumentos indicados y guarda el resultado en ` verReportes `. |
| 416 | ` function mostrarMenu(abierto: boolean) { ` | Declara una función con el nombre ` mostrarMenu `. |
| 417 | ` const siguientes = new URLSearchParams(parametros); ` | Invoca ` URLSearchParams ` con los argumentos indicados y guarda el resultado en ` siguientes `. |
| 418 | ` if (abierto) siguientes.set("menu", "abierto"); ` | Decide si ejecuta la rama según ` (abierto) siguientes.set("menu", "abierto"); `. |
| 419 | ` else siguientes.delete("menu"); ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 420 | ` setParametros(siguientes, { replace: true }); ` | Invoca ` setParametros ` con los argumentos indicados. |
| 421 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` const [consejoVisible, setConsejoVisible] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [consejoVisible, setConsejoVisible] `. |
| 423 | ` const [crearAbierto, setCrearAbierto] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [crearAbierto, setCrearAbierto] `. |
| 425 | ` const [editarLote, setEditarLote] = ` | Declara ` [editarLote, setEditarLote] ` con el tipo o valor que sigue. |
| 426 | ` useState<LoteAdministrativo \| null>(null); ` | Completa la declaración o expresión en ` mostrarMenu ` con el fragmento indicado. |
| 427 | ` const [loteParaEliminar, setLoteParaEliminar] = useState<LoteAdministrativo \| null>(null); ` | Declara ` [loteParaEliminar, setLoteParaEliminar] ` y le asigna ` useState<LoteAdministrativo \| null>(null) `. |
| 428 | ` const [eliminando, setEliminando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [eliminando, setEliminando] `. |
| 429 | ` const [errorEliminar, setErrorEliminar] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorEliminar, setErrorEliminar] `. |
| 430 | ` const [saliendo, setSaliendo] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [saliendo, setSaliendo] `. |
| 431 | ` const [errorSesion, setErrorSesion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorSesion, setErrorSesion] `. |
| 433 | ` const disponibles = lotes.filter((lote) => !lote.archivadoEn); ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` disponibles `. |
| 434 | ` const archivados = lotes.filter((lote) => lote.archivadoEn); ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` archivados `. |
| 435 | ` const activos = disponibles.filter((lote) => lote.estado === "ACTIVO").length; ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` activos `. |
| 436 | ` const inactivos = disponibles.length - activos; ` | Declara ` inactivos ` y le asigna ` disponibles.length - activos `. |
| 438 | ` async function salir() { ` | Declara una función con el nombre ` salir `. |
| 439 | ` setSaliendo(true); ` | Invoca ` setSaliendo ` con los argumentos indicados. |
| 440 | ` setErrorSesion(""); ` | Invoca ` setErrorSesion ` con los argumentos indicados. |
| 441 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 442 | ` await cerrarSesion(); ` | Invoca ` cerrarSesion ` con los argumentos indicados. |
| 443 | ` navegar("/login", { replace: true }); ` | Invoca ` navegar ` con los argumentos indicados. |
| 444 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 445 | ` setErrorSesion(error instanceof Error ? error.message : "No se pudo cerrar la sesión."); ` | Invoca ` setErrorSesion ` con los argumentos indicados. |
| 446 | ` setSaliendo(false); ` | Invoca ` setSaliendo ` con los argumentos indicados. |
| 447 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 448 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` async function confirmarEliminarLote() { ` | Declara una función con el nombre ` confirmarEliminarLote `. |
| 451 | ` if (!loteParaEliminar \|\| eliminando) return; ` | Decide si ejecuta la rama según ` (!loteParaEliminar \|\| eliminando) return; `. |
| 452 | ` setEliminando(true); ` | Invoca ` setEliminando ` con los argumentos indicados. |
| 453 | ` setErrorEliminar(""); ` | Invoca ` setErrorEliminar ` con los argumentos indicados. |
| 454 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 455 | ` await archivarLote(Number(loteParaEliminar.id)); ` | Invoca ` archivarLote ` con los argumentos indicados. |
| 456 | ` setLoteParaEliminar(null); ` | Invoca ` setLoteParaEliminar ` con los argumentos indicados. |
| 457 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 458 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 459 | ` setErrorEliminar(error instanceof Error ? error.message : "No se pudo eliminar el lote."); ` | Invoca ` setErrorEliminar ` con los argumentos indicados. |
| 460 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 461 | ` setEliminando(false); ` | Invoca ` setEliminando ` con los argumentos indicados. |
| 462 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 467 | ` <div className="bm-inicio"> ` | Agrupa elementos en un contenedor. |
| 468 | ` <aside className="bm-rail"> ` | Abre el elemento ` aside `. |
| 469 | ` <Link to="/" className="bm-brand" aria-label="BoviMec, inicio"> ` | Crea un enlace entre pantallas de React Router. |
| 470 | ` <span className="bm-crest" aria-hidden="true"><Shield /><Beef /></span> ` | Agrupa contenido dentro de una línea. |
| 471 | ` <span className="bm-brand-name">Bovi<span>Mec</span></span> ` | Agrupa contenido dentro de una línea. |
| 472 | ` <span className="bm-brand-caption">Gestión ganadera</span> ` | Agrupa contenido dentro de una línea. |
| 473 | ` </Link> ` | Cierra el elemento ` Link `. |
| 475 | ` <nav className="bm-nav" aria-label="Navegación principal"> ` | Agrupa los enlaces de navegación. |
| 476 | ` <Link to="/" aria-current={!verReportes ? "page" : undefined}> ` | Crea un enlace entre pantallas de React Router. |
| 477 | ` <House size={20} aria-hidden="true" /> <span>Inicio</span> ` | Renderiza el componente ` House `. |
| 478 | ` </Link> ` | Cierra el elemento ` Link `. |
| 479 | ` <Link to="/?vista=reportes" aria-current={verReportes ? "page" : undefined}> ` | Crea un enlace entre pantallas de React Router. |
| 480 | ` <LayoutGrid size={20} aria-hidden="true" /> <span>Reportes</span> ` | Renderiza el componente ` LayoutGrid `. |
| 481 | ` </Link> ` | Cierra el elemento ` Link `. |
| 482 | ` <Link to="/compras"><ShoppingCart size={20} aria-hidden="true" /> <span>Compras</span></Link> ` | Crea un enlace entre pantallas de React Router. |
| 483 | ` <Link to="/perfil"><Settings size={20} aria-hidden="true" /> <span>Perfil</span></Link> ` | Crea un enlace entre pantallas de React Router. |
| 484 | ` <button type="button" onClick={salir} disabled={saliendo}> ` | Presenta un botón de acción. |
| 485 | ` <LogOut size={20} aria-hidden="true" /> <span>{saliendo ? "Saliendo…" : "Cerrar sesión"}</span> ` | Renderiza el componente ` LogOut `. |
| 486 | ` </button> ` | Cierra el elemento ` button `. |
| 487 | ` </nav> ` | Cierra el elemento ` nav `. |
| 488 | ` {errorSesion && <p role="alert" className="bm-rail-error">{errorSesion}</p>} ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 489 | ` </aside> ` | Cierra el elemento ` aside `. |
| 491 | ` <div className="bm-dashboard"> ` | Agrupa elementos en un contenedor. |
| 492 | ` <header className="bm-hero"> ` | Identifica el encabezado de la página o sección. |
| 493 | ` <div className="bm-wrap"> ` | Agrupa elementos en un contenedor. |
| 494 | ` <div className="bm-toolbar"> ` | Agrupa elementos en un contenedor. |
| 495 | ` <h1>BoviMec</h1> ` | Muestra el encabezado principal. |
| 496 | ` <div className="bm-toolbar-actions"> ` | Agrupa elementos en un contenedor. |
| 497 | ` <Link to="/perfil" className="bm-user-pill"> ` | Crea un enlace entre pantallas de React Router. |
| 498 | ` <UserRound size={18} aria-hidden="true" /> <span>Administrador</span> ` | Renderiza el componente ` UserRound `. |
| 499 | ` </Link> ` | Cierra el elemento ` Link `. |
| 500 | ` <Link to="/recursos/notificaciones" aria-label="Notificaciones"> ` | Crea un enlace entre pantallas de React Router. |
| 501 | ` <Bell size={19} /> ` | Renderiza el componente ` Bell `. |
| 502 | ` </Link> ` | Cierra el elemento ` Link `. |
| 503 | ` <button type="button" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={menuAbierto} ` | Presenta un botón de acción. |
| 504 | ` onClick={() => mostrarMenu(true)}> ` | Define la acción al pulsar mediante ` {() => mostrarMenu(true)}> `. |
| 505 | ` <Menu size={20} /> ` | Renderiza el componente ` Menu `. |
| 506 | ` </button> ` | Cierra el elemento ` button `. |
| 507 | ` </div> ` | Cierra el elemento ` div `. |
| 508 | ` </div> ` | Cierra el elemento ` div `. |
| 509 | ` <BalanceGeneralInicioV2 /> ` | Renderiza el componente ` BalanceGeneralInicioV2 `. |
| 510 | ` </div> ` | Cierra el elemento ` div `. |
| 511 | ` </header> ` | Cierra el elemento ` header `. |
| 513 | ` <main className="bm-wrap bm-main"> ` | Identifica el contenido principal. |
| 514 | ` {!verReportes && consejoVisible && ( ` | Aporta texto o contenido al elemento abierto. |
| 515 | ` <aside className="bm-tip" aria-labelledby="consejo-ganadero"> ` | Abre el elemento ` aside `. |
| 516 | ` <Lightbulb size={34} className="bm-tip-icon" aria-hidden="true" /> ` | Renderiza el componente ` Lightbulb `. |
| 517 | ` <div> ` | Agrupa elementos en un contenedor. |
| 518 | ` <h2 id="consejo-ganadero">Consejo de la semana</h2> ` | Muestra el encabezado de una sección. |
| 519 | ` <p>Registra tus lotes y controla el peso de cada bovino para conocer su evolución.</p> ` | Añade un párrafo. |
| 520 | ` </div> ` | Cierra el elemento ` div `. |
| 521 | ` <button type="button" onClick={() => setConsejoVisible(false)} aria-label="Cerrar consejo"> ` | Presenta un botón de acción. |
| 522 | ` <X size={19} /> ` | Renderiza el componente ` X `. |
| 523 | ` </button> ` | Cierra el elemento ` button `. |
| 524 | ` </aside> ` | Cierra el elemento ` aside `. |
| 525 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 527 | ` <div className="bm-section-heading"> ` | Agrupa elementos en un contenedor. |
| 528 | ` <h2>{verReportes ? <LayoutGrid size={29} aria-hidden="true" /> : <Beef size={30} aria-hidden="true" />} ` | Muestra el encabezado de una sección. |
| 529 | ` {verReportes ? "Reportes por lote" : "Mis lotes"} ` | Aporta texto o contenido al elemento abierto. |
| 530 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 531 | ` {!verReportes && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 532 | ` <div className="bm-counts"> ` | Agrupa elementos en un contenedor. |
| 533 | ` <span className="bm-status bm-status-active">{activos} {activos === 1 ? "activo" : "activos"}</span> ` | Agrupa contenido dentro de una línea. |
| 534 | ` <span className="bm-status">{inactivos} {inactivos === 1 ? "inactivo" : "inactivos"}</span> ` | Agrupa contenido dentro de una línea. |
| 535 | ` </div> ` | Cierra el elemento ` div `. |
| 536 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` </div> ` | Cierra el elemento ` div `. |
| 539 | ` {cargando && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 540 | ` <p role="status" className="bm-list-feedback"> ` | Añade un párrafo. |
| 541 | ` <RefreshCw size={18} className="animate-spin" /> Cargando lotes… ` | Renderiza el componente ` RefreshCw `. |
| 542 | ` </p> ` | Cierra el elemento ` p `. |
| 543 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 544 | ` {error && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 545 | ` <p role="alert" className="bm-list-feedback bm-list-error"> ` | Añade un párrafo. |
| 546 | ` {error} <button type="button" onClick={actualizar}>Reintentar</button> ` | Aporta texto o contenido al elemento abierto. |
| 547 | ` </p> ` | Cierra el elemento ` p `. |
| 548 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` {verReportes ? ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 551 | ` lotes.length === 0 && !cargando && !error ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 552 | ` ? <p className="bm-list-feedback">Crea un lote para consultar sus informes.</p> ` | Continúa la expresión con ` ? <p className="bm-list-feedback">Crea un lote para consultar sus informes.</p> `. |
| 553 | ` : ( ` | Continúa la expresión con ` : ( `. |
| 554 | ` <ul className="bm-report-list"> ` | Abre el elemento ` ul `. |
| 555 | ` {lotes.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 556 | ` <li key={lote.id}> ` | Abre el elemento ` li `. |
| 557 | ` <Link to={"/lotes/" + lote.id + (lote.archivadoEn ? "" : "?tab=gestion&gestion=reportes")}> ` | Crea un enlace entre pantallas de React Router. |
| 558 | ` <span>{lote.nombre} <small>{lote.codigo}</small></span> ` | Agrupa contenido dentro de una línea. |
| 559 | ` {lote.archivadoEn && <span className="bm-status">Lote no disponible</span>} ` | Aporta texto o contenido al elemento abierto. |
| 560 | ` <span className="bm-report-action">Ver informes <ChevronRight size={18} aria-hidden="true" /></span> ` | Agrupa contenido dentro de una línea. |
| 561 | ` </Link> ` | Cierra el elemento ` Link `. |
| 562 | ` </li> ` | Cierra el elemento ` li `. |
| 563 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 564 | ` </ul> ` | Cierra el elemento ` ul `. |
| 565 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 566 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 567 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` <div className="bm-lot-board"> ` | Agrupa elementos en un contenedor. |
| 569 | ` <div className="bm-lot-grid"> ` | Agrupa elementos en un contenedor. |
| 570 | ` {disponibles.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 571 | ` <article key={lote.id} className="bm-lot-card"> ` | Abre el elemento ` article `. |
| 572 | ` <div className="bm-lot-top"> ` | Agrupa elementos en un contenedor. |
| 573 | ` <span className={"bm-status " + (lote.estado === "ACTIVO" ? "bm-status-active" : "")}> ` | Agrupa contenido dentro de una línea. |
| 574 | ` {lote.estado === "ACTIVO" ? "Activo" : "Inactivo"} ` | Aporta texto o contenido al elemento abierto. |
| 575 | ` </span> ` | Cierra el elemento ` span `. |
| 576 | ` <div className="bm-lot-actions"> ` | Agrupa elementos en un contenedor. |
| 577 | ` <button type="button" title="Editar lote" aria-label={"Editar lote " + lote.nombre} ` | Presenta un botón de acción. |
| 578 | ` onClick={() => setEditarLote(lote)}><Pencil size={17} /></button> ` | Define la acción al pulsar mediante ` {() => setEditarLote(lote)}><Pencil size={17} /></button> `. |
| 579 | ` <button type="button" title="Eliminar lote" aria-label={"Eliminar lote " + lote.nombre} ` | Presenta un botón de acción. |
| 580 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 581 | ` setErrorEliminar(""); ` | Invoca ` setErrorEliminar ` con los argumentos indicados. |
| 582 | ` setLoteParaEliminar(lote); ` | Invoca ` setLoteParaEliminar ` con los argumentos indicados. |
| 583 | ` }}><Trash2 size={17} /></button> ` | Aporta texto o contenido al elemento abierto. |
| 584 | ` </div> ` | Cierra el elemento ` div `. |
| 585 | ` </div> ` | Cierra el elemento ` div `. |
| 586 | ` <div className="bm-lot-body"> ` | Agrupa elementos en un contenedor. |
| 587 | ` <div className="bm-lot-photo" aria-hidden="true" /> ` | Agrupa elementos en un contenedor. |
| 588 | ` <div className="bm-lot-description"> ` | Agrupa elementos en un contenedor. |
| 589 | ` <h3><Link to={"/lotes/" + lote.id}>{lote.nombre}</Link></h3> ` | Abre el elemento ` h3 `. |
| 590 | ` <p className="bm-lot-code">{lote.codigo}</p> ` | Añade un párrafo. |
| 591 | ` <ConteoCabezasTarjetaV2 lote={lote} /> ` | Renderiza el componente ` ConteoCabezasTarjetaV2 `. |
| 592 | ` <p className="bm-lot-date"> ` | Añade un párrafo. |
| 593 | ` <CalendarDays size={15} aria-hidden="true" /> ` | Renderiza el componente ` CalendarDays `. |
| 594 | ` {lote.fechaInicio ? "Inicio " : "Creado "} ` | Aporta texto o contenido al elemento abierto. |
| 595 | ` <time dateTime={lote.fechaInicio \|\| lote.fechaCreacion.slice(0, 10)}> ` | Abre el elemento ` time `. |
| 596 | ` {new Intl.DateTimeFormat("es-BO", { timeZone: "UTC", dateStyle: "short" }) ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados. |
| 597 | ` .format(new Date(lote.fechaInicio \|\| lote.fechaCreacion))} ` | Invoca ` .format ` con los argumentos indicados. |
| 598 | ` </time> ` | Cierra el elemento ` time `. |
| 599 | ` </p> ` | Cierra el elemento ` p `. |
| 600 | ` </div> ` | Cierra el elemento ` div `. |
| 601 | ` </div> ` | Cierra el elemento ` div `. |
| 602 | ` <Link to={"/lotes/" + lote.id} className="bm-manage"> ` | Crea un enlace entre pantallas de React Router. |
| 603 | ` Administrar lote <ChevronRight size={18} aria-hidden="true" /> ` | Aporta texto o contenido al elemento abierto. |
| 604 | ` </Link> ` | Cierra el elemento ` Link `. |
| 605 | ` </article> ` | Cierra el elemento ` article `. |
| 606 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 607 | ` {!cargando && !error && disponibles.length === 0 && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 608 | ` <p className="bm-list-feedback">No hay lotes disponibles. Puedes crear uno nuevo.</p> ` | Añade un párrafo. |
| 609 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 610 | ` </div> ` | Cierra el elemento ` div `. |
| 612 | ` <button type="button" className="bm-new-card" onClick={() => setCrearAbierto(true)}> ` | Presenta un botón de acción. |
| 613 | ` <span className="bm-new-icon" aria-hidden="true"><Beef size={45} /></span> ` | Agrupa contenido dentro de una línea. |
| 614 | ` <span className="bm-new-label"><Plus size={22} aria-hidden="true" /> Nuevo lote</span> ` | Agrupa contenido dentro de una línea. |
| 615 | ` </button> ` | Cierra el elemento ` button `. |
| 616 | ` </div> ` | Cierra el elemento ` div `. |
| 618 | ` {archivados.length > 0 && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 619 | ` <section className="bm-archive" aria-labelledby="lotes-no-disponibles"> ` | Abre el elemento ` section `. |
| 620 | ` <h2 id="lotes-no-disponibles">Lotes no disponibles</h2> ` | Muestra el encabezado de una sección. |
| 621 | ` <ul className="bm-report-list"> ` | Abre el elemento ` ul `. |
| 622 | ` {archivados.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 623 | ` <li key={lote.id}> ` | Abre el elemento ` li `. |
| 624 | ` <Link to={"/lotes/" + lote.id}> ` | Crea un enlace entre pantallas de React Router. |
| 625 | ` <span>{lote.nombre} <small>{lote.codigo}</small></span> ` | Agrupa contenido dentro de una línea. |
| 626 | ` <span className="bm-report-action">Ver informe <ChevronRight size={18} aria-hidden="true" /></span> ` | Agrupa contenido dentro de una línea. |
| 627 | ` </Link> ` | Cierra el elemento ` Link `. |
| 628 | ` </li> ` | Cierra el elemento ` li `. |
| 629 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 630 | ` </ul> ` | Cierra el elemento ` ul `. |
| 631 | ` </section> ` | Cierra el elemento ` section `. |
| 632 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 633 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` </main> ` | Cierra el elemento ` main `. |
| 636 | ` <div className="bm-landscape" aria-hidden="true" /> ` | Agrupa elementos en un contenedor. |
| 637 | ` </div> ` | Cierra el elemento ` div `. |
| 639 | ` {menuAbierto && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 640 | ` <MenuInicio cerrar={() => mostrarMenu(false)} /> ` | Renderiza el componente ` MenuInicio `. |
| 641 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 643 | ` {crearAbierto && ( ` | Aporta texto o contenido al elemento abierto. |
| 644 | ` <FormularioLote ` | Aporta texto o contenido al elemento abierto. |
| 645 | ` onCerrar={() => setCrearAbierto(false)} ` | Configura el atributo ` onCerrar ` mediante ` {() => setCrearAbierto(false)} `. |
| 646 | ` onGuardado={() => { ` | Configura el atributo ` onGuardado ` mediante ` {() => { `. |
| 647 | ` setCrearAbierto(false); ` | Invoca ` setCrearAbierto ` con los argumentos indicados. |
| 648 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 649 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 650 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 651 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 653 | ` {editarLote && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 654 | ` <FormularioEditarLote ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 655 | ` lote={editarLote} ` | Asigna o pasa ` {editarLote} ` al nombre ` lote `. |
| 656 | ` onCerrar={() => setEditarLote(null)} ` | Asigna o pasa ` {() => setEditarLote(null)} ` al nombre ` onCerrar `. |
| 657 | ` onGuardado={() => { ` | Asigna o pasa ` {() => { ` al nombre ` onGuardado `. |
| 658 | ` setEditarLote(null); ` | Invoca ` setEditarLote ` con los argumentos indicados. |
| 659 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 660 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 661 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 662 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 663 | ` {loteParaEliminar && ( ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 664 | ` <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"> ` | Agrupa elementos en un contenedor. |
| 665 | ` <section role="alertdialog" aria-modal="true" aria-labelledby="eliminar-lote-titulo" ` | Abre el elemento ` section `. |
| 666 | ` aria-describedby="eliminar-lote-descripcion" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"> ` | Configura el atributo ` aria-describedby ` mediante ` "eliminar-lote-descripcion" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"> `. |
| 667 | ` <h2 id="eliminar-lote-titulo" className="text-xl font-bold">Eliminar lote</h2> ` | Muestra el encabezado de una sección. |
| 668 | ` <p id="eliminar-lote-descripcion" className="mt-3 text-sm text-slate-700"> ` | Añade un párrafo. |
| 669 | ` «{loteParaEliminar.nombre}» figurará como lote no disponible. Sus registros seguirán en los informes. ` | Aporta texto o contenido al elemento abierto. |
| 670 | ` </p> ` | Cierra el elemento ` p `. |
| 671 | ` {errorEliminar && <p role="alert" className="mt-3 text-sm text-red-700">{errorEliminar}</p>} ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 672 | ` <div className="mt-5 flex flex-wrap justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 673 | ` <button type="button" autoFocus disabled={eliminando} onClick={() => setLoteParaEliminar(null)} ` | Presenta un botón de acción. |
| 674 | ` className="rounded-xl border px-4 py-2 font-semibold disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-xl border px-4 py-2 font-semibold disabled:opacity-50"> `. |
| 675 | ` Cancelar ` | Aporta texto o contenido al elemento abierto. |
| 676 | ` </button> ` | Cierra el elemento ` button `. |
| 677 | ` <button type="button" disabled={eliminando} onClick={confirmarEliminarLote} ` | Presenta un botón de acción. |
| 678 | ` className="rounded-xl bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-50"> `. |
| 679 | ` {eliminando ? "Eliminando…" : "Eliminar lote"} ` | Aporta texto o contenido al elemento abierto. |
| 680 | ` </button> ` | Cierra el elemento ` button `. |
| 681 | ` </div> ` | Cierra el elemento ` div `. |
| 682 | ` </section> ` | Cierra el elemento ` section `. |
| 683 | ` </div> ` | Cierra el elemento ` div `. |
| 684 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 685 | ` </div> ` | Cierra el elemento ` div `. |
| 686 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 687 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 689 | ` // ============================================ ` | Comentario o separador visual del código. |
| 690 | ` // CINCO PESTAÑAS DEL LOTE ` | Comentario que describe ` CINCO PESTAÑAS DEL LOTE `. |
| 691 | ` // ============================================ ` | Comentario o separador visual del código. |
| 693 | ` const pestañas = [ ` | Declara ` pestañas ` y le asigna ` [ `. |
| 694 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 695 | ` id: "ventas", ` | Especifica el valor o tipo de ` id ` mediante ` "ventas" `. |
| 696 | ` nombre: "Ventas", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Ventas" `. |
| 697 | ` icono: ShoppingCart, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingCart `. |
| 698 | ` color: "#7b61d1", ` | Especifica el valor o tipo de ` color ` mediante ` "#7b61d1" `. |
| 699 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 701 | ` id: "gastos", ` | Especifica el valor o tipo de ` id ` mediante ` "gastos" `. |
| 702 | ` nombre: "Gastos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Gastos" `. |
| 703 | ` icono: Receipt, ` | Especifica el valor o tipo de ` icono ` mediante ` Receipt `. |
| 704 | ` color: "#dc7965", ` | Especifica el valor o tipo de ` color ` mediante ` "#dc7965" `. |
| 705 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 706 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 707 | ` id: "ingresos", ` | Especifica el valor o tipo de ` id ` mediante ` "ingresos" `. |
| 708 | ` nombre: "Ingresos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Ingresos" `. |
| 709 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 710 | ` color: "#10b79e", ` | Especifica el valor o tipo de ` color ` mediante ` "#10b79e" `. |
| 711 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 712 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 713 | ` id: "control", ` | Especifica el valor o tipo de ` id ` mediante ` "control" `. |
| 714 | ` nombre: "Control", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Control" `. |
| 715 | ` icono: Activity, ` | Especifica el valor o tipo de ` icono ` mediante ` Activity `. |
| 716 | ` color: "#edaa39", ` | Especifica el valor o tipo de ` color ` mediante ` "#edaa39" `. |
| 717 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 718 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` id: "gestion", ` | Especifica el valor o tipo de ` id ` mediante ` "gestion" `. |
| 720 | ` nombre: "Gestión", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Gestión" `. |
| 721 | ` icono: LayoutGrid, ` | Especifica el valor o tipo de ` icono ` mediante ` LayoutGrid `. |
| 722 | ` color: "#795ad2", ` | Especifica el valor o tipo de ` color ` mediante ` "#795ad2" `. |
| 723 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 724 | ` ] as const; ` | Completa la declaración o expresión en ` confirmarEliminarLote ` con el fragmento indicado. |
| 726 | ` function Vacio({ ` | Declara una función con el nombre ` Vacio `. |
| 727 | ` icono: Icono, ` | Especifica el valor o tipo de ` icono ` mediante ` Icono `. |
| 728 | ` texto, ` | Incluye ` texto ` en la lista de elementos, argumentos o campos actual. |
| 729 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 730 | ` icono: typeof ShoppingCart; ` | Especifica el valor o tipo de ` icono ` mediante ` typeof ShoppingCart `. |
| 731 | ` texto: string; ` | Especifica el valor o tipo de ` texto ` mediante ` string `. |
| 732 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 733 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 734 | ` <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4 text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 735 | ` <Icono size={65} strokeWidth={1.5} /> ` | Renderiza el componente ` Icono `. |
| 737 | ` <p className="max-w-xs text-lg font-semibold"> ` | Añade un párrafo. |
| 738 | ` {texto} ` | Aporta texto o contenido al elemento abierto. |
| 739 | ` </p> ` | Cierra el elemento ` p `. |
| 740 | ` </div> ` | Cierra el elemento ` div `. |
| 741 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 742 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 744 | ` /* ============================================ ` | Comentario o separador visual del código. |
| 745 | ` RESUMEN REAL DE VENTAS POR LOTE ` | Comentario que describe ` RESUMEN REAL DE VENTAS POR LOTE `. |
| 746 | ` Utiliza GraphQL existente de BoviMec-V2 ` | Comentario que describe ` Utiliza GraphQL existente de BoviMec-V2 `. |
| 747 | ` ============================================ */ ` | Comentario o separador visual del código. |
| 749 | ` type ResumenVentaReal = { ` | Declara un tipo con el nombre ` ResumenVentaReal `. |
| 750 | ` ventasPeriodo: string; ` | Especifica el valor o tipo de ` ventasPeriodo ` mediante ` string `. |
| 751 | ` cobrosPeriodo: string; ` | Especifica el valor o tipo de ` cobrosPeriodo ` mediante ` string `. |
| 752 | ` saldoPendienteActual: string; ` | Especifica el valor o tipo de ` saldoPendienteActual ` mediante ` string `. |
| 753 | ` animalesVendidosPeriodo: number; ` | Especifica el valor o tipo de ` animalesVendidosPeriodo ` mediante ` number `. |
| 754 | ` costoCompraVendidos: string; ` | Especifica el valor o tipo de ` costoCompraVendidos ` mediante ` string `. |
| 755 | ` animalesSinCostoCompra: number; ` | Especifica el valor o tipo de ` animalesSinCostoCompra ` mediante ` number `. |
| 756 | ` margenEstimadoPeriodo: string \| null; ` | Especifica el valor o tipo de ` margenEstimadoPeriodo ` mediante ` string \| null `. |
| 757 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 759 | ` type ResumenVentasProps = { ` | Declara un tipo con el nombre ` ResumenVentasProps `. |
| 760 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 761 | ` fechaInicio: string; ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string `. |
| 762 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 764 | ` function fechaActualBolivia(): string { ` | Declara una función con el nombre ` fechaActualBolivia `. |
| 765 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 766 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 767 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 768 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 769 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 770 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 772 | ` const dato = (tipo: string) => ` | Declara ` dato ` y le asigna ` (tipo: string) => `. |
| 773 | ` partes.find((item) => item.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 775 | `` return `${dato("year")}-${dato("month")}-${dato("day")}`; `` | Devuelve `` `${dato("year")}-${dato("month")}-${dato("day")}` `` al llamador. |
| 776 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 778 | ` function formatoBs(valor: string \| number): string { ` | Declara una función con el nombre ` formatoBs `. |
| 779 | `` return `Bs ${Number(valor).toLocaleString("es-BO", { `` | Devuelve `` `Bs ${Number(valor).toLocaleString("es-BO", { `` al llamador. |
| 780 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 781 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 782 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 783 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 785 | ` function obtenerCookieResumen(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookieResumen `. |
| 786 | ` const encontrado = document.cookie ` | Declara ` encontrado ` y le asigna ` document.cookie `. |
| 787 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 788 | `` .find((parte) => parte.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 790 | ` return encontrado ` | Devuelve ` encontrado ` al llamador. |
| 791 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 792 | ` encontrado.substring(nombre.length + 1) ` | Invoca ` encontrado.substring ` con los argumentos indicados. |
| 793 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 794 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 795 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 797 | `` const CONSULTA_RESUMEN_VENTAS_LOTE = ` `` | Declara ` CONSULTA_RESUMEN_VENTAS_LOTE ` y le asigna `` ` ``. |
| 798 | ` query ResumenVentasRealesLote( ` | Declara una operación GraphQL de tipo ` query ` llamada ` ResumenVentasRealesLote `. |
| 799 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 800 | ` $inicio: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date! `. |
| 801 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 802 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 804 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 805 | ` fechaInicio: $inicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio `. |
| 806 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 807 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 808 | ` ventasPeriodo ` | Solicita los campos GraphQL ` ventasPeriodo ` para esta respuesta. |
| 809 | ` cobrosPeriodo ` | Solicita los campos GraphQL ` cobrosPeriodo ` para esta respuesta. |
| 810 | ` saldoPendienteActual ` | Solicita los campos GraphQL ` saldoPendienteActual ` para esta respuesta. |
| 811 | ` animalesVendidosPeriodo ` | Solicita los campos GraphQL ` animalesVendidosPeriodo ` para esta respuesta. |
| 812 | ` costoCompraVendidos ` | Solicita los campos GraphQL ` costoCompraVendidos ` para esta respuesta. |
| 813 | ` animalesSinCostoCompra ` | Solicita los campos GraphQL ` animalesSinCostoCompra ` para esta respuesta. |
| 814 | ` margenEstimadoPeriodo ` | Solicita los campos GraphQL ` margenEstimadoPeriodo ` para esta respuesta. |
| 815 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 816 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 817 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` function ResumenVentasRealesLote({ ` | Declara una función con el nombre ` ResumenVentasRealesLote `. |
| 820 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 821 | ` fechaInicio, ` | Incluye ` fechaInicio ` en la lista de elementos, argumentos o campos actual. |
| 822 | ` }: ResumenVentasProps) { ` | Completa la declaración o expresión en ` ResumenVentasRealesLote ` con el fragmento indicado. |
| 823 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 824 | ` useState<ResumenVentaReal \| null>(null); ` | Completa la declaración o expresión en ` ResumenVentasRealesLote ` con el fragmento indicado. |
| 826 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 827 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 828 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 830 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 831 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 833 | ` async function cargarResumen() { ` | Declara una función con el nombre ` cargarResumen `. |
| 834 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 835 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 836 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 838 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 839 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 840 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 841 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 842 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 843 | ` signal: controlador.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controlador.signal `. |
| 844 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 845 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 847 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 848 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 849 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 850 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 851 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 853 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 854 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 855 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 856 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 858 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 859 | ` obtenerCookieResumen("csrftoken") \|\| ` | Invoca ` obtenerCookieResumen ` con los argumentos indicados. |
| 860 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 861 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 862 | ` ""; ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 864 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 865 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 866 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 867 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 868 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 870 | ` const fechaFin = fechaActualBolivia(); ` | Invoca ` fechaActualBolivia ` con los argumentos indicados y guarda el resultado en ` fechaFin `. |
| 872 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 873 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 874 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 875 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 876 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 877 | ` signal: controlador.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controlador.signal `. |
| 878 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 879 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 880 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 881 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 882 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 883 | ` query: CONSULTA_RESUMEN_VENTAS_LOTE, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_RESUMEN_VENTAS_LOTE `. |
| 884 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 885 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 886 | ` inicio: fechaInicio, ` | Especifica el valor o tipo de ` inicio ` mediante ` fechaInicio `. |
| 887 | ` fin: fechaFin, ` | Especifica el valor o tipo de ` fin ` mediante ` fechaFin `. |
| 888 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 889 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 890 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 891 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 893 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 894 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 895 | `` `No se pudo consultar el lote. HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 896 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 897 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 899 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 900 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 901 | ` balanceEconomicoLoteV2: ` | Especifica el valor o tipo de ` balanceEconomicoLoteV2 ` con el contenido que sigue. |
| 902 | ` \| ResumenVentaReal ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 903 | ` \| null; ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 904 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 905 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 906 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 908 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 909 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 910 | ` resultado.errors ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 911 | ` .map((item) => item.message) ` | Transforma cada elemento mediante la función indicada. |
| 912 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 913 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 914 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 916 | ` const resumen = ` | Declara ` resumen ` con el tipo o valor que sigue. |
| 917 | ` resultado.data?.balanceEconomicoLoteV2; ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 919 | ` if (!resumen) { ` | Decide si ejecuta la rama según ` (!resumen) `. |
| 920 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 921 | ` "El servidor no devolvió el resumen de ventas." ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 922 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 923 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 926 | ` setDatos(resumen); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 927 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 928 | ` } catch (fallo: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 929 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 930 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 931 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 932 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 933 | ` : "No se pudo cargar el resumen." ` | Continúa la expresión con ` : "No se pudo cargar el resumen." `. |
| 934 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 935 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 936 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 937 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 938 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 939 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 940 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 941 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 943 | ` void cargarResumen(); ` | Invoca ` cargarResumen ` con los argumentos indicados. |
| 945 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 946 | ` }, [loteId, fechaInicio, recarga]); ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 948 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 949 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 950 | ` titulo: "Total ventas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total ventas" `. |
| 951 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 952 | ` ? formatoBs(datos.ventasPeriodo) ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 953 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 954 | ` color: "text-violet-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-violet-700" `. |
| 955 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 956 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 957 | ` titulo: "Cobrado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Cobrado" `. |
| 958 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 959 | ` ? formatoBs(datos.cobrosPeriodo) ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 960 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 961 | ` color: "text-emerald-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-emerald-700" `. |
| 962 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 963 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 964 | ` titulo: "Pendiente de cobro actual", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Pendiente de cobro actual" `. |
| 965 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 966 | ` ? formatoBs(datos.saldoPendienteActual) ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 967 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 968 | ` color: "text-orange-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-orange-700" `. |
| 969 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 971 | ` titulo: "Animales vendidos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Animales vendidos" `. |
| 972 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 973 | ` ? String(datos.animalesVendidosPeriodo) ` | Invoca ` String ` con los argumentos indicados. |
| 974 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 975 | ` color: "text-blue-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-blue-700" `. |
| 976 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 977 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 979 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 980 | ` <section className="space-y-4"> ` | Abre el elemento ` section `. |
| 981 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 982 | ` <div> ` | Agrupa elementos en un contenedor. |
| 983 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 984 | ` Resumen de ventas ` | Aporta texto o contenido al elemento abierto. |
| 985 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 987 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 988 | ` Acumulado desde la creación del lote. ` | Aporta texto o contenido al elemento abierto. |
| 989 | ` El pendiente corresponde al saldo actual. ` | Aporta texto o contenido al elemento abierto. |
| 990 | ` </p> ` | Cierra el elemento ` p `. |
| 991 | ` </div> ` | Cierra el elemento ` div `. |
| 993 | ` <button ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 994 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 995 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 996 | ` setRecarga((valor) => valor + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 997 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 998 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 999 | ` className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50" `. |
| 1000 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1001 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1002 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 1003 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 1004 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1005 | ` Actualizar ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1006 | ` </button> ` | Cierra el elemento ` button `. |
| 1007 | ` </div> ` | Cierra el elemento ` div `. |
| 1009 | ` {error && ( ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1010 | ` <div ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1011 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1012 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 1013 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1014 | ` {error} ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1015 | ` </div> ` | Cierra el elemento ` div `. |
| 1016 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1018 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1019 | ` {tarjetas.map((tarjeta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1020 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1021 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 1022 | ` className="rounded-2xl bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-5 shadow-sm" `. |
| 1023 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1024 | ` <p ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1025 | `` className={`break-words text-xl font-extrabold ${tarjeta.color}`} `` | Aplica clases de estilo mediante `` {`break-words text-xl font-extrabold ${tarjeta.color}`} ``. |
| 1026 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1027 | ` {cargando \|\| error ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1028 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 1029 | ` : tarjeta.valor} ` | Continúa la expresión con ` : tarjeta.valor} `. |
| 1030 | ` </p> ` | Cierra el elemento ` p `. |
| 1032 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1033 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 1034 | ` </p> ` | Cierra el elemento ` p `. |
| 1035 | ` </div> ` | Cierra el elemento ` div `. |
| 1036 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1037 | ` </div> ` | Cierra el elemento ` div `. |
| 1039 | ` {datos && !error && ( ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1040 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5"> ` | Agrupa elementos en un contenedor. |
| 1041 | ` <h3 className="font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 1042 | ` Costos y resultado estimado ` | Aporta texto o contenido al elemento abierto. |
| 1043 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1045 | ` <div className="mt-4 grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 1046 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 1047 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1048 | ` Costo de compra de bovinos vendidos ` | Aporta texto o contenido al elemento abierto. |
| 1049 | ` </p> ` | Cierra el elemento ` p `. |
| 1050 | ` <p className="mt-1 font-bold"> ` | Añade un párrafo. |
| 1051 | ` {formatoBs(datos.costoCompraVendidos)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 1052 | ` </p> ` | Cierra el elemento ` p `. |
| 1053 | ` </div> ` | Cierra el elemento ` div `. |
| 1055 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 1056 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1057 | ` Margen estimado del período ` | Aporta texto o contenido al elemento abierto. |
| 1058 | ` </p> ` | Cierra el elemento ` p `. |
| 1060 | ` <p className="mt-1 font-bold"> ` | Añade un párrafo. |
| 1061 | ` {datos.margenEstimadoPeriodo !== null ` | Aporta texto o contenido al elemento abierto. |
| 1062 | ` ? formatoBs(datos.margenEstimadoPeriodo) ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 1063 | ` : "No calculable"} ` | Continúa la expresión con ` : "No calculable"} `. |
| 1064 | ` </p> ` | Cierra el elemento ` p `. |
| 1065 | ` </div> ` | Cierra el elemento ` div `. |
| 1066 | ` </div> ` | Cierra el elemento ` div `. |
| 1068 | ` {datos.animalesSinCostoCompra > 0 && ( ` | Completa la declaración o expresión en ` cargarResumen ` con el fragmento indicado. |
| 1069 | ` <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"> ` | Añade un párrafo. |
| 1070 | ` Hay {datos.animalesSinCostoCompra} animales ` | Aporta texto o contenido al elemento abierto. |
| 1071 | ` vendidos sin precio de adquisición registrado. ` | Aporta texto o contenido al elemento abierto. |
| 1072 | ` El margen puede estar incompleto. ` | Aporta texto o contenido al elemento abierto. |
| 1073 | ` </p> ` | Cierra el elemento ` p `. |
| 1074 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1075 | ` </div> ` | Cierra el elemento ` div `. |
| 1076 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1077 | ` </section> ` | Cierra el elemento ` section `. |
| 1078 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1079 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1081 | ` type AnimalDistribucionV2 = { ` | Declara un tipo con el nombre ` AnimalDistribucionV2 `. |
| 1082 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1083 | ` sexo: string; ` | Especifica el valor o tipo de ` sexo ` mediante ` string `. |
| 1084 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 1085 | ` loteActual: string \| null; ` | Especifica el valor o tipo de ` loteActual ` mediante ` string \| null `. |
| 1086 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1088 | ` type PropsDistribucionV2 = { ` | Declara un tipo con el nombre ` PropsDistribucionV2 `. |
| 1089 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 1090 | ` loteNombre: string; ` | Especifica el valor o tipo de ` loteNombre ` mediante ` string `. |
| 1091 | ` loteCodigo: string; ` | Especifica el valor o tipo de ` loteCodigo ` mediante ` string `. |
| 1092 | ` totalActual: number; ` | Especifica el valor o tipo de ` totalActual ` mediante ` number `. |
| 1093 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1095 | ` function DistribucionGanadoLoteV2({ ` | Declara una función con el nombre ` DistribucionGanadoLoteV2 `. |
| 1096 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 1097 | ` loteNombre, ` | Incluye ` loteNombre ` en la lista de elementos, argumentos o campos actual. |
| 1098 | ` loteCodigo, ` | Incluye ` loteCodigo ` en la lista de elementos, argumentos o campos actual. |
| 1099 | ` totalActual, ` | Incluye ` totalActual ` en la lista de elementos, argumentos o campos actual. |
| 1100 | ` }: PropsDistribucionV2) { ` | Completa la declaración o expresión en ` DistribucionGanadoLoteV2 ` con el fragmento indicado. |
| 1101 | ` const [animales, setAnimales] = useState< ` | Declara ` [animales, setAnimales] ` y le asigna ` useState< `. |
| 1102 | ` AnimalDistribucionV2[] \| null ` | Completa la declaración o expresión en ` DistribucionGanadoLoteV2 ` con el fragmento indicado. |
| 1103 | ` >(null); ` | Completa la declaración o expresión en ` DistribucionGanadoLoteV2 ` con el fragmento indicado. |
| 1105 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 1106 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 1107 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 1109 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1110 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 1112 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 1113 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1114 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1115 | ` setAnimales(null); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 1117 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1118 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 1119 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 1120 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1121 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1122 | ` signal: controller.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controller.signal `. |
| 1123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1124 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1126 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 1127 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1128 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1129 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1132 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 1133 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 1134 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 1135 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 1137 | ` const cookie = document.cookie ` | Declara ` cookie ` y le asigna ` document.cookie `. |
| 1138 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 1139 | ` .find((item) => item.startsWith("csrftoken=")); ` | Invoca ` .find ` con los argumentos indicados. |
| 1141 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 1142 | ` (cookie ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1143 | ` ? decodeURIComponent(cookie.split("=")[1]) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 1144 | ` : "") \|\| ` | Continúa la expresión con ` : "") \|\| `. |
| 1145 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1146 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1147 | ` ""; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1149 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 1150 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1151 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1152 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1155 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 1156 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 1157 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1158 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 1159 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1160 | ` signal: controller.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controller.signal `. |
| 1161 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 1162 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 1163 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 1164 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1165 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 1166 | `` query: ` `` | Especifica el valor o tipo de ` query ` mediante `` ` ``. |
| 1167 | ` query DistribucionGanadoLoteV2 { ` | Declara una operación GraphQL de tipo ` query ` llamada ` DistribucionGanadoLoteV2 `. |
| 1168 | ` ganadoAdministrativo { ` | Solicita el campo GraphQL ` ganadoAdministrativo ` y abre su selección de campos internos. |
| 1169 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1170 | ` sexo ` | Solicita los campos GraphQL ` sexo ` para esta respuesta. |
| 1171 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 1172 | ` loteActual ` | Solicita los campos GraphQL ` loteActual ` para esta respuesta. |
| 1173 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1174 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1175 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 1176 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 1177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1178 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1180 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 1181 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1182 | `` `Error HTTP ${respuesta.status} al consultar ganado.` `` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1183 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1186 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 1187 | ` data?: { ` | Define la propiedad opcional ` data ` mediante ` { `. |
| 1188 | ` ganadoAdministrativo: AnimalDistribucionV2[]; ` | Especifica el valor o tipo de ` ganadoAdministrativo ` mediante ` AnimalDistribucionV2[] `. |
| 1189 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1190 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 1191 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 1193 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 1194 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1195 | ` resultado.errors ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1196 | ` .map((item) => item.message) ` | Transforma cada elemento mediante la función indicada. |
| 1197 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 1198 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1199 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1201 | ` if (!Array.isArray(resultado.data?.ganadoAdministrativo)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(resultado.data?.ganadoAdministrativo)) `. |
| 1202 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1203 | ` "No se recibió el listado administrativo de ganado." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1204 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1207 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 1208 | ` setAnimales(resultado.data.ganadoAdministrativo); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 1209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1210 | ` } catch (fallo: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1211 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 1212 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1213 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1214 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1215 | ` : "No se pudo cargar la distribución." ` | Continúa la expresión con ` : "No se pudo cargar la distribución." `. |
| 1216 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1218 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1219 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 1220 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1223 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1225 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 1227 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 1228 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1230 | ` const normalizar = (valor: string \| null) => ` | Declara ` normalizar ` y le asigna ` (valor: string \| null) => `. |
| 1231 | ` (valor ?? "").trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto. |
| 1233 | ` const valoresLote = new Set([ ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` valoresLote `. |
| 1234 | ` normalizar(String(loteId)), ` | Invoca ` normalizar ` con los argumentos indicados. |
| 1235 | ` normalizar(loteNombre), ` | Invoca ` normalizar ` con los argumentos indicados. |
| 1236 | ` normalizar(loteCodigo), ` | Invoca ` normalizar ` con los argumentos indicados. |
| 1237 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 1239 | ` const actuales = (animales ?? []).filter((animal) => { ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` actuales `. |
| 1240 | ` const pertenece = valoresLote.has( ` | Invoca ` valoresLote.has ` con los argumentos indicados y guarda el resultado en ` pertenece `. |
| 1241 | ` normalizar(animal.loteActual) ` | Invoca ` normalizar ` con los argumentos indicados. |
| 1242 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1244 | ` const estado = animal.estado.toUpperCase(); ` | Invoca ` animal.estado.toUpperCase ` con los argumentos indicados y guarda el resultado en ` estado `. |
| 1246 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1247 | ` pertenece && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1248 | ` estado !== "VENDIDO" && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1249 | ` estado !== "BAJA" && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1250 | ` estado !== "FALLECIDO" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1251 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1252 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1254 | ` // Solo mostramos el desglose cuando coincide ` | Comentario que describe ` Solo mostramos el desglose cuando coincide `. |
| 1255 | ` // con el total real comunicado por el lote. ` | Comentario que describe ` con el total real comunicado por el lote. `. |
| 1256 | ` const distribucionValidada = ` | Declara ` distribucionValidada ` con el tipo o valor que sigue. |
| 1257 | ` animales !== null && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1258 | ` actuales.length === totalActual; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1260 | ` const machos = actuales.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` machos `. |
| 1261 | ` (animal) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1262 | ` animal.sexo.toUpperCase() === "MACHO" \|\| ` | Invoca ` animal.sexo.toUpperCase ` con los argumentos indicados. |
| 1263 | ` animal.sexo.toUpperCase() === "M" ` | Invoca ` animal.sexo.toUpperCase ` con los argumentos indicados. |
| 1264 | ` ).length; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1266 | ` const hembras = actuales.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` hembras `. |
| 1267 | ` (animal) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1268 | ` animal.sexo.toUpperCase() === "HEMBRA" \|\| ` | Invoca ` animal.sexo.toUpperCase ` con los argumentos indicados. |
| 1269 | ` animal.sexo.toUpperCase() === "H" ` | Invoca ` animal.sexo.toUpperCase ` con los argumentos indicados. |
| 1270 | ` ).length; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1272 | ` const sinClasificar = ` | Declara ` sinClasificar ` con el tipo o valor que sigue. |
| 1273 | ` actuales.length - machos - hembras; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1275 | ` const porcentaje = (cantidad: number) => ` | Declara ` porcentaje ` y le asigna ` (cantidad: number) => `. |
| 1276 | ` totalActual > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1277 | ` ? (cantidad / totalActual) * 100 ` | Continúa la expresión con ` ? (cantidad / totalActual) * 100 `. |
| 1278 | ` : 0; ` | Continúa la expresión con ` : 0; `. |
| 1280 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1281 | ` <section className="space-y-4"> ` | Abre el elemento ` section `. |
| 1282 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1283 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 1284 | ` Estado del lote ` | Aporta texto o contenido al elemento abierto. |
| 1285 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1287 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1288 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1289 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 1290 | ` onClick={() => setRecarga((valor) => valor + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((valor) => valor + 1)} `. |
| 1291 | ` className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50" `. |
| 1292 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1293 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1294 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 1295 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 1296 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1297 | ` Actualizar ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1298 | ` </button> ` | Cierra el elemento ` button `. |
| 1299 | ` </div> ` | Cierra el elemento ` div `. |
| 1301 | ` <div className="rounded-3xl bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 1302 | ` <h3 className="font-bold"> ` | Abre el elemento ` h3 `. |
| 1303 | ` Distribución del ganado ` | Aporta texto o contenido al elemento abierto. |
| 1304 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1306 | ` <div className="mt-5 grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1307 | ` <div className="rounded-2xl bg-teal-50 p-4 text-center"> ` | Agrupa elementos en un contenedor. |
| 1308 | ` <Beef ` | Aporta texto o contenido al elemento abierto. |
| 1309 | ` size={30} ` | Configura el atributo ` size ` mediante ` {30} `. |
| 1310 | ` className="mx-auto text-teal-700" ` | Aplica clases de estilo mediante ` "mx-auto text-teal-700" `. |
| 1311 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1313 | ` <p className="mt-2 text-3xl font-extrabold text-teal-700"> ` | Añade un párrafo. |
| 1314 | ` {totalActual} ` | Aporta texto o contenido al elemento abierto. |
| 1315 | ` </p> ` | Cierra el elemento ` p `. |
| 1317 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 1318 | ` Animales actuales ` | Aporta texto o contenido al elemento abierto. |
| 1319 | ` </p> ` | Cierra el elemento ` p `. |
| 1320 | ` </div> ` | Cierra el elemento ` div `. |
| 1322 | ` <div className="rounded-2xl bg-slate-100 p-4 text-center"> ` | Agrupa elementos en un contenedor. |
| 1323 | ` <CheckCircle2 ` | Aporta texto o contenido al elemento abierto. |
| 1324 | ` size={30} ` | Configura el atributo ` size ` mediante ` {30} `. |
| 1325 | ` className="mx-auto text-slate-700" ` | Aplica clases de estilo mediante ` "mx-auto text-slate-700" `. |
| 1326 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1328 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 1329 | ` {distribucionValidada ` | Aporta texto o contenido al elemento abierto. |
| 1330 | ` ? machos + hembras ` | Continúa la expresión con ` ? machos + hembras `. |
| 1331 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 1332 | ` </p> ` | Cierra el elemento ` p `. |
| 1334 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 1335 | ` Sexo identificado ` | Aporta texto o contenido al elemento abierto. |
| 1336 | ` </p> ` | Cierra el elemento ` p `. |
| 1337 | ` </div> ` | Cierra el elemento ` div `. |
| 1338 | ` </div> ` | Cierra el elemento ` div `. |
| 1340 | ` {error && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1341 | ` <p ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1342 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1343 | ` className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1344 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1345 | ` {error} ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1346 | ` </p> ` | Cierra el elemento ` p `. |
| 1347 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1349 | ` {cargando && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1350 | ` <p className="mt-4 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1351 | ` Consultando distribución del ganado... ` | Aporta texto o contenido al elemento abierto. |
| 1352 | ` </p> ` | Cierra el elemento ` p `. |
| 1353 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1355 | ` {!cargando && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1356 | ` !error && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1357 | ` !distribucionValidada && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1358 | ` <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"> ` | Añade un párrafo. |
| 1359 | ` El total del lote no coincide con los ` | Aporta texto o contenido al elemento abierto. |
| 1360 | ` animales identificados mediante la consulta ` | Aporta texto o contenido al elemento abierto. |
| 1361 | ` administrativa. No se mostrará un desglose ` | Aporta texto o contenido al elemento abierto. |
| 1362 | ` que pueda ser incorrecto. ` | Aporta texto o contenido al elemento abierto. |
| 1363 | ` </p> ` | Cierra el elemento ` p `. |
| 1364 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1366 | ` {distribucionValidada && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1367 | ` <div className="mt-5 space-y-4"> ` | Agrupa elementos en un contenedor. |
| 1368 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1369 | ` <div className="mb-2 flex justify-between text-sm"> ` | Agrupa elementos en un contenedor. |
| 1370 | ` <span className="font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1371 | ` Machos ` | Aporta texto o contenido al elemento abierto. |
| 1372 | ` </span> ` | Cierra el elemento ` span `. |
| 1373 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1374 | ` {machos} · {porcentaje(machos).toFixed(1)}% ` | Invoca ` porcentaje ` con los argumentos indicados. |
| 1375 | ` </span> ` | Cierra el elemento ` span `. |
| 1376 | ` </div> ` | Cierra el elemento ` div `. |
| 1378 | ` <div className="h-3 overflow-hidden rounded-full bg-slate-100"> ` | Agrupa elementos en un contenedor. |
| 1379 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1380 | ` className="h-full rounded-full bg-blue-500" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-blue-500" `. |
| 1381 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 1382 | `` width: `${porcentaje(machos)}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${porcentaje(machos)}%` ``. |
| 1383 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1384 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1385 | ` </div> ` | Cierra el elemento ` div `. |
| 1386 | ` </div> ` | Cierra el elemento ` div `. |
| 1388 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1389 | ` <div className="mb-2 flex justify-between text-sm"> ` | Agrupa elementos en un contenedor. |
| 1390 | ` <span className="font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1391 | ` Hembras ` | Aporta texto o contenido al elemento abierto. |
| 1392 | ` </span> ` | Cierra el elemento ` span `. |
| 1393 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1394 | ` {hembras} · {porcentaje(hembras).toFixed(1)}% ` | Invoca ` porcentaje ` con los argumentos indicados. |
| 1395 | ` </span> ` | Cierra el elemento ` span `. |
| 1396 | ` </div> ` | Cierra el elemento ` div `. |
| 1398 | ` <div className="h-3 overflow-hidden rounded-full bg-slate-100"> ` | Agrupa elementos en un contenedor. |
| 1399 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1400 | ` className="h-full rounded-full bg-pink-500" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-pink-500" `. |
| 1401 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 1402 | `` width: `${porcentaje(hembras)}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${porcentaje(hembras)}%` ``. |
| 1403 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1404 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1405 | ` </div> ` | Cierra el elemento ` div `. |
| 1406 | ` </div> ` | Cierra el elemento ` div `. |
| 1408 | ` {sinClasificar > 0 && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 1409 | ` <p className="text-sm text-amber-700"> ` | Añade un párrafo. |
| 1410 | ` {sinClasificar} animales tienen un valor ` | Aporta texto o contenido al elemento abierto. |
| 1411 | ` de sexo que no se pudo clasificar. ` | Aporta texto o contenido al elemento abierto. |
| 1412 | ` </p> ` | Cierra el elemento ` p `. |
| 1413 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1414 | ` </div> ` | Cierra el elemento ` div `. |
| 1415 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1416 | ` </div> ` | Cierra el elemento ` div `. |
| 1417 | ` </section> ` | Cierra el elemento ` section `. |
| 1418 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1419 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1421 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1422 | ` // BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 1423 | ` // INDICADORES REALES DEL LOTE ` | Comentario que describe ` INDICADORES REALES DEL LOTE `. |
| 1424 | ` // CONTROL Y GESTIÓN → RESUMEN ` | Comentario que describe ` CONTROL Y GESTIÓN → RESUMEN `. |
| 1425 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1428 | ` type DatosIndicadoresLoteV2 = { ` | Declara un tipo con el nombre ` DatosIndicadoresLoteV2 `. |
| 1429 | ` estadoGanadoLoteV2: { ` | Especifica el valor o tipo de ` estadoGanadoLoteV2 ` mediante ` { `. |
| 1430 | ` cantidadInicial: number \| null; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number \| null `. |
| 1431 | ` fichasActuales: number; ` | Especifica el valor o tipo de ` fichasActuales ` mediante ` number `. |
| 1432 | ` fichasDisponibles: number; ` | Especifica el valor o tipo de ` fichasDisponibles ` mediante ` number `. |
| 1433 | ` fichasReservadas: number; ` | Especifica el valor o tipo de ` fichasReservadas ` mediante ` number `. |
| 1434 | ` bajasRegistradas: number; ` | Especifica el valor o tipo de ` bajasRegistradas ` mediante ` number `. |
| 1435 | ` inventarioConciliado: boolean; ` | Especifica el valor o tipo de ` inventarioConciliado ` mediante ` boolean `. |
| 1436 | ` } \| null; ` | Completa la declaración o expresión en ` DatosIndicadoresLoteV2 ` con el fragmento indicado. |
| 1438 | ` resumenCabezasLoteV2: { ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` { `. |
| 1439 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 1440 | ` bajas: number; ` | Especifica el valor o tipo de ` bajas ` mediante ` number `. |
| 1441 | ` ventasConfirmadas: number; ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` number `. |
| 1442 | ` cabezasActuales: number; ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` number `. |
| 1443 | ` modoCompatible: boolean; ` | Especifica el valor o tipo de ` modoCompatible ` mediante ` boolean `. |
| 1444 | ` } \| null; ` | Completa la declaración o expresión en ` DatosIndicadoresLoteV2 ` con el fragmento indicado. |
| 1446 | ` balanceEconomicoLoteV2: { ` | Especifica el valor o tipo de ` balanceEconomicoLoteV2 ` mediante ` { `. |
| 1447 | ` animalesVendidosPeriodo: number; ` | Especifica el valor o tipo de ` animalesVendidosPeriodo ` mediante ` number `. |
| 1448 | ` } \| null; ` | Completa la declaración o expresión en ` DatosIndicadoresLoteV2 ` con el fragmento indicado. |
| 1449 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1451 | ` type PropsIndicadoresLoteV2 = { ` | Declara un tipo con el nombre ` PropsIndicadoresLoteV2 `. |
| 1452 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 1453 | ` fechaInicio: string; ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string `. |
| 1454 | ` cantidadInicial: number \| null; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number \| null `. |
| 1455 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1457 | ` function obtenerCantidadInicialV2( ` | Declara una función con el nombre ` obtenerCantidadInicialV2 `. |
| 1458 | ` lote: LoteAdministrativo ` | Especifica el valor o tipo de ` lote ` mediante ` LoteAdministrativo `. |
| 1459 | ` ): number \| null { ` | Completa la declaración o expresión en ` obtenerCantidadInicialV2 ` con el fragmento indicado. |
| 1460 | ` const valor = ( ` | Declara ` valor ` y le asigna ` ( `. |
| 1461 | ` lote as LoteAdministrativo & { ` | Completa la declaración o expresión en ` obtenerCantidadInicialV2 ` con el fragmento indicado. |
| 1462 | ` cantidadInicial?: number \| null; ` | Define la propiedad opcional ` cantidadInicial ` mediante ` number \| null `. |
| 1463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1464 | ` ).cantidadInicial; ` | Completa la declaración o expresión en ` obtenerCantidadInicialV2 ` con el fragmento indicado. |
| 1466 | ` return typeof valor === "number" && ` | Devuelve ` typeof valor === "number" && ` al llamador. |
| 1467 | ` Number.isSafeInteger(valor) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1468 | ` valor >= 0 ` | Completa la declaración o expresión en ` obtenerCantidadInicialV2 ` con el fragmento indicado. |
| 1469 | ` ? valor ` | Continúa la expresión con ` ? valor `. |
| 1470 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 1471 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1473 | `` const CONSULTA_INDICADORES_LOTE_V2 = ` `` | Declara ` CONSULTA_INDICADORES_LOTE_V2 ` y le asigna `` ` ``. |
| 1474 | ` query IndicadoresLoteV2( ` | Declara una operación GraphQL de tipo ` query ` llamada ` IndicadoresLoteV2 `. |
| 1475 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 1476 | ` $inicio: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date! `. |
| 1477 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 1478 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1479 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 1480 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 1481 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 1482 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 1483 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 1484 | ` modoCompatible ` | Solicita los campos GraphQL ` modoCompatible ` para esta respuesta. |
| 1485 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1487 | ` estadoGanadoLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` estadoGanadoLoteV2 ` y abre su selección de campos internos. |
| 1488 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 1489 | ` fichasActuales ` | Solicita los campos GraphQL ` fichasActuales ` para esta respuesta. |
| 1490 | ` fichasDisponibles ` | Solicita los campos GraphQL ` fichasDisponibles ` para esta respuesta. |
| 1491 | ` fichasReservadas ` | Solicita los campos GraphQL ` fichasReservadas ` para esta respuesta. |
| 1492 | ` bajasRegistradas ` | Solicita los campos GraphQL ` bajasRegistradas ` para esta respuesta. |
| 1493 | ` inventarioConciliado ` | Solicita los campos GraphQL ` inventarioConciliado ` para esta respuesta. |
| 1494 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1496 | ` balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 1497 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 1498 | ` fechaInicio: $inicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio `. |
| 1499 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 1500 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1501 | ` animalesVendidosPeriodo ` | Solicita los campos GraphQL ` animalesVendidosPeriodo ` para esta respuesta. |
| 1502 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1503 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1504 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1506 | ` async function consultarIndicadoresLoteV2( ` | Declara una función con el nombre ` consultarIndicadoresLoteV2 `. |
| 1507 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 1508 | ` fechaInicio: string, ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string `. |
| 1509 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 1510 | ` ): Promise<{ ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1511 | ` cabezasActuales: number; ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` number `. |
| 1512 | ` bajas: number; ` | Especifica el valor o tipo de ` bajas ` mediante ` number `. |
| 1513 | ` vendidos: number; ` | Especifica el valor o tipo de ` vendidos ` mediante ` number `. |
| 1514 | ` conciliado: boolean; ` | Especifica el valor o tipo de ` conciliado ` mediante ` boolean `. |
| 1515 | ` inicialDesdeBd: number \| null; ` | Especifica el valor o tipo de ` inicialDesdeBd ` mediante ` number \| null `. |
| 1516 | ` }> { ` | Abre o cierra los delimitadores de la estructura. |
| 1517 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 1518 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 1519 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1520 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1521 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 1522 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1523 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1525 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 1526 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1527 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1528 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1531 | ` const csrfDatos = ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 1532 | ` (await csrfRespuesta.json()) as { ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 1533 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 1534 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 1535 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1537 | ` const tokenCookie = document.cookie ` | Declara ` tokenCookie ` y le asigna ` document.cookie `. |
| 1538 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 1539 | ` .map((item) => item.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 1540 | ` .find((item) => ` | Invoca ` .find ` con los argumentos indicados. |
| 1541 | ` item.startsWith("csrftoken=") ` | Invoca ` item.startsWith ` con los argumentos indicados. |
| 1542 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1544 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 1545 | ` (tokenCookie ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1546 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 1547 | ` tokenCookie.slice(10) ` | Invoca ` tokenCookie.slice ` con los argumentos indicados. |
| 1548 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1549 | ` : "") \|\| ` | Continúa la expresión con ` : "") \|\| `. |
| 1550 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1551 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1552 | ` ""; ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1554 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 1555 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1556 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1557 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1558 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1560 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 1561 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 1562 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1563 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 1564 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1565 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 1566 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 1567 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 1568 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 1569 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1570 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 1571 | ` query: CONSULTA_INDICADORES_LOTE_V2, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA_INDICADORES_LOTE_V2 `. |
| 1572 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 1573 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 1574 | ` inicio: fechaInicio, ` | Especifica el valor o tipo de ` inicio ` mediante ` fechaInicio `. |
| 1575 | ` fin: fechaActualBolivia(), ` | Especifica el valor o tipo de ` fin ` mediante ` fechaActualBolivia() `. |
| 1576 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1577 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 1578 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1579 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1581 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 1582 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1583 | `` `Error HTTP ${respuesta.status} al consultar el lote.` `` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1584 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1585 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1587 | ` const contenido = await respuesta.text(); ` | Invoca ` respuesta.text ` con los argumentos indicados y guarda el resultado en ` contenido `. |
| 1589 | ` let resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 1590 | ` data?: DatosIndicadoresLoteV2; ` | Define la propiedad opcional ` data ` mediante ` DatosIndicadoresLoteV2 `. |
| 1591 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 1592 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 1593 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 1594 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1596 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1597 | ` resultado = JSON.parse(contenido); ` | Asigna o pasa ` JSON.parse(contenido); ` al nombre ` resultado `. |
| 1598 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1599 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1600 | ` "Django devolvió HTML en lugar de JSON." ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1601 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1602 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1604 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 1605 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1606 | ` resultado.errors ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1607 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 1608 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 1609 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1610 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1612 | ` const resumen = ` | Declara ` resumen ` con el tipo o valor que sigue. |
| 1613 | ` resultado.data?.resumenCabezasLoteV2; ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1615 | ` const estado = ` | Declara ` estado ` con el tipo o valor que sigue. |
| 1616 | ` resultado.data?.estadoGanadoLoteV2; ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1618 | ` const balance = ` | Declara ` balance ` con el tipo o valor que sigue. |
| 1619 | ` resultado.data?.balanceEconomicoLoteV2; ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1621 | ` if (!estado \|\| !balance \|\| !resumen) { ` | Decide si ejecuta la rama según ` (!estado \|\| !balance \|\| !resumen) `. |
| 1622 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1623 | ` "No llegaron los datos completos del inventario." ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1624 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1625 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1627 | ` for (const [nombre, valor] of [ ` | Recorre los elementos según ` (const [nombre, valor] of [ `. |
| 1628 | ` ["en galpon", resumen.cabezasActuales], ` | Incluye ` ["en galpon", resumen.cabezasActuales] ` en la lista de elementos, argumentos o campos actual. |
| 1629 | ` ["bajas", resumen.bajas], ` | Incluye ` ["bajas", resumen.bajas] ` en la lista de elementos, argumentos o campos actual. |
| 1630 | ` ["vendidos", resumen.ventasConfirmadas], ` | Incluye ` ["vendidos", resumen.ventasConfirmadas] ` en la lista de elementos, argumentos o campos actual. |
| 1631 | ` ["iniciados", resumen.cantidadInicial], ` | Incluye ` ["iniciados", resumen.cantidadInicial] ` en la lista de elementos, argumentos o campos actual. |
| 1632 | ` ] as const) { ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1633 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1634 | ` !Number.isSafeInteger(valor) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1635 | ` valor < 0 ` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1636 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1637 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1638 | `` `Cantidad inválida de ${nombre}.` `` | Completa la declaración o expresión en ` consultarIndicadoresLoteV2 ` con el fragmento indicado. |
| 1639 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1640 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1641 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1643 | ` return { ` | Devuelve ` { ` al llamador. |
| 1644 | ` cabezasActuales: resumen.cabezasActuales, ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` resumen.cabezasActuales `. |
| 1645 | ` bajas: resumen.bajas, ` | Especifica el valor o tipo de ` bajas ` mediante ` resumen.bajas `. |
| 1646 | ` vendidos: resumen.ventasConfirmadas, ` | Especifica el valor o tipo de ` vendidos ` mediante ` resumen.ventasConfirmadas `. |
| 1647 | ` conciliado: estado.inventarioConciliado, ` | Especifica el valor o tipo de ` conciliado ` mediante ` estado.inventarioConciliado `. |
| 1648 | ` inicialDesdeBd: resumen.cantidadInicial, ` | Especifica el valor o tipo de ` inicialDesdeBd ` mediante ` resumen.cantidadInicial `. |
| 1649 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1650 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1653 | ` function IndicadoresLoteV2({ ` | Declara una función con el nombre ` IndicadoresLoteV2 `. |
| 1654 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 1655 | ` fechaInicio, ` | Incluye ` fechaInicio ` en la lista de elementos, argumentos o campos actual. |
| 1656 | ` cantidadInicial, ` | Incluye ` cantidadInicial ` en la lista de elementos, argumentos o campos actual. |
| 1657 | ` }: PropsIndicadoresLoteV2) { ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1658 | ` const [datos, setDatos] = useState< ` | Declara ` [datos, setDatos] ` y le asigna ` useState< `. |
| 1659 | ` Awaited< ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1660 | ` ReturnType<typeof consultarIndicadoresLoteV2> ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1661 | ` > \| null ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1662 | ` >(null); ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1664 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 1665 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 1666 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 1668 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1669 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 1671 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 1672 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1673 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1675 | ` void consultarIndicadoresLoteV2( ` | Invoca ` consultarIndicadoresLoteV2 ` con los argumentos indicados. |
| 1676 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 1677 | ` fechaInicio, ` | Incluye ` fechaInicio ` en la lista de elementos, argumentos o campos actual. |
| 1678 | ` controlador.signal ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1679 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1680 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 1681 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1682 | ` setDatos(resultado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 1683 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1684 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1685 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 1686 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1687 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1688 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1689 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1690 | ` : "No se pudieron consultar los indicadores." ` | Continúa la expresión con ` : "No se pudieron consultar los indicadores." `. |
| 1691 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1692 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1693 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1694 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 1695 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1696 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1697 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1698 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 1700 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 1701 | ` }, [loteId, fechaInicio, recarga]); ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1702 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1703 | ` // PASO 82 - ACTUALIZACION AUTOMATICA DEL LOTE ` | Comentario que describe ` PASO 82 - ACTUALIZACION AUTOMATICA DEL LOTE `. |
| 1704 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1706 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1707 | ` const actualizarIndicadores = () => { ` | Declara ` actualizarIndicadores ` y le asigna ` () => { `. |
| 1708 | ` setRecarga((anterior) => anterior + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 1709 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1711 | ` // Actualizar al regresar a la pestaña del navegador. ` | Comentario que describe ` Actualizar al regresar a la pestaña del navegador. `. |
| 1712 | ` const alCambiarVisibilidad = () => { ` | Declara ` alCambiarVisibilidad ` y le asigna ` () => { `. |
| 1713 | ` if (document.visibilityState === "visible") { ` | Decide si ejecuta la rama según ` (document.visibilityState === "visible") `. |
| 1714 | ` actualizarIndicadores(); ` | Invoca ` actualizarIndicadores ` con los argumentos indicados. |
| 1715 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1716 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1718 | ` // Actualizar al volver a enfocar la ventana. ` | Comentario que describe ` Actualizar al volver a enfocar la ventana. `. |
| 1719 | ` window.addEventListener("focus", actualizarIndicadores); ` | Registra la función indicada para responder al evento ` focus `. |
| 1721 | ` document.addEventListener( ` | Asocia la función indicada a un evento. |
| 1722 | ` "visibilitychange", ` | Incluye ` "visibilitychange" ` en la lista de elementos, argumentos o campos actual. |
| 1723 | ` alCambiarVisibilidad ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1724 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1726 | ` // Actualizar cada 30 segundos mientras ` | Comentario que describe ` Actualizar cada 30 segundos mientras `. |
| 1727 | ` // la pagina permanezca visible. ` | Comentario que describe ` la pagina permanezca visible. `. |
| 1728 | ` const intervalo = window.setInterval(() => { ` | Invoca ` window.setInterval ` con los argumentos indicados y guarda el resultado en ` intervalo `. |
| 1729 | ` if (document.visibilityState === "visible") { ` | Decide si ejecuta la rama según ` (document.visibilityState === "visible") `. |
| 1730 | ` actualizarIndicadores(); ` | Invoca ` actualizarIndicadores ` con los argumentos indicados. |
| 1731 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1732 | ` }, 30000); ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1734 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 1735 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 1736 | ` "focus", ` | Incluye ` "focus" ` en la lista de elementos, argumentos o campos actual. |
| 1737 | ` actualizarIndicadores ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1738 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1740 | ` document.removeEventListener( ` | Invoca ` document.removeEventListener ` con los argumentos indicados. |
| 1741 | ` "visibilitychange", ` | Incluye ` "visibilitychange" ` en la lista de elementos, argumentos o campos actual. |
| 1742 | ` alCambiarVisibilidad ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1743 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1745 | ` window.clearInterval(intervalo); ` | Invoca ` window.clearInterval ` con los argumentos indicados. |
| 1746 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1747 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 1748 | ` const inicial = ` | Declara ` inicial ` con el tipo o valor que sigue. |
| 1749 | ` datos?.inicialDesdeBd ?? cantidadInicial; ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1751 | ` const tarjetas = [ ` | Declara ` tarjetas ` y le asigna ` [ `. |
| 1752 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1753 | ` nombre: "Iniciados", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Iniciados" `. |
| 1754 | ` valor: ` | Especifica el valor o tipo de ` valor ` con el contenido que sigue. |
| 1755 | ` inicial !== null ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1756 | ` ? String(inicial) ` | Invoca ` String ` con los argumentos indicados. |
| 1757 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 1758 | ` color: "text-blue-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-blue-600" `. |
| 1759 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1760 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1761 | ` nombre: "En galpón", ` | Especifica el valor o tipo de ` nombre ` mediante ` "En galpón" `. |
| 1762 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 1763 | ` ? String(datos.cabezasActuales) ` | Invoca ` String ` con los argumentos indicados. |
| 1764 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 1765 | ` color: "text-emerald-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-emerald-600" `. |
| 1766 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1767 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1768 | ` nombre: "Bajas", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Bajas" `. |
| 1769 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 1770 | ` ? String(datos.bajas) ` | Invoca ` String ` con los argumentos indicados. |
| 1771 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 1772 | ` color: "text-red-600", ` | Especifica el valor o tipo de ` color ` mediante ` "text-red-600" `. |
| 1773 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1774 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1775 | ` nombre: "Vendidos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Vendidos" `. |
| 1776 | ` valor: datos ` | Especifica el valor o tipo de ` valor ` mediante ` datos `. |
| 1777 | ` ? String(datos.vendidos) ` | Invoca ` String ` con los argumentos indicados. |
| 1778 | ` : "—", ` | Continúa la expresión con ` : "—", `. |
| 1779 | ` color: "text-orange-500", ` | Especifica el valor o tipo de ` color ` mediante ` "text-orange-500" `. |
| 1780 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1781 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 1783 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1784 | ` <section className="w-full border-b border-slate-200 bg-white px-4 py-4 sm:px-6"> ` | Abre el elemento ` section `. |
| 1786 | ` {/* INDICADORES EN UNA SOLA FILA */} ` | Comentario que describe ` INDICADORES EN UNA SOLA FILA `. |
| 1787 | ` <div className="grid w-full grid-cols-4 gap-2 sm:gap-4"> ` | Agrupa elementos en un contenedor. |
| 1789 | ` {tarjetas.map((tarjeta, indice) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1790 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1791 | ` key={tarjeta.nombre} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.nombre} `. |
| 1792 | ` className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-[#f7f8fa] px-2 py-4 text-center sm:py-5" ` | Aplica clases de estilo mediante ` "flex min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-[#f7f8fa] px-2 py-4 text-center sm:py-5" `. |
| 1793 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1794 | ` <p ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1795 | `` className={`text-2xl font-extrabold leading-none sm:text-3xl ${tarjeta.color}`} `` | Aplica clases de estilo mediante `` {`text-2xl font-extrabold leading-none sm:text-3xl ${tarjeta.color}`} ``. |
| 1796 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1797 | ` {cargando \|\| error ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1798 | ` ? indice === 0 ` | Continúa la expresión con ` ? indice === 0 `. |
| 1799 | ` ? tarjeta.valor ` | Continúa la expresión con ` ? tarjeta.valor `. |
| 1800 | ` : "—" ` | Continúa la expresión con ` : "—" `. |
| 1801 | ` : tarjeta.valor} ` | Continúa la expresión con ` : tarjeta.valor} `. |
| 1802 | ` </p> ` | Cierra el elemento ` p `. |
| 1804 | ` <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm"> ` | Añade un párrafo. |
| 1805 | ` {tarjeta.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 1806 | ` </p> ` | Cierra el elemento ` p `. |
| 1807 | ` </div> ` | Cierra el elemento ` div `. |
| 1808 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1810 | ` </div> ` | Cierra el elemento ` div `. |
| 1812 | ` {/* OPCIÓN DE ACTUALIZAR */} ` | Comentario que describe ` OPCIÓN DE ACTUALIZAR `. |
| 1813 | ` <div className="mt-3 flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1815 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1816 | ` En galpón: cantidad actual de bovinos del lote. ` | Aporta texto o contenido al elemento abierto. |
| 1817 | ` </p> ` | Cierra el elemento ` p `. |
| 1819 | ` <button ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1820 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1821 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 1822 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1823 | ` setRecarga((anterior) => anterior + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 1824 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1825 | ` className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 disabled:… `. |
| 1826 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1827 | ` <RefreshCw ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1828 | ` size={15} ` | Asigna o pasa ` {15} ` al nombre ` size `. |
| 1829 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 1830 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1832 | ` Actualizar ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1833 | ` </button> ` | Cierra el elemento ` button `. |
| 1835 | ` </div> ` | Cierra el elemento ` div `. |
| 1837 | ` {/* MOSTRAR ERRORES DE GRAPHQL */} ` | Comentario que describe ` MOSTRAR ERRORES DE GRAPHQL `. |
| 1838 | ` {error && ( ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1839 | ` <p ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1840 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1841 | ` className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1842 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1843 | ` {error} ` | Completa la declaración o expresión en ` IndicadoresLoteV2 ` con el fragmento indicado. |
| 1844 | ` </p> ` | Cierra el elemento ` p `. |
| 1845 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1847 | ` </section> ` | Cierra el elemento ` section `. |
| 1848 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1849 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1853 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1854 | ` // DETALLE DE MOVIMIENTOS DEL LOTE ` | Comentario que describe ` DETALLE DE MOVIMIENTOS DEL LOTE `. |
| 1855 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1857 | ` type EstadoGanadoLoteV2 = { ` | Declara un tipo con el nombre ` EstadoGanadoLoteV2 `. |
| 1858 | ` cantidadInicial: number \| null; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number \| null `. |
| 1859 | ` fichasActuales: number; ` | Especifica el valor o tipo de ` fichasActuales ` mediante ` number `. |
| 1860 | ` fichasDisponibles: number; ` | Especifica el valor o tipo de ` fichasDisponibles ` mediante ` number `. |
| 1861 | ` fichasReservadas: number; ` | Especifica el valor o tipo de ` fichasReservadas ` mediante ` number `. |
| 1862 | ` ingresosRegistrados: number; ` | Especifica el valor o tipo de ` ingresosRegistrados ` mediante ` number `. |
| 1863 | ` trasladosEntrada: number; ` | Especifica el valor o tipo de ` trasladosEntrada ` mediante ` number `. |
| 1864 | ` trasladosSalida: number; ` | Especifica el valor o tipo de ` trasladosSalida ` mediante ` number `. |
| 1865 | ` salidasRegistradas: number; ` | Especifica el valor o tipo de ` salidasRegistradas ` mediante ` number `. |
| 1866 | ` bajasRegistradas: number; ` | Especifica el valor o tipo de ` bajasRegistradas ` mediante ` number `. |
| 1867 | ` inventarioConciliado: boolean; ` | Especifica el valor o tipo de ` inventarioConciliado ` mediante ` boolean `. |
| 1868 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1870 | ` function MovimientosGanadoLoteV2({ ` | Declara una función con el nombre ` MovimientosGanadoLoteV2 `. |
| 1871 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 1872 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 1873 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 1874 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 1875 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 1876 | ` useState<EstadoGanadoLoteV2 \| null>(null); ` | Completa la declaración o expresión en ` MovimientosGanadoLoteV2 ` con el fragmento indicado. |
| 1878 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 1879 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 1880 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 1881 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 1883 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 1884 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 1886 | ` async function consultar() { ` | Declara una función con el nombre ` consultar `. |
| 1887 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 1888 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 1889 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 1891 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1892 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 1893 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 1894 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1895 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1896 | ` signal: controlador.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controlador.signal `. |
| 1897 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1898 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1900 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 1901 | ` throw new Error("Error de sesión."); ` | Interrumpe la operación con ` new Error("Error de sesión."); `. |
| 1902 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1904 | ` const csrfDatos = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados y guarda el resultado en ` csrfDatos `. |
| 1906 | ` const cookie = document.cookie ` | Declara ` cookie ` y le asigna ` document.cookie `. |
| 1907 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 1908 | ` .map((item) => item.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 1909 | ` .find((item) => ` | Invoca ` .find ` con los argumentos indicados. |
| 1910 | ` item.startsWith("csrftoken=") ` | Invoca ` item.startsWith ` con los argumentos indicados. |
| 1911 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1913 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 1914 | ` (cookie ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1915 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 1916 | ` cookie.slice(10) ` | Invoca ` cookie.slice ` con los argumentos indicados. |
| 1917 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1918 | ` : "") \|\| ` | Continúa la expresión con ` : "") \|\| `. |
| 1919 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1920 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1921 | ` ""; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1923 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 1924 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 1925 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1926 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 1927 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 1928 | ` signal: controlador.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controlador.signal `. |
| 1929 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 1930 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 1931 | ` ...(token ` | Invoca ` ... ` con los argumentos indicados. |
| 1932 | ` ? { "X-CSRFToken": token } ` | Continúa la expresión con ` ? { "X-CSRFToken": token } `. |
| 1933 | ` : {}), ` | Continúa la expresión con ` : {}), `. |
| 1934 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1935 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 1936 | `` query: ` `` | Especifica el valor o tipo de ` query ` mediante `` ` ``. |
| 1937 | ` query EstadoGanadoLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` EstadoGanadoLote `. |
| 1938 | ` estadoGanadoLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` estadoGanadoLoteV2 ` y abre su selección de campos internos. |
| 1939 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 1940 | ` fichasActuales ` | Solicita los campos GraphQL ` fichasActuales ` para esta respuesta. |
| 1941 | ` fichasDisponibles ` | Solicita los campos GraphQL ` fichasDisponibles ` para esta respuesta. |
| 1942 | ` fichasReservadas ` | Solicita los campos GraphQL ` fichasReservadas ` para esta respuesta. |
| 1943 | ` ingresosRegistrados ` | Solicita los campos GraphQL ` ingresosRegistrados ` para esta respuesta. |
| 1944 | ` trasladosEntrada ` | Solicita los campos GraphQL ` trasladosEntrada ` para esta respuesta. |
| 1945 | ` trasladosSalida ` | Solicita los campos GraphQL ` trasladosSalida ` para esta respuesta. |
| 1946 | ` salidasRegistradas ` | Solicita los campos GraphQL ` salidasRegistradas ` para esta respuesta. |
| 1947 | ` bajasRegistradas ` | Solicita los campos GraphQL ` bajasRegistradas ` para esta respuesta. |
| 1948 | ` inventarioConciliado ` | Solicita los campos GraphQL ` inventarioConciliado ` para esta respuesta. |
| 1949 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1950 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1951 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 1952 | ` variables: { ` | Especifica el valor o tipo de ` variables ` mediante ` { `. |
| 1953 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 1954 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1955 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 1956 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1957 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1959 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 1960 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1961 | `` `Error HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1962 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1963 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1965 | ` const resultado = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 1967 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 1968 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1969 | ` resultado.errors ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1970 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 1971 | ` (e: { message: string }) => ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1972 | ` e.message ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1973 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1974 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 1975 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1976 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1978 | ` const estado = ` | Declara ` estado ` con el tipo o valor que sigue. |
| 1979 | ` resultado.data?.estadoGanadoLoteV2; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1981 | ` if (!estado) { ` | Decide si ejecuta la rama según ` (!estado) `. |
| 1982 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1983 | ` "No se recibió el estado del lote." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1984 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1985 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1987 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1988 | ` setDatos(estado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 1989 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1990 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1991 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 1992 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 1993 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 1994 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 1995 | ` : "No se pudo consultar el inventario." ` | Continúa la expresión con ` : "No se pudo consultar el inventario." `. |
| 1996 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1997 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1998 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1999 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 2000 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 2001 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2002 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2003 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2005 | ` void consultar(); ` | Invoca ` consultar ` con los argumentos indicados. |
| 2007 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 2008 | ` }, [loteId, recarga]); ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2010 | ` const filas: Array<[string, number \| null]> = ` | Declara ` filas ` con el tipo o valor que sigue. |
| 2011 | ` datos ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2012 | ` ? [ ` | Continúa la expresión con ` ? [ `. |
| 2013 | ` ["Cantidad inicial", datos.cantidadInicial], ` | Incluye ` ["Cantidad inicial", datos.cantidadInicial] ` en la lista de elementos, argumentos o campos actual. |
| 2014 | ` ["Fichas actuales", datos.fichasActuales], ` | Incluye ` ["Fichas actuales", datos.fichasActuales] ` en la lista de elementos, argumentos o campos actual. |
| 2015 | ` ["Disponibles", datos.fichasDisponibles], ` | Incluye ` ["Disponibles", datos.fichasDisponibles] ` en la lista de elementos, argumentos o campos actual. |
| 2016 | ` ["Reservados", datos.fichasReservadas], ` | Incluye ` ["Reservados", datos.fichasReservadas] ` en la lista de elementos, argumentos o campos actual. |
| 2017 | ` ["Ingresos registrados", datos.ingresosRegistrados], ` | Incluye ` ["Ingresos registrados", datos.ingresosRegistrados] ` en la lista de elementos, argumentos o campos actual. |
| 2018 | ` ["Traslados de entrada", datos.trasladosEntrada], ` | Incluye ` ["Traslados de entrada", datos.trasladosEntrada] ` en la lista de elementos, argumentos o campos actual. |
| 2019 | ` ["Traslados de salida", datos.trasladosSalida], ` | Incluye ` ["Traslados de salida", datos.trasladosSalida] ` en la lista de elementos, argumentos o campos actual. |
| 2020 | ` ["Salidas registradas", datos.salidasRegistradas], ` | Incluye ` ["Salidas registradas", datos.salidasRegistradas] ` en la lista de elementos, argumentos o campos actual. |
| 2021 | ` ["Bajas registradas", datos.bajasRegistradas], ` | Incluye ` ["Bajas registradas", datos.bajasRegistradas] ` en la lista de elementos, argumentos o campos actual. |
| 2022 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 2023 | ` : []; ` | Continúa la expresión con ` : []; `. |
| 2025 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2026 | ` <section className="rounded-3xl bg-white p-5 shadow-sm"> ` | Abre el elemento ` section `. |
| 2027 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 2028 | ` <h3 className="text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 2029 | ` Estado del ganado ` | Aporta texto o contenido al elemento abierto. |
| 2030 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 2032 | ` <button ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2033 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2034 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2035 | ` setRecarga((n) => n + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 2036 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2037 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 2038 | ` className="rounded-xl border px-3 py-2 text-sm disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border px-3 py-2 text-sm disabled:opacity-50" `. |
| 2039 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2040 | ` Actualizar ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2041 | ` </button> ` | Cierra el elemento ` button `. |
| 2042 | ` </div> ` | Cierra el elemento ` div `. |
| 2044 | ` {cargando && ( ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2045 | ` <p className="mt-4 text-sm text-slate-500"> ` | Añade un párrafo. |
| 2046 | ` Consultando movimientos... ` | Aporta texto o contenido al elemento abierto. |
| 2047 | ` </p> ` | Cierra el elemento ` p `. |
| 2048 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2050 | ` {error && ( ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2051 | ` <p ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2052 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 2053 | ` className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 2054 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2055 | ` {error} ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2056 | ` </p> ` | Cierra el elemento ` p `. |
| 2057 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2059 | ` {datos && !cargando && !error && ( ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2060 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 2061 | ` <div className="mt-4 divide-y divide-slate-100"> ` | Agrupa elementos en un contenedor. |
| 2062 | ` {filas.map(([nombre, cantidad]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2063 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 2064 | ` key={nombre} ` | Identifica el elemento dentro de la lista de React mediante ` {nombre} `. |
| 2065 | ` className="flex items-center justify-between py-3 text-sm" ` | Aplica clases de estilo mediante ` "flex items-center justify-between py-3 text-sm" `. |
| 2066 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2067 | ` <span className="text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 2068 | ` {nombre} ` | Aporta texto o contenido al elemento abierto. |
| 2069 | ` </span> ` | Cierra el elemento ` span `. |
| 2071 | ` <strong className="text-slate-900"> ` | Abre el elemento ` strong `. |
| 2072 | ` {cantidad ?? "—"} ` | Aporta texto o contenido al elemento abierto. |
| 2073 | ` </strong> ` | Cierra el elemento ` strong `. |
| 2074 | ` </div> ` | Cierra el elemento ` div `. |
| 2075 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2076 | ` </div> ` | Cierra el elemento ` div `. |
| 2078 | ` {!datos.inventarioConciliado && ( ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 2079 | ` <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"> ` | Añade un párrafo. |
| 2080 | ` Los movimientos son eventos históricos. ` | Aporta texto o contenido al elemento abierto. |
| 2081 | ` No se suman directamente a las cabezas ` | Aporta texto o contenido al elemento abierto. |
| 2082 | ` iniciales. El inventario físico total ` | Aporta texto o contenido al elemento abierto. |
| 2083 | ` está pendiente de conciliación. ` | Aporta texto o contenido al elemento abierto. |
| 2084 | ` </p> ` | Cierra el elemento ` p `. |
| 2085 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2086 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2087 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2088 | ` </section> ` | Cierra el elemento ` section `. |
| 2089 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2090 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2093 | ` // DETALLE DE LOTE ` | Comentario que describe ` DETALLE DE LOTE `. |
| 2094 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2096 | ` function DetalleLoteV2() { ` | Declara una función con el nombre ` DetalleLoteV2 `. |
| 2097 | ` const { loteId } = useParams(); ` | Invoca ` useParams ` con los argumentos indicados y guarda el resultado en ` { loteId } `. |
| 2098 | ` const [params, setParams] = useSearchParams(); ` | Accede a los parámetros de la URL y guarda el resultado en ` [params, setParams] `. |
| 2099 | ` const { lotes, cargando, error } = useLotes(); ` | Invoca ` useLotes ` con los argumentos indicados y guarda el resultado en ` { lotes, cargando, error } `. |
| 2101 | ` const [verAnimales, setVerAnimales] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [verAnimales, setVerAnimales] `. |
| 2103 | ` const lote = lotes.find( ` | Invoca ` lotes.find ` con los argumentos indicados y guarda el resultado en ` lote `. |
| 2104 | ` (item) => String(item.id) === String(loteId) ` | Invoca ` String ` con los argumentos indicados. |
| 2105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2107 | ` const tab = params.get("tab") \|\| "ventas"; ` | Invoca ` params.get ` con los argumentos indicados y guarda el resultado en ` tab `. |
| 2108 | ` const subControl = params.get("control") \|\| "pesos"; ` | Invoca ` params.get ` con los argumentos indicados y guarda el resultado en ` subControl `. |
| 2109 | ` const subGestion = params.get("gestion") \|\| "resumen"; ` | Invoca ` params.get ` con los argumentos indicados y guarda el resultado en ` subGestion `. |
| 2111 | ` const pestaña = ` | Declara ` pestaña ` con el tipo o valor que sigue. |
| 2112 | ` pestañas.find((item) => item.id === tab) \|\| ` | Invoca ` pestañas.find ` con los argumentos indicados. |
| 2113 | ` pestañas[0]; ` | Completa la declaración o expresión en ` DetalleLoteV2 ` con el fragmento indicado. |
| 2115 | ` // Navegación persistente por URL ` | Comentario que describe ` Navegación persistente por URL `. |
| 2116 | ` function navegar( ` | Declara una función con el nombre ` navegar `. |
| 2117 | ` tipo: "tab" \| "control" \| "gestion", ` | Especifica el valor o tipo de ` tipo ` mediante ` "tab" \| "control" \| "gestion" `. |
| 2118 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 2119 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 2120 | ` const siguientes = new URLSearchParams(params); ` | Invoca ` URLSearchParams ` con los argumentos indicados y guarda el resultado en ` siguientes `. |
| 2122 | ` siguientes.set(tipo, valor); ` | Invoca ` siguientes.set ` con los argumentos indicados. |
| 2124 | ` if (tipo === "control" \|\| tipo === "gestion") { ` | Decide si ejecuta la rama según ` (tipo === "control" \|\| tipo === "gestion") `. |
| 2125 | ` siguientes.set("tab", tipo); ` | Invoca ` siguientes.set ` con los argumentos indicados. |
| 2126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2128 | ` setParams(siguientes); ` | Invoca ` setParams ` con los argumentos indicados. |
| 2129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2131 | ` if (cargando) { ` | Decide si ejecuta la rama según ` (cargando) `. |
| 2132 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2133 | ` <div className="p-8 text-center"> ` | Agrupa elementos en un contenedor. |
| 2134 | ` Cargando lote... ` | Aporta texto o contenido al elemento abierto. |
| 2135 | ` </div> ` | Cierra el elemento ` div `. |
| 2136 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2139 | ` if (error \|\| !lote) { ` | Decide si ejecuta la rama según ` (error \|\| !lote) `. |
| 2140 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2141 | ` <div className="p-6"> ` | Agrupa elementos en un contenedor. |
| 2142 | ` <EnlaceVolver /> ` | Renderiza el componente ` EnlaceVolver `. |
| 2144 | ` <p className="mt-4 text-red-600"> ` | Añade un párrafo. |
| 2145 | ` {error \|\| "No se encontró el lote."} ` | Aporta texto o contenido al elemento abierto. |
| 2146 | ` </p> ` | Cierra el elemento ` p `. |
| 2147 | ` </div> ` | Cierra el elemento ` div `. |
| 2148 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2151 | ` const id = Number(lote.id); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` id `. |
| 2153 | ` if (lote.archivadoEn) { ` | Decide si ejecuta la rama según ` (lote.archivadoEn) `. |
| 2154 | ` const verReportes = subGestion === "reportes"; ` | Declara ` verReportes ` y le asigna ` subGestion === "reportes" `. |
| 2155 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2156 | ` <main className="mx-auto max-w-5xl space-y-5 px-4 py-6"> ` | Identifica el contenido principal. |
| 2157 | ` <EnlaceVolver>Volver a mis lotes</EnlaceVolver> ` | Renderiza el componente ` EnlaceVolver `. |
| 2158 | ` <header className="flex flex-wrap items-center gap-3"> ` | Identifica el encabezado de la página o sección. |
| 2159 | ` <h1 className="text-2xl font-bold">{lote.nombre}</h1> ` | Muestra el encabezado principal. |
| 2160 | ` <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 2161 | ` Lote no disponible ` | Aporta texto o contenido al elemento abierto. |
| 2162 | ` </span> ` | Cierra el elemento ` span `. |
| 2163 | ` </header> ` | Cierra el elemento ` header `. |
| 2164 | ` <nav aria-label="Informes del lote" className="flex flex-wrap gap-4 text-sm font-semibold"> ` | Agrupa los enlaces de navegación. |
| 2165 | `` <Link to={`/lotes/${id}`} aria-current={verReportes ? undefined : "page"} className="text-emerald-700"> `` | Crea un enlace entre pantallas de React Router. |
| 2166 | ` Historial de control ` | Aporta texto o contenido al elemento abierto. |
| 2167 | ` </Link> ` | Cierra el elemento ` Link `. |
| 2168 | `` <Link to={`/lotes/${id}?tab=gestion&gestion=reportes`} aria-current={verReportes ? "page" : undefined} `` | Crea un enlace entre pantallas de React Router. |
| 2169 | ` className="text-emerald-700"> ` | Aplica clases de estilo mediante ` "text-emerald-700"> `. |
| 2170 | ` Reportes de gestión ` | Aporta texto o contenido al elemento abierto. |
| 2171 | ` </Link> ` | Cierra el elemento ` Link `. |
| 2172 | ` </nav> ` | Cierra el elemento ` nav `. |
| 2173 | ` {verReportes ? <GestionReportesV2 loteId={id} archivado /> : ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2174 | ` <InformeControlConversionV2 loteId={id} hoy={fechaActualBolivia()} revision={0} ` | Renderiza el componente ` InformeControlConversionV2 `. |
| 2175 | ` historialInicial={!params.has("semana")} /> ` | Configura el atributo ` historialInicial ` mediante ` {!params.has("semana")} /> `. |
| 2176 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2177 | ` </main> ` | Cierra el elemento ` main `. |
| 2178 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2181 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2182 | ` <div className="min-h-screen bg-[#f3f4f7] pb-24"> ` | Agrupa elementos en un contenedor. |
| 2184 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 2185 | ` <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-4"> ` | Identifica el encabezado de la página o sección. |
| 2186 | ` <EnlaceVolver>Volver a mis lotes</EnlaceVolver> ` | Renderiza el componente ` EnlaceVolver `. |
| 2188 | ` <h1 className="min-w-0 flex-1 truncate text-xl font-bold text-slate-950 sm:text-2xl"> ` | Muestra el encabezado principal. |
| 2189 | ` {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 2190 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 2192 | ` <span ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2193 | ` className="rounded-full border px-3 py-1.5 text-xs font-semibold" ` | Aplica clases de estilo mediante ` "rounded-full border px-3 py-1.5 text-xs font-semibold" `. |
| 2194 | ` style={{ ` | Asigna o pasa ` {{ ` al nombre ` style `. |
| 2195 | ` color: pestaña.color, ` | Especifica el valor o tipo de ` color ` mediante ` pestaña.color `. |
| 2196 | ` borderColor: pestaña.color, ` | Especifica el valor o tipo de ` borderColor ` mediante ` pestaña.color `. |
| 2197 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2198 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2199 | ` {pestaña.nombre} ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2200 | ` </span> ` | Cierra el elemento ` span `. |
| 2201 | ` </header> ` | Cierra el elemento ` header `. |
| 2203 | ` <main className="mx-auto w-full max-w-5xl"> ` | Identifica el contenido principal. |
| 2205 | ` {/* VENTAS */} ` | Comentario que describe ` VENTAS `. |
| 2206 | ` {tab === "ventas" && ( ` | Aporta texto o contenido al elemento abierto. |
| 2207 | ` <VentasLoteV2 ` | Aporta texto o contenido al elemento abierto. |
| 2208 | ` loteId={id} ` | Configura el atributo ` loteId ` mediante ` {id} `. |
| 2209 | ` vista="ventas" ` | Configura el atributo ` vista ` mediante ` "ventas" `. |
| 2210 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2211 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2213 | ` {/* GASTOS */} ` | Comentario que describe ` GASTOS `. |
| 2214 | ` {tab === "gastos" && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2215 | ` <GastosLoteV2 loteId={id} /> ` | Renderiza el componente ` GastosLoteV2 `. |
| 2216 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2218 | ` {/* INGRESOS */} ` | Comentario que describe ` INGRESOS `. |
| 2219 | ` {tab === "ingresos" && ( ` | Aporta texto o contenido al elemento abierto. |
| 2220 | ` <IngresosLoteV2 loteId={id} /> ` | Renderiza el componente ` IngresosLoteV2 `. |
| 2221 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2223 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 2224 | ` CONTROL ` | Comentario que describe ` CONTROL `. |
| 2225 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 2226 | ` {tab === "control" && ( ` | Aporta texto o contenido al elemento abierto. |
| 2227 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 2228 | ` {/* CINCO SUBPESTAÑAS */} ` | Comentario que describe ` CINCO SUBPESTAÑAS `. |
| 2229 | ` <nav ` | Aporta texto o contenido al elemento abierto. |
| 2230 | ` aria-label="Secciones de control" ` | Proporciona un nombre accesible mediante ` "Secciones de control" `. |
| 2231 | ` className="flex overflow-x-auto border-b border-slate-200 bg-white" ` | Aplica clases de estilo mediante ` "flex overflow-x-auto border-b border-slate-200 bg-white" `. |
| 2232 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2233 | ` {([ ` | Abre o cierra los delimitadores de la estructura. |
| 2234 | ` ["pesos", "Pesos", Scale], ` | Incluye ` ["pesos", "Pesos", Scale] ` en la lista de elementos, argumentos o campos actual. |
| 2235 | ` ["alimentacion", "Alimentación", Package], ` | Incluye ` ["alimentacion", "Alimentación", Package] ` en la lista de elementos, argumentos o campos actual. |
| 2236 | ` ["mortalidad", "Mortalidad", HeartPulse], ` | Incluye ` ["mortalidad", "Mortalidad", HeartPulse] ` en la lista de elementos, argumentos o campos actual. |
| 2237 | ` ["tratamientos", "Tratamientos", CheckCircle2], ` | Incluye ` ["tratamientos", "Tratamientos", CheckCircle2] ` en la lista de elementos, argumentos o campos actual. |
| 2238 | ` ["conversion", "Conversión", Calculator], ` | Incluye ` ["conversion", "Conversión", Calculator] ` en la lista de elementos, argumentos o campos actual. |
| 2239 | ` ] as const).map( ` | Transforma cada elemento mediante la función indicada. |
| 2240 | ` ([clave, nombre, Icono]) => ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2241 | ` <button ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2242 | ` key={clave} ` | Identifica el elemento dentro de la lista de React mediante ` {clave} `. |
| 2243 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2244 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2245 | ` navegar("control", clave) ` | Invoca ` navegar ` con los argumentos indicados. |
| 2246 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2247 | `` className={`flex shrink-0 items-center gap-2 border-b-[3px] px-4 py-4 text-sm font-semibold sm:px-5 ${ `` | Aplica clases de estilo mediante `` {`flex shrink-0 items-center gap-2 border-b-[3px] px-4 py-4 text-sm font-semibold sm:px-5 ${ ``. |
| 2248 | ` subControl === clave ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2249 | ` ? "border-amber-500 text-amber-600" ` | Continúa la expresión con ` ? "border-amber-500 text-amber-600" `. |
| 2250 | ` : "border-transparent text-slate-400 hover:text-slate-700" ` | Continúa la expresión con ` : "border-transparent text-slate-400 hover:text-slate-700" `. |
| 2251 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 2252 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2253 | ` <Icono size={18} /> ` | Renderiza el componente ` Icono `. |
| 2254 | ` {nombre} ` | Aporta texto o contenido al elemento abierto. |
| 2255 | ` </button> ` | Cierra el elemento ` button `. |
| 2256 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2257 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2258 | ` </nav> ` | Cierra el elemento ` nav `. |
| 2261 | ` <IndicadoresLoteV2 ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2262 | `` key={`${id}-${subControl}`} `` | Identifica el elemento dentro de la lista de React mediante `` {`${id}-${subControl}`} ``. |
| 2263 | ` loteId={id} ` | Asigna o pasa ` {id} ` al nombre ` loteId `. |
| 2264 | ` fechaInicio={lote.fechaCreacion.slice(0, 10)} ` | Asigna o pasa ` {lote.fechaCreacion.slice(0, 10)} ` al nombre ` fechaInicio `. |
| 2265 | ` cantidadInicial={obtenerCantidadInicialV2(lote)} ` | Asigna o pasa ` {obtenerCantidadInicialV2(lote)} ` al nombre ` cantidadInicial `. |
| 2266 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2269 | ` {/* CONTENIDO DE CONTROL */} ` | Comentario que describe ` CONTENIDO DE CONTROL `. |
| 2270 | ` {subControl === "pesos" ? ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2271 | ` <ControlPesosV2 loteId={id} /> ` | Renderiza el componente ` ControlPesosV2 `. |
| 2273 | ` ) : subControl === "alimentacion" ? ( ` | Aporta texto o contenido al elemento abierto. |
| 2274 | ` <ControlAlimentacionV2 loteId={id} /> ` | Renderiza el componente ` ControlAlimentacionV2 `. |
| 2276 | ` ) : subControl === "mortalidad" ? ( ` | Aporta texto o contenido al elemento abierto. |
| 2277 | ` <ControlMortalidadV2 ` | Aporta texto o contenido al elemento abierto. |
| 2278 | ` loteId={id} ` | Configura el atributo ` loteId ` mediante ` {id} `. |
| 2279 | ` totalAnimales={lote.totalAnimales} ` | Configura el atributo ` totalAnimales ` mediante ` {lote.totalAnimales} `. |
| 2280 | ` cantidadInicial={ ` | Configura el atributo ` cantidadInicial ` mediante ` { `. |
| 2281 | ` obtenerCantidadInicialV2(lote) ?? undefined ` | Invoca ` obtenerCantidadInicialV2 ` con los argumentos indicados. |
| 2282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2283 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2285 | ` ) : subControl === "tratamientos" ? ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2286 | ` <ControlTratamientosV2 loteId={id} /> ` | Renderiza el componente ` ControlTratamientosV2 `. |
| 2288 | ` ) : subControl === "conversion" ? ( ` | Aporta texto o contenido al elemento abierto. |
| 2289 | ` <div className="space-y-5"> ` | Agrupa elementos en un contenedor. |
| 2290 | ` <ControlConversionV2 ` | Aporta texto o contenido al elemento abierto. |
| 2291 | ` loteId={Number(lote.id)} ` | Configura el atributo ` loteId ` mediante ` {Number(lote.id)} `. |
| 2292 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2294 | ` <ResumenConversionRealV2 ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2295 | ` loteId={Number(lote.id)} ` | Asigna o pasa ` {Number(lote.id)} ` al nombre ` loteId `. |
| 2296 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2297 | ` </div> ` | Cierra el elemento ` div `. |
| 2298 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 2300 | ` <div className="p-5"> ` | Agrupa elementos en un contenedor. |
| 2301 | ` <Vacio ` | Aporta texto o contenido al elemento abierto. |
| 2302 | ` icono={Package} ` | Configura el atributo ` icono ` mediante ` {Package} `. |
| 2303 | ` texto="Sección de control no disponible" ` | Configura el atributo ` texto ` mediante ` "Sección de control no disponible" `. |
| 2304 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2305 | ` </div> ` | Cierra el elemento ` div `. |
| 2306 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2307 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2308 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2310 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 2311 | ` GESTIÓN ` | Comentario que describe ` GESTIÓN `. |
| 2312 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 2313 | ` {tab === "gestion" && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2314 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 2315 | ` {/* TRES SUBPESTAÑAS */} ` | Comentario que describe ` TRES SUBPESTAÑAS `. |
| 2316 | ` <nav ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2317 | ` aria-label="Secciones de gestión" ` | Proporciona un nombre accesible mediante ` "Secciones de gestión" `. |
| 2318 | ` className="grid grid-cols-3 gap-3 bg-white px-4 py-4" ` | Aplica clases de estilo mediante ` "grid grid-cols-3 gap-3 bg-white px-4 py-4" `. |
| 2319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2320 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 2321 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 2322 | ` "resumen", ` | Incluye ` "resumen" ` en la lista de elementos, argumentos o campos actual. |
| 2323 | ` "reportes", ` | Incluye ` "reportes" ` en la lista de elementos, argumentos o campos actual. |
| 2324 | ` "bodega", ` | Incluye ` "bodega" ` en la lista de elementos, argumentos o campos actual. |
| 2325 | ` ] as const ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2326 | ` ).map((clave) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2327 | ` <button ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2328 | ` key={clave} ` | Identifica el elemento dentro de la lista de React mediante ` {clave} `. |
| 2329 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2330 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2331 | ` navegar("gestion", clave) ` | Invoca ` navegar ` con los argumentos indicados. |
| 2332 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2333 | `` className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold ${ `` | Aplica clases de estilo mediante `` {`rounded-2xl border-2 px-3 py-3 text-sm font-bold ${ ``. |
| 2334 | ` subGestion === clave ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2335 | ` ? "border-violet-600 bg-violet-50 text-violet-700" ` | Continúa la expresión con ` ? "border-violet-600 bg-violet-50 text-violet-700" `. |
| 2336 | ` : "border-slate-200 bg-slate-100 text-slate-400" ` | Continúa la expresión con ` : "border-slate-200 bg-slate-100 text-slate-400" `. |
| 2337 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 2338 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2339 | ` {clave === "resumen" ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2340 | ` ? "Resumen" ` | Continúa la expresión con ` ? "Resumen" `. |
| 2341 | ` : clave === "reportes" ` | Continúa la expresión con ` : clave === "reportes" `. |
| 2342 | ` ? "Reportes" ` | Continúa la expresión con ` ? "Reportes" `. |
| 2343 | ` : "Bodega"} ` | Continúa la expresión con ` : "Bodega"} `. |
| 2344 | ` </button> ` | Cierra el elemento ` button `. |
| 2345 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2346 | ` </nav> ` | Cierra el elemento ` nav `. |
| 2348 | ` {/* GESTIÓN → RESUMEN */} ` | Comentario que describe ` GESTIÓN → RESUMEN `. |
| 2349 | ` {subGestion === "resumen" && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2350 | ` <div className="space-y-5 bg-[#f3f4f7] px-4 py-5"> ` | Agrupa elementos en un contenedor. |
| 2352 | ` <ResumenSexoInicialLote ` | Aporta texto o contenido al elemento abierto. |
| 2353 | ` cantidadInicial={lote.cantidadInicial} ` | Configura el atributo ` cantidadInicial ` mediante ` {lote.cantidadInicial} `. |
| 2354 | ` machosIniciales={lote.machosIniciales} ` | Configura el atributo ` machosIniciales ` mediante ` {lote.machosIniciales} `. |
| 2355 | ` hembrasIniciales={lote.hembrasIniciales} ` | Configura el atributo ` hembrasIniciales ` mediante ` {lote.hembrasIniciales} `. |
| 2356 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2358 | ` <BalanceEconomicoLoteV2 ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2359 | ` loteId={id} ` | Asigna o pasa ` {id} ` al nombre ` loteId `. |
| 2360 | ` fechaInicio={ ` | Asigna o pasa ` { ` al nombre ` fechaInicio `. |
| 2361 | ` lote.fechaCreacion.slice(0, 10) ` | Invoca ` lote.fechaCreacion.slice ` con los argumentos indicados. |
| 2362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2363 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2365 | ` <DistribucionGanadoLoteV2 ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2366 | ` loteId={id} ` | Asigna o pasa ` {id} ` al nombre ` loteId `. |
| 2367 | ` loteNombre={lote.nombre} ` | Asigna o pasa ` {lote.nombre} ` al nombre ` loteNombre `. |
| 2368 | ` loteCodigo={lote.codigo} ` | Asigna o pasa ` {lote.codigo} ` al nombre ` loteCodigo `. |
| 2369 | ` totalActual={lote.totalAnimales} ` | Asigna o pasa ` {lote.totalAnimales} ` al nombre ` totalActual `. |
| 2370 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2372 | ` <IndicadoresLoteV2 ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2373 | ` loteId={id} ` | Asigna o pasa ` {id} ` al nombre ` loteId `. |
| 2374 | ` fechaInicio={ ` | Asigna o pasa ` { ` al nombre ` fechaInicio `. |
| 2375 | ` lote.fechaCreacion.slice(0, 10) ` | Invoca ` lote.fechaCreacion.slice ` con los argumentos indicados. |
| 2376 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2377 | ` cantidadInicial={ ` | Asigna o pasa ` { ` al nombre ` cantidadInicial `. |
| 2378 | ` obtenerCantidadInicialV2(lote) ` | Invoca ` obtenerCantidadInicialV2 ` con los argumentos indicados. |
| 2379 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2380 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2382 | ` <MovimientosGanadoLoteV2 loteId={id} /> ` | Renderiza el componente ` MovimientosGanadoLoteV2 `. |
| 2384 | ` <ResumenVentasRealesLote ` | Aporta texto o contenido al elemento abierto. |
| 2385 | ` loteId={id} ` | Configura el atributo ` loteId ` mediante ` {id} `. |
| 2386 | ` fechaInicio={ ` | Configura el atributo ` fechaInicio ` mediante ` { `. |
| 2387 | ` lote.fechaCreacion.slice(0, 10) ` | Invoca ` lote.fechaCreacion.slice ` con los argumentos indicados. |
| 2388 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2389 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2390 | ` </div> ` | Cierra el elemento ` div `. |
| 2391 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2393 | ` {/* GESTIÓN → REPORTES */} ` | Comentario que describe ` GESTIÓN → REPORTES `. |
| 2394 | ` {subGestion === "reportes" && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2395 | ` <div className="bg-[#f3f4f7] px-4 py-5"> ` | Agrupa elementos en un contenedor. |
| 2396 | ` <GestionReportesV2 loteId={id} /> ` | Renderiza el componente ` GestionReportesV2 `. |
| 2397 | ` </div> ` | Cierra el elemento ` div `. |
| 2398 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2400 | ` {/* GESTIÓN → BODEGA */} ` | Comentario que describe ` GESTIÓN → BODEGA `. |
| 2401 | ` {subGestion === "bodega" && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2402 | ` <div className="bg-[#f3f4f7] px-4 py-5"> ` | Agrupa elementos en un contenedor. |
| 2403 | ` <GestionBodegaV2 /> ` | Renderiza el componente ` GestionBodegaV2 `. |
| 2404 | ` </div> ` | Cierra el elemento ` div `. |
| 2405 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2406 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 2407 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2409 | ` </main> ` | Cierra el elemento ` main `. |
| 2411 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 2412 | ` NAVEGACIÓN INFERIOR ` | Comentario que describe ` NAVEGACIÓN INFERIOR `. |
| 2413 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 2414 | ` <nav ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2415 | ` aria-label="Menú principal del lote" ` | Proporciona un nombre accesible mediante ` "Menú principal del lote" `. |
| 2416 | ` className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white pb-2 pt-3" ` | Aplica clases de estilo mediante ` "fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white pb-2 pt-3" `. |
| 2417 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2418 | ` {pestañas.map((opcion) => { ` | Transforma cada elemento mediante la función indicada. |
| 2419 | ` const Icono = opcion.icono; ` | Declara ` Icono ` y le asigna ` opcion.icono `. |
| 2420 | ` const seleccionada = pestaña.id === opcion.id; ` | Declara ` seleccionada ` y le asigna ` pestaña.id === opcion.id `. |
| 2422 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2423 | ` <button ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2424 | ` key={opcion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion.id} `. |
| 2425 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 2426 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 2427 | ` navegar("tab", opcion.id) ` | Invoca ` navegar ` con los argumentos indicados. |
| 2428 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2429 | ` className="flex flex-col items-center gap-1 text-xs" ` | Aplica clases de estilo mediante ` "flex flex-col items-center gap-1 text-xs" `. |
| 2430 | ` style={{ ` | Asigna o pasa ` {{ ` al nombre ` style `. |
| 2431 | ` color: seleccionada ` | Especifica el valor o tipo de ` color ` mediante ` seleccionada `. |
| 2432 | ` ? opcion.color ` | Continúa la expresión con ` ? opcion.color `. |
| 2433 | ` : "#9ca3af", ` | Continúa la expresión con ` : "#9ca3af", `. |
| 2434 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 2435 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2436 | ` <Icono ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2437 | ` size={25} ` | Asigna o pasa ` {25} ` al nombre ` size `. |
| 2438 | ` strokeWidth={seleccionada ? 2.7 : 2} ` | Asigna o pasa ` {seleccionada ? 2.7 : 2} ` al nombre ` strokeWidth `. |
| 2439 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2441 | ` <span ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2442 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 2443 | ` seleccionada ? "font-bold" : "" ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2444 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2445 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2446 | ` {opcion.nombre} ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2447 | ` </span> ` | Cierra el elemento ` span `. |
| 2448 | ` </button> ` | Cierra el elemento ` button `. |
| 2449 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2450 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 2451 | ` </nav> ` | Cierra el elemento ` nav `. |
| 2453 | ` {/* MODAL DE ANIMALES */} ` | Comentario que describe ` MODAL DE ANIMALES `. |
| 2454 | ` {verAnimales && ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2455 | ` Number.isSafeInteger(id) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 2456 | ` id > 0 && ( ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2457 | ` <DetalleAnimales ` | Completa la declaración o expresión en ` navegar ` con el fragmento indicado. |
| 2458 | ` loteId={id} ` | Asigna o pasa ` {id} ` al nombre ` loteId `. |
| 2459 | ` onCerrar={() => setVerAnimales(false)} ` | Asigna o pasa ` {() => setVerAnimales(false)} ` al nombre ` onCerrar `. |
| 2460 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2461 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 2462 | ` </div> ` | Cierra el elemento ` div `. |
| 2463 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2464 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2467 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2468 | ` // PERFIL / MI FINCA ` | Comentario que describe ` PERFIL / MI FINCA `. |
| 2469 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2471 | ` function PerfilV2() { ` | Declara una función con el nombre ` PerfilV2 `. |
| 2472 | ` const { lotes } = useLotes(); ` | Invoca ` useLotes ` con los argumentos indicados y guarda el resultado en ` { lotes } `. |
| 2473 | ` const noDisponibles = lotes.filter((lote) => lote.archivadoEn).length; ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` noDisponibles `. |
| 2475 | ` const activos = lotes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` activos `. |
| 2476 | ` (l) => l.estado === "ACTIVO" ` | Completa la declaración o expresión en ` PerfilV2 ` con el fragmento indicado. |
| 2477 | ` ).length; ` | Completa la declaración o expresión en ` PerfilV2 ` con el fragmento indicado. |
| 2479 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2480 | ` <div className="min-h-screen bg-[#f3f4f7] pb-10"> ` | Agrupa elementos en un contenedor. |
| 2481 | ` <div className="bg-[#20375e] p-7 text-white"> ` | Agrupa elementos en un contenedor. |
| 2482 | ` <EnlaceVolver /> ` | Renderiza el componente ` EnlaceVolver `. |
| 2484 | ` <div className="py-8 text-center"> ` | Agrupa elementos en un contenedor. |
| 2485 | ` <UserRound ` | Aporta texto o contenido al elemento abierto. |
| 2486 | ` size={70} ` | Configura el atributo ` size ` mediante ` {70} `. |
| 2487 | ` className="mx-auto text-slate-300" ` | Aplica clases de estilo mediante ` "mx-auto text-slate-300" `. |
| 2488 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2490 | ` <h1 className="mt-4 text-2xl font-bold"> ` | Muestra el encabezado principal. |
| 2491 | ` Mi perfil ` | Aporta texto o contenido al elemento abierto. |
| 2492 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 2494 | ` <p className="mt-2 text-slate-300"> ` | Añade un párrafo. |
| 2495 | ` Administración de BoviMec V2 ` | Aporta texto o contenido al elemento abierto. |
| 2496 | ` </p> ` | Cierra el elemento ` p `. |
| 2497 | ` </div> ` | Cierra el elemento ` div `. |
| 2498 | ` </div> ` | Cierra el elemento ` div `. |
| 2500 | ` <div className="mx-auto max-w-xl space-y-5 p-5"> ` | Agrupa elementos en un contenedor. |
| 2501 | ` <section className="rounded-3xl bg-white p-6"> ` | Abre el elemento ` section `. |
| 2502 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 2503 | ` Mi Finca ` | Aporta texto o contenido al elemento abierto. |
| 2504 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 2506 | ` <p className="mt-4 text-sm text-slate-500"> ` | Añade un párrafo. |
| 2507 | ` Nombre y fotografía de la finca: ` | Aporta texto o contenido al elemento abierto. |
| 2508 | ` configuración pendiente de conectar. ` | Aporta texto o contenido al elemento abierto. |
| 2509 | ` </p> ` | Cierra el elemento ` p `. |
| 2510 | ` </section> ` | Cierra el elemento ` section `. |
| 2512 | ` <section className="rounded-3xl bg-white p-6"> ` | Abre el elemento ` section `. |
| 2513 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 2514 | ` Mis estadísticas ` | Aporta texto o contenido al elemento abierto. |
| 2515 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 2517 | ` <div className="mt-5 grid grid-cols-2 gap-2 text-center sm:grid-cols-4"> ` | Agrupa elementos en un contenedor. |
| 2518 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 2519 | ` ["Total lotes", lotes.length], ` | Aporta texto o contenido al elemento abierto. |
| 2520 | ` ["Activos", activos], ` | Aporta texto o contenido al elemento abierto. |
| 2521 | ` ["Inactivos", lotes.length - activos - noDisponibles], ` | Aporta texto o contenido al elemento abierto. |
| 2522 | ` ["No disponibles", noDisponibles], ` | Aporta texto o contenido al elemento abierto. |
| 2523 | ` ].map(([titulo, valor]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 2524 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 2525 | ` key={titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {titulo} `. |
| 2526 | ` className="rounded-xl bg-slate-100 p-3" ` | Aplica clases de estilo mediante ` "rounded-xl bg-slate-100 p-3" `. |
| 2527 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 2528 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 2529 | ` {valor} ` | Aporta texto o contenido al elemento abierto. |
| 2530 | ` </p> ` | Cierra el elemento ` p `. |
| 2532 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 2533 | ` {titulo} ` | Aporta texto o contenido al elemento abierto. |
| 2534 | ` </p> ` | Cierra el elemento ` p `. |
| 2535 | ` </div> ` | Cierra el elemento ` div `. |
| 2536 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 2537 | ` </div> ` | Cierra el elemento ` div `. |
| 2538 | ` </section> ` | Cierra el elemento ` section `. |
| 2540 | ` <section className="rounded-3xl bg-white p-6"> ` | Abre el elemento ` section `. |
| 2541 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 2542 | ` Configuración ` | Aporta texto o contenido al elemento abierto. |
| 2543 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 2545 | ` <p className="mt-4 text-sm text-slate-600">Moneda · Bolivianos (BOB)</p> ` | Añade un párrafo. |
| 2546 | ` <Link to="/recursos/notificaciones" className="mt-3 block text-sm font-semibold text-sky-800 hover:underline"> ` | Crea un enlace entre pantallas de React Router. |
| 2547 | ` Notificaciones ` | Aporta texto o contenido al elemento abierto. |
| 2548 | ` </Link> ` | Cierra el elemento ` Link `. |
| 2549 | ` </section> ` | Cierra el elemento ` section `. |
| 2550 | ` </div> ` | Cierra el elemento ` div `. |
| 2551 | ` </div> ` | Cierra el elemento ` div `. |
| 2552 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2553 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2555 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2556 | ` // RUTAS DE BOVIMEC V2 ` | Comentario que describe ` RUTAS DE BOVIMEC V2 `. |
| 2557 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2559 | ` function App() { ` | Declara una función con el nombre ` App `. |
| 2560 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 2561 | ` <Routes> ` | Renderiza el componente ` Routes `. |
| 2562 | ` <Route path="/login" element={<Login />} /> ` | Asocia una ruta con su pantalla o grupo de rutas. |
| 2564 | ` <Route element={<RutaProtegida />}> ` | Asocia una ruta con su pantalla o grupo de rutas. |
| 2565 | ` <Route path="/" element={<InicioV2 />} /> ` | Asocia una ruta con su pantalla o grupo de rutas. |
| 2566 | ` <Route path="/recursos/:seccion" element={<RecursosBoviMec />} /> ` | Asocia una ruta con su pantalla o grupo de rutas. |
| 2568 | ` <Route ` | Aporta texto o contenido al elemento abierto. |
| 2569 | ` path="/lotes" ` | Configura el atributo ` path ` mediante ` "/lotes" `. |
| 2570 | ` element={<Navigate to="/" replace />} ` | Configura el atributo ` element ` mediante ` {<Navigate to="/" replace />} `. |
| 2571 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2573 | ` {/* COMPRAS DE GANADO */} ` | Comentario que describe ` COMPRAS DE GANADO `. |
| 2574 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2575 | ` path="/compras" ` | Asigna o pasa ` "/compras" ` al nombre ` path `. |
| 2576 | ` element={<ComprasGanadoPage />} ` | Asigna o pasa ` {<ComprasGanadoPage />} ` al nombre ` element `. |
| 2577 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2579 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2580 | ` path="/lotes/:loteId" ` | Asigna o pasa ` "/lotes/:loteId" ` al nombre ` path `. |
| 2581 | ` element={<DetalleLoteV2 />} ` | Asigna o pasa ` {<DetalleLoteV2 />} ` al nombre ` element `. |
| 2582 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2584 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2585 | ` path="/lotes/:loteId/informe-semanal" ` | Asigna o pasa ` "/lotes/:loteId/informe-semanal" ` al nombre ` path `. |
| 2586 | ` element={<InformeSemanalConversionV2 />} ` | Asigna o pasa ` {<InformeSemanalConversionV2 />} ` al nombre ` element `. |
| 2587 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2589 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2590 | ` path="/perfil" ` | Asigna o pasa ` "/perfil" ` al nombre ` path `. |
| 2591 | ` element={<PerfilV2 />} ` | Asigna o pasa ` {<PerfilV2 />} ` al nombre ` element `. |
| 2592 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2594 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2595 | ` path="/ganado" ` | Asigna o pasa ` "/ganado" ` al nombre ` path `. |
| 2596 | ` element={<GanadoPage />} ` | Asigna o pasa ` {<GanadoPage />} ` al nombre ` element `. |
| 2597 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2598 | ` </Route> ` | Cierra el elemento ` Route `. |
| 2600 | ` <Route ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
| 2601 | ` path="*" ` | Asigna o pasa ` "*" ` al nombre ` path `. |
| 2602 | ` element={<Navigate to="/" replace />} ` | Asigna o pasa ` {<Navigate to="/" replace />} ` al nombre ` element `. |
| 2603 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 2604 | ` </Routes> ` | Cierra el elemento ` Routes `. |
| 2605 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2606 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2608 | ` export default App; ` | Completa la declaración o expresión en ` App ` con el fragmento indicado. |
