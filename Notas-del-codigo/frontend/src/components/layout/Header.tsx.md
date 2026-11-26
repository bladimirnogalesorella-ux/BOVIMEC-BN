# frontend/src/components/layout/Header.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/layout/Header.tsx)

261 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { useLocation } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` LogOut, ` | Incluye ` LogOut ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Menu, ` | Incluye ` Menu ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ShieldCheck, ` | Incluye ` ShieldCheck ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 15 | ` import { cerrarSesion } from "../../services/authService"; ` | Importa los símbolos indicados desde ` ../../services/authService `. |
| 17 | ` // ========================================== ` | Comentario o separador visual del código. |
| 18 | ` // PROPIEDADES ` | Comentario que describe ` PROPIEDADES `. |
| 19 | ` // ========================================== ` | Comentario o separador visual del código. |
| 21 | ` interface HeaderProps { ` | Declara una interfaz con el nombre ` HeaderProps `. |
| 22 | ` onAbrirMenu: () => void; ` | Especifica el valor o tipo de ` onAbrirMenu ` mediante ` () => void `. |
| 23 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` interface InformacionPagina { ` | Declara una interfaz con el nombre ` InformacionPagina `. |
| 26 | ` seccion: string; ` | Especifica el valor o tipo de ` seccion ` mediante ` string `. |
| 27 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 28 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` // ========================================== ` | Comentario o separador visual del código. |
| 32 | ` // NOMBRES DE LAS PÁGINAS ` | Comentario que describe ` NOMBRES DE LAS PÁGINAS `. |
| 33 | ` // ========================================== ` | Comentario o separador visual del código. |
| 35 | ` function identificarPagina( ` | Declara una función con el nombre ` identificarPagina `. |
| 36 | ` ruta: string ` | Especifica el valor o tipo de ` ruta ` mediante ` string `. |
| 37 | ` ): InformacionPagina { ` | Completa la declaración o expresión en ` identificarPagina ` con el fragmento indicado. |
| 38 | ` if (ruta === "/") { ` | Decide si ejecuta la rama según ` (ruta === "/") `. |
| 39 | ` return { ` | Devuelve ` { ` al llamador. |
| 40 | ` seccion: "Panel administrativo", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Panel administrativo" `. |
| 41 | ` titulo: "Inicio", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Inicio" `. |
| 42 | ` descripcion: "Resumen de la actividad de tu finca", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Resumen de la actividad de tu finca" `. |
| 43 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` const paginas = [ ` | Declara ` paginas ` y le asigna ` [ `. |
| 47 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` prefijo: "/ganado", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/ganado" `. |
| 49 | ` seccion: "Ganadería", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Ganadería" `. |
| 50 | ` titulo: "Animales", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Animales" `. |
| 51 | ` descripcion: "Control y gestión del ganado", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Control y gestión del ganado" `. |
| 52 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` prefijo: "/lotes", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/lotes" `. |
| 55 | ` seccion: "Ganadería", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Ganadería" `. |
| 56 | ` titulo: "Lotes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Lotes" `. |
| 57 | ` descripcion: "Organización de los animales", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Organización de los animales" `. |
| 58 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` prefijo: "/solicitudes", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/solicitudes" `. |
| 61 | ` seccion: "Comercial", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Comercial" `. |
| 62 | ` titulo: "Solicitudes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Solicitudes" `. |
| 63 | ` descripcion: "Solicitudes de compra recibidas", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Solicitudes de compra recibidas" `. |
| 64 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` prefijo: "/reservas", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/reservas" `. |
| 67 | ` seccion: "Comercial", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Comercial" `. |
| 68 | ` titulo: "Reservas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Reservas" `. |
| 69 | ` descripcion: "Reservas de ganado", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Reservas de ganado" `. |
| 70 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` prefijo: "/ventas", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/ventas" `. |
| 73 | ` seccion: "Comercial", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Comercial" `. |
| 74 | ` titulo: "Ventas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ventas" `. |
| 75 | ` descripcion: "Operaciones comerciales", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Operaciones comerciales" `. |
| 76 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` prefijo: "/compradores", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/compradores" `. |
| 79 | ` seccion: "Comercial", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Comercial" `. |
| 80 | ` titulo: "Compradores", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Compradores" `. |
| 81 | ` descripcion: "Gestión de compradores", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Gestión de compradores" `. |
| 82 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` prefijo: "/finanzas/reportes/gastos", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/finanzas/reportes/gastos" `. |
| 85 | ` seccion: "Finanzas", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Finanzas" `. |
| 86 | ` titulo: "Reporte de gastos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Reporte de gastos" `. |
| 87 | ` descripcion: "Análisis económico mensual", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Análisis económico mensual" `. |
| 88 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` prefijo: "/finanzas/compras", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/finanzas/compras" `. |
| 91 | ` seccion: "Finanzas", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Finanzas" `. |
| 92 | ` titulo: "Compras de ganado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Compras de ganado" `. |
| 93 | ` descripcion: "Costos de adquisición", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Costos de adquisición" `. |
| 94 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` prefijo: "/finanzas/gastos", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/finanzas/gastos" `. |
| 97 | ` seccion: "Finanzas", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Finanzas" `. |
| 98 | ` titulo: "Gastos operativos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos operativos" `. |
| 99 | ` descripcion: "Registro y distribución de gastos", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Registro y distribución de gastos" `. |
| 100 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` prefijo: "/logistica/transportes", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/logistica/transportes" `. |
| 103 | ` seccion: "Logística", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Logística" `. |
| 104 | ` titulo: "Transportes", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Transportes" `. |
| 105 | ` descripcion: "Traslados y costos de transporte", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Traslados y costos de transporte" `. |
| 106 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` prefijo: "/logistica", ` | Especifica el valor o tipo de ` prefijo ` mediante ` "/logistica" `. |
| 109 | ` seccion: "Logística", ` | Especifica el valor o tipo de ` seccion ` mediante ` "Logística" `. |
| 110 | ` titulo: "Rutas y logística", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Rutas y logística" `. |
| 111 | ` descripcion: "Planificación de traslados", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Planificación de traslados" `. |
| 112 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` const encontrada = paginas.find( ` | Invoca ` paginas.find ` con los argumentos indicados y guarda el resultado en ` encontrada `. |
| 116 | ` (pagina) => ` | Completa la declaración o expresión en ` identificarPagina ` con el fragmento indicado. |
| 117 | ` ruta === pagina.prefijo \|\| ` | Completa la declaración o expresión en ` identificarPagina ` con el fragmento indicado. |
| 118 | `` ruta.startsWith(`${pagina.prefijo}/`) `` | Invoca ` ruta.startsWith ` con los argumentos indicados. |
| 119 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` return encontrada ?? { ` | Devuelve ` encontrada ?? { ` al llamador. |
| 122 | ` seccion: "BoviMec", ` | Especifica el valor o tipo de ` seccion ` mediante ` "BoviMec" `. |
| 123 | ` titulo: "Administración", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Administración" `. |
| 124 | ` descripcion: "Sistema de gestión ganadera", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Sistema de gestión ganadera" `. |
| 125 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` // ========================================== ` | Comentario o separador visual del código. |
| 129 | ` // FECHA EN BOLIVIA ` | Comentario que describe ` FECHA EN BOLIVIA `. |
| 130 | ` // ========================================== ` | Comentario o separador visual del código. |
| 132 | ` function obtenerFechaBolivia(): string { ` | Declara una función con el nombre ` obtenerFechaBolivia `. |
| 133 | ` return new Intl.DateTimeFormat("es-BO", { ` | Devuelve ` new Intl.DateTimeFormat("es-BO", { ` al llamador. |
| 134 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 135 | ` day: "numeric", ` | Especifica el valor o tipo de ` day ` mediante ` "numeric" `. |
| 136 | ` month: "long", ` | Especifica el valor o tipo de ` month ` mediante ` "long" `. |
| 137 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 138 | ` }).format(new Date()); ` | Invoca ` .format ` con los argumentos indicados. |
| 139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` // ========================================== ` | Comentario o separador visual del código. |
| 142 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 143 | ` // ========================================== ` | Comentario o separador visual del código. |
| 145 | ` export default function Header({ ` | Declara una función con el nombre ` Header `. |
| 146 | ` onAbrirMenu, ` | Incluye ` onAbrirMenu ` en la lista de elementos, argumentos o campos actual. |
| 147 | ` }: HeaderProps) { ` | Completa la declaración o expresión en ` Header ` con el fragmento indicado. |
| 148 | ` const ubicacion = useLocation(); ` | Invoca ` useLocation ` con los argumentos indicados y guarda el resultado en ` ubicacion `. |
| 150 | ` const [cerrandoSesion, setCerrandoSesion] = ` | Declara ` [cerrandoSesion, setCerrandoSesion] ` con el tipo o valor que sigue. |
| 151 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 153 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 155 | ` const pagina = identificarPagina( ` | Invoca ` identificarPagina ` con los argumentos indicados y guarda el resultado en ` pagina `. |
| 156 | ` ubicacion.pathname ` | Completa la declaración o expresión en ` Header ` con el fragmento indicado. |
| 157 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` async function salir() { ` | Declara una función con el nombre ` salir `. |
| 160 | ` if (cerrandoSesion) return; ` | Decide si ejecuta la rama según ` (cerrandoSesion) return; `. |
| 162 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 163 | ` setCerrandoSesion(true); ` | Invoca ` setCerrandoSesion ` con los argumentos indicados. |
| 165 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 166 | ` await cerrarSesion(); ` | Invoca ` cerrarSesion ` con los argumentos indicados. |
| 168 | ` // Recargar la aplicación después del logout ` | Comentario que describe ` Recargar la aplicación después del logout `. |
| 169 | ` // evita conservar estado de la sesión anterior. ` | Comentario que describe ` evita conservar estado de la sesión anterior. `. |
| 170 | ` window.location.replace("/login"); ` | Invoca ` window.location.replace ` con los argumentos indicados. |
| 171 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 172 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 173 | ` err instanceof Error ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 174 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 175 | ` : "No se pudo cerrar la sesión." ` | Continúa la expresión con ` : "No se pudo cerrar la sesión." `. |
| 176 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` setCerrandoSesion(false); ` | Invoca ` setCerrandoSesion ` con los argumentos indicados. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 183 | ` <header className="relative z-30 border-b border-slate-200/80 bg-white"> ` | Identifica el encabezado de la página o sección. |
| 185 | ` <div className="flex min-h-[82px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"> ` | Agrupa elementos en un contenedor. |
| 187 | ` {/* IZQUIERDA: MENÚ Y CONTEXTO */} ` | Comentario que describe ` IZQUIERDA: MENÚ Y CONTEXTO `. |
| 189 | ` <div className="flex min-w-0 items-center gap-3 sm:gap-4"> ` | Agrupa elementos en un contenedor. |
| 191 | ` {/* MENÚ PARA CELULARES */} ` | Comentario que describe ` MENÚ PARA CELULARES `. |
| 193 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 194 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 195 | ` aria-label="Abrir menú de navegación" ` | Proporciona un nombre accesible mediante ` "Abrir menú de navegación" `. |
| 196 | ` onClick={onAbrirMenu} ` | Define la acción al pulsar mediante ` {onAbrirMenu} `. |
| 197 | ` className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-2… ` | Aplica clases de estilo mediante ` "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:borde… `. |
| 198 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` <Menu size={21} /> ` | Renderiza el componente ` Menu `. |
| 200 | ` </button> ` | Cierra el elemento ` button `. |
| 202 | ` {/* IDENTIFICACIÓN DE PÁGINA */} ` | Comentario que describe ` IDENTIFICACIÓN DE PÁGINA `. |
| 204 | ` <div className="min-w-0"> ` | Agrupa elementos en un contenedor. |
| 205 | ` <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 206 | ` <span>BoviMec</span> ` | Agrupa contenido dentro de una línea. |
| 208 | ` <ChevronRight ` | Aporta texto o contenido al elemento abierto. |
| 209 | ` size={12} ` | Configura el atributo ` size ` mediante ` {12} `. |
| 210 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 211 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` <span className="truncate text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 214 | ` {pagina.seccion} ` | Aporta texto o contenido al elemento abierto. |
| 215 | ` </span> ` | Cierra el elemento ` span `. |
| 216 | ` </div> ` | Cierra el elemento ` div `. |
| 218 | ` <h1 className="mt-1 truncate text-lg font-bold tracking-tight text-slate-950 sm:text-xl"> ` | Muestra el encabezado principal. |
| 219 | ` {pagina.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 220 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 222 | ` <p className="mt-0.5 hidden truncate text-xs text-slate-400 sm:block"> ` | Añade un párrafo. |
| 223 | ` {pagina.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 224 | ` </p> ` | Cierra el elemento ` p `. |
| 225 | ` </div> ` | Cierra el elemento ` div `. |
| 226 | ` </div> ` | Cierra el elemento ` div `. |
| 228 | ` {/* DERECHA: FECHA, USUARIO Y SESIÓN */} ` | Comentario que describe ` DERECHA: FECHA, USUARIO Y SESIÓN `. |
| 230 | ` <div className="flex shrink-0 items-center gap-2 sm:gap-3"> ` | Agrupa elementos en un contenedor. |
| 232 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 234 | ` <div className="hidden items-center gap-2.5 border-r border-slate-200 pr-5 xl:flex"> ` | Agrupa elementos en un contenedor. |
| 235 | ` <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 236 | ` <CalendarDays size={17} /> ` | Renderiza el componente ` CalendarDays `. |
| 237 | ` </span> ` | Cierra el elemento ` span `. |
| 239 | ` <div> ` | Agrupa elementos en un contenedor. |
| 240 | ` <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400"> ` | Añade un párrafo. |
| 241 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 242 | ` </p> ` | Cierra el elemento ` p `. |
| 244 | ` <p className="mt-0.5 text-xs font-semibold capitalize text-slate-700"> ` | Añade un párrafo. |
| 245 | ` {obtenerFechaBolivia()} ` | Invoca ` obtenerFechaBolivia ` con los argumentos indicados. |
| 246 | ` </p> ` | Cierra el elemento ` p `. |
| 247 | ` </div> ` | Cierra el elemento ` div `. |
| 248 | ` </div> ` | Cierra el elemento ` div `. |
| 250 | ` {/* ADMINISTRADOR */} ` | Comentario que describe ` ADMINISTRADOR `. |
| 252 | ` <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-2 py-2 sm:px-3"> ` | Agrupa elementos en un contenedor. |
| 253 | ` <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700"> ` | Agrupa contenido dentro de una línea. |
| 254 | ` <UserRound size={19} /> ` | Renderiza el componente ` UserRound `. |
| 255 | ` </span> ` | Cierra el elemento ` span `. |
| 257 | ` <div className="hidden sm:block"> ` | Agrupa elementos en un contenedor. |
| 258 | ` <p className="text-xs font-bold text-slate-900"> ` | Añade un párrafo. |
| 259 | ` Administrador ` | Aporta texto o contenido al elemento abierto. |
| 260 | ` </p> ` | Cierra el elemento ` p `. |
| 262 | ` <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500"> ` | Añade un párrafo. |
| 263 | ` <ShieldCheck ` | Aporta texto o contenido al elemento abierto. |
| 264 | ` size={12} ` | Configura el atributo ` size ` mediante ` {12} `. |
| 265 | ` className="text-indigo-500" ` | Aplica clases de estilo mediante ` "text-indigo-500" `. |
| 266 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` Panel privado ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 269 | ` </p> ` | Cierra el elemento ` p `. |
| 270 | ` </div> ` | Cierra el elemento ` div `. |
| 271 | ` </div> ` | Cierra el elemento ` div `. |
| 273 | ` {/* CERRAR SESIÓN */} ` | Comentario que describe ` CERRAR SESIÓN `. |
| 275 | ` <button ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 276 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 277 | ` onClick={() => void salir()} ` | Define la acción al pulsar mediante ` {() => void salir()} `. |
| 278 | ` disabled={cerrandoSesion} ` | Determina si el control está deshabilitado mediante ` {cerrandoSesion} `. |
| 279 | ` aria-label="Cerrar sesión" ` | Proporciona un nombre accesible mediante ` "Cerrar sesión" `. |
| 280 | ` title="Cerrar sesión" ` | Asigna o pasa ` "Cerrar sesión" ` al nombre ` title `. |
| 281 | ` className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 transi… ` | Aplica clases de estilo mediante ` "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-… `. |
| 282 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` <LogOut ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 284 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 285 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 286 | ` cerrandoSesion ? "animate-pulse" : "" ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` <span className="hidden lg:inline"> ` | Agrupa contenido dentro de una línea. |
| 291 | ` {cerrandoSesion ` | Aporta texto o contenido al elemento abierto. |
| 292 | ` ? "Saliendo..." ` | Continúa la expresión con ` ? "Saliendo..." `. |
| 293 | ` : "Cerrar sesión"} ` | Continúa la expresión con ` : "Cerrar sesión"} `. |
| 294 | ` </span> ` | Cierra el elemento ` span `. |
| 295 | ` </button> ` | Cierra el elemento ` button `. |
| 296 | ` </div> ` | Cierra el elemento ` div `. |
| 297 | ` </div> ` | Cierra el elemento ` div `. |
| 299 | ` {/* ERROR DE CIERRE DE SESIÓN */} ` | Comentario que describe ` ERROR DE CIERRE DE SESIÓN `. |
| 301 | ` {error && ( ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 302 | ` <div ` | Completa la declaración o expresión en ` salir ` con el fragmento indicado. |
| 303 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 304 | ` className="flex items-center gap-2 border-t border-rose-100 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:px-6 lg:px-8" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 border-t border-rose-100 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:px-6 lg:px-8" `. |
| 305 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` <AlertCircle size={16} /> ` | Renderiza el componente ` AlertCircle `. |
| 307 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 308 | ` </div> ` | Cierra el elemento ` div `. |
| 309 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` </header> ` | Cierra el elemento ` header `. |
| 311 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` } ` | Abre o cierra los delimitadores de la estructura. |
