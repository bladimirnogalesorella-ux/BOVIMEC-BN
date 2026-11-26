# frontend/src/pages/transportes/AsignacionGanado.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/AsignacionGanado.tsx)

268 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` listarGanadoParaTransporte, ` | Incluye ` listarGanadoParaTransporte ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` consultarGanadoAsignado, ` | Incluye ` consultarGanadoAsignado ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` registrarAsignacionGanado, ` | Incluye ` registrarAsignacionGanado ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` type GanadoParaTransporte, ` | Declara un tipo con el nombre ` GanadoParaTransporte `. |
| 9 | ` type GanadoAsignado, ` | Declara un tipo con el nombre ` GanadoAsignado `. |
| 10 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 11 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 13 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 14 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 15 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 17 | ` export default function AsignacionGanado({ ` | Declara una función con el nombre ` AsignacionGanado `. |
| 18 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` }: Props) { ` | Completa la declaración o expresión en ` AsignacionGanado ` con el fragmento indicado. |
| 20 | ` const [transporteId, setTransporteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [transporteId, setTransporteId] `. |
| 21 | ` const [ganadoId, setGanadoId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [ganadoId, setGanadoId] `. |
| 23 | ` const [animales, setAnimales] = useState<GanadoParaTransporte[]>([]); ` | Declara ` [animales, setAnimales] ` y le asigna ` useState<GanadoParaTransporte[]>([]) `. |
| 24 | ` const [asignaciones, setAsignaciones] = useState<GanadoAsignado[]>([]); ` | Declara ` [asignaciones, setAsignaciones] ` y le asigna ` useState<GanadoAsignado[]>([]) `. |
| 26 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 27 | ` const [cargando, setCargando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 28 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 29 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 30 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 32 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 33 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 35 | ` async function cargarAnimales() { ` | Declara una función con el nombre ` cargarAnimales `. |
| 36 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 37 | ` const datos = await listarGanadoParaTransporte(); ` | Invoca ` listarGanadoParaTransporte ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 39 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 40 | ` setAnimales(datos); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 43 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 44 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 45 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarAnimales ` con el fragmento indicado. |
| 46 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 47 | ` : "No se pudo consultar el ganado." ` | Continúa la expresión con ` : "No se pudo consultar el ganado." `. |
| 48 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` void cargarAnimales(); ` | Invoca ` cargarAnimales ` con los argumentos indicados. |
| 55 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 56 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 57 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 61 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 63 | ` async function cargarAsignaciones() { ` | Declara una función con el nombre ` cargarAsignaciones `. |
| 64 | ` setAsignaciones([]); ` | Invoca ` setAsignaciones ` con los argumentos indicados. |
| 65 | ` setGanadoId(""); ` | Invoca ` setGanadoId ` con los argumentos indicados. |
| 66 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 68 | ` if (!transporteId) { ` | Decide si ejecuta la rama según ` (!transporteId) `. |
| 69 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 70 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 75 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 76 | ` const datos = await consultarGanadoAsignado( ` | Invoca ` consultarGanadoAsignado ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 77 | ` transporteId ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 78 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 81 | ` setAsignaciones(datos); ` | Invoca ` setAsignaciones ` con los argumentos indicados. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 84 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 85 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 86 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 87 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 88 | ` : "No se pudieron consultar las asignaciones." ` | Continúa la expresión con ` : "No se pudieron consultar las asignaciones." `. |
| 89 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 92 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 93 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 94 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` void cargarAsignaciones(); ` | Invoca ` cargarAsignaciones ` con los argumentos indicados. |
| 100 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 101 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 102 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` }, [transporteId, recarga]); ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 105 | ` const transporteSeleccionado = transportes.find( ` | Invoca ` transportes.find ` con los argumentos indicados y guarda el resultado en ` transporteSeleccionado `. |
| 106 | ` (transporte) => transporte.id === transporteId ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 107 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` const animalesAsignados = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` animalesAsignados `. |
| 110 | ` asignaciones.map((asignacion) => asignacion.ganadoId) ` | Transforma cada elemento mediante la función indicada. |
| 111 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` const animalesSeleccionables = animales.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` animalesSeleccionables `. |
| 114 | ` (animal) => ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 115 | ` animal.estado !== "VENDIDO" && ` | Completa la declaración o expresión en ` cargarAsignaciones ` con el fragmento indicado. |
| 116 | ` !animalesAsignados.has(animal.id) ` | Invoca ` animalesAsignados.has ` con los argumentos indicados. |
| 117 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 120 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 122 | ` if (!transporteId \|\| !ganadoId) { ` | Decide si ejecuta la rama según ` (!transporteId \|\| !ganadoId) `. |
| 123 | ` setError("Selecciona un transporte y un animal."); ` | Invoca ` setError ` con los argumentos indicados. |
| 124 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 128 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 129 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 131 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 132 | ` const resultado = await registrarAsignacionGanado( ` | Invoca ` registrarAsignacionGanado ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 133 | ` transporteId, ` | Incluye ` transporteId ` en la lista de elementos, argumentos o campos actual. |
| 134 | ` ganadoId ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 135 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 138 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 139 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 140 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 143 | ` setGanadoId(""); ` | Invoca ` setGanadoId ` con los argumentos indicados. |
| 144 | ` setRecarga((valor) => valor + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 145 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 146 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 147 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 148 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 149 | ` : "No se pudo asignar el ganado." ` | Continúa la expresión con ` : "No se pudo asignar el ganado." `. |
| 150 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 152 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 153 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 157 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 158 | ` <h2 className="mb-2 text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 159 | ` Asignar ganado a transportes ` | Aporta texto o contenido al elemento abierto. |
| 160 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 162 | ` <p className="mb-6 text-sm text-slate-500"> ` | Añade un párrafo. |
| 163 | ` Selecciona un transporte y administra los animales ` | Aporta texto o contenido al elemento abierto. |
| 164 | ` asignados a ese viaje. ` | Aporta texto o contenido al elemento abierto. |
| 165 | ` </p> ` | Cierra el elemento ` p `. |
| 167 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 168 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 169 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 170 | ` className="mb-4 rounded-xl bg-red-50 p-3 text-red-700" ` | Aplica clases de estilo mediante ` "mb-4 rounded-xl bg-red-50 p-3 text-red-700" `. |
| 171 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 173 | ` </p> ` | Cierra el elemento ` p `. |
| 174 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 177 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 178 | ` className="mb-4 rounded-xl bg-emerald-50 p-3 text-emerald-700" ` | Aplica clases de estilo mediante ` "mb-4 rounded-xl bg-emerald-50 p-3 text-emerald-700" `. |
| 179 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` {mensaje} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 181 | ` </p> ` | Cierra el elemento ` p `. |
| 182 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 185 | ` onSubmit={guardar} ` | Define la acción al enviar el formulario mediante ` {guardar} `. |
| 186 | ` className="grid gap-4 md:grid-cols-2" ` | Aplica clases de estilo mediante ` "grid gap-4 md:grid-cols-2" `. |
| 187 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 189 | ` Seleccionar transporte ` | Aporta texto o contenido al elemento abierto. |
| 191 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 192 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 193 | ` value={transporteId} ` | Establece el valor mostrado o seleccionado mediante ` {transporteId} `. |
| 194 | ` onChange={(evento) => { ` | Define la acción al cambiar el valor mediante ` {(evento) => { `. |
| 195 | ` setTransporteId(evento.target.value); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 196 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 197 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` className="mt-2 w-full rounded-xl border p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3" `. |
| 199 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` <option value="">Seleccionar transporte</option> ` | Define una opción seleccionable. |
| 202 | ` {transportes.map((transporte) => ( ` | Transforma cada elemento mediante la función indicada. |
| 203 | ` <option ` | Aporta texto o contenido al elemento abierto. |
| 204 | ` key={transporte.id} ` | Identifica el elemento dentro de la lista de React mediante ` {transporte.id} `. |
| 205 | ` value={transporte.id} ` | Establece el valor mostrado o seleccionado mediante ` {transporte.id} `. |
| 206 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` #{transporte.id} - {transporte.ruta.origen} ` | Comentario que describe ` transporte.id} - {transporte.ruta.origen `. |
| 208 | ` {" → "} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 209 | ` {transporte.ruta.destino} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 210 | ` {" ("} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 211 | ` {transporte.estado} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 212 | ` {")"} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 213 | ` </option> ` | Cierra el elemento ` option `. |
| 214 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 215 | ` </select> ` | Cierra el elemento ` select `. |
| 216 | ` </label> ` | Cierra el elemento ` label `. |
| 218 | ` <label className="text-sm font-medium"> ` | Etiqueta un campo. |
| 219 | ` Seleccionar ganado ` | Aporta texto o contenido al elemento abierto. |
| 221 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 222 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 223 | ` value={ganadoId} ` | Establece el valor mostrado o seleccionado mediante ` {ganadoId} `. |
| 224 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 225 | ` setGanadoId(evento.target.value) ` | Invoca ` setGanadoId ` con los argumentos indicados. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 228 | ` !transporteId \|\| ` | Aporta texto o contenido al elemento abierto. |
| 229 | ` cargando \|\| ` | Aporta texto o contenido al elemento abierto. |
| 230 | ` transporteSeleccionado?.estado === "FINALIZADO" \|\| ` | Aporta texto o contenido al elemento abierto. |
| 231 | ` transporteSeleccionado?.estado === "CANCELADO" ` | Aporta texto o contenido al elemento abierto. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` className="mt-2 w-full rounded-xl border p-3 disabled:bg-slate-100" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border p-3 disabled:bg-slate-100" `. |
| 234 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` <option value="">Seleccionar animal</option> ` | Define una opción seleccionable. |
| 237 | ` {animalesSeleccionables.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 238 | ` <option ` | Aporta texto o contenido al elemento abierto. |
| 239 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 240 | ` value={animal.id} ` | Establece el valor mostrado o seleccionado mediante ` {animal.id} `. |
| 241 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` {animal.codigo} - {animal.nombreIdentificador} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 243 | ` {" ("} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 244 | ` {animal.estado} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 245 | ` {")"} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 246 | ` </option> ` | Cierra el elemento ` option `. |
| 247 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` </select> ` | Cierra el elemento ` select `. |
| 249 | ` </label> ` | Cierra el elemento ` label `. |
| 251 | ` <div className="md:col-span-2"> ` | Agrupa elementos en un contenedor. |
| 252 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 253 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 254 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 255 | ` guardando \|\| ` | Aporta texto o contenido al elemento abierto. |
| 256 | ` cargando \|\| ` | Aporta texto o contenido al elemento abierto. |
| 257 | ` !transporteId \|\| ` | Aporta texto o contenido al elemento abierto. |
| 258 | ` !ganadoId \|\| ` | Aporta texto o contenido al elemento abierto. |
| 259 | ` transporteSeleccionado?.estado === "FINALIZADO" \|\| ` | Aporta texto o contenido al elemento abierto. |
| 260 | ` transporteSeleccionado?.estado === "CANCELADO" ` | Aporta texto o contenido al elemento abierto. |
| 261 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50" `. |
| 263 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` {guardando ? "Asignando..." : "Asignar ganado"} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 265 | ` </button> ` | Cierra el elemento ` button `. |
| 266 | ` </div> ` | Cierra el elemento ` div `. |
| 267 | ` </form> ` | Cierra el elemento ` form `. |
| 269 | ` <div className="mt-8 border-t pt-5"> ` | Agrupa elementos en un contenedor. |
| 270 | ` <h3 className="mb-4 text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 271 | ` Animales asignados ({asignaciones.length}) ` | Aporta texto o contenido al elemento abierto. |
| 272 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 274 | ` {!transporteId ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 275 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 276 | ` Selecciona un transporte para ver sus animales. ` | Aporta texto o contenido al elemento abierto. |
| 277 | ` </p> ` | Cierra el elemento ` p `. |
| 278 | ` ) : cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 279 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 280 | ` Cargando asignaciones... ` | Aporta texto o contenido al elemento abierto. |
| 281 | ` </p> ` | Cierra el elemento ` p `. |
| 282 | ` ) : asignaciones.length === 0 ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 283 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 284 | ` Este transporte todavía no tiene animales asignados. ` | Aporta texto o contenido al elemento abierto. |
| 285 | ` </p> ` | Cierra el elemento ` p `. |
| 286 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` <div className="space-y-2"> ` | Agrupa elementos en un contenedor. |
| 288 | ` {asignaciones.map((asignacion) => { ` | Transforma cada elemento mediante la función indicada. |
| 289 | ` const animal = animales.find( ` | Invoca ` animales.find ` con los argumentos indicados y guarda el resultado en ` animal `. |
| 290 | ` (item) => item.id === asignacion.ganadoId ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 294 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 295 | ` key={asignacion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {asignacion.id} `. |
| 296 | ` className="rounded-xl border bg-slate-50 p-3" ` | Aplica clases de estilo mediante ` "rounded-xl border bg-slate-50 p-3" `. |
| 297 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` {animal ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 299 | `` ? `${animal.codigo} - ${animal.nombreIdentificador}` `` | Continúa la expresión con `` ? `${animal.codigo} - ${animal.nombreIdentificador}` ``. |
| 300 | `` : `Ganado ID: ${asignacion.ganadoId}`} `` | Continúa la expresión con `` : `Ganado ID: ${asignacion.ganadoId}`} ``. |
| 301 | ` </div> ` | Cierra el elemento ` div `. |
| 302 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` </div> ` | Cierra el elemento ` div `. |
| 305 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` </div> ` | Cierra el elemento ` div `. |
| 307 | ` </section> ` | Cierra el elemento ` section `. |
| 308 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` } ` | Abre o cierra los delimitadores de la estructura. |
