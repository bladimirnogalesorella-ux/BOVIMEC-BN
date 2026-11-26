# frontend/src/pages/transportes/CostosTransporte.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/CostosTransporte.tsx)

230 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` listarCostosTransporte, ` | Incluye ` listarCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` obtenerTotalCostosTransporte, ` | Incluye ` obtenerTotalCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` crearCostoTransporte, ` | Incluye ` crearCostoTransporte ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` editarCostoTransporte, ` | Incluye ` editarCostoTransporte ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` eliminarCostoTransporte, ` | Incluye ` eliminarCostoTransporte ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` type CostoTransporte, ` | Declara un tipo con el nombre ` CostoTransporte `. |
| 11 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 12 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 14 | ` const tipos = [ ` | Declara ` tipos ` y le asigna ` [ `. |
| 15 | ` { valor: "COMBUSTIBLE", nombre: "Combustible" }, ` | Incluye ` { valor: "COMBUSTIBLE", nombre: "Combustible" } ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` { valor: "PEAJE", nombre: "Peaje" }, ` | Incluye ` { valor: "PEAJE", nombre: "Peaje" } ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` { valor: "VIATICO", nombre: "Viáticos" }, ` | Incluye ` { valor: "VIATICO", nombre: "Viáticos" } ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` { valor: "OTRO", nombre: "Otros gastos" }, ` | Incluye ` { valor: "OTRO", nombre: "Otros gastos" } ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` export default function CostosTransporte({ transportes }: { transportes: Transporte[] }) { ` | Declara una función con el nombre ` CostosTransporte `. |
| 22 | ` const [transporteId, setTransporteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [transporteId, setTransporteId] `. |
| 23 | ` const [tipoCosto, setTipoCosto] = useState("COMBUSTIBLE"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [tipoCosto, setTipoCosto] `. |
| 24 | ` const [monto, setMonto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [monto, setMonto] `. |
| 25 | ` const [descripcion, setDescripcion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [descripcion, setDescripcion] `. |
| 26 | ` const [editandoId, setEditandoId] = useState<string \| null>(null); ` | Declara ` [editandoId, setEditandoId] ` y le asigna ` useState<string \| null>(null) `. |
| 27 | ` const [costos, setCostos] = useState<CostoTransporte[]>([]); ` | Declara ` [costos, setCostos] ` y le asigna ` useState<CostoTransporte[]>([]) `. |
| 28 | ` const [total, setTotal] = useState("0.00"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [total, setTotal] `. |
| 29 | ` const [cargando, setCargando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 30 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 31 | ` const [eliminandoId, setEliminandoId] = useState<string \| null>(null); ` | Declara ` [eliminandoId, setEliminandoId] ` y le asigna ` useState<string \| null>(null) `. |
| 32 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 33 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 34 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 36 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 37 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 38 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 39 | ` setCostos([]); ` | Invoca ` setCostos ` con los argumentos indicados. |
| 40 | ` setTotal("0.00"); ` | Invoca ` setTotal ` con los argumentos indicados. |
| 41 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 42 | ` if (!transporteId) { ` | Decide si ejecuta la rama según ` (!transporteId) `. |
| 43 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 44 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 45 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 47 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 48 | ` const [lista, suma] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` [lista, suma] `. |
| 49 | ` listarCostosTransporte(transporteId), ` | Invoca ` listarCostosTransporte ` con los argumentos indicados. |
| 50 | ` obtenerTotalCostosTransporte(transporteId), ` | Invoca ` obtenerTotalCostosTransporte ` con los argumentos indicados. |
| 51 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 53 | ` setCostos(lista); ` | Invoca ` setCostos ` con los argumentos indicados. |
| 54 | ` setTotal(suma); ` | Invoca ` setTotal ` con los argumentos indicados. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 57 | ` if (activo) setError(err instanceof Error ? err.message : "No se pudieron cargar los gastos."); ` | Decide si ejecuta la rama según ` (activo) setError(err instanceof Error ? err.message : "No se pudieron cargar los gastos."); `. |
| 58 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 59 | ` if (activo) setCargando(false); ` | Decide si ejecuta la rama según ` (activo) setCargando(false); `. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 63 | ` return () => { activo = false; }; ` | Devuelve ` () => { activo = false; } ` al llamador. |
| 64 | ` }, [transporteId, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 66 | ` function limpiarFormulario() { ` | Declara una función con el nombre ` limpiarFormulario `. |
| 67 | ` setEditandoId(null); ` | Invoca ` setEditandoId ` con los argumentos indicados. |
| 68 | ` setTipoCosto("COMBUSTIBLE"); ` | Invoca ` setTipoCosto ` con los argumentos indicados. |
| 69 | ` setMonto(""); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 70 | ` setDescripcion(""); ` | Invoca ` setDescripcion ` con los argumentos indicados. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` function iniciarEdicion(costo: CostoTransporte) { ` | Declara una función con el nombre ` iniciarEdicion `. |
| 74 | ` setEditandoId(costo.id); ` | Invoca ` setEditandoId ` con los argumentos indicados. |
| 75 | ` setTipoCosto(costo.tipoCosto); ` | Invoca ` setTipoCosto ` con los argumentos indicados. |
| 76 | ` setMonto(String(costo.monto)); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 77 | ` setDescripcion(costo.descripcion \|\| ""); ` | Invoca ` setDescripcion ` con los argumentos indicados. |
| 78 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 79 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 83 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 84 | ` if (!transporteId \|\| !monto.trim()) { ` | Decide si ejecuta la rama según ` (!transporteId \|\| !monto.trim()) `. |
| 85 | ` setError("Selecciona un transporte e ingresa el monto."); ` | Invoca ` setError ` con los argumentos indicados. |
| 86 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` const valor = Number(monto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 89 | ` if (!Number.isFinite(valor) \|\| valor < 0 \|\| !/^\d+(?:\.\d{1,2})?$/.test(monto.trim())) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(valor) \|\| valor < 0 \|\| !/^\d+(?:\.\d{1,2})?$/.test(monto.trim())) `. |
| 90 | ` setError("Ingresa un monto válido con máximo dos decimales."); ` | Invoca ` setError ` con los argumentos indicados. |
| 91 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 92 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 94 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 95 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 96 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 97 | ` const resultado = editandoId ` | Declara ` resultado ` y le asigna ` editandoId `. |
| 98 | ` ? await editarCostoTransporte(editandoId, tipoCosto, monto, descripcion.trim()) ` | Invoca ` editarCostoTransporte ` con los argumentos indicados. |
| 99 | ` : await crearCostoTransporte(transporteId, tipoCosto, monto, descripcion.trim()); ` | Invoca ` crearCostoTransporte ` con los argumentos indicados. |
| 100 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 101 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 102 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 103 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 105 | ` limpiarFormulario(); ` | Invoca ` limpiarFormulario ` con los argumentos indicados. |
| 106 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 107 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 108 | ` setError(err instanceof Error ? err.message : "No se pudo guardar el gasto."); ` | Invoca ` setError ` con los argumentos indicados. |
| 109 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 110 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` async function eliminar(costo: CostoTransporte) { ` | Declara una función con el nombre ` eliminar `. |
| 115 | `` if (!window.confirm(`¿Eliminar el gasto #${costo.id} de Bs ${Number(costo.monto).toFixed(2)}? Esta acción no se puede deshacer.`)) return; `` | Decide si ejecuta la rama según `` (!window.confirm(`¿Eliminar el gasto #${costo.id} de Bs ${Number(costo.monto).toFixed(2)}? Esta acción no se puede deshacer.`)) return; ``. |
| 116 | ` setEliminandoId(costo.id); ` | Invoca ` setEliminandoId ` con los argumentos indicados. |
| 117 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 118 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 119 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 120 | ` const resultado = await eliminarCostoTransporte(costo.id); ` | Invoca ` eliminarCostoTransporte ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 121 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 122 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 123 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` if (editandoId === costo.id) limpiarFormulario(); ` | Decide si ejecuta la rama según ` (editandoId === costo.id) limpiarFormulario(); `. |
| 126 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 127 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 128 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 129 | ` setError(err instanceof Error ? err.message : "No se pudo eliminar el gasto."); ` | Invoca ` setError ` con los argumentos indicados. |
| 130 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 131 | ` setEliminandoId(null); ` | Invoca ` setEliminandoId ` con los argumentos indicados. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` const bloqueado = guardando \|\| eliminandoId !== null; ` | Declara ` bloqueado ` y le asigna ` guardando \|\| eliminandoId !== null `. |
| 137 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 138 | ` <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm" translate="no"> ` | Abre el elemento ` section `. |
| 139 | ` <div> ` | Agrupa elementos en un contenedor. |
| 140 | ` <h2 className="text-xl font-bold text-slate-900">Costos de transporte</h2> ` | Muestra el encabezado de una sección. |
| 141 | ` <p className="mt-2 text-sm text-slate-500">Registra, edita y elimina gastos de cada viaje.</p> ` | Añade un párrafo. |
| 142 | ` </div> ` | Cierra el elemento ` div `. |
| 144 | ` {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-700">{error}</p>} ` | Completa la declaración o expresión en ` eliminar ` con el fragmento indicado. |
| 145 | ` {mensaje && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-emerald-700">{mensaje}</p>} ` | Completa la declaración o expresión en ` eliminar ` con el fragmento indicado. |
| 147 | ` <form onSubmit={guardar} className="grid gap-4 md:grid-cols-2"> ` | Agrupa los controles y el envío del formulario. |
| 148 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 149 | ` Transporte ` | Aporta texto o contenido al elemento abierto. |
| 150 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 151 | ` required value={transporteId} disabled={bloqueado} ` | Aporta texto o contenido al elemento abierto. |
| 152 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 153 | ` setTransporteId(e.target.value); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 154 | ` limpiarFormulario(); ` | Invoca ` limpiarFormulario ` con los argumentos indicados. |
| 155 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 156 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 158 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` <option value="">Seleccionar transporte</option> ` | Define una opción seleccionable. |
| 160 | ` {transportes.map((transporte) => ( ` | Transforma cada elemento mediante la función indicada. |
| 161 | ` <option key={transporte.id} value={transporte.id}> ` | Define una opción seleccionable. |
| 162 | ` #{transporte.id} - {transporte.ruta.origen} → {transporte.ruta.destino} ` | Comentario que describe ` transporte.id} - {transporte.ruta.origen} → {transporte.ruta.destino `. |
| 163 | ` </option> ` | Cierra el elemento ` option `. |
| 164 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` </select> ` | Cierra el elemento ` select `. |
| 166 | ` </label> ` | Cierra el elemento ` label `. |
| 168 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 169 | ` Tipo de gasto ` | Aporta texto o contenido al elemento abierto. |
| 170 | ` <select value={tipoCosto} disabled={bloqueado} onChange={(e) => setTipoCosto(e.target.value)} className="mt-2 w-full rounded-xl border p-3"> ` | Muestra una lista de opciones seleccionables. |
| 171 | ` {tipos.map((tipo) => <option key={tipo.valor} value={tipo.valor}>{tipo.nombre}</option>)} ` | Transforma cada elemento mediante la función indicada. |
| 172 | ` </select> ` | Cierra el elemento ` select `. |
| 173 | ` </label> ` | Cierra el elemento ` label `. |
| 175 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 176 | ` Monto (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 177 | ` <input required type="number" min="0" step="0.01" value={monto} disabled={bloqueado} ` | Añade un campo de entrada. |
| 178 | ` onChange={(e) => setMonto(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="0.00" /> ` | Define la acción al cambiar el valor mediante ` {(e) => setMonto(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="0.00" /> `. |
| 179 | ` </label> ` | Cierra el elemento ` label `. |
| 181 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 182 | ` Descripción ` | Aporta texto o contenido al elemento abierto. |
| 183 | ` <input maxLength={255} value={descripcion} disabled={bloqueado} ` | Añade un campo de entrada. |
| 184 | ` onChange={(e) => setDescripcion(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="Detalle del gasto" /> ` | Define la acción al cambiar el valor mediante ` {(e) => setDescripcion(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="Detalle del gasto" /> `. |
| 185 | ` </label> ` | Cierra el elemento ` label `. |
| 187 | ` <div className="flex flex-wrap gap-2 md:col-span-2"> ` | Agrupa elementos en un contenedor. |
| 188 | ` <button type="submit" disabled={bloqueado \|\| cargando \|\| !transporteId} ` | Presenta un botón de acción. |
| 189 | ` className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50"> `. |
| 190 | ` {guardando ? "Guardando..." : editandoId ? "Guardar cambios" : "Registrar gasto"} ` | Aporta texto o contenido al elemento abierto. |
| 191 | ` </button> ` | Cierra el elemento ` button `. |
| 192 | ` {editandoId && ( ` | Completa la declaración o expresión en ` eliminar ` con el fragmento indicado. |
| 193 | ` <button type="button" disabled={bloqueado} onClick={limpiarFormulario} ` | Presenta un botón de acción. |
| 194 | ` className="rounded-xl border px-5 py-3 font-semibold text-slate-700 disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-xl border px-5 py-3 font-semibold text-slate-700 disabled:opacity-50"> `. |
| 195 | ` Cancelar edición ` | Aporta texto o contenido al elemento abierto. |
| 196 | ` </button> ` | Cierra el elemento ` button `. |
| 197 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` </div> ` | Cierra el elemento ` div `. |
| 199 | ` </form> ` | Cierra el elemento ` form `. |
| 201 | ` <div className="border-t pt-5"> ` | Agrupa elementos en un contenedor. |
| 202 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 203 | ` <h3 className="text-lg font-bold">Gastos registrados ({costos.length})</h3> ` | Abre el elemento ` h3 `. |
| 204 | ` <div className="text-right"> ` | Agrupa elementos en un contenedor. |
| 205 | ` <p className="text-sm text-slate-500">Total del transporte</p> ` | Añade un párrafo. |
| 206 | ` <p className="text-2xl font-bold text-emerald-700">Bs {Number(total).toFixed(2)}</p> ` | Añade un párrafo. |
| 207 | ` </div> ` | Cierra el elemento ` div `. |
| 208 | ` </div> ` | Cierra el elemento ` div `. |
| 209 | ` {!transporteId ? ( ` | Completa la declaración o expresión en ` eliminar ` con el fragmento indicado. |
| 210 | ` <p className="mt-4 text-slate-500">Selecciona un transporte para consultar sus gastos.</p> ` | Añade un párrafo. |
| 211 | ` ) : cargando ? ( ` | Aporta texto o contenido al elemento abierto. |
| 212 | ` <p className="mt-4 text-slate-500">Cargando gastos...</p> ` | Añade un párrafo. |
| 213 | ` ) : costos.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 214 | ` <p className="mt-4 text-slate-500">Este transporte todavía no tiene gastos registrados.</p> ` | Añade un párrafo. |
| 215 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` <div className="mt-4 overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 217 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 218 | ` <thead className="bg-slate-50"><tr> ` | Agrupa las filas de encabezado. |
| 219 | ` <th className="p-3">Tipo</th><th className="p-3">Descripción</th> ` | Define una celda de encabezado. |
| 220 | ` <th className="p-3 text-right">Monto (Bs)</th><th className="p-3">Acciones</th> ` | Define una celda de encabezado. |
| 221 | ` </tr></thead> ` | Cierra el elemento ` tr `. |
| 222 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 223 | ` {costos.map((costo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 224 | ` <tr key={costo.id}> ` | Define una fila de la tabla. |
| 225 | ` <td className="p-3">{tipos.find((t) => t.valor === costo.tipoCosto)?.nombre \|\| costo.tipoCosto}</td> ` | Define una celda de datos. |
| 226 | ` <td className="p-3">{costo.descripcion \|\| "—"}</td> ` | Define una celda de datos. |
| 227 | ` <td className="p-3 text-right">{Number(costo.monto).toFixed(2)}</td> ` | Define una celda de datos. |
| 228 | ` <td className="p-3"> ` | Define una celda de datos. |
| 229 | ` <div className="flex gap-2"> ` | Agrupa elementos en un contenedor. |
| 230 | ` <button type="button" disabled={bloqueado} onClick={() => iniciarEdicion(costo)} ` | Presenta un botón de acción. |
| 231 | ` className="rounded-lg border px-3 py-2 text-blue-700 disabled:opacity-50">Editar</button> ` | Aplica clases de estilo mediante ` "rounded-lg border px-3 py-2 text-blue-700 disabled:opacity-50">Editar</button> `. |
| 232 | ` <button type="button" disabled={bloqueado} onClick={() => void eliminar(costo)} ` | Presenta un botón de acción. |
| 233 | ` className="rounded-lg border px-3 py-2 text-red-700 disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-lg border px-3 py-2 text-red-700 disabled:opacity-50"> `. |
| 234 | ` {eliminandoId === costo.id ? "Eliminando..." : "Eliminar"} ` | Aporta texto o contenido al elemento abierto. |
| 235 | ` </button> ` | Cierra el elemento ` button `. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 237 | ` </td> ` | Cierra el elemento ` td `. |
| 238 | ` </tr> ` | Cierra el elemento ` tr `. |
| 239 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 241 | ` </table> ` | Cierra el elemento ` table `. |
| 242 | ` </div> ` | Cierra el elemento ` div `. |
| 243 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` </div> ` | Cierra el elemento ` div `. |
| 245 | ` </section> ` | Cierra el elemento ` section `. |
| 246 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
