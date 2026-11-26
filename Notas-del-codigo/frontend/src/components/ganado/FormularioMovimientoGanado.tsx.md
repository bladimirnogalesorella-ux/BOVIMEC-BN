# frontend/src/components/ganado/FormularioMovimientoGanado.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/ganado/FormularioMovimientoGanado.tsx)

300 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState, type FormEvent } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` ArrowRightLeft, ` | Incluye ` ArrowRightLeft ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Save, ` | Incluye ` Save ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` } from 'lucide-react' ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 11 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 12 | ` ingresarGanadoALote, ` | Incluye ` ingresarGanadoALote ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` trasladarGanadoDeLote, ` | Incluye ` trasladarGanadoDeLote ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` retirarGanadoDeLote, ` | Incluye ` retirarGanadoDeLote ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` obtenerOpcionesRegistroGanado, ` | Incluye ` obtenerOpcionesRegistroGanado ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` type LoteActivo, ` | Declara un tipo con el nombre ` LoteActivo `. |
| 17 | ` } from '../../services/ganadoService' ` | Completa la declaración o expresión en ` LoteActivo ` con el fragmento indicado. |
| 19 | ` type TipoOperacion = 'INGRESO' \| 'TRASLADO' \| 'SALIDA' ` | Declara un tipo con el nombre ` TipoOperacion `. |
| 21 | ` interface FormularioMovimientoGanadoProps { ` | Declara una interfaz con el nombre ` FormularioMovimientoGanadoProps `. |
| 22 | ` ganadoId: number ` | Especifica el valor o tipo de ` ganadoId ` mediante ` number `. |
| 23 | ` codigoGanado: string ` | Especifica el valor o tipo de ` codigoGanado ` mediante ` string `. |
| 24 | ` loteActual: string \| null ` | Especifica el valor o tipo de ` loteActual ` mediante ` string \| null `. |
| 25 | ` onCerrar: () => void ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 26 | ` onCompletado: () => void ` | Especifica el valor o tipo de ` onCompletado ` mediante ` () => void `. |
| 27 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` export default function FormularioMovimientoGanado({ ` | Declara una función con el nombre ` FormularioMovimientoGanado `. |
| 30 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 31 | ` codigoGanado, ` | Incluye ` codigoGanado ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` loteActual, ` | Incluye ` loteActual ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` onCompletado, ` | Incluye ` onCompletado ` en la lista de elementos, argumentos o campos actual. |
| 35 | ` }: FormularioMovimientoGanadoProps) { ` | Completa la declaración o expresión en ` FormularioMovimientoGanado ` con el fragmento indicado. |
| 36 | ` const [operacion, setOperacion] = useState<TipoOperacion>( ` | Declara ` [operacion, setOperacion] ` y le asigna ` useState<TipoOperacion>( `. |
| 37 | ` loteActual ? 'TRASLADO' : 'INGRESO', ` | Incluye ` loteActual ? 'TRASLADO' : 'INGRESO' ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` const [lotes, setLotes] = useState<LoteActivo[]>([]) ` | Declara ` [lotes, setLotes] ` y le asigna ` useState<LoteActivo[]>([]) `. |
| 41 | ` const [loteDestinoId, setLoteDestinoId] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [loteDestinoId, setLoteDestinoId] `. |
| 42 | ` const [motivo, setMotivo] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [motivo, setMotivo] `. |
| 44 | ` const [cargando, setCargando] = useState(true) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 45 | ` const [guardando, setGuardando] = useState(false) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 46 | ` const [error, setError] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 48 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 49 | ` const controlador = new AbortController() ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 51 | ` async function cargarLotes() { ` | Declara una función con el nombre ` cargarLotes `. |
| 52 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 53 | ` const opciones = await obtenerOpcionesRegistroGanado( ` | Invoca ` obtenerOpcionesRegistroGanado ` con los argumentos indicados y guarda el resultado en ` opciones `. |
| 54 | ` controlador.signal, ` | Incluye ` controlador.signal ` en la lista de elementos, argumentos o campos actual. |
| 55 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 58 | ` setLotes(opciones.lotes) ` | Invoca ` setLotes ` con los argumentos indicados. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 61 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 62 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 63 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarLotes ` con el fragmento indicado. |
| 64 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 65 | ` : 'No se pudieron consultar los lotes.', ` | Continúa la expresión con ` : 'No se pudieron consultar los lotes.', `. |
| 66 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 69 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 70 | ` setCargando(false) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` void cargarLotes() ` | Invoca ` cargarLotes ` con los argumentos indicados. |
| 77 | ` return () => controlador.abort() ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 78 | ` }, []) ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` const tieneLote = loteActual !== null ` | Declara ` tieneLote ` y le asigna ` loteActual !== null `. |
| 82 | ` function cambiarOperacion(valor: TipoOperacion) { ` | Declara una función con el nombre ` cambiarOperacion `. |
| 83 | ` setOperacion(valor) ` | Invoca ` setOperacion ` con los argumentos indicados. |
| 84 | ` setLoteDestinoId('') ` | Invoca ` setLoteDestinoId ` con los argumentos indicados. |
| 85 | ` setMotivo('') ` | Invoca ` setMotivo ` con los argumentos indicados. |
| 86 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 90 | ` evento.preventDefault() ` | Cancela la acción predeterminada del evento. |
| 92 | ` if (guardando \|\| cargando) return ` | Decide si ejecuta la rama según ` (guardando \|\| cargando) return `. |
| 94 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 96 | ` if (operacion === 'INGRESO' && tieneLote) { ` | Decide si ejecuta la rama según ` (operacion === 'INGRESO' && tieneLote) `. |
| 97 | ` setError('El animal ya tiene un lote. Debes trasladarlo.') ` | Invoca ` setError ` con los argumentos indicados. |
| 98 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 102 | ` (operacion === 'TRASLADO' \|\| operacion === 'SALIDA') && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 103 | ` !tieneLote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 104 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` setError('El animal no pertenece a ningún lote.') ` | Invoca ` setError ` con los argumentos indicados. |
| 106 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` if (operacion !== 'SALIDA') { ` | Decide si ejecuta la rama según ` (operacion !== 'SALIDA') `. |
| 110 | ` const destino = Number(loteDestinoId) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` destino `. |
| 112 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 113 | ` !loteDestinoId \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 114 | ` !Number.isSafeInteger(destino) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 115 | ` !lotes.some((lote) => Number(lote.id) === destino) ` | Invoca ` lotes.some ` con los argumentos indicados. |
| 116 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` setError('Selecciona un lote activo válido.') ` | Invoca ` setError ` con los argumentos indicados. |
| 118 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` if (operacion === 'SALIDA' && !motivo.trim()) { ` | Decide si ejecuta la rama según ` (operacion === 'SALIDA' && !motivo.trim()) `. |
| 123 | ` setError('Debes indicar el motivo de salida.') ` | Invoca ` setError ` con los argumentos indicados. |
| 124 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` setGuardando(true) ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 129 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 130 | ` let resultado ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 132 | ` if (operacion === 'INGRESO') { ` | Decide si ejecuta la rama según ` (operacion === 'INGRESO') `. |
| 133 | ` resultado = await ingresarGanadoALote( ` | Asigna o pasa ` await ingresarGanadoALote( ` al nombre ` resultado `. |
| 134 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 135 | ` Number(loteDestinoId), ` | Invoca ` Number ` con los argumentos indicados. |
| 136 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` } else if (operacion === 'TRASLADO') { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 138 | ` resultado = await trasladarGanadoDeLote( ` | Asigna o pasa ` await trasladarGanadoDeLote( ` al nombre ` resultado `. |
| 139 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 140 | ` Number(loteDestinoId), ` | Invoca ` Number ` con los argumentos indicados. |
| 141 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 143 | ` resultado = await retirarGanadoDeLote( ` | Asigna o pasa ` await retirarGanadoDeLote( ` al nombre ` resultado `. |
| 144 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 145 | ` motivo.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 146 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 150 | ` setError(resultado.mensaje) ` | Invoca ` setError ` con los argumentos indicados. |
| 151 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 152 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` onCompletado() ` | Invoca ` onCompletado ` con los argumentos indicados. |
| 155 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 156 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 157 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 158 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 159 | ` : 'No se pudo completar el movimiento.', ` | Continúa la expresión con ` : 'No se pudo completar el movimiento.', `. |
| 160 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 162 | ` setGuardando(false) ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 163 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 167 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 168 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 169 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 170 | ` aria-labelledby="titulo-movimiento" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-movimiento" `. |
| 171 | ` className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4" ` | Aplica clases de estilo mediante ` "fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4" `. |
| 172 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 174 | ` <div className="flex items-start justify-between border-b border-slate-200 p-6"> ` | Agrupa elementos en un contenedor. |
| 175 | ` <div> ` | Agrupa elementos en un contenedor. |
| 176 | ` <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"> ` | Añade un párrafo. |
| 177 | ` <ArrowRightLeft size={18} /> ` | Renderiza el componente ` ArrowRightLeft `. |
| 178 | ` Gestión de lotes ` | Aporta texto o contenido al elemento abierto. |
| 179 | ` </p> ` | Cierra el elemento ` p `. |
| 181 | ` <h2 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 182 | ` id="titulo-movimiento" ` | Asigna o pasa ` "titulo-movimiento" ` al nombre ` id `. |
| 183 | ` className="mt-2 text-2xl font-bold text-slate-900" ` | Aplica clases de estilo mediante ` "mt-2 text-2xl font-bold text-slate-900" `. |
| 184 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` Movimiento de ganado ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 186 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 188 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 189 | ` Animal: <strong>{codigoGanado}</strong> ` | Especifica el valor o tipo de ` Animal ` mediante ` <strong>{codigoGanado}</strong> `. |
| 190 | ` </p> ` | Cierra el elemento ` p `. |
| 191 | ` </div> ` | Cierra el elemento ` div `. |
| 193 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 194 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 195 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 196 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 197 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 198 | ` className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" `. |
| 199 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` <X size={21} /> ` | Renderiza el componente ` X `. |
| 201 | ` </button> ` | Cierra el elemento ` button `. |
| 202 | ` </div> ` | Cierra el elemento ` div `. |
| 204 | ` <form onSubmit={guardar} className="space-y-5 p-6"> ` | Agrupa los controles y el envío del formulario. |
| 205 | ` {error && ( ` | Aporta texto o contenido al elemento abierto. |
| 206 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 207 | ` role="alert" ` | Configura el atributo ` role ` mediante ` "alert" `. |
| 208 | ` className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 209 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 210 | ` <AlertCircle size={19} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 211 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 212 | ` </div> ` | Cierra el elemento ` div `. |
| 213 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 216 | ` <p className="text-xs font-medium text-slate-500"> ` | Añade un párrafo. |
| 217 | ` Lote actual ` | Aporta texto o contenido al elemento abierto. |
| 218 | ` </p> ` | Cierra el elemento ` p `. |
| 219 | ` <p className="mt-1 font-semibold text-slate-800"> ` | Añade un párrafo. |
| 220 | ` {loteActual ?? 'Sin lote asignado'} ` | Aporta texto o contenido al elemento abierto. |
| 221 | ` </p> ` | Cierra el elemento ` p `. |
| 222 | ` </div> ` | Cierra el elemento ` div `. |
| 224 | ` <div> ` | Agrupa elementos en un contenedor. |
| 225 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 226 | ` htmlFor="tipo-operacion" ` | Configura el atributo ` htmlFor ` mediante ` "tipo-operacion" `. |
| 227 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 228 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` Tipo de movimiento ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 230 | ` </label> ` | Cierra el elemento ` label `. |
| 232 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 233 | ` id="tipo-operacion" ` | Asigna o pasa ` "tipo-operacion" ` al nombre ` id `. |
| 234 | ` value={operacion} ` | Establece el valor mostrado o seleccionado mediante ` {operacion} `. |
| 235 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 236 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 237 | ` cambiarOperacion(e.target.value as TipoOperacion) ` | Invoca ` cambiarOperacion ` con los argumentos indicados. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 240 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` {!tieneLote && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 242 | ` <option value="INGRESO">Ingreso a lote</option> ` | Define una opción seleccionable. |
| 243 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` {tieneLote && ( ` | Aporta texto o contenido al elemento abierto. |
| 246 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` <option value="TRASLADO"> ` | Define una opción seleccionable. |
| 248 | ` Traslado entre lotes ` | Aporta texto o contenido al elemento abierto. |
| 249 | ` </option> ` | Cierra el elemento ` option `. |
| 250 | ` <option value="SALIDA">Salida de lote</option> ` | Define una opción seleccionable. |
| 251 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` </select> ` | Cierra el elemento ` select `. |
| 254 | ` </div> ` | Cierra el elemento ` div `. |
| 256 | ` {operacion !== 'SALIDA' && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 257 | ` <div> ` | Agrupa elementos en un contenedor. |
| 258 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 259 | ` htmlFor="lote-destino" ` | Configura el atributo ` htmlFor ` mediante ` "lote-destino" `. |
| 260 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 261 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` Lote de destino ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 263 | ` </label> ` | Cierra el elemento ` label `. |
| 265 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 266 | ` id="lote-destino" ` | Asigna o pasa ` "lote-destino" ` al nombre ` id `. |
| 267 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 268 | ` value={loteDestinoId} ` | Establece el valor mostrado o seleccionado mediante ` {loteDestinoId} `. |
| 269 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 270 | ` onChange={(e) => setLoteDestinoId(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setLoteDestinoId(e.target.value)} `. |
| 271 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" `. |
| 272 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` <option value=""> ` | Define una opción seleccionable. |
| 274 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 275 | ` ? 'Cargando lotes...' ` | Continúa la expresión con ` ? 'Cargando lotes...' `. |
| 276 | ` : 'Selecciona un lote activo'} ` | Continúa la expresión con ` : 'Selecciona un lote activo'} `. |
| 277 | ` </option> ` | Cierra el elemento ` option `. |
| 279 | ` {lotes.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 280 | ` <option key={lote.id} value={lote.id}> ` | Define una opción seleccionable. |
| 281 | ` {lote.codigo} — {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 282 | ` </option> ` | Cierra el elemento ` option `. |
| 283 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` </select> ` | Cierra el elemento ` select `. |
| 285 | ` </div> ` | Cierra el elemento ` div `. |
| 286 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` {operacion === 'SALIDA' && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 289 | ` <div> ` | Agrupa elementos en un contenedor. |
| 290 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` htmlFor="motivo-salida" ` | Configura el atributo ` htmlFor ` mediante ` "motivo-salida" `. |
| 292 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 293 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` Motivo de salida ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 295 | ` </label> ` | Cierra el elemento ` label `. |
| 297 | ` <textarea ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 298 | ` id="motivo-salida" ` | Asigna o pasa ` "motivo-salida" ` al nombre ` id `. |
| 299 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 300 | ` maxLength={200} ` | Asigna o pasa ` {200} ` al nombre ` maxLength `. |
| 301 | ` rows={4} ` | Asigna o pasa ` {4} ` al nombre ` rows `. |
| 302 | ` value={motivo} ` | Establece el valor mostrado o seleccionado mediante ` {motivo} `. |
| 303 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 304 | ` onChange={(e) => setMotivo(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setMotivo(e.target.value)} `. |
| 305 | ` placeholder="Ej. Cambio de manejo del animal" ` | Asigna o pasa ` "Ej. Cambio de manejo del animal" ` al nombre ` placeholder `. |
| 306 | ` className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 307 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` </div> ` | Cierra el elemento ` div `. |
| 309 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` <p className="text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 312 | ` El movimiento se registrará en el historial del ` | Aporta texto o contenido al elemento abierto. |
| 313 | ` animal. Esta operación no cambia automáticamente ` | Aporta texto o contenido al elemento abierto. |
| 314 | ` su estado comercial. ` | Aporta texto o contenido al elemento abierto. |
| 315 | ` </p> ` | Cierra el elemento ` p `. |
| 317 | ` <div className="flex justify-end gap-3 border-t border-slate-200 pt-5"> ` | Agrupa elementos en un contenedor. |
| 318 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 319 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 320 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 321 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 322 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50" `. |
| 323 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 325 | ` </button> ` | Cierra el elemento ` button `. |
| 327 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 328 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 329 | ` disabled={guardando \|\| cargando} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| cargando} `. |
| 330 | ` className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opa… `. |
| 331 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 332 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 333 | ` <LoaderCircle size={18} className="animate-spin" /> ` | Renderiza el componente ` LoaderCircle `. |
| 334 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` <Save size={18} /> ` | Renderiza el componente ` Save `. |
| 336 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` {guardando ? 'Guardando...' : 'Confirmar movimiento'} ` | Aporta texto o contenido al elemento abierto. |
| 338 | ` </button> ` | Cierra el elemento ` button `. |
| 339 | ` </div> ` | Cierra el elemento ` div `. |
| 340 | ` </form> ` | Cierra el elemento ` form `. |
| 341 | ` </div> ` | Cierra el elemento ` div `. |
| 342 | ` </div> ` | Cierra el elemento ` div `. |
| 343 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` } ` | Abre o cierra los delimitadores de la estructura. |
