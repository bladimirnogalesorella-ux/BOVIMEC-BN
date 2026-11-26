# frontend/src/components/ganado/DetalleGanado.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/ganado/DetalleGanado.tsx)

393 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` Activity, ` | Incluye ` Activity ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` MapPin, ` | Incluye ` MapPin ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` Tag, ` | Incluye ` Tag ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` } from 'lucide-react' ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 18 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 19 | ` obtenerDetalleGanado, ` | Incluye ` obtenerDetalleGanado ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` type DetalleGanadoAdministrativo, ` | Declara un tipo con el nombre ` DetalleGanadoAdministrativo `. |
| 21 | ` type MovimientoGanado, ` | Declara un tipo con el nombre ` MovimientoGanado `. |
| 22 | ` } from '../../services/ganadoService' ` | Completa la declaración o expresión en ` MovimientoGanado ` con el fragmento indicado. |
| 24 | ` interface DetalleGanadoProps { ` | Declara una interfaz con el nombre ` DetalleGanadoProps `. |
| 25 | ` ganadoId: number ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 26 | ` onCerrar: () => void ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 27 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` function formatearPrecio(valor: string): string { ` | Declara una función con el nombre ` formatearPrecio `. |
| 30 | ` const numero = Number(valor) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 32 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 33 | ` return 'No disponible' ` | Devuelve ` 'No disponible' ` al llamador. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` return new Intl.NumberFormat('es-BO', { ` | Devuelve ` new Intl.NumberFormat('es-BO', { ` al llamador. |
| 37 | ` style: 'currency', ` | Especifica el valor o tipo de ` style ` mediante ` 'currency' `. |
| 38 | ` currency: 'BOB', ` | Especifica el valor o tipo de ` currency ` mediante ` 'BOB' `. |
| 39 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 40 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 41 | ` }).format(numero) ` | Invoca ` .format ` con los argumentos indicados. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` function formatearFecha(valor: string \| null): string { ` | Declara una función con el nombre ` formatearFecha `. |
| 45 | ` if (!valor) return 'No registrada' ` | Decide si ejecuta la rama según ` (!valor) return 'No registrada' `. |
| 47 | ` // Las fechas de nacimiento vienen como YYYY-MM-DD. ` | Comentario que describe ` Las fechas de nacimiento vienen como YYYY-MM-DD. `. |
| 48 | ` // Se evita convertirlas a UTC para no cambiar el día. ` | Comentario que describe ` Se evita convertirlas a UTC para no cambiar el día. `. |
| 49 | ` if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) { ` | Decide si ejecuta la rama según ` (/^\d{4}-\d{2}-\d{2}$/.test(valor)) `. |
| 50 | ` const [anio, mes, dia] = valor.split('-') ` | Divide el texto según el separador indicado y guarda el resultado en ` [anio, mes, dia] `. |
| 51 | `` return `${dia}/${mes}/${anio}` `` | Devuelve `` `${dia}/${mes}/${anio}` `` al llamador. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` const fecha = new Date(valor) ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 56 | ` if (Number.isNaN(fecha.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(fecha.getTime())) `. |
| 57 | ` return 'Fecha no disponible' ` | Devuelve ` 'Fecha no disponible' ` al llamador. |
| 58 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` return new Intl.DateTimeFormat('es-BO', { ` | Devuelve ` new Intl.DateTimeFormat('es-BO', { ` al llamador. |
| 61 | ` dateStyle: 'medium', ` | Especifica el valor o tipo de ` dateStyle ` mediante ` 'medium' `. |
| 62 | ` timeStyle: 'short', ` | Especifica el valor o tipo de ` timeStyle ` mediante ` 'short' `. |
| 63 | ` timeZone: 'America/La_Paz', ` | Especifica el valor o tipo de ` timeZone ` mediante ` 'America/La_Paz' `. |
| 64 | ` }).format(fecha) ` | Invoca ` .format ` con los argumentos indicados. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` function nombreEstado(estado: string): string { ` | Declara una función con el nombre ` nombreEstado `. |
| 68 | ` const nombres: Record<string, string> = { ` | Declara ` nombres ` y le asigna ` { `. |
| 69 | ` DISPONIBLE: 'Disponible', ` | Especifica el valor o tipo de ` DISPONIBLE ` mediante ` 'Disponible' `. |
| 70 | ` RESERVADO: 'Reservado', ` | Especifica el valor o tipo de ` RESERVADO ` mediante ` 'Reservado' `. |
| 71 | ` VENDIDO: 'Vendido', ` | Especifica el valor o tipo de ` VENDIDO ` mediante ` 'Vendido' `. |
| 72 | ` NO_DISPONIBLE: 'No disponible', ` | Especifica el valor o tipo de ` NO_DISPONIBLE ` mediante ` 'No disponible' `. |
| 73 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` return nombres[estado] ?? estado ` | Devuelve ` nombres[estado] ?? estado ` al llamador. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` function estiloEstado(estado: string): string { ` | Declara una función con el nombre ` estiloEstado `. |
| 79 | ` const estilos: Record<string, string> = { ` | Declara ` estilos ` y le asigna ` { `. |
| 80 | ` DISPONIBLE: 'bg-emerald-100 text-emerald-800', ` | Especifica el valor o tipo de ` DISPONIBLE ` mediante ` 'bg-emerald-100 text-emerald-800' `. |
| 81 | ` RESERVADO: 'bg-amber-100 text-amber-800', ` | Especifica el valor o tipo de ` RESERVADO ` mediante ` 'bg-amber-100 text-amber-800' `. |
| 82 | ` VENDIDO: 'bg-blue-100 text-blue-800', ` | Especifica el valor o tipo de ` VENDIDO ` mediante ` 'bg-blue-100 text-blue-800' `. |
| 83 | ` NO_DISPONIBLE: 'bg-slate-100 text-slate-700', ` | Especifica el valor o tipo de ` NO_DISPONIBLE ` mediante ` 'bg-slate-100 text-slate-700' `. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` return estilos[estado] ?? 'bg-slate-100 text-slate-700' ` | Devuelve ` estilos[estado] ?? 'bg-slate-100 text-slate-700' ` al llamador. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` function nombreMovimiento(tipo: string): string { ` | Declara una función con el nombre ` nombreMovimiento `. |
| 90 | ` const nombres: Record<string, string> = { ` | Declara ` nombres ` y le asigna ` { `. |
| 91 | ` INGRESO: 'Ingreso al lote', ` | Especifica el valor o tipo de ` INGRESO ` mediante ` 'Ingreso al lote' `. |
| 92 | ` TRASLADO: 'Traslado entre lotes', ` | Especifica el valor o tipo de ` TRASLADO ` mediante ` 'Traslado entre lotes' `. |
| 93 | ` SALIDA: 'Salida del lote', ` | Especifica el valor o tipo de ` SALIDA ` mediante ` 'Salida del lote' `. |
| 94 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` return nombres[tipo] ?? tipo ` | Devuelve ` nombres[tipo] ?? tipo ` al llamador. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` function estiloMovimiento(tipo: string): string { ` | Declara una función con el nombre ` estiloMovimiento `. |
| 100 | ` const estilos: Record<string, string> = { ` | Declara ` estilos ` y le asigna ` { `. |
| 101 | ` INGRESO: 'bg-emerald-100 text-emerald-800', ` | Especifica el valor o tipo de ` INGRESO ` mediante ` 'bg-emerald-100 text-emerald-800' `. |
| 102 | ` TRASLADO: 'bg-blue-100 text-blue-800', ` | Especifica el valor o tipo de ` TRASLADO ` mediante ` 'bg-blue-100 text-blue-800' `. |
| 103 | ` SALIDA: 'bg-amber-100 text-amber-800', ` | Especifica el valor o tipo de ` SALIDA ` mediante ` 'bg-amber-100 text-amber-800' `. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` return estilos[tipo] ?? 'bg-slate-100 text-slate-700' ` | Devuelve ` estilos[tipo] ?? 'bg-slate-100 text-slate-700' ` al llamador. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` function CampoDetalle({ ` | Declara una función con el nombre ` CampoDetalle `. |
| 110 | ` titulo, ` | Incluye ` titulo ` en la lista de elementos, argumentos o campos actual. |
| 111 | ` valor, ` | Incluye ` valor ` en la lista de elementos, argumentos o campos actual. |
| 112 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` titulo: string ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 114 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 115 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 117 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 118 | ` <p className="text-xs font-medium text-slate-500"> ` | Añade un párrafo. |
| 119 | ` {titulo} ` | Aporta texto o contenido al elemento abierto. |
| 120 | ` </p> ` | Cierra el elemento ` p `. |
| 121 | ` <p className="mt-2 break-words text-sm font-semibold text-slate-800"> ` | Añade un párrafo. |
| 122 | ` {valor} ` | Aporta texto o contenido al elemento abierto. |
| 123 | ` </p> ` | Cierra el elemento ` p `. |
| 124 | ` </div> ` | Cierra el elemento ` div `. |
| 125 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` function TarjetaMovimiento({ ` | Declara una función con el nombre ` TarjetaMovimiento `. |
| 129 | ` movimiento, ` | Incluye ` movimiento ` en la lista de elementos, argumentos o campos actual. |
| 130 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` movimiento: MovimientoGanado ` | Especifica el valor o tipo de ` movimiento ` mediante ` MovimientoGanado `. |
| 132 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 134 | ` <article className="rounded-xl border border-slate-200 bg-white p-4"> ` | Abre el elemento ` article `. |
| 135 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 136 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 137 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${ ``. |
| 138 | ` estiloMovimiento(movimiento.tipoMovimiento) ` | Invoca ` estiloMovimiento ` con los argumentos indicados. |
| 139 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` {nombreMovimiento(movimiento.tipoMovimiento)} ` | Invoca ` nombreMovimiento ` con los argumentos indicados. |
| 142 | ` </span> ` | Cierra el elemento ` span `. |
| 144 | ` <span className="flex items-center gap-2 text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 145 | ` <CalendarDays size={15} /> ` | Renderiza el componente ` CalendarDays `. |
| 146 | ` {formatearFecha(movimiento.fechaMovimiento)} ` | Invoca ` formatearFecha ` con los argumentos indicados. |
| 147 | ` </span> ` | Cierra el elemento ` span `. |
| 148 | ` </div> ` | Cierra el elemento ` div `. |
| 150 | ` <div className="mt-5 flex flex-wrap items-center gap-3 text-sm"> ` | Agrupa elementos en un contenedor. |
| 151 | ` <div className="rounded-lg bg-slate-100 px-3 py-2 text-slate-700"> ` | Agrupa elementos en un contenedor. |
| 152 | ` {movimiento.loteOrigen ?? 'Sin lote de origen'} ` | Aporta texto o contenido al elemento abierto. |
| 153 | ` </div> ` | Cierra el elemento ` div `. |
| 155 | ` <ArrowRight size={18} className="text-emerald-700" /> ` | Renderiza el componente ` ArrowRight `. |
| 157 | ` <div className="rounded-lg bg-emerald-50 px-3 py-2 font-medium text-emerald-800"> ` | Agrupa elementos en un contenedor. |
| 158 | ` {movimiento.loteDestino ?? 'Sin lote de destino'} ` | Aporta texto o contenido al elemento abierto. |
| 159 | ` </div> ` | Cierra el elemento ` div `. |
| 160 | ` </div> ` | Cierra el elemento ` div `. |
| 162 | ` <div className="mt-4 space-y-2 border-t border-slate-100 pt-4"> ` | Agrupa elementos en un contenedor. |
| 163 | ` <p className="flex items-start gap-2 text-sm text-slate-600"> ` | Añade un párrafo. |
| 164 | ` <ClipboardList size={16} className="mt-0.5 shrink-0" /> ` | Renderiza el componente ` ClipboardList `. |
| 165 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 166 | ` <strong>Motivo:</strong> {movimiento.motivo} ` | Abre el elemento ` strong `. |
| 167 | ` </span> ` | Cierra el elemento ` span `. |
| 168 | ` </p> ` | Cierra el elemento ` p `. |
| 170 | ` <p className="flex items-center gap-2 text-sm text-slate-600"> ` | Añade un párrafo. |
| 171 | ` <UserRound size={16} /> ` | Renderiza el componente ` UserRound `. |
| 172 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 173 | ` <strong>Registrado por:</strong> {movimiento.usuario} ` | Abre el elemento ` strong `. |
| 174 | ` </span> ` | Cierra el elemento ` span `. |
| 175 | ` </p> ` | Cierra el elemento ` p `. |
| 176 | ` </div> ` | Cierra el elemento ` div `. |
| 177 | ` </article> ` | Cierra el elemento ` article `. |
| 178 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` export default function DetalleGanado({ ` | Declara una función con el nombre ` DetalleGanado `. |
| 182 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 183 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 184 | ` }: DetalleGanadoProps) { ` | Completa la declaración o expresión en ` DetalleGanado ` con el fragmento indicado. |
| 185 | ` const [detalle, setDetalle] = ` | Declara ` [detalle, setDetalle] ` con el tipo o valor que sigue. |
| 186 | ` useState<DetalleGanadoAdministrativo \| null>(null) ` | Completa la declaración o expresión en ` DetalleGanado ` con el fragmento indicado. |
| 188 | ` const [cargando, setCargando] = useState(true) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 189 | ` const [error, setError] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 190 | ` const [recarga, setRecarga] = useState(0) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 192 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 193 | ` const controlador = new AbortController() ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 195 | ` async function cargarDetalle() { ` | Declara una función con el nombre ` cargarDetalle `. |
| 196 | ` setCargando(true) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 197 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 198 | ` setDetalle(null) ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 200 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 201 | ` const datos = await obtenerDetalleGanado( ` | Invoca ` obtenerDetalleGanado ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 202 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 203 | ` controlador.signal, ` | Incluye ` controlador.signal ` en la lista de elementos, argumentos o campos actual. |
| 204 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 207 | ` setDetalle(datos) ` | Invoca ` setDetalle ` con los argumentos indicados. |
| 208 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 210 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 211 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 212 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 213 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 214 | ` : 'No fue posible cargar el detalle del ganado.', ` | Continúa la expresión con ` : 'No fue posible cargar el detalle del ganado.', `. |
| 215 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 218 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 219 | ` setCargando(false) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` void cargarDetalle() ` | Invoca ` cargarDetalle ` con los argumentos indicados. |
| 226 | ` return () => controlador.abort() ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 227 | ` }, [ganadoId, recarga]) ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 229 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 230 | ` <div ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 231 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 232 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 233 | ` aria-labelledby="titulo-detalle-ganado" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-detalle-ganado" `. |
| 234 | ` className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6" ` | Aplica clases de estilo mediante ` "fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6" `. |
| 235 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 236 | ` <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 237 | ` {/* Encabezado */} ` | Comentario que describe ` Encabezado `. |
| 238 | ` <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 239 | ` <div> ` | Agrupa elementos en un contenedor. |
| 240 | ` <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"> ` | Añade un párrafo. |
| 241 | ` <Beef size={18} /> ` | Renderiza el componente ` Beef `. |
| 242 | ` Administración ganadera ` | Aporta texto o contenido al elemento abierto. |
| 243 | ` </p> ` | Cierra el elemento ` p `. |
| 245 | ` <h2 ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 246 | ` id="titulo-detalle-ganado" ` | Asigna o pasa ` "titulo-detalle-ganado" ` al nombre ` id `. |
| 247 | ` className="mt-2 text-2xl font-bold text-slate-900" ` | Aplica clases de estilo mediante ` "mt-2 text-2xl font-bold text-slate-900" `. |
| 248 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` Detalle del animal ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 250 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 252 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 253 | ` Información general e historial de movimientos. ` | Aporta texto o contenido al elemento abierto. |
| 254 | ` </p> ` | Cierra el elemento ` p `. |
| 255 | ` </div> ` | Cierra el elemento ` div `. |
| 257 | ` <button ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 258 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 259 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 260 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 261 | ` className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" ` | Aplica clases de estilo mediante ` "rounded-xl p-2 text-slate-500 hover:bg-slate-100" `. |
| 262 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 264 | ` </button> ` | Cierra el elemento ` button `. |
| 265 | ` </div> ` | Cierra el elemento ` div `. |
| 267 | ` {/* Contenido desplazable */} ` | Comentario que describe ` Contenido desplazable `. |
| 268 | ` <div className="overflow-y-auto p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 269 | ` {cargando && ( ` | Aporta texto o contenido al elemento abierto. |
| 270 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 271 | ` role="status" ` | Configura el atributo ` role ` mediante ` "status" `. |
| 272 | ` className="flex items-center justify-center gap-3 py-16 text-slate-600" ` | Aplica clases de estilo mediante ` "flex items-center justify-center gap-3 py-16 text-slate-600" `. |
| 273 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` <LoaderCircle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 275 | ` size={24} ` | Asigna o pasa ` {24} ` al nombre ` size `. |
| 276 | ` className="animate-spin text-emerald-700" ` | Aplica clases de estilo mediante ` "animate-spin text-emerald-700" `. |
| 277 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` Consultando información del animal... ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 279 | ` </div> ` | Cierra el elemento ` div `. |
| 280 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` {error && ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 283 | ` <div ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 284 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 285 | ` className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 286 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` <AlertCircle size={20} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 288 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 289 | ` </div> ` | Cierra el elemento ` div `. |
| 290 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` {detalle && !cargando && ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 293 | ` <div className="space-y-8"> ` | Agrupa elementos en un contenedor. |
| 294 | ` {/* Identificación */} ` | Comentario que describe ` Identificación `. |
| 295 | ` <section> ` | Abre el elemento ` section `. |
| 296 | ` <div className="mb-5 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 297 | ` <div> ` | Agrupa elementos en un contenedor. |
| 298 | ` <h3 className="text-xl font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 299 | ` {detalle.animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 300 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 302 | ` <p className="mt-1 flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 303 | ` <Tag size={15} /> ` | Renderiza el componente ` Tag `. |
| 304 | ` {detalle.animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 305 | ` </p> ` | Cierra el elemento ` p `. |
| 306 | ` </div> ` | Cierra el elemento ` div `. |
| 308 | ` <span ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 309 | `` className={`rounded-full px-3 py-2 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-2 text-xs font-semibold ${ ``. |
| 310 | ` estiloEstado(detalle.animal.estado) ` | Invoca ` estiloEstado ` con los argumentos indicados. |
| 311 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` {nombreEstado(detalle.animal.estado)} ` | Invoca ` nombreEstado ` con los argumentos indicados. |
| 314 | ` </span> ` | Cierra el elemento ` span `. |
| 315 | ` </div> ` | Cierra el elemento ` div `. |
| 317 | ` <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 318 | ` <CampoDetalle ` | Aporta texto o contenido al elemento abierto. |
| 319 | ` titulo="Código" ` | Configura el atributo ` titulo ` mediante ` "Código" `. |
| 320 | ` valor={detalle.animal.codigo} ` | Configura el atributo ` valor ` mediante ` {detalle.animal.codigo} `. |
| 321 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 324 | ` titulo="Raza" ` | Asigna o pasa ` "Raza" ` al nombre ` titulo `. |
| 325 | ` valor={detalle.animal.raza} ` | Asigna o pasa ` {detalle.animal.raza} ` al nombre ` valor `. |
| 326 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 329 | ` titulo="Sexo" ` | Asigna o pasa ` "Sexo" ` al nombre ` titulo `. |
| 330 | ` valor={ ` | Asigna o pasa ` { ` al nombre ` valor `. |
| 331 | ` detalle.animal.sexo === 'MACHO' ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 332 | ` ? 'Macho' ` | Continúa la expresión con ` ? 'Macho' `. |
| 333 | ` : detalle.animal.sexo === 'HEMBRA' ` | Continúa la expresión con ` : detalle.animal.sexo === 'HEMBRA' `. |
| 334 | ` ? 'Hembra' ` | Continúa la expresión con ` ? 'Hembra' `. |
| 335 | ` : detalle.animal.sexo ` | Continúa la expresión con ` : detalle.animal.sexo `. |
| 336 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 340 | ` titulo="Fecha de nacimiento" ` | Asigna o pasa ` "Fecha de nacimiento" ` al nombre ` titulo `. |
| 341 | ` valor={formatearFecha( ` | Asigna o pasa ` {formatearFecha( ` al nombre ` valor `. |
| 342 | ` detalle.animal.fechaNacimiento, ` | Incluye ` detalle.animal.fechaNacimiento ` en la lista de elementos, argumentos o campos actual. |
| 343 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 347 | ` titulo="Precio de venta" ` | Asigna o pasa ` "Precio de venta" ` al nombre ` titulo `. |
| 348 | ` valor={formatearPrecio(detalle.animal.precio)} ` | Asigna o pasa ` {formatearPrecio(detalle.animal.precio)} ` al nombre ` valor `. |
| 349 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 352 | ` titulo="Lote actual" ` | Asigna o pasa ` "Lote actual" ` al nombre ` titulo `. |
| 353 | ` valor={detalle.animal.loteActual ?? 'Sin lote'} ` | Asigna o pasa ` {detalle.animal.loteActual ?? 'Sin lote'} ` al nombre ` valor `. |
| 354 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 357 | ` titulo="Publicación" ` | Asigna o pasa ` "Publicación" ` al nombre ` titulo `. |
| 358 | ` valor={ ` | Asigna o pasa ` { ` al nombre ` valor `. |
| 359 | ` detalle.animal.publicado ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 360 | ` ? 'Publicado en catálogo' ` | Continúa la expresión con ` ? 'Publicado en catálogo' `. |
| 361 | ` : 'No publicado' ` | Continúa la expresión con ` : 'No publicado' `. |
| 362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` <CampoDetalle ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 366 | ` titulo="Fecha de registro" ` | Asigna o pasa ` "Fecha de registro" ` al nombre ` titulo `. |
| 367 | ` valor={formatearFecha( ` | Asigna o pasa ` {formatearFecha( ` al nombre ` valor `. |
| 368 | ` detalle.animal.fechaRegistro, ` | Incluye ` detalle.animal.fechaRegistro ` en la lista de elementos, argumentos o campos actual. |
| 369 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 371 | ` </div> ` | Cierra el elemento ` div `. |
| 372 | ` </section> ` | Cierra el elemento ` section `. |
| 374 | ` {/* Historial */} ` | Comentario que describe ` Historial `. |
| 375 | ` <section> ` | Abre el elemento ` section `. |
| 376 | ` <div className="mb-5 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 377 | ` <div> ` | Agrupa elementos en un contenedor. |
| 378 | ` <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 379 | ` <Activity ` | Aporta texto o contenido al elemento abierto. |
| 380 | ` size={22} ` | Configura el atributo ` size ` mediante ` {22} `. |
| 381 | ` className="text-emerald-700" ` | Aplica clases de estilo mediante ` "text-emerald-700" `. |
| 382 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 383 | ` Historial de movimientos ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 384 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 386 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 387 | ` Ingresos, traslados y salidas registrados. ` | Aporta texto o contenido al elemento abierto. |
| 388 | ` </p> ` | Cierra el elemento ` p `. |
| 389 | ` </div> ` | Cierra el elemento ` div `. |
| 391 | ` <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 392 | ` {detalle.movimientos.length} movimientos ` | Aporta texto o contenido al elemento abierto. |
| 393 | ` </span> ` | Cierra el elemento ` span `. |
| 394 | ` </div> ` | Cierra el elemento ` div `. |
| 396 | ` {detalle.movimientos.length === 0 ? ( ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 397 | ` <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center"> ` | Agrupa elementos en un contenedor. |
| 398 | ` <MapPin ` | Aporta texto o contenido al elemento abierto. |
| 399 | ` size={32} ` | Configura el atributo ` size ` mediante ` {32} `. |
| 400 | ` className="mx-auto text-slate-400" ` | Aplica clases de estilo mediante ` "mx-auto text-slate-400" `. |
| 401 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` <p className="mt-3 font-semibold text-slate-700"> ` | Añade un párrafo. |
| 404 | ` Sin movimientos registrados ` | Aporta texto o contenido al elemento abierto. |
| 405 | ` </p> ` | Cierra el elemento ` p `. |
| 407 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 408 | ` Este animal todavía no tiene movimientos ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` de lotes en su historial. ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` </p> ` | Cierra el elemento ` p `. |
| 411 | ` </div> ` | Cierra el elemento ` div `. |
| 412 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 414 | ` {detalle.movimientos.map((movimiento) => ( ` | Transforma cada elemento mediante la función indicada. |
| 415 | ` <TarjetaMovimiento ` | Aporta texto o contenido al elemento abierto. |
| 416 | ` key={movimiento.id} ` | Identifica el elemento dentro de la lista de React mediante ` {movimiento.id} `. |
| 417 | ` movimiento={movimiento} ` | Configura el atributo ` movimiento ` mediante ` {movimiento} `. |
| 418 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 420 | ` </div> ` | Cierra el elemento ` div `. |
| 421 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` </section> ` | Cierra el elemento ` section `. |
| 423 | ` </div> ` | Cierra el elemento ` div `. |
| 424 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` </div> ` | Cierra el elemento ` div `. |
| 427 | ` {/* Pie de la ventana */} ` | Comentario que describe ` Pie de la ventana `. |
| 428 | ` <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 429 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 430 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 431 | ` onClick={() => setRecarga((actual) => actual + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((actual) => actual + 1)} `. |
| 432 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 433 | ` className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 … ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-… `. |
| 434 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 436 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 437 | ` className={cargando ? 'animate-spin' : ''} ` | Aplica clases de estilo mediante ` {cargando ? 'animate-spin' : ''} `. |
| 438 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` Actualizar ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 440 | ` </button> ` | Cierra el elemento ` button `. |
| 442 | ` <button ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 443 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 444 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 445 | ` className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800" `. |
| 446 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` Cerrar ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 448 | ` </button> ` | Cierra el elemento ` button `. |
| 449 | ` </div> ` | Cierra el elemento ` div `. |
| 450 | ` </div> ` | Cierra el elemento ` div `. |
| 451 | ` </div> ` | Cierra el elemento ` div `. |
| 452 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` } ` | Abre o cierra los delimitadores de la estructura. |
