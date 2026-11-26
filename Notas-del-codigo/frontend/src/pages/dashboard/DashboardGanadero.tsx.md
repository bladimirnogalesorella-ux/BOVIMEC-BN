# frontend/src/pages/dashboard/DashboardGanadero.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/dashboard/DashboardGanadero.tsx)

314 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` Bell, ` | Incluye ` Bell ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Menu, ` | Incluye ` Menu ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowUpRight, ` | Incluye ` ArrowUpRight ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` ArrowDownRight, ` | Incluye ` ArrowDownRight ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Lightbulb, ` | Incluye ` Lightbulb ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` TrendingUp, ` | Incluye ` TrendingUp ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` TrendingDown, ` | Incluye ` TrendingDown ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 15 | ` export interface LoteDashboard { ` | Declara una interfaz con el nombre ` LoteDashboard `. |
| 16 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 17 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 18 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 19 | ` disponibles: number; ` | Especifica el valor o tipo de ` disponibles ` mediante ` number `. |
| 20 | ` reservados: number; ` | Especifica el valor o tipo de ` reservados ` mediante ` number `. |
| 21 | ` vendidos: number; ` | Especifica el valor o tipo de ` vendidos ` mediante ` number `. |
| 22 | ` imagenUrl?: string \| null; ` | Define la propiedad opcional ` imagenUrl ` mediante ` string \| null `. |
| 23 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 26 | ` ingresos: number \| null; ` | Especifica el valor o tipo de ` ingresos ` mediante ` number \| null `. |
| 27 | ` gastos: number \| null; ` | Especifica el valor o tipo de ` gastos ` mediante ` number \| null `. |
| 28 | ` lotes: LoteDashboard[]; ` | Especifica el valor o tipo de ` lotes ` mediante ` LoteDashboard[] `. |
| 29 | ` periodo?: string; ` | Define la propiedad opcional ` periodo ` mediante ` string `. |
| 30 | ` onNuevoLote?: () => void; ` | Define la propiedad opcional ` onNuevoLote ` mediante ` () => void `. |
| 31 | ` onAbrirLote?: (id: string) => void; ` | Define la propiedad opcional ` onAbrirLote ` mediante ` (id: string) => void `. |
| 32 | ` onAbrirMenu?: () => void; ` | Define la propiedad opcional ` onAbrirMenu ` mediante ` () => void `. |
| 33 | ` onVerNotificaciones?: () => void; ` | Define la propiedad opcional ` onVerNotificaciones ` mediante ` () => void `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` function dinero(valor: number \| null): string { ` | Declara una función con el nombre ` dinero `. |
| 37 | ` if (valor === null \|\| !Number.isFinite(valor)) { ` | Decide si ejecuta la rama según ` (valor === null \|\| !Number.isFinite(valor)) `. |
| 38 | ` return "—"; ` | Devuelve ` "—" ` al llamador. |
| 39 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 41 | `` return `Bs ${valor.toLocaleString("es-BO", { `` | Devuelve `` `Bs ${valor.toLocaleString("es-BO", { `` al llamador. |
| 42 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 43 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 44 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 47 | ` export default function DashboardGanadero({ ` | Declara una función con el nombre ` DashboardGanadero `. |
| 48 | ` ingresos, ` | Incluye ` ingresos ` en la lista de elementos, argumentos o campos actual. |
| 49 | ` gastos, ` | Incluye ` gastos ` en la lista de elementos, argumentos o campos actual. |
| 50 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 51 | ` periodo = "Período seleccionado", ` | Asigna o pasa ` "Período seleccionado" ` al nombre ` periodo `. |
| 52 | ` onNuevoLote, ` | Incluye ` onNuevoLote ` en la lista de elementos, argumentos o campos actual. |
| 53 | ` onAbrirLote, ` | Incluye ` onAbrirLote ` en la lista de elementos, argumentos o campos actual. |
| 54 | ` onAbrirMenu, ` | Incluye ` onAbrirMenu ` en la lista de elementos, argumentos o campos actual. |
| 55 | ` onVerNotificaciones, ` | Incluye ` onVerNotificaciones ` en la lista de elementos, argumentos o campos actual. |
| 56 | ` }: Props) { ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 57 | ` const balance = ` | Declara ` balance ` con el tipo o valor que sigue. |
| 58 | ` ingresos !== null && gastos !== null ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 59 | ` ? ingresos - gastos ` | Continúa la expresión con ` ? ingresos - gastos `. |
| 60 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 62 | ` const activos = lotes.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` activos `. |
| 63 | ` (lote) => ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 64 | ` lote.disponibles > 0 \|\| lote.reservados > 0 ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 65 | ` ).length; ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 67 | ` const finalizados = lotes.length - activos; ` | Declara ` finalizados ` y le asigna ` lotes.length - activos `. |
| 69 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 70 | ` <main className="min-h-screen bg-slate-100 pb-28"> ` | Identifica el contenido principal. |
| 71 | ` {/* ENCABEZADO AMARILLO */} ` | Comentario que describe ` ENCABEZADO AMARILLO `. |
| 73 | ` <header className="bg-[#FFFF68] px-5 pb-8 pt-6"> ` | Identifica el encabezado de la página o sección. |
| 74 | ` <div className="mx-auto max-w-6xl"> ` | Agrupa elementos en un contenedor. |
| 75 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 76 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 77 | ` <div className="rounded-2xl bg-yellow-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 78 | ` <Beef size={27} className="text-slate-900" /> ` | Renderiza el componente ` Beef `. |
| 79 | ` </div> ` | Cierra el elemento ` div `. |
| 81 | ` <div> ` | Agrupa elementos en un contenedor. |
| 82 | ` <h1 className="text-2xl font-extrabold text-slate-900"> ` | Muestra el encabezado principal. |
| 83 | ` BoviMec ` | Aporta texto o contenido al elemento abierto. |
| 84 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 86 | ` <p className="text-xs text-slate-600"> ` | Añade un párrafo. |
| 87 | ` Control ganadero ` | Aporta texto o contenido al elemento abierto. |
| 88 | ` </p> ` | Cierra el elemento ` p `. |
| 89 | ` </div> ` | Cierra el elemento ` div `. |
| 90 | ` </div> ` | Cierra el elemento ` div `. |
| 92 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 93 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 94 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 95 | ` onClick={onVerNotificaciones} ` | Define la acción al pulsar mediante ` {onVerNotificaciones} `. |
| 96 | ` disabled={!onVerNotificaciones} ` | Determina si el control está deshabilitado mediante ` {!onVerNotificaciones} `. |
| 97 | ` aria-label="Notificaciones" ` | Proporciona un nombre accesible mediante ` "Notificaciones" `. |
| 98 | ` className="rounded-2xl bg-yellow-200 p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-yellow-200 p-3 disabled:opacity-50" `. |
| 99 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` <Bell size={22} /> ` | Renderiza el componente ` Bell `. |
| 101 | ` </button> ` | Cierra el elemento ` button `. |
| 103 | ` <button ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 104 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 105 | ` onClick={onAbrirMenu} ` | Define la acción al pulsar mediante ` {onAbrirMenu} `. |
| 106 | ` disabled={!onAbrirMenu} ` | Determina si el control está deshabilitado mediante ` {!onAbrirMenu} `. |
| 107 | ` aria-label="Abrir menú" ` | Proporciona un nombre accesible mediante ` "Abrir menú" `. |
| 108 | ` className="rounded-2xl bg-yellow-200 p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-yellow-200 p-3 disabled:opacity-50" `. |
| 109 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` <Menu size={22} /> ` | Renderiza el componente ` Menu `. |
| 111 | ` </button> ` | Cierra el elemento ` button `. |
| 112 | ` </div> ` | Cierra el elemento ` div `. |
| 113 | ` </div> ` | Cierra el elemento ` div `. |
| 115 | ` {/* BALANCE GENERAL */} ` | Comentario que describe ` BALANCE GENERAL `. |
| 117 | ` <div className="mt-10"> ` | Agrupa elementos en un contenedor. |
| 118 | ` <p className="text-sm font-medium text-slate-600"> ` | Añade un párrafo. |
| 119 | ` Balance general · {periodo} ` | Aporta texto o contenido al elemento abierto. |
| 120 | ` </p> ` | Cierra el elemento ` p `. |
| 122 | ` <div className="mt-2 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 123 | ` <h2 className="text-5xl font-black tracking-tight text-slate-950"> ` | Muestra el encabezado de una sección. |
| 124 | ` {dinero(balance)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 125 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 127 | ` {balance !== null && ( ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 128 | ` <div ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 129 | `` className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${ `` | Aplica clases de estilo mediante `` {`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${ ``. |
| 130 | ` balance >= 0 ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 131 | ` ? "border-emerald-600 text-emerald-700" ` | Continúa la expresión con ` ? "border-emerald-600 text-emerald-700" `. |
| 132 | ` : "border-red-600 text-red-700" ` | Continúa la expresión con ` : "border-red-600 text-red-700" `. |
| 133 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` {balance >= 0 ? ( ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 136 | ` <TrendingUp size={18} /> ` | Renderiza el componente ` TrendingUp `. |
| 137 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` <TrendingDown size={18} /> ` | Renderiza el componente ` TrendingDown `. |
| 139 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` {balance >= 0 ` | Aporta texto o contenido al elemento abierto. |
| 142 | ` ? "Saldo positivo" ` | Continúa la expresión con ` ? "Saldo positivo" `. |
| 143 | ` : "Saldo negativo"} ` | Continúa la expresión con ` : "Saldo negativo"} `. |
| 144 | ` </div> ` | Cierra el elemento ` div `. |
| 145 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` </div> ` | Cierra el elemento ` div `. |
| 147 | ` </div> ` | Cierra el elemento ` div `. |
| 149 | ` {/* INGRESOS Y GASTOS */} ` | Comentario que describe ` INGRESOS Y GASTOS `. |
| 151 | ` <div className="mt-7 grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 152 | ` <div className="rounded-2xl border border-yellow-200 bg-white/75 p-4 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 153 | ` <div className="mb-3 inline-flex rounded-full bg-red-100 p-2 text-red-600"> ` | Agrupa elementos en un contenedor. |
| 154 | ` <ArrowDownRight size={20} /> ` | Renderiza el componente ` ArrowDownRight `. |
| 155 | ` </div> ` | Cierra el elemento ` div `. |
| 157 | ` <p className="break-words text-lg font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 158 | ` {dinero(gastos)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 159 | ` </p> ` | Cierra el elemento ` p `. |
| 161 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 162 | ` Gastos ` | Aporta texto o contenido al elemento abierto. |
| 163 | ` </p> ` | Cierra el elemento ` p `. |
| 164 | ` </div> ` | Cierra el elemento ` div `. |
| 166 | ` <div className="rounded-2xl border border-yellow-200 bg-white/75 p-4 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 167 | ` <div className="mb-3 inline-flex rounded-full bg-emerald-100 p-2 text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 168 | ` <ArrowUpRight size={20} /> ` | Renderiza el componente ` ArrowUpRight `. |
| 169 | ` </div> ` | Cierra el elemento ` div `. |
| 171 | ` <p className="break-words text-lg font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 172 | ` {dinero(ingresos)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 173 | ` </p> ` | Cierra el elemento ` p `. |
| 175 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 176 | ` Ingresos ` | Aporta texto o contenido al elemento abierto. |
| 177 | ` </p> ` | Cierra el elemento ` p `. |
| 178 | ` </div> ` | Cierra el elemento ` div `. |
| 179 | ` </div> ` | Cierra el elemento ` div `. |
| 180 | ` </div> ` | Cierra el elemento ` div `. |
| 181 | ` </header> ` | Cierra el elemento ` header `. |
| 183 | ` {/* CONTENIDO */} ` | Comentario que describe ` CONTENIDO `. |
| 185 | ` <section className="mx-auto max-w-6xl space-y-8 px-5 pt-6"> ` | Abre el elemento ` section `. |
| 186 | ` {/* CONSEJO */} ` | Comentario que describe ` CONSEJO `. |
| 188 | ` <div className="flex items-start gap-4 rounded-3xl border border-yellow-300 bg-yellow-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 189 | ` <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700"> ` | Agrupa elementos en un contenedor. |
| 190 | ` <Lightbulb size={23} /> ` | Renderiza el componente ` Lightbulb `. |
| 191 | ` </div> ` | Cierra el elemento ` div `. |
| 193 | ` <div> ` | Agrupa elementos en un contenedor. |
| 194 | ` <h3 className="font-bold text-yellow-800"> ` | Abre el elemento ` h3 `. |
| 195 | ` Control de tu ganado ` | Aporta texto o contenido al elemento abierto. |
| 196 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 198 | ` <p className="mt-1 text-sm leading-relaxed text-slate-600"> ` | Añade un párrafo. |
| 199 | ` Registra tus compras, ventas y gastos para ` | Aporta texto o contenido al elemento abierto. |
| 200 | ` conocer la rentabilidad de cada lote. ` | Aporta texto o contenido al elemento abierto. |
| 201 | ` </p> ` | Cierra el elemento ` p `. |
| 202 | ` </div> ` | Cierra el elemento ` div `. |
| 203 | ` </div> ` | Cierra el elemento ` div `. |
| 205 | ` {/* ENCABEZADO DE LOTES */} ` | Comentario que describe ` ENCABEZADO DE LOTES `. |
| 207 | ` <div className="flex flex-wrap items-end justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 208 | ` <div> ` | Agrupa elementos en un contenedor. |
| 209 | ` <h2 className="text-3xl font-extrabold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 210 | ` Mis Lotes ` | Aporta texto o contenido al elemento abierto. |
| 211 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 213 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 214 | ` Seguimiento de tus animales ` | Aporta texto o contenido al elemento abierto. |
| 215 | ` </p> ` | Cierra el elemento ` p `. |
| 216 | ` </div> ` | Cierra el elemento ` div `. |
| 218 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 219 | ` {activos} activos · {finalizados} finalizados ` | Aporta texto o contenido al elemento abierto. |
| 220 | ` </p> ` | Cierra el elemento ` p `. |
| 221 | ` </div> ` | Cierra el elemento ` div `. |
| 223 | ` {/* LISTADO DE LOTES */} ` | Comentario que describe ` LISTADO DE LOTES `. |
| 225 | ` {lotes.length === 0 ? ( ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 226 | ` <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center"> ` | Agrupa elementos en un contenedor. |
| 227 | ` <Beef ` | Aporta texto o contenido al elemento abierto. |
| 228 | ` size={42} ` | Configura el atributo ` size ` mediante ` {42} `. |
| 229 | ` className="mx-auto text-slate-400" ` | Aplica clases de estilo mediante ` "mx-auto text-slate-400" `. |
| 230 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` <h3 className="mt-4 text-lg font-bold"> ` | Abre el elemento ` h3 `. |
| 233 | ` No hay lotes registrados ` | Aporta texto o contenido al elemento abierto. |
| 234 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 236 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 237 | ` Cuando registres tus lotes aparecerán aquí. ` | Aporta texto o contenido al elemento abierto. |
| 238 | ` </p> ` | Cierra el elemento ` p `. |
| 239 | ` </div> ` | Cierra el elemento ` div `. |
| 240 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 242 | ` {lotes.map((lote) => { ` | Transforma cada elemento mediante la función indicada. |
| 243 | ` const finalizado = ` | Declara ` finalizado ` con el tipo o valor que sigue. |
| 244 | ` lote.disponibles === 0 && ` | Aporta texto o contenido al elemento abierto. |
| 245 | ` lote.reservados === 0; ` | Aporta texto o contenido al elemento abierto. |
| 247 | ` const porcentaje = ` | Declara ` porcentaje ` con el tipo o valor que sigue. |
| 248 | ` lote.cantidad > 0 ` | Aporta texto o contenido al elemento abierto. |
| 249 | ` ? Math.min( ` | Invoca ` Math.min ` con los argumentos indicados. |
| 250 | ` 100, ` | Aporta texto o contenido al elemento abierto. |
| 251 | ` (lote.vendidos / lote.cantidad) * 100 ` | Aporta texto o contenido al elemento abierto. |
| 252 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` : 0; ` | Continúa la expresión con ` : 0; `. |
| 255 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 256 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 257 | ` key={lote.id} ` | Identifica el elemento dentro de la lista de React mediante ` {lote.id} `. |
| 258 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 259 | ` onClick={() => onAbrirLote?.(lote.id)} ` | Define la acción al pulsar mediante ` {() => onAbrirLote?.(lote.id)} `. |
| 260 | ` disabled={!onAbrirLote} ` | Determina si el control está deshabilitado mediante ` {!onAbrirLote} `. |
| 261 | ` className="overflow-hidden rounded-3xl bg-white text-left shadow-md transition hover:shadow-lg disabled:cursor-default" ` | Aplica clases de estilo mediante ` "overflow-hidden rounded-3xl bg-white text-left shadow-md transition hover:shadow-lg disabled:cursor-default" `. |
| 262 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` {/* FOTO DEL LOTE */} ` | Comentario que describe ` FOTO DEL LOTE `. |
| 265 | ` <div className="relative flex h-48 items-center justify-center overflow-hidden bg-yellow-50"> ` | Agrupa elementos en un contenedor. |
| 266 | ` {lote.imagenUrl ? ( ` | Aporta texto o contenido al elemento abierto. |
| 267 | ` <img ` | Aporta texto o contenido al elemento abierto. |
| 268 | ` src={lote.imagenUrl} ` | Indica la ubicación del recurso mediante ` {lote.imagenUrl} `. |
| 269 | `` alt={`Ganado del lote ${lote.nombre}`} `` | Configura el atributo ` alt ` mediante `` {`Ganado del lote ${lote.nombre}`} ``. |
| 270 | ` className="h-full w-full object-cover" ` | Aplica clases de estilo mediante ` "h-full w-full object-cover" `. |
| 271 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 272 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` <Beef ` | Completa la declaración o expresión en ` DashboardGanadero ` con el fragmento indicado. |
| 274 | ` size={90} ` | Asigna o pasa ` {90} ` al nombre ` size `. |
| 275 | ` strokeWidth={1.3} ` | Asigna o pasa ` {1.3} ` al nombre ` strokeWidth `. |
| 276 | ` className="text-slate-800" ` | Aplica clases de estilo mediante ` "text-slate-800" `. |
| 277 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` <span className="absolute bottom-3 left-3 rounded-full border border-slate-300 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 281 | ` {finalizado ` | Aporta texto o contenido al elemento abierto. |
| 282 | ` ? "Finalizado" ` | Continúa la expresión con ` ? "Finalizado" `. |
| 283 | ` : "Activo"} ` | Continúa la expresión con ` : "Activo"} `. |
| 284 | ` </span> ` | Cierra el elemento ` span `. |
| 285 | ` </div> ` | Cierra el elemento ` div `. |
| 287 | ` {/* INFORMACIÓN */} ` | Comentario que describe ` INFORMACIÓN `. |
| 289 | ` <div className="space-y-3 p-5"> ` | Agrupa elementos en un contenedor. |
| 290 | ` <h3 className="text-xl font-extrabold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 291 | ` {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 292 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 294 | ` <div className="space-y-1 text-sm text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 295 | ` <p> ` | Añade un párrafo. |
| 296 | ` {lote.cantidad} animales registrados ` | Aporta texto o contenido al elemento abierto. |
| 297 | ` </p> ` | Cierra el elemento ` p `. |
| 299 | ` <p> ` | Añade un párrafo. |
| 300 | ` {lote.disponibles} disponibles ·{" "} ` | Aporta texto o contenido al elemento abierto. |
| 301 | ` {lote.reservados} reservados ` | Aporta texto o contenido al elemento abierto. |
| 302 | ` </p> ` | Cierra el elemento ` p `. |
| 304 | ` <p className="font-semibold text-amber-600"> ` | Añade un párrafo. |
| 305 | ` {lote.vendidos} vendidos ` | Aporta texto o contenido al elemento abierto. |
| 306 | ` </p> ` | Cierra el elemento ` p `. |
| 307 | ` </div> ` | Cierra el elemento ` div `. |
| 309 | ` {/* PROGRESO DE VENTAS */} ` | Comentario que describe ` PROGRESO DE VENTAS `. |
| 311 | ` <div className="pt-4"> ` | Agrupa elementos en un contenedor. |
| 312 | ` <div className="h-2 overflow-hidden rounded-full bg-slate-200"> ` | Agrupa elementos en un contenedor. |
| 313 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 314 | ` className="h-full rounded-full bg-amber-500" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-amber-500" `. |
| 315 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 316 | `` width: `${porcentaje}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${porcentaje}%` ``. |
| 317 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` </div> ` | Cierra el elemento ` div `. |
| 321 | ` <div className="mt-2 flex justify-between text-xs text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 322 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 323 | ` {porcentaje.toFixed(0)}% vendido ` | Invoca ` porcentaje.toFixed ` con los argumentos indicados. |
| 324 | ` </span> ` | Cierra el elemento ` span `. |
| 326 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 327 | ` {lote.vendidos}/{lote.cantidad} ` | Aporta texto o contenido al elemento abierto. |
| 328 | ` </span> ` | Cierra el elemento ` span `. |
| 329 | ` </div> ` | Cierra el elemento ` div `. |
| 330 | ` </div> ` | Cierra el elemento ` div `. |
| 331 | ` </div> ` | Cierra el elemento ` div `. |
| 332 | ` </button> ` | Cierra el elemento ` button `. |
| 333 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` </div> ` | Cierra el elemento ` div `. |
| 336 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 338 | ` {/* ACCESO A BALANCES */} ` | Comentario que describe ` ACCESO A BALANCES `. |
| 340 | ` <div className="rounded-3xl bg-slate-900 p-6 text-white"> ` | Agrupa elementos en un contenedor. |
| 341 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 342 | ` <Wallet size={25} /> ` | Renderiza el componente ` Wallet `. |
| 344 | ` <div> ` | Agrupa elementos en un contenedor. |
| 345 | ` <h3 className="font-bold"> ` | Abre el elemento ` h3 `. |
| 346 | ` Control económico ` | Aporta texto o contenido al elemento abierto. |
| 347 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 349 | ` <p className="text-sm text-slate-300"> ` | Añade un párrafo. |
| 350 | ` Compras, gastos, ventas y balances mensuales ` | Aporta texto o contenido al elemento abierto. |
| 351 | ` </p> ` | Cierra el elemento ` p `. |
| 352 | ` </div> ` | Cierra el elemento ` div `. |
| 353 | ` </div> ` | Cierra el elemento ` div `. |
| 354 | ` </div> ` | Cierra el elemento ` div `. |
| 355 | ` </section> ` | Cierra el elemento ` section `. |
| 357 | ` {/* BOTÓN NUEVO LOTE */} ` | Comentario que describe ` BOTÓN NUEVO LOTE `. |
| 359 | ` <div className="fixed bottom-6 right-5 z-20"> ` | Agrupa elementos en un contenedor. |
| 360 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 361 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 362 | ` onClick={onNuevoLote} ` | Define la acción al pulsar mediante ` {onNuevoLote} `. |
| 363 | ` disabled={!onNuevoLote} ` | Determina si el control está deshabilitado mediante ` {!onNuevoLote} `. |
| 364 | ` className="flex items-center gap-3 rounded-3xl bg-[#FFFF68] px-6 py-4 font-extrabold text-slate-950 shadow-xl transition hover:bg-yellow-300 disabled:opac… ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-3xl bg-[#FFFF68] px-6 py-4 font-extrabold text-slate-950 shadow-xl transition hover:bg-yellow-300 dis… `. |
| 365 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 366 | ` <Plus size={25} /> ` | Renderiza el componente ` Plus `. |
| 367 | ` Nuevo lote ` | Aporta texto o contenido al elemento abierto. |
| 368 | ` </button> ` | Cierra el elemento ` button `. |
| 369 | ` </div> ` | Cierra el elemento ` div `. |
| 370 | ` </main> ` | Cierra el elemento ` main `. |
| 371 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` } ` | Abre o cierra los delimitadores de la estructura. |
