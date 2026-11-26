# frontend/src/pages/ganado/GanadoPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/ganado/GanadoPage.tsx)

448 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` ArrowRightLeft, ` | Incluye ` ArrowRightLeft ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` ListFilter, ` | Incluye ` ListFilter ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` } from 'lucide-react' ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 16 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 17 | ` obtenerGanadoAdministrativo, ` | Incluye ` obtenerGanadoAdministrativo ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` type GanadoAdministrativo, ` | Declara un tipo con el nombre ` GanadoAdministrativo `. |
| 19 | ` } from '../../services/ganadoService' ` | Completa la declaración o expresión en ` GanadoAdministrativo ` con el fragmento indicado. |
| 21 | ` import FormularioGanado from '../../components/ganado/FormularioGanado' ` | Importa los símbolos indicados desde ` ../../components/ganado/FormularioGanado `. |
| 22 | ` import DetalleGanado from '../../components/ganado/DetalleGanado' ` | Importa los símbolos indicados desde ` ../../components/ganado/DetalleGanado `. |
| 23 | ` import FormularioMovimientoGanado from '../../components/ganado/FormularioMovimientoGanado' ` | Importa los símbolos indicados desde ` ../../components/ganado/FormularioMovimientoGanado `. |
| 24 | ` import EnlaceVolver from '../../components/layout/EnlaceVolver' ` | Importa los símbolos indicados desde ` ../../components/layout/EnlaceVolver `. |
| 26 | ` function formatearPrecio(valor: string): string { ` | Declara una función con el nombre ` formatearPrecio `. |
| 27 | ` const numero = Number(valor) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 29 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 30 | ` return 'No disponible' ` | Devuelve ` 'No disponible' ` al llamador. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 33 | ` return new Intl.NumberFormat('es-BO', { ` | Devuelve ` new Intl.NumberFormat('es-BO', { ` al llamador. |
| 34 | ` style: 'currency', ` | Especifica el valor o tipo de ` style ` mediante ` 'currency' `. |
| 35 | ` currency: 'BOB', ` | Especifica el valor o tipo de ` currency ` mediante ` 'BOB' `. |
| 36 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 37 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 38 | ` }).format(numero) ` | Invoca ` .format ` con los argumentos indicados. |
| 39 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` function etiquetaEstado(estado: string) { ` | Declara una función con el nombre ` etiquetaEstado `. |
| 42 | ` const estilos: Record<string, string> = { ` | Declara ` estilos ` y le asigna ` { `. |
| 43 | ` DISPONIBLE: 'bg-emerald-100 text-emerald-800', ` | Especifica el valor o tipo de ` DISPONIBLE ` mediante ` 'bg-emerald-100 text-emerald-800' `. |
| 44 | ` RESERVADO: 'bg-amber-100 text-amber-800', ` | Especifica el valor o tipo de ` RESERVADO ` mediante ` 'bg-amber-100 text-amber-800' `. |
| 45 | ` VENDIDO: 'bg-blue-100 text-blue-800', ` | Especifica el valor o tipo de ` VENDIDO ` mediante ` 'bg-blue-100 text-blue-800' `. |
| 46 | ` NO_DISPONIBLE: 'bg-slate-200 text-slate-700', ` | Especifica el valor o tipo de ` NO_DISPONIBLE ` mediante ` 'bg-slate-200 text-slate-700' `. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` const nombres: Record<string, string> = { ` | Declara ` nombres ` y le asigna ` { `. |
| 50 | ` DISPONIBLE: 'Disponible', ` | Especifica el valor o tipo de ` DISPONIBLE ` mediante ` 'Disponible' `. |
| 51 | ` RESERVADO: 'Reservado', ` | Especifica el valor o tipo de ` RESERVADO ` mediante ` 'Reservado' `. |
| 52 | ` VENDIDO: 'Vendido', ` | Especifica el valor o tipo de ` VENDIDO ` mediante ` 'Vendido' `. |
| 53 | ` NO_DISPONIBLE: 'No disponible', ` | Especifica el valor o tipo de ` NO_DISPONIBLE ` mediante ` 'No disponible' `. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 57 | ` <span ` | Completa la declaración o expresión en ` etiquetaEstado ` con el fragmento indicado. |
| 58 | `` className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${ ``. |
| 59 | ` estilos[estado] ?? 'bg-slate-100 text-slate-700' ` | Completa la declaración o expresión en ` etiquetaEstado ` con el fragmento indicado. |
| 60 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` {nombres[estado] ?? estado} ` | Completa la declaración o expresión en ` etiquetaEstado ` con el fragmento indicado. |
| 63 | ` </span> ` | Cierra el elemento ` span `. |
| 64 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` export default function GanadoPage() { ` | Declara una función con el nombre ` GanadoPage `. |
| 68 | ` const [animales, setAnimales] = useState<GanadoAdministrativo[]>([]) ` | Declara ` [animales, setAnimales] ` y le asigna ` useState<GanadoAdministrativo[]>([]) `. |
| 70 | ` const [busqueda, setBusqueda] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 71 | ` const [filtroEstado, setFiltroEstado] = useState('TODOS') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [filtroEstado, setFiltroEstado] `. |
| 72 | ` const [filtroPublicado, setFiltroPublicado] = useState('TODOS') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [filtroPublicado, setFiltroPublicado] `. |
| 74 | ` const [cargando, setCargando] = useState(true) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 75 | ` const [error, setError] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 76 | ` const [mensajeExito, setMensajeExito] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensajeExito, setMensajeExito] `. |
| 77 | ` const [recarga, setRecarga] = useState(0) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 79 | ` const [mostrarFormulario, setMostrarFormulario] = useState(false) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mostrarFormulario, setMostrarFormulario] `. |
| 80 | ` const [ganadoSeleccionado, setGanadoSeleccionado] = useState<number \| null>( ` | Declara ` [ganadoSeleccionado, setGanadoSeleccionado] ` y le asigna ` useState<number \| null>( `. |
| 81 | ` null, ` | Incluye ` null ` en la lista de elementos, argumentos o campos actual. |
| 82 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` const [animalMovimiento, setAnimalMovimiento] = ` | Declara ` [animalMovimiento, setAnimalMovimiento] ` con el tipo o valor que sigue. |
| 85 | ` useState<GanadoAdministrativo \| null>(null) ` | Completa la declaración o expresión en ` GanadoPage ` con el fragmento indicado. |
| 87 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 88 | ` const controlador = new AbortController() ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 90 | ` async function cargarGanado() { ` | Declara una función con el nombre ` cargarGanado `. |
| 91 | ` setCargando(true) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 92 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 94 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 95 | ` const datos = await obtenerGanadoAdministrativo( ` | Invoca ` obtenerGanadoAdministrativo ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 96 | ` controlador.signal, ` | Incluye ` controlador.signal ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 100 | ` setAnimales(datos) ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 101 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 103 | ` if (controlador.signal.aborted) return ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return `. |
| 105 | ` setAnimales([]) ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 106 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 107 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 108 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 109 | ` : 'No fue posible consultar el ganado.', ` | Continúa la expresión con ` : 'No fue posible consultar el ganado.', `. |
| 110 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 112 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 113 | ` setCargando(false) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 114 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` void cargarGanado() ` | Invoca ` cargarGanado ` con los argumentos indicados. |
| 120 | ` return () => controlador.abort() ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 121 | ` }, [recarga]) ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 123 | ` const animalesFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesFiltrados `. |
| 124 | ` const texto = busqueda.trim().toLocaleLowerCase('es') ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 126 | ` return animales.filter((animal) => { ` | Devuelve ` animales.filter((animal) => { ` al llamador. |
| 127 | ` const coincideBusqueda = ` | Declara ` coincideBusqueda ` con el tipo o valor que sigue. |
| 128 | ` animal.codigo.toLocaleLowerCase('es').includes(texto) \|\| ` | Invoca ` animal.codigo.toLocaleLowerCase ` con los argumentos indicados. |
| 129 | ` animal.nombreIdentificador ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 130 | ` .toLocaleLowerCase('es') ` | Invoca ` .toLocaleLowerCase ` con los argumentos indicados. |
| 131 | ` .includes(texto) \|\| ` | Invoca ` .includes ` con los argumentos indicados. |
| 132 | ` animal.raza.toLocaleLowerCase('es').includes(texto) ` | Invoca ` animal.raza.toLocaleLowerCase ` con los argumentos indicados. |
| 134 | ` const coincideEstado = ` | Declara ` coincideEstado ` con el tipo o valor que sigue. |
| 135 | ` filtroEstado === 'TODOS' \|\| ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 136 | ` animal.estado === filtroEstado ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 138 | ` const coincidePublicado = ` | Declara ` coincidePublicado ` con el tipo o valor que sigue. |
| 139 | ` filtroPublicado === 'TODOS' \|\| ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 140 | ` (filtroPublicado === 'PUBLICADO' && animal.publicado) \|\| ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 141 | ` (filtroPublicado === 'NO_PUBLICADO' && !animal.publicado) ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 143 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 144 | ` coincideBusqueda && ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 145 | ` coincideEstado && ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 146 | ` coincidePublicado ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 147 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` }, [animales, busqueda, filtroEstado, filtroPublicado]) ` | Completa la declaración o expresión en ` cargarGanado ` con el fragmento indicado. |
| 151 | ` function registroCompletado() { ` | Declara una función con el nombre ` registroCompletado `. |
| 152 | ` setMostrarFormulario(false) ` | Invoca ` setMostrarFormulario ` con los argumentos indicados. |
| 153 | ` setMensajeExito('Animal registrado correctamente.') ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 154 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` function movimientoCompletado() { ` | Declara una función con el nombre ` movimientoCompletado `. |
| 158 | ` setAnimalMovimiento(null) ` | Invoca ` setAnimalMovimiento ` con los argumentos indicados. |
| 159 | ` setMensajeExito( ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 160 | ` 'Movimiento registrado correctamente. El historial fue actualizado.', ` | Incluye ` 'Movimiento registrado correctamente. El historial fue actualizado.' ` en la lista de elementos, argumentos o campos actual. |
| 161 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` function abrirDetalle(id: string) { ` | Declara una función con el nombre ` abrirDetalle `. |
| 167 | ` const numero = Number(id) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 169 | ` if (!Number.isSafeInteger(numero) \|\| numero <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(numero) \|\| numero <= 0) `. |
| 170 | ` setError('El identificador del animal no es válido.') ` | Invoca ` setError ` con los argumentos indicados. |
| 171 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 172 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` setGanadoSeleccionado(numero) ` | Invoca ` setGanadoSeleccionado ` con los argumentos indicados. |
| 175 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` function abrirMovimiento(animal: GanadoAdministrativo) { ` | Declara una función con el nombre ` abrirMovimiento `. |
| 178 | ` const numero = Number(animal.id) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 180 | ` if (!Number.isSafeInteger(numero) \|\| numero <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(numero) \|\| numero <= 0) `. |
| 181 | ` setError('El identificador del animal no es válido.') ` | Invoca ` setError ` con los argumentos indicados. |
| 182 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` if (animal.estado === 'VENDIDO') { ` | Decide si ejecuta la rama según ` (animal.estado === 'VENDIDO') `. |
| 186 | ` setError('No se pueden realizar movimientos de un animal vendido.') ` | Invoca ` setError ` con los argumentos indicados. |
| 187 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 188 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` setMensajeExito('') ` | Invoca ` setMensajeExito ` con los argumentos indicados. |
| 191 | ` setAnimalMovimiento(animal) ` | Invoca ` setAnimalMovimiento ` con los argumentos indicados. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 195 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 196 | ` <EnlaceVolver /> ` | Renderiza el componente ` EnlaceVolver `. |
| 197 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 198 | ` <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"> ` | Agrupa elementos en un contenedor. |
| 199 | ` <div> ` | Agrupa elementos en un contenedor. |
| 200 | ` <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 201 | ` <Beef size={18} /> ` | Renderiza el componente ` Beef `. |
| 202 | ` Administración ganadera ` | Aporta texto o contenido al elemento abierto. |
| 203 | ` </div> ` | Cierra el elemento ` div `. |
| 205 | ` <h1 className="text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 206 | ` Gestión de ganado ` | Aporta texto o contenido al elemento abierto. |
| 207 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 209 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 210 | ` Administra los animales, sus lotes y el historial de movimientos. ` | Aporta texto o contenido al elemento abierto. |
| 211 | ` </p> ` | Cierra el elemento ` p `. |
| 212 | ` </div> ` | Cierra el elemento ` div `. |
| 214 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 215 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 216 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 217 | ` onClick={() => setRecarga((actual) => actual + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((actual) => actual + 1)} `. |
| 218 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 219 | ` className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:… ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-… `. |
| 220 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` <RefreshCw ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 222 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 223 | ` className={cargando ? 'animate-spin' : ''} ` | Aplica clases de estilo mediante ` {cargando ? 'animate-spin' : ''} `. |
| 224 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` Actualizar ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 226 | ` </button> ` | Cierra el elemento ` button `. |
| 228 | ` <button ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 229 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 230 | ` onClick={() => setMostrarFormulario((actual) => !actual)} ` | Define la acción al pulsar mediante ` {() => setMostrarFormulario((actual) => !actual)} `. |
| 231 | ` className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-8… `. |
| 232 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 234 | ` {mostrarFormulario ? 'Ocultar formulario' : 'Registrar animal'} ` | Aporta texto o contenido al elemento abierto. |
| 235 | ` </button> ` | Cierra el elemento ` button `. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 237 | ` </div> ` | Cierra el elemento ` div `. |
| 239 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 240 | ` {mensajeExito && ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 241 | ` <div ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 242 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 243 | ` className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800" `. |
| 244 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` {mensajeExito} ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 246 | ` </div> ` | Cierra el elemento ` div `. |
| 247 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` {error && ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 250 | ` <div ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 251 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 252 | ` className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 253 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` <AlertCircle size={20} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 255 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 256 | ` </div> ` | Cierra el elemento ` div `. |
| 257 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` {/* FORMULARIO DE REGISTRO */} ` | Comentario que describe ` FORMULARIO DE REGISTRO `. |
| 260 | ` {mostrarFormulario && ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 261 | ` <FormularioGanado ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 262 | ` onCerrar={() => setMostrarFormulario(false)} ` | Asigna o pasa ` {() => setMostrarFormulario(false)} ` al nombre ` onCerrar `. |
| 263 | ` onRegistrado={registroCompletado} ` | Asigna o pasa ` {registroCompletado} ` al nombre ` onRegistrado `. |
| 264 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` {/* DETALLE E HISTORIAL */} ` | Comentario que describe ` DETALLE E HISTORIAL `. |
| 268 | ` {ganadoSeleccionado !== null && ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 269 | ` <DetalleGanado ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 270 | ` ganadoId={ganadoSeleccionado} ` | Asigna o pasa ` {ganadoSeleccionado} ` al nombre ` ganadoId `. |
| 271 | ` onCerrar={() => setGanadoSeleccionado(null)} ` | Asigna o pasa ` {() => setGanadoSeleccionado(null)} ` al nombre ` onCerrar `. |
| 272 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` {/* FORMULARIO DE MOVIMIENTO */} ` | Comentario que describe ` FORMULARIO DE MOVIMIENTO `. |
| 276 | ` {animalMovimiento !== null && ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 277 | ` <FormularioMovimientoGanado ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 278 | ` ganadoId={Number(animalMovimiento.id)} ` | Asigna o pasa ` {Number(animalMovimiento.id)} ` al nombre ` ganadoId `. |
| 279 | ` codigoGanado={animalMovimiento.codigo} ` | Asigna o pasa ` {animalMovimiento.codigo} ` al nombre ` codigoGanado `. |
| 280 | ` loteActual={animalMovimiento.loteActual} ` | Asigna o pasa ` {animalMovimiento.loteActual} ` al nombre ` loteActual `. |
| 281 | ` onCerrar={() => setAnimalMovimiento(null)} ` | Asigna o pasa ` {() => setAnimalMovimiento(null)} ` al nombre ` onCerrar `. |
| 282 | ` onCompletado={movimientoCompletado} ` | Asigna o pasa ` {movimientoCompletado} ` al nombre ` onCompletado `. |
| 283 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` {/* INDICADORES */} ` | Comentario que describe ` INDICADORES `. |
| 287 | ` <div className="grid gap-4 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 288 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 289 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 290 | ` Total de animales ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` </p> ` | Cierra el elemento ` p `. |
| 292 | ` <p className="mt-2 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 293 | ` {cargando \|\| error ? '—' : animales.length} ` | Aporta texto o contenido al elemento abierto. |
| 294 | ` </p> ` | Cierra el elemento ` p `. |
| 295 | ` </div> ` | Cierra el elemento ` div `. |
| 297 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 298 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 299 | ` Disponibles ` | Aporta texto o contenido al elemento abierto. |
| 300 | ` </p> ` | Cierra el elemento ` p `. |
| 301 | ` <p className="mt-2 text-3xl font-bold text-emerald-700"> ` | Añade un párrafo. |
| 302 | ` {cargando \|\| error ` | Aporta texto o contenido al elemento abierto. |
| 303 | ` ? '—' ` | Continúa la expresión con ` ? '—' `. |
| 304 | ` : animales.filter( ` | Filtra los resultados con los criterios indicados. |
| 305 | ` (animal) => animal.estado === 'DISPONIBLE', ` | Aporta texto o contenido al elemento abierto. |
| 306 | ` ).length} ` | Aporta texto o contenido al elemento abierto. |
| 307 | ` </p> ` | Cierra el elemento ` p `. |
| 308 | ` </div> ` | Cierra el elemento ` div `. |
| 310 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 311 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 312 | ` Publicados ` | Aporta texto o contenido al elemento abierto. |
| 313 | ` </p> ` | Cierra el elemento ` p `. |
| 314 | ` <p className="mt-2 text-3xl font-bold text-blue-700"> ` | Añade un párrafo. |
| 315 | ` {cargando \|\| error ` | Aporta texto o contenido al elemento abierto. |
| 316 | ` ? '—' ` | Continúa la expresión con ` ? '—' `. |
| 317 | ` : animales.filter( ` | Filtra los resultados con los criterios indicados. |
| 318 | ` (animal) => animal.publicado, ` | Aporta texto o contenido al elemento abierto. |
| 319 | ` ).length} ` | Aporta texto o contenido al elemento abierto. |
| 320 | ` </p> ` | Cierra el elemento ` p `. |
| 321 | ` </div> ` | Cierra el elemento ` div `. |
| 322 | ` </div> ` | Cierra el elemento ` div `. |
| 324 | ` {/* TABLA */} ` | Comentario que describe ` TABLA `. |
| 325 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 326 | ` <div className="border-b border-slate-200 p-5"> ` | Agrupa elementos en un contenedor. |
| 327 | ` <div className="mb-5 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 328 | ` <ListFilter size={20} className="text-emerald-700" /> ` | Renderiza el componente ` ListFilter `. |
| 329 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 330 | ` Listado de animales ` | Aporta texto o contenido al elemento abierto. |
| 331 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 332 | ` </div> ` | Cierra el elemento ` div `. |
| 334 | ` <div className="grid gap-3 md:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 335 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 336 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 337 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 338 | ` className="absolute left-3 top-3.5 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3.5 text-slate-400" `. |
| 339 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` <input ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 342 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 343 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 344 | ` onChange={(evento) => setBusqueda(evento.target.value)} ` | Define la acción al cambiar el valor mediante ` {(evento) => setBusqueda(evento.target.value)} `. |
| 345 | ` placeholder="Código, nombre o raza" ` | Asigna o pasa ` "Código, nombre o raza" ` al nombre ` placeholder `. |
| 346 | ` aria-label="Buscar ganado" ` | Proporciona un nombre accesible mediante ` "Buscar ganado" `. |
| 347 | ` className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-emerald-600" `. |
| 348 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` </div> ` | Cierra el elemento ` div `. |
| 351 | ` <select ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 352 | ` value={filtroEstado} ` | Establece el valor mostrado o seleccionado mediante ` {filtroEstado} `. |
| 353 | ` onChange={(evento) => setFiltroEstado(evento.target.value)} ` | Define la acción al cambiar el valor mediante ` {(evento) => setFiltroEstado(evento.target.value)} `. |
| 354 | ` aria-label="Filtrar por estado" ` | Proporciona un nombre accesible mediante ` "Filtrar por estado" `. |
| 355 | ` className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600" `. |
| 356 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` <option value="TODOS">Todos los estados</option> ` | Define una opción seleccionable. |
| 358 | ` <option value="DISPONIBLE">Disponible</option> ` | Define una opción seleccionable. |
| 359 | ` <option value="RESERVADO">Reservado</option> ` | Define una opción seleccionable. |
| 360 | ` <option value="VENDIDO">Vendido</option> ` | Define una opción seleccionable. |
| 361 | ` <option value="NO_DISPONIBLE">No disponible</option> ` | Define una opción seleccionable. |
| 362 | ` </select> ` | Cierra el elemento ` select `. |
| 364 | ` <select ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 365 | ` value={filtroPublicado} ` | Establece el valor mostrado o seleccionado mediante ` {filtroPublicado} `. |
| 366 | ` onChange={(evento) => setFiltroPublicado(evento.target.value)} ` | Define la acción al cambiar el valor mediante ` {(evento) => setFiltroPublicado(evento.target.value)} `. |
| 367 | ` aria-label="Filtrar por publicación" ` | Proporciona un nombre accesible mediante ` "Filtrar por publicación" `. |
| 368 | ` className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600" `. |
| 369 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` <option value="TODOS">Todas las publicaciones</option> ` | Define una opción seleccionable. |
| 371 | ` <option value="PUBLICADO">Publicados</option> ` | Define una opción seleccionable. |
| 372 | ` <option value="NO_PUBLICADO">No publicados</option> ` | Define una opción seleccionable. |
| 373 | ` </select> ` | Cierra el elemento ` select `. |
| 374 | ` </div> ` | Cierra el elemento ` div `. |
| 376 | ` <p className="mt-4 text-xs text-slate-500"> ` | Añade un párrafo. |
| 377 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 378 | ` ? 'Consultando animales...' ` | Continúa la expresión con ` ? 'Consultando animales...' `. |
| 379 | `` : `${animalesFiltrados.length} de ${animales.length} animales`} `` | Continúa la expresión con `` : `${animalesFiltrados.length} de ${animales.length} animales`} ``. |
| 380 | ` </p> ` | Cierra el elemento ` p `. |
| 381 | ` </div> ` | Cierra el elemento ` div `. |
| 383 | ` {cargando ? ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 384 | ` <div className="flex items-center justify-center gap-3 p-16 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 385 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 387 | ` className="animate-spin text-emerald-700" ` | Aplica clases de estilo mediante ` "animate-spin text-emerald-700" `. |
| 388 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` Cargando ganado... ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 390 | ` </div> ` | Cierra el elemento ` div `. |
| 391 | ` ) : !error && animalesFiltrados.length === 0 ? ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 392 | ` <div className="p-12 text-center"> ` | Agrupa elementos en un contenedor. |
| 393 | ` <Beef size={36} className="mx-auto text-slate-300" /> ` | Renderiza el componente ` Beef `. |
| 394 | ` <p className="mt-4 font-semibold text-slate-700"> ` | Añade un párrafo. |
| 395 | ` No se encontraron animales ` | Aporta texto o contenido al elemento abierto. |
| 396 | ` </p> ` | Cierra el elemento ` p `. |
| 397 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 398 | ` Comprueba los filtros o registra un nuevo animal. ` | Aporta texto o contenido al elemento abierto. |
| 399 | ` </p> ` | Cierra el elemento ` p `. |
| 400 | ` </div> ` | Cierra el elemento ` div `. |
| 401 | ` ) : !error ? ( ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 402 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 403 | ` <table className="w-full min-w-[1200px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 404 | ` <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"> ` | Agrupa las filas de encabezado. |
| 405 | ` <tr> ` | Define una fila de la tabla. |
| 406 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` 'Código', ` | Aporta texto o contenido al elemento abierto. |
| 408 | ` 'Nombre', ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` 'Raza', ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` 'Sexo', ` | Aporta texto o contenido al elemento abierto. |
| 411 | ` 'Precio', ` | Aporta texto o contenido al elemento abierto. |
| 412 | ` 'Estado', ` | Aporta texto o contenido al elemento abierto. |
| 413 | ` 'Lote', ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` 'Publicación', ` | Aporta texto o contenido al elemento abierto. |
| 415 | ` 'Acciones', ` | Aporta texto o contenido al elemento abierto. |
| 416 | ` ].map((titulo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 417 | ` <th ` | Aporta texto o contenido al elemento abierto. |
| 418 | ` key={titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {titulo} `. |
| 419 | ` className="px-5 py-4 font-semibold" ` | Aplica clases de estilo mediante ` "px-5 py-4 font-semibold" `. |
| 420 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` {titulo} ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 422 | ` </th> ` | Cierra el elemento ` th `. |
| 423 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` </tr> ` | Cierra el elemento ` tr `. |
| 425 | ` </thead> ` | Cierra el elemento ` thead `. |
| 427 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 428 | ` {animalesFiltrados.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 429 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 430 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 431 | ` className="transition hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "transition hover:bg-slate-50" `. |
| 432 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` <td className="px-5 py-4 font-semibold text-slate-900"> ` | Define una celda de datos. |
| 434 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 435 | ` </td> ` | Cierra el elemento ` td `. |
| 437 | ` <td className="px-5 py-4 text-slate-700"> ` | Define una celda de datos. |
| 438 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 439 | ` </td> ` | Cierra el elemento ` td `. |
| 441 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 442 | ` {animal.raza} ` | Aporta texto o contenido al elemento abierto. |
| 443 | ` </td> ` | Cierra el elemento ` td `. |
| 445 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 446 | ` {animal.sexo === 'MACHO' ` | Aporta texto o contenido al elemento abierto. |
| 447 | ` ? 'Macho' ` | Continúa la expresión con ` ? 'Macho' `. |
| 448 | ` : animal.sexo === 'HEMBRA' ` | Continúa la expresión con ` : animal.sexo === 'HEMBRA' `. |
| 449 | ` ? 'Hembra' ` | Continúa la expresión con ` ? 'Hembra' `. |
| 450 | ` : animal.sexo} ` | Continúa la expresión con ` : animal.sexo} `. |
| 451 | ` </td> ` | Cierra el elemento ` td `. |
| 453 | ` <td className="px-5 py-4 font-semibold text-slate-900"> ` | Define una celda de datos. |
| 454 | ` {formatearPrecio(animal.precio)} ` | Invoca ` formatearPrecio ` con los argumentos indicados. |
| 455 | ` </td> ` | Cierra el elemento ` td `. |
| 457 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 458 | ` {etiquetaEstado(animal.estado)} ` | Invoca ` etiquetaEstado ` con los argumentos indicados. |
| 459 | ` </td> ` | Cierra el elemento ` td `. |
| 461 | ` <td className="px-5 py-4 text-slate-600"> ` | Define una celda de datos. |
| 462 | ` {animal.loteActual ?? 'Sin lote'} ` | Aporta texto o contenido al elemento abierto. |
| 463 | ` </td> ` | Cierra el elemento ` td `. |
| 465 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 466 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 467 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${ ``. |
| 468 | ` animal.publicado ` | Aporta texto o contenido al elemento abierto. |
| 469 | ` ? 'bg-blue-100 text-blue-800' ` | Continúa la expresión con ` ? 'bg-blue-100 text-blue-800' `. |
| 470 | ` : 'bg-slate-100 text-slate-600' ` | Continúa la expresión con ` : 'bg-slate-100 text-slate-600' `. |
| 471 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` {animal.publicado ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 474 | ` ? 'Publicado' ` | Continúa la expresión con ` ? 'Publicado' `. |
| 475 | ` : 'No publicado'} ` | Continúa la expresión con ` : 'No publicado'} `. |
| 476 | ` </span> ` | Cierra el elemento ` span `. |
| 477 | ` </td> ` | Cierra el elemento ` td `. |
| 479 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 480 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 481 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 482 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 483 | ` onClick={() => abrirDetalle(animal.id)} ` | Define la acción al pulsar mediante ` {() => abrirDetalle(animal.id)} `. |
| 484 | ` className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-eme… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 ho… `. |
| 485 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` <Eye size={16} /> ` | Renderiza el componente ` Eye `. |
| 487 | ` Ver detalle ` | Aporta texto o contenido al elemento abierto. |
| 488 | ` </button> ` | Cierra el elemento ` button `. |
| 490 | ` <button ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 491 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 492 | ` onClick={() => abrirMovimiento(animal)} ` | Define la acción al pulsar mediante ` {() => abrirMovimiento(animal)} `. |
| 493 | ` disabled={animal.estado === 'VENDIDO'} ` | Determina si el control está deshabilitado mediante ` {animal.estado === 'VENDIDO'} `. |
| 494 | ` title={ ` | Asigna o pasa ` { ` al nombre ` title `. |
| 495 | ` animal.estado === 'VENDIDO' ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 496 | ` ? 'No se pueden mover animales vendidos' ` | Continúa la expresión con ` ? 'No se pueden mover animales vendidos' `. |
| 497 | ` : 'Ingresar, trasladar o retirar del lote' ` | Continúa la expresión con ` : 'Ingresar, trasladar o retirar del lote' `. |
| 498 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 dis… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-bl… `. |
| 500 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 501 | ` <ArrowRightLeft size={16} /> ` | Renderiza el componente ` ArrowRightLeft `. |
| 502 | ` Mover ganado ` | Aporta texto o contenido al elemento abierto. |
| 503 | ` </button> ` | Cierra el elemento ` button `. |
| 504 | ` </div> ` | Cierra el elemento ` div `. |
| 505 | ` </td> ` | Cierra el elemento ` td `. |
| 506 | ` </tr> ` | Cierra el elemento ` tr `. |
| 507 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 509 | ` </table> ` | Cierra el elemento ` table `. |
| 510 | ` </div> ` | Cierra el elemento ` div `. |
| 511 | ` ) : null} ` | Completa la declaración o expresión en ` abrirMovimiento ` con el fragmento indicado. |
| 512 | ` </section> ` | Cierra el elemento ` section `. |
| 513 | ` </div> ` | Cierra el elemento ` div `. |
| 514 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 515 | ` } ` | Abre o cierra los delimitadores de la estructura. |
