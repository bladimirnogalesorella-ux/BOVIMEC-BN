# frontend/src/pages/transportes/OperacionesTransporte.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/OperacionesTransporte.tsx)

120 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 11 | ` import type { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 12 | ` Transporte, ` | Incluye ` Transporte ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` } from "../../services/transportesService"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 15 | ` import AsignacionGanado from "./AsignacionGanado"; ` | Importa los símbolos indicados desde ` ./AsignacionGanado `. |
| 16 | ` import CostosTransporte from "./CostosTransporte"; ` | Importa los símbolos indicados desde ` ./CostosTransporte `. |
| 17 | ` import EstadoTransporte from "./EstadoTransporte"; ` | Importa los símbolos indicados desde ` ./EstadoTransporte `. |
| 18 | ` import DetalleTransporte from "./DetalleTransporte"; ` | Importa los símbolos indicados desde ` ./DetalleTransporte `. |
| 20 | ` // ========================================== ` | Comentario o separador visual del código. |
| 21 | ` // TIPOS DE PESTAÑAS ` | Comentario que describe ` TIPOS DE PESTAÑAS `. |
| 22 | ` // ========================================== ` | Comentario o separador visual del código. |
| 24 | ` type Pestana = ` | Declara un tipo con el nombre ` Pestana `. |
| 25 | ` \| "ganado" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 26 | ` \| "costos" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 27 | ` \| "estados" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 28 | ` \| "detalle"; ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 30 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 31 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 32 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` // ========================================== ` | Comentario o separador visual del código. |
| 35 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 36 | ` // ========================================== ` | Comentario o separador visual del código. |
| 38 | ` export default function OperacionesTransporte({ ` | Declara una función con el nombre ` OperacionesTransporte `. |
| 39 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 40 | ` }: Props) { ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 41 | ` const [activa, setActiva] = useState<Pestana>("ganado"); ` | Declara ` [activa, setActiva] ` y le asigna ` useState<Pestana>("ganado") `. |
| 43 | ` const pestanas = [ ` | Declara ` pestanas ` y le asigna ` [ `. |
| 44 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` id: "ganado" as const, ` | Especifica el valor o tipo de ` id ` mediante ` "ganado" as const `. |
| 46 | ` nombre: "Asignación de ganado", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Asignación de ganado" `. |
| 47 | ` icono: Beef, ` | Especifica el valor o tipo de ` icono ` mediante ` Beef `. |
| 48 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` id: "costos" as const, ` | Especifica el valor o tipo de ` id ` mediante ` "costos" as const `. |
| 51 | ` nombre: "Costos de transporte", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Costos de transporte" `. |
| 52 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 53 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` id: "estados" as const, ` | Especifica el valor o tipo de ` id ` mediante ` "estados" as const `. |
| 56 | ` nombre: "Estados de viajes", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Estados de viajes" `. |
| 57 | ` icono: Truck, ` | Especifica el valor o tipo de ` icono ` mediante ` Truck `. |
| 58 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` id: "detalle" as const, ` | Especifica el valor o tipo de ` id ` mediante ` "detalle" as const `. |
| 61 | ` nombre: "Detalle del viaje", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Detalle del viaje" `. |
| 62 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 63 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 67 | ` <section className="space-y-5"> ` | Abre el elemento ` section `. |
| 69 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 71 | ` <div> ` | Agrupa elementos en un contenedor. |
| 72 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 73 | ` Operaciones de transporte ` | Aporta texto o contenido al elemento abierto. |
| 74 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 76 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 77 | ` Administra los animales, gastos, estados ` | Aporta texto o contenido al elemento abierto. |
| 78 | ` y detalles de cada transporte. ` | Aporta texto o contenido al elemento abierto. |
| 79 | ` </p> ` | Cierra el elemento ` p `. |
| 80 | ` </div> ` | Cierra el elemento ` div `. |
| 82 | ` {/* MENÚ DE PESTAÑAS */} ` | Comentario que describe ` MENÚ DE PESTAÑAS `. |
| 84 | ` <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 86 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 87 | ` role="tablist" ` | Configura el atributo ` role ` mediante ` "tablist" `. |
| 88 | ` aria-label="Operaciones de transporte" ` | Proporciona un nombre accesible mediante ` "Operaciones de transporte" `. |
| 89 | ` className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4" ` | Aplica clases de estilo mediante ` "grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4" `. |
| 90 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` {pestanas.map((pestana) => { ` | Transforma cada elemento mediante la función indicada. |
| 92 | ` const Icono = pestana.icono; ` | Declara ` Icono ` y le asigna ` pestana.icono `. |
| 93 | ` const seleccionada = activa === pestana.id; ` | Declara ` seleccionada ` y le asigna ` activa === pestana.id `. |
| 95 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 96 | ` <button ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 97 | ` key={pestana.id} ` | Identifica el elemento dentro de la lista de React mediante ` {pestana.id} `. |
| 98 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 99 | ` role="tab" ` | Asigna o pasa ` "tab" ` al nombre ` role `. |
| 100 | ` aria-selected={seleccionada} ` | Configura el atributo ` aria-selected ` mediante ` {seleccionada} `. |
| 101 | ` onClick={() => setActiva(pestana.id)} ` | Define la acción al pulsar mediante ` {() => setActiva(pestana.id)} `. |
| 102 | `` className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${ `` | Aplica clases de estilo mediante `` {`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${ ``. |
| 103 | ` seleccionada ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 104 | ` ? "bg-slate-900 text-white shadow-sm" ` | Continúa la expresión con ` ? "bg-slate-900 text-white shadow-sm" `. |
| 105 | ` : "bg-slate-50 text-slate-600 hover:bg-slate-100" ` | Continúa la expresión con ` : "bg-slate-50 text-slate-600 hover:bg-slate-100" `. |
| 106 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` <Icono size={18} /> ` | Renderiza el componente ` Icono `. |
| 110 | ` {pestana.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 111 | ` </button> ` | Cierra el elemento ` button `. |
| 112 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` </div> ` | Cierra el elemento ` div `. |
| 115 | ` </div> ` | Cierra el elemento ` div `. |
| 117 | ` {/* CONTENIDO DE CADA PESTAÑA */} ` | Comentario que describe ` CONTENIDO DE CADA PESTAÑA `. |
| 119 | ` <div role="tabpanel"> ` | Agrupa elementos en un contenedor. |
| 121 | ` {activa === "ganado" && ( ` | Aporta texto o contenido al elemento abierto. |
| 122 | ` <AsignacionGanado ` | Aporta texto o contenido al elemento abierto. |
| 123 | ` transportes={transportes} ` | Configura el atributo ` transportes ` mediante ` {transportes} `. |
| 124 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` {activa === "costos" && ( ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 128 | ` <CostosTransporte ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 129 | ` transportes={transportes} ` | Asigna o pasa ` {transportes} ` al nombre ` transportes `. |
| 130 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` {activa === "estados" && ( ` | Completa la declaración o expresión en ` OperacionesTransporte ` con el fragmento indicado. |
| 134 | ` <EstadoTransporte /> ` | Renderiza el componente ` EstadoTransporte `. |
| 135 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` {activa === "detalle" && ( ` | Aporta texto o contenido al elemento abierto. |
| 138 | ` <DetalleTransporte ` | Aporta texto o contenido al elemento abierto. |
| 139 | ` transportes={transportes} ` | Configura el atributo ` transportes ` mediante ` {transportes} `. |
| 140 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` </div> ` | Cierra el elemento ` div `. |
| 144 | ` </section> ` | Cierra el elemento ` section `. |
| 145 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
