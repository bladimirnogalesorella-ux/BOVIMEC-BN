# frontend/src/pages/recursos/RecursosBoviMec.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/recursos/RecursosBoviMec.tsx)

147 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import { ArrowLeft, ArrowRight } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 3 | ` import { Link, Navigate, useParams } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 4 | ` import { obtenerLotesAdministrativos, type LoteAdministrativo } from "../../services/lotesService"; ` | Importa los símbolos indicados desde ` ../../services/lotesService `. |
| 5 | ` import { NotificacionesBoviMec } from "./PanelesBoviMec"; ` | Importa los símbolos indicados desde ` ./PanelesBoviMec `. |
| 7 | ` const preguntas = [ ` | Declara ` preguntas ` y le asigna ` [ `. |
| 8 | ` ["¿Cómo registro los bovinos que ingresan a un lote?", "En Inicio, elegí Nuevo lote. Indicá la cantidad de ingreso, la fecha y, si la conocés, cuántos son… ` | Incluye ` ["¿Cómo registro los bovinos que ingresan a un lote?", "En Inicio, elegí Nuevo lote. Indicá la cantidad de ingreso, la fecha y, si la … ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` ["¿Cómo registro una compra de ganado?", "En el lote, abrí Gastos y elegí una compra inicial para respaldar los bovinos de ingreso o una compra adicional … ` | Incluye ` ["¿Cómo registro una compra de ganado?", "En el lote, abrí Gastos y elegí una compra inicial para respaldar los bovinos de ingreso o u… ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` ["¿Cómo se descuenta alimento de la bodega?", "Entrá a Control → Alimentación y pulsá Registrar consumo en la fila del alimento. Guardá los kilos que usas… ` | Incluye ` ["¿Cómo se descuenta alimento de la bodega?", "Entrá a Control → Alimentación y pulsá Registrar consumo en la fila del alimento. Guard… ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ["¿Dónde registro un abono por una venta?", "Abrí Ingresos → Nuevo ingreso → Cobro de venta. Seleccioná la venta pendiente e indicá el importe recibido y … ` | Incluye ` ["¿Dónde registro un abono por una venta?", "Abrí Ingresos → Nuevo ingreso → Cobro de venta. Seleccioná la venta pendiente e indicá el… ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ["¿Cómo programo una entrega?", "En Ventas, abrí Entregar y elegí una fecha futura. Pulsá Programar entrega. Después de realizarla, guardá la entrega con … ` | Incluye ` ["¿Cómo programo una entrega?", "En Ventas, abrí Entregar y elegí una fecha futura. Pulsá Programar entrega. Después de realizarla, gu… ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` ["¿Dónde veo e imprimo un informe semanal?", "Abrí Control → Conversión. Seleccioná la semana, elegí Ver informe semanal y desde la vista del informe puls… ` | Incluye ` ["¿Dónde veo e imprimo un informe semanal?", "Abrí Control → Conversión. Seleccioná la semana, elegí Ver informe semanal y desde la vi… ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 16 | ` const pasos = [ ` | Declara ` pasos ` y le asigna ` [ `. |
| 17 | ` { titulo: "Revisar el ingreso y el inventario", texto: "Consultá las cabezas disponibles, el desglose por sexo al ingreso y los movimientos del lote.", ru… ` | Incluye ` { titulo: "Revisar el ingreso y el inventario", texto: "Consultá las cabezas disponibles, el desglose por sexo al ingreso y los movimi… ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` { titulo: "Registrar alimento y pesajes", texto: "Registrá cada consumo en Bodega y anotá los pesajes del lote para seguir la evolución del peso.", ruta: … ` | Incluye ` { titulo: "Registrar alimento y pesajes", texto: "Registrá cada consumo en Bodega y anotá los pesajes del lote para seguir la evolució… ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` { titulo: "Registrar el manejo sanitario", texto: "Anotá los tratamientos indicados por tu veterinario y consultá el historial del lote.", ruta: "?tab=con… ` | Incluye ` { titulo: "Registrar el manejo sanitario", texto: "Anotá los tratamientos indicados por tu veterinario y consultá el historial del lot… ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` { titulo: "Registrar ventas, cobros y entregas", texto: "Confirmá la venta en el lote y registrá cada abono y entrega con la fecha en que se realizó.", ru… ` | Incluye ` { titulo: "Registrar ventas, cobros y entregas", texto: "Confirmá la venta en el lote y registrá cada abono y entrega con la fecha en … ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` { titulo: "Revisar el informe de cierre", texto: "Elegí la semana para reunir pesos, alimento, bajas, tratamientos, ventas y compras.", ruta: "?tab=contro… ` | Incluye ` { titulo: "Revisar el informe de cierre", texto: "Elegí la semana para reunir pesos, alimento, bajas, tratamientos, ventas y compras."… ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` function ManejoGanado() { ` | Declara una función con el nombre ` ManejoGanado `. |
| 25 | ` const [lotes, setLotes] = useState<LoteAdministrativo[]>([]); ` | Declara ` [lotes, setLotes] ` y le asigna ` useState<LoteAdministrativo[]>([]) `. |
| 26 | ` const [seleccion, setSeleccion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [seleccion, setSeleccion] `. |
| 27 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 29 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 30 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 31 | ` obtenerLotesAdministrativos(controller.signal).then((lista) => { ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados. |
| 32 | ` if (!controller.signal.aborted) setLotes(lista.filter((lote) => !lote.archivadoEn)); ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) setLotes(lista.filter((lote) => !lote.archivadoEn)); `. |
| 33 | ` }).catch(() => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 34 | ` if (!controller.signal.aborted) setError("No se pudieron cargar los lotes para abrir sus apartados."); ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) setError("No se pudieron cargar los lotes para abrir sus apartados."); `. |
| 35 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 37 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` const lote = lotes.find((fila) => fila.id === seleccion) ?? lotes.find((fila) => fila.estado === "ACTIVO") ?? lotes[0]; ` | Invoca ` lotes.find ` con los argumentos indicados y guarda el resultado en ` lote `. |
| 40 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 41 | ` <div className="space-y-4"> ` | Agrupa elementos en un contenedor. |
| 42 | ` {lote && ( ` | Aporta texto o contenido al elemento abierto. |
| 43 | ` <label className="block text-sm font-semibold"> ` | Etiqueta un campo. |
| 44 | ` Lote para los accesos de la guía ` | Aporta texto o contenido al elemento abierto. |
| 45 | ` <select value={lote.id} onChange={(evento) => setSeleccion(evento.target.value)} ` | Muestra una lista de opciones seleccionables. |
| 46 | ` className="mt-1 block w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2"> ` | Aplica clases de estilo mediante ` "mt-1 block w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2"> `. |
| 47 | ` {lotes.map((fila) => <option key={fila.id} value={fila.id}>{fila.nombre}</option>)} ` | Transforma cada elemento mediante la función indicada. |
| 48 | ` </select> ` | Cierra el elemento ` select `. |
| 49 | ` </label> ` | Cierra el elemento ` label `. |
| 50 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` {error && <p role="alert" className="text-sm text-red-700">{error}</p>} ` | Completa la declaración o expresión en ` ManejoGanado ` con el fragmento indicado. |
| 52 | ` <ol className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white"> ` | Abre el elemento ` ol `. |
| 53 | ` {pasos.map(({ titulo, texto, ruta }) => ( ` | Transforma cada elemento mediante la función indicada. |
| 54 | ` <li key={titulo} className="p-4"> ` | Abre el elemento ` li `. |
| 55 | ` <h2 className="font-bold">{titulo}</h2> ` | Muestra el encabezado de una sección. |
| 56 | ` <p className="mt-1 text-sm text-slate-600">{texto}</p> ` | Añade un párrafo. |
| 57 | `` <Link to={lote ? `/lotes/${lote.id}${ruta}` : "/"} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-800 hover:underline"> `` | Crea un enlace entre pantallas de React Router. |
| 58 | ` {lote ? "Abrir apartado" : "Ver lotes"} <ArrowRight aria-hidden="true" size={15} /> ` | Aporta texto o contenido al elemento abierto. |
| 59 | ` </Link> ` | Cierra el elemento ` Link `. |
| 60 | ` </li> ` | Cierra el elemento ` li `. |
| 61 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` </ol> ` | Cierra el elemento ` ol `. |
| 63 | ` </div> ` | Cierra el elemento ` div `. |
| 64 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` function buscarNormalizado(texto: string) { ` | Declara una función con el nombre ` buscarNormalizado `. |
| 68 | ` return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es"); ` | Devuelve ` texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es") ` al llamador. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` function PreguntasRespuestas() { ` | Declara una función con el nombre ` PreguntasRespuestas `. |
| 72 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 73 | ` const termino = buscarNormalizado(busqueda.trim()); ` | Invoca ` buscarNormalizado ` con los argumentos indicados y guarda el resultado en ` termino `. |
| 74 | `` const filas = preguntas.filter(([pregunta, respuesta]) => buscarNormalizado(`${pregunta} ${respuesta}`).includes(termino)); `` | Filtra los resultados con los criterios indicados y guarda el resultado en ` filas `. |
| 75 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 76 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 77 | ` <label className="block text-sm font-semibold">Buscar una pregunta ` | Etiqueta un campo. |
| 78 | ` <input type="search" value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} ` | Añade un campo de entrada. |
| 79 | ` className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2" /> ` | Aplica clases de estilo mediante ` "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2" /> `. |
| 80 | ` </label> ` | Cierra el elemento ` label `. |
| 81 | ` {filas.map(([pregunta, respuesta]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 82 | ` <details key={pregunta} className="rounded-lg border border-slate-200 bg-white p-4"> ` | Abre el elemento ` details `. |
| 83 | ` <summary className="cursor-pointer font-semibold">{pregunta}</summary> ` | Abre el elemento ` summary `. |
| 84 | ` <p className="mt-2 text-sm text-slate-700">{respuesta}</p> ` | Añade un párrafo. |
| 85 | ` </details> ` | Cierra el elemento ` details `. |
| 86 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` {filas.length === 0 && <p role="status" className="text-sm text-slate-600">No hay preguntas que coincidan.</p>} ` | Completa la declaración o expresión en ` PreguntasRespuestas ` con el fragmento indicado. |
| 88 | ` </div> ` | Cierra el elemento ` div `. |
| 89 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` function Recomendaciones() { ` | Declara una función con el nombre ` Recomendaciones `. |
| 93 | ` const recomendaciones = [ ` | Declara ` recomendaciones ` y le asigna ` [ `. |
| 94 | ` ["Revisá el stock antes de planificar", "Compará las existencias de bodega con los kilos que espera consumir el lote durante la semana.", "/recursos/manej… ` | Incluye ` ["Revisá el stock antes de planificar", "Compará las existencias de bodega con los kilos que espera consumir el lote durante la semana… ` en la lista de elementos, argumentos o campos actual. |
| 95 | ` ["Revisá entregas y saldos pendientes", "Consultá las ventas confirmadas con cantidades por entregar y pagos pendientes antes del cierre.", "/recursos/not… ` | Incluye ` ["Revisá entregas y saldos pendientes", "Consultá las ventas confirmadas con cantidades por entregar y pagos pendientes antes del cier… ` en la lista de elementos, argumentos o campos actual. |
| 96 | ` ["Cerrá la semana con los registros al día", "Revisá pesajes, consumos, bajas, tratamientos, compras y ventas antes de abrir el informe semanal.", "/", "V… ` | Incluye ` ["Cerrá la semana con los registros al día", "Revisá pesajes, consumos, bajas, tratamientos, compras y ventas antes de abrir el inform… ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 99 | ` <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white"> ` | Abre el elemento ` ul `. |
| 100 | ` {recomendaciones.map(([titulo, texto, ruta, enlace]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 101 | ` <li key={titulo} className="p-4"> ` | Abre el elemento ` li `. |
| 102 | ` <h2 className="font-bold">{titulo}</h2> ` | Muestra el encabezado de una sección. |
| 103 | ` <p className="mt-1 text-sm text-slate-600">{texto}</p> ` | Añade un párrafo. |
| 104 | ` <Link to={ruta} className="mt-2 inline-block text-sm font-semibold text-sky-800 hover:underline">{enlace}</Link> ` | Crea un enlace entre pantallas de React Router. |
| 105 | ` </li> ` | Cierra el elemento ` li `. |
| 106 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` </ul> ` | Cierra el elemento ` ul `. |
| 108 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` function EnfermedadesComunes() { ` | Declara una función con el nombre ` EnfermedadesComunes `. |
| 112 | ` const fichas = [ ` | Declara ` fichas ` y le asigna ` [ `. |
| 113 | ` ["Diarrea en terneros", "Las heces muy acuosas y el decaimiento merecen atención. Si el ternero no se pone de pie o deja de beber, buscá atención veterina… ` | Incluye ` ["Diarrea en terneros", "Las heces muy acuosas y el decaimiento merecen atención. Si el ternero no se pone de pie o deja de beber, bus… ` en la lista de elementos, argumentos o campos actual. |
| 114 | ` ["Mastitis", "Observá cambios en la leche, como grumos o variaciones de color, y señales en la ubre, como calor o hinchazón. Consultá al veterinario para … ` | Incluye ` ["Mastitis", "Observá cambios en la leche, como grumos o variaciones de color, y señales en la ubre, como calor o hinchazón. Consultá … ` en la lista de elementos, argumentos o campos actual. |
| 115 | ` ["Sospecha de enfermedad de notificación obligatoria", "Si observás ampollas en la boca o en las patas de los bovinos, contactá de inmediato al servicio v… ` | Incluye ` ["Sospecha de enfermedad de notificación obligatoria", "Si observás ampollas en la boca o en las patas de los bovinos, contactá de inm… ` en la lista de elementos, argumentos o campos actual. |
| 116 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 118 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 119 | ` {fichas.map(([titulo, texto, fuente, url]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 120 | ` <article key={titulo} className="rounded-lg border border-slate-200 bg-white p-4"> ` | Abre el elemento ` article `. |
| 121 | ` <h2 className="font-bold">{titulo}</h2> ` | Muestra el encabezado de una sección. |
| 122 | ` <p className="mt-1 text-sm text-slate-700">{texto}</p> ` | Añade un párrafo. |
| 123 | ` <a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-sky-800 hover:underline">{fuente}</a> ` | Inserta un enlace. |
| 124 | ` </article> ` | Cierra el elemento ` article `. |
| 125 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` </div> ` | Cierra el elemento ` div `. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` const secciones = { ` | Declara ` secciones ` y le asigna ` { `. |
| 131 | ` manejo: ["Manejo de Ganado", "Guía para registrar el ciclo de un lote.", ManejoGanado], ` | Especifica el valor o tipo de ` manejo ` mediante ` ["Manejo de Ganado", "Guía para registrar el ciclo de un lote.", ManejoGanado] `. |
| 132 | ` preguntas: ["Preguntas y Respuestas", "Ayuda para usar BoviMec.", PreguntasRespuestas], ` | Especifica el valor o tipo de ` preguntas ` mediante ` ["Preguntas y Respuestas", "Ayuda para usar BoviMec.", PreguntasRespuestas] `. |
| 133 | ` recomendaciones: ["Recomendaciones", "Controles para preparar el trabajo de la semana.", Recomendaciones], ` | Especifica el valor o tipo de ` recomendaciones ` mediante ` ["Recomendaciones", "Controles para preparar el trabajo de la semana.", Recomendaciones] `. |
| 134 | ` enfermedades: ["Enfermedades comunes", "Señales para observar y consultar con un profesional.", EnfermedadesComunes], ` | Especifica el valor o tipo de ` enfermedades ` mediante ` ["Enfermedades comunes", "Señales para observar y consultar con un profesional.", EnfermedadesComunes] `. |
| 135 | ` notificaciones: ["Notificaciones", "Alertas de cobros, entregas y existencias de alimento.", NotificacionesBoviMec], ` | Especifica el valor o tipo de ` notificaciones ` mediante ` ["Notificaciones", "Alertas de cobros, entregas y existencias de alimento.", NotificacionesBoviMec] `. |
| 136 | ` } as const; ` | Completa la declaración o expresión en ` EnfermedadesComunes ` con el fragmento indicado. |
| 138 | ` export default function RecursosBoviMec() { ` | Declara una función con el nombre ` RecursosBoviMec `. |
| 139 | ` const { seccion = "" } = useParams(); ` | Invoca ` useParams ` con los argumentos indicados y guarda el resultado en ` { seccion `. |
| 140 | ` if (!Object.hasOwn(secciones, seccion)) return <Navigate to="/" replace />; ` | Decide si ejecuta la rama según ` (!Object.hasOwn(secciones, seccion)) return <Navigate to="/" replace />; `. |
| 141 | ` const [titulo, descripcion, Contenido] = secciones[seccion as keyof typeof secciones]; ` | Declara ` [titulo, descripcion, Contenido] ` y le asigna ` secciones[seccion as keyof typeof secciones] `. |
| 142 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 143 | ` <main className="min-h-screen bg-[#f3f4f7] text-slate-900"> ` | Identifica el contenido principal. |
| 144 | ` <header className="border-b border-slate-200 bg-white"> ` | Identifica el encabezado de la página o sección. |
| 145 | ` <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 146 | ` <Link to={seccion === "notificaciones" ? "/" : "/?menu=abierto"} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover… ` | Crea un enlace entre pantallas de React Router. |
| 147 | ` <ArrowLeft size={17} /> {seccion === "notificaciones" ? "Volver al inicio" : "Volver al menú"} ` | Renderiza el componente ` ArrowLeft `. |
| 148 | ` </Link> ` | Cierra el elemento ` Link `. |
| 149 | ` <h1 className="text-2xl font-extrabold">{titulo}</h1> ` | Muestra el encabezado principal. |
| 150 | ` <p className="mt-1 text-sm text-slate-600">{descripcion}</p> ` | Añade un párrafo. |
| 151 | ` </div> ` | Cierra el elemento ` div `. |
| 152 | ` </header> ` | Cierra el elemento ` header `. |
| 153 | ` <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 154 | ` <Contenido key={seccion} /> ` | Renderiza el componente ` Contenido `. |
| 155 | ` </div> ` | Cierra el elemento ` div `. |
| 156 | ` </main> ` | Cierra el elemento ` main `. |
| 157 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` } ` | Abre o cierra los delimitadores de la estructura. |
