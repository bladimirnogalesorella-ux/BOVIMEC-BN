# frontend/src/components/layout/Sidebar.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/layout/Sidebar.tsx)

226 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { Link, NavLink } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` ArrowUpRight, ` | Incluye ` ArrowUpRight ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` BookmarkCheck, ` | Incluye ` BookmarkCheck ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` LayoutDashboard, ` | Incluye ` LayoutDashboard ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Layers, ` | Incluye ` Layers ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Route, ` | Incluye ` Route ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ShoppingBag, ` | Incluye ` ShoppingBag ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` Store, ` | Incluye ` Store ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Users, ` | Incluye ` Users ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` type LucideIcon, ` | Declara un tipo con el nombre ` LucideIcon `. |
| 20 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` LucideIcon ` con el fragmento indicado. |
| 22 | ` type Enlace = { ` | Declara un tipo con el nombre ` Enlace `. |
| 23 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 24 | ` ruta: string; ` | Especifica el valor o tipo de ` ruta ` mediante ` string `. |
| 25 | ` icono: LucideIcon; ` | Especifica el valor o tipo de ` icono ` mediante ` LucideIcon `. |
| 26 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` type Grupo = { ` | Declara un tipo con el nombre ` Grupo `. |
| 29 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 30 | ` enlaces: Enlace[]; ` | Especifica el valor o tipo de ` enlaces ` mediante ` Enlace[] `. |
| 31 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` const grupos: Grupo[] = [ ` | Declara ` grupos ` y le asigna ` [ `. |
| 34 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` nombre: "GANADERÍA", ` | Especifica el valor o tipo de ` nombre ` mediante ` "GANADERÍA" `. |
| 36 | ` enlaces: [ ` | Especifica el valor o tipo de ` enlaces ` mediante ` [ `. |
| 37 | ` { nombre: "Animales", ruta: "/ganado", icono: Beef }, ` | Incluye ` { nombre: "Animales", ruta: "/ganado", icono: Beef } ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` { nombre: "Lotes", ruta: "/lotes", icono: Layers }, ` | Incluye ` { nombre: "Lotes", ruta: "/lotes", icono: Layers } ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` nombre: "COMERCIAL", ` | Especifica el valor o tipo de ` nombre ` mediante ` "COMERCIAL" `. |
| 43 | ` enlaces: [ ` | Especifica el valor o tipo de ` enlaces ` mediante ` [ `. |
| 44 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` nombre: "Solicitudes", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Solicitudes" `. |
| 46 | ` ruta: "/solicitudes", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/solicitudes" `. |
| 47 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 48 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` nombre: "Reservas", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Reservas" `. |
| 51 | ` ruta: "/reservas", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/reservas" `. |
| 52 | ` icono: BookmarkCheck, ` | Especifica el valor o tipo de ` icono ` mediante ` BookmarkCheck `. |
| 53 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` nombre: "Ventas", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Ventas" `. |
| 56 | ` ruta: "/ventas", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/ventas" `. |
| 57 | ` icono: ShoppingCart, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingCart `. |
| 58 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` nombre: "Compradores", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Compradores" `. |
| 61 | ` ruta: "/compradores", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/compradores" `. |
| 62 | ` icono: Users, ` | Especifica el valor o tipo de ` icono ` mediante ` Users `. |
| 63 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` nombre: "FINANZAS", ` | Especifica el valor o tipo de ` nombre ` mediante ` "FINANZAS" `. |
| 68 | ` enlaces: [ ` | Especifica el valor o tipo de ` enlaces ` mediante ` [ `. |
| 69 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` nombre: "Compras de ganado", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Compras de ganado" `. |
| 71 | ` ruta: "/finanzas/compras", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/finanzas/compras" `. |
| 72 | ` icono: ShoppingBag, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingBag `. |
| 73 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 74 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` nombre: "Gastos operativos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Gastos operativos" `. |
| 76 | ` ruta: "/finanzas/gastos", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/finanzas/gastos" `. |
| 77 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 78 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 79 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` nombre: "Reportes", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Reportes" `. |
| 81 | ` ruta: "/finanzas/reportes/gastos", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/finanzas/reportes/gastos" `. |
| 82 | ` icono: BarChart3, ` | Especifica el valor o tipo de ` icono ` mediante ` BarChart3 `. |
| 83 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` nombre: "LOGÍSTICA", ` | Especifica el valor o tipo de ` nombre ` mediante ` "LOGÍSTICA" `. |
| 88 | ` enlaces: [ ` | Especifica el valor o tipo de ` enlaces ` mediante ` [ `. |
| 89 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` nombre: "Rutas", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Rutas" `. |
| 91 | ` ruta: "/logistica", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/logistica" `. |
| 92 | ` icono: Route, ` | Especifica el valor o tipo de ` icono ` mediante ` Route `. |
| 93 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` nombre: "Transportes", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Transportes" `. |
| 96 | ` ruta: "/logistica/transportes", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/logistica/transportes" `. |
| 97 | ` icono: Truck, ` | Especifica el valor o tipo de ` icono ` mediante ` Truck `. |
| 98 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` function enlaceEstilo(activo: boolean): string { ` | Declara una función con el nombre ` enlaceEstilo `. |
| 104 | ` const base = ` | Declara ` base ` con el tipo o valor que sigue. |
| 105 | ` "group flex items-center gap-3 rounded-xl " + ` | Completa la declaración o expresión en ` enlaceEstilo ` con el fragmento indicado. |
| 106 | ` "px-3 py-2.5 text-[13px] font-medium " + ` | Completa la declaración o expresión en ` enlaceEstilo ` con el fragmento indicado. |
| 107 | ` "transition-all duration-200"; ` | Completa la declaración o expresión en ` enlaceEstilo ` con el fragmento indicado. |
| 109 | ` return activo ` | Devuelve ` activo ` al llamador. |
| 110 | `` ? `${base} bg-[#E9EEFF] text-[#19294F] font-bold` `` | Continúa la expresión con `` ? `${base} bg-[#E9EEFF] text-[#19294F] font-bold` ``. |
| 111 | `` : `${base} text-[#687694] hover:bg-[#F1F4FC] hover:text-[#19294F]`; `` | Continúa la expresión con `` : `${base} text-[#687694] hover:bg-[#F1F4FC] hover:text-[#19294F]`; ``. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` function ItemMenu({ item }: { item: Enlace }) { ` | Declara una función con el nombre ` ItemMenu `. |
| 115 | ` const Icono = item.icono; ` | Declara ` Icono ` y le asigna ` item.icono `. |
| 117 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 118 | ` <NavLink ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 119 | ` to={item.ruta} ` | Indica la ruta de destino mediante ` {item.ruta} `. |
| 120 | ` end ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 121 | ` className={({ isActive }) => enlaceEstilo(isActive)} ` | Aplica clases de estilo mediante ` {({ isActive }) => enlaceEstilo(isActive)} `. |
| 122 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` {({ isActive }) => ( ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 124 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` <span ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 126 | `` className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${ `` | Aplica clases de estilo mediante `` {`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${ ``. |
| 127 | ` isActive ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 128 | ` ? "bg-[#D8E3FC] text-[#19294F]" ` | Continúa la expresión con ` ? "bg-[#D8E3FC] text-[#19294F]" `. |
| 129 | ` : "text-[#8D9AB5] group-hover:bg-white group-hover:text-[#19294F]" ` | Continúa la expresión con ` : "text-[#8D9AB5] group-hover:bg-white group-hover:text-[#19294F]" `. |
| 130 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` <Icono size={18} strokeWidth={1.9} /> ` | Renderiza el componente ` Icono `. |
| 133 | ` </span> ` | Cierra el elemento ` span `. |
| 135 | ` <span className="min-w-0 flex-1"> ` | Agrupa contenido dentro de una línea. |
| 136 | ` {item.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 137 | ` </span> ` | Cierra el elemento ` span `. |
| 139 | ` {isActive && ( ` | Completa la declaración o expresión en ` ItemMenu ` con el fragmento indicado. |
| 140 | ` <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4867D8]" /> ` | Agrupa contenido dentro de una línea. |
| 141 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` </NavLink> ` | Cierra el elemento ` NavLink `. |
| 145 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` export default function Sidebar() { ` | Declara una función con el nombre ` Sidebar `. |
| 149 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 150 | ` <aside className="flex h-full min-h-screen w-64 shrink-0 flex-col border-r border-[#E6ECF6] bg-[#FCFDFF] text-[#233253] lg:h-screen lg:overflow-y-auto"> ` | Abre el elemento ` aside `. |
| 152 | ` {/* IDENTIDAD */} ` | Comentario que describe ` IDENTIDAD `. |
| 154 | ` <div className="px-5 pb-5 pt-7"> ` | Agrupa elementos en un contenedor. |
| 155 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 156 | ` to="/" ` | Indica la ruta de destino mediante ` "/" `. |
| 157 | ` className="flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#4867D8]" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#4867D8]" `. |
| 158 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#19294F] text-white shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 160 | ` <Beef size={26} strokeWidth={1.8} /> ` | Renderiza el componente ` Beef `. |
| 161 | ` </div> ` | Cierra el elemento ` div `. |
| 163 | ` <div className="min-w-0"> ` | Agrupa elementos en un contenedor. |
| 164 | ` <h1 className="text-[22px] font-black tracking-[-0.8px] text-[#19294F]"> ` | Muestra el encabezado principal. |
| 165 | ` BoviMec ` | Aporta texto o contenido al elemento abierto. |
| 166 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 168 | ` <p className="text-[11px] font-medium text-[#8E9CB5]"> ` | Añade un párrafo. |
| 169 | ` Gestión Ganadera ` | Aporta texto o contenido al elemento abierto. |
| 170 | ` </p> ` | Cierra el elemento ` p `. |
| 171 | ` </div> ` | Cierra el elemento ` div `. |
| 172 | ` </Link> ` | Cierra el elemento ` Link `. |
| 173 | ` </div> ` | Cierra el elemento ` div `. |
| 175 | ` {/* INDICADOR DE PANEL */} ` | Comentario que describe ` INDICADOR DE PANEL `. |
| 177 | ` <div className="mx-4 mb-6 flex items-center gap-3 rounded-2xl border border-[#E8EDF7] bg-white px-4 py-3 shadow-[0_3px_14px_rgba(28,62,43,0.03)]"> ` | Agrupa elementos en un contenedor. |
| 178 | ` <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0F3FC]"> ` | Agrupa contenido dentro de una línea. |
| 179 | ` <LayoutDashboard ` | Aporta texto o contenido al elemento abierto. |
| 180 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 181 | ` className="text-[#4E65C7]" ` | Aplica clases de estilo mediante ` "text-[#4E65C7]" `. |
| 182 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` </span> ` | Cierra el elemento ` span `. |
| 185 | ` <div> ` | Agrupa elementos en un contenedor. |
| 186 | ` <p className="text-xs font-bold text-[#263656]"> ` | Añade un párrafo. |
| 187 | ` Panel de control ` | Aporta texto o contenido al elemento abierto. |
| 188 | ` </p> ` | Cierra el elemento ` p `. |
| 189 | ` <p className="mt-0.5 text-[10px] text-[#93A2BD]"> ` | Añade un párrafo. |
| 190 | ` Administración ` | Aporta texto o contenido al elemento abierto. |
| 191 | ` </p> ` | Cierra el elemento ` p `. |
| 192 | ` </div> ` | Cierra el elemento ` div `. |
| 193 | ` </div> ` | Cierra el elemento ` div `. |
| 195 | ` {/* NAVEGACIÓN */} ` | Comentario que describe ` NAVEGACIÓN `. |
| 197 | ` <nav ` | Completa la declaración o expresión en ` Sidebar ` con el fragmento indicado. |
| 198 | ` aria-label="Menú principal" ` | Proporciona un nombre accesible mediante ` "Menú principal" `. |
| 199 | ` className="flex-1 space-y-6 px-3 pb-6" ` | Aplica clases de estilo mediante ` "flex-1 space-y-6 px-3 pb-6" `. |
| 200 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` <div> ` | Agrupa elementos en un contenedor. |
| 202 | ` <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CAAC3]"> ` | Añade un párrafo. |
| 203 | ` PRINCIPAL ` | Aporta texto o contenido al elemento abierto. |
| 204 | ` </p> ` | Cierra el elemento ` p `. |
| 206 | ` <ItemMenu ` | Completa la declaración o expresión en ` Sidebar ` con el fragmento indicado. |
| 207 | ` item={{ ` | Asigna o pasa ` {{ ` al nombre ` item `. |
| 208 | ` nombre: "Inicio", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Inicio" `. |
| 209 | ` ruta: "/", ` | Especifica el valor o tipo de ` ruta ` mediante ` "/" `. |
| 210 | ` icono: LayoutDashboard, ` | Especifica el valor o tipo de ` icono ` mediante ` LayoutDashboard `. |
| 211 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` </div> ` | Cierra el elemento ` div `. |
| 215 | ` {grupos.map((grupo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 216 | ` <div key={grupo.nombre}> ` | Agrupa elementos en un contenedor. |
| 217 | ` <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CAAC3]"> ` | Añade un párrafo. |
| 218 | ` {grupo.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 219 | ` </p> ` | Cierra el elemento ` p `. |
| 221 | ` <div className="space-y-0.5"> ` | Agrupa elementos en un contenedor. |
| 222 | ` {grupo.enlaces.map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 223 | ` <ItemMenu ` | Aporta texto o contenido al elemento abierto. |
| 224 | ` key={item.ruta} ` | Identifica el elemento dentro de la lista de React mediante ` {item.ruta} `. |
| 225 | ` item={item} ` | Configura el atributo ` item ` mediante ` {item} `. |
| 226 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` </div> ` | Cierra el elemento ` div `. |
| 229 | ` </div> ` | Cierra el elemento ` div `. |
| 230 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` </nav> ` | Cierra el elemento ` nav `. |
| 233 | ` {/* ACCESO PÚBLICO */} ` | Comentario que describe ` ACCESO PÚBLICO `. |
| 235 | ` <div className="mt-auto border-t border-[#E9EDF7] px-4 pb-5 pt-4"> ` | Agrupa elementos en un contenedor. |
| 236 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 237 | ` to="/catalogo" ` | Indica la ruta de destino mediante ` "/catalogo" `. |
| 238 | ` className="flex items-center justify-between gap-3 rounded-xl bg-[#E8EFFF] px-3 py-3 text-xs font-bold text-[#435DB9] transition hover:bg-[#DCE6FF]" ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-xl bg-[#E8EFFF] px-3 py-3 text-xs font-bold text-[#435DB9] transition hover:bg-[#DCE6… `. |
| 239 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 241 | ` <Store size={18} /> ` | Renderiza el componente ` Store `. |
| 242 | ` Catálogo público ` | Aporta texto o contenido al elemento abierto. |
| 243 | ` </span> ` | Cierra el elemento ` span `. |
| 245 | ` <ArrowUpRight size={17} /> ` | Renderiza el componente ` ArrowUpRight `. |
| 246 | ` </Link> ` | Cierra el elemento ` Link `. |
| 248 | ` <p className="mt-5 text-center text-[10px] text-[#A0AEC8]"> ` | Añade un párrafo. |
| 249 | ` BoviMec · © 2026 ` | Aporta texto o contenido al elemento abierto. |
| 250 | ` </p> ` | Cierra el elemento ` p `. |
| 251 | ` </div> ` | Cierra el elemento ` div `. |
| 252 | ` </aside> ` | Cierra el elemento ` aside `. |
| 253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` } ` | Abre o cierra los delimitadores de la estructura. |
