# frontend/src/pages/logistica/LogisticaPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/logistica/LogisticaPage.tsx)

428 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` Route, ` | Incluye ` Route ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 14 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 15 | ` obtenerRutas, ` | Incluye ` obtenerRutas ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` registrarRuta, ` | Incluye ` registrarRuta ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` actualizarRuta, ` | Incluye ` actualizarRuta ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` type RutaLogistica, ` | Declara un tipo con el nombre ` RutaLogistica `. |
| 19 | ` type DatosRuta, ` | Declara un tipo con el nombre ` DatosRuta `. |
| 20 | ` } from "../../services/logisticaService"; ` | Completa la declaración o expresión en ` DatosRuta ` con el fragmento indicado. |
| 22 | ` const formularioInicial: DatosRuta = { ` | Declara ` formularioInicial ` y le asigna ` { `. |
| 23 | ` origen: "", ` | Especifica el valor o tipo de ` origen ` mediante ` "" `. |
| 24 | ` destino: "", ` | Especifica el valor o tipo de ` destino ` mediante ` "" `. |
| 25 | ` distanciaKm: "", ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` "" `. |
| 26 | ` estado: "ACTIVA", ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVA" `. |
| 27 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` export default function LogisticaPage() { ` | Declara una función con el nombre ` LogisticaPage `. |
| 30 | ` const [rutas, setRutas] = useState<RutaLogistica[]>([]); ` | Declara ` [rutas, setRutas] ` y le asigna ` useState<RutaLogistica[]>([]) `. |
| 31 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 32 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 33 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 35 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 36 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 37 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 39 | ` const [formularioAbierto, setFormularioAbierto] = ` | Declara ` [formularioAbierto, setFormularioAbierto] ` con el tipo o valor que sigue. |
| 40 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 42 | ` const [rutaEditar, setRutaEditar] = ` | Declara ` [rutaEditar, setRutaEditar] ` con el tipo o valor que sigue. |
| 43 | ` useState<RutaLogistica \| null>(null); ` | Completa la declaración o expresión en ` LogisticaPage ` con el fragmento indicado. |
| 45 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 46 | ` useState<DatosRuta>(formularioInicial); ` | Completa la declaración o expresión en ` LogisticaPage ` con el fragmento indicado. |
| 48 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 49 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 51 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 52 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 53 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 55 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 56 | ` const resultado = await obtenerRutas( ` | Invoca ` obtenerRutas ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 57 | ` controller.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 58 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 61 | ` setRutas(resultado); ` | Invoca ` setRutas ` con los argumentos indicados. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 64 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 65 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 66 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 67 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 68 | ` : "No se pudieron cargar las rutas." ` | Continúa la expresión con ` : "No se pudieron cargar las rutas." `. |
| 69 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 72 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 73 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 80 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 81 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 83 | ` const rutasFiltradas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` rutasFiltradas `. |
| 84 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 86 | ` return rutas.filter((ruta) => ` | Devuelve ` rutas.filter((ruta) => ` al llamador. |
| 87 | `` `${ruta.origen} ${ruta.destino} ${ruta.estado}` `` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 88 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 89 | ` .includes(texto) ` | Invoca ` .includes ` con los argumentos indicados. |
| 90 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` }, [rutas, busqueda]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 93 | ` const activas = rutas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` activas `. |
| 94 | ` (ruta) => ruta.estado === "ACTIVA" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 95 | ` ).length; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 97 | ` function abrirRegistro() { ` | Declara una función con el nombre ` abrirRegistro `. |
| 98 | ` setRutaEditar(null); ` | Invoca ` setRutaEditar ` con los argumentos indicados. |
| 99 | ` setDatos({ ...formularioInicial }); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 100 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 101 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 102 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 103 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` function abrirEdicion(ruta: RutaLogistica) { ` | Declara una función con el nombre ` abrirEdicion `. |
| 106 | ` setRutaEditar(ruta); ` | Invoca ` setRutaEditar ` con los argumentos indicados. |
| 108 | ` setDatos({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 109 | ` origen: ruta.origen, ` | Especifica el valor o tipo de ` origen ` mediante ` ruta.origen `. |
| 110 | ` destino: ruta.destino, ` | Especifica el valor o tipo de ` destino ` mediante ` ruta.destino `. |
| 111 | ` distanciaKm: ruta.distanciaKm, ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` ruta.distanciaKm `. |
| 112 | ` estado: ruta.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` ruta.estado `. |
| 113 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 116 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 117 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 121 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 123 | ` const origen = datos.origen.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` origen `. |
| 124 | ` const destino = datos.destino.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` destino `. |
| 125 | ` const distanciaKm = datos.distanciaKm ` | Declara ` distanciaKm ` y le asigna ` datos.distanciaKm `. |
| 126 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 127 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 129 | ` const distancia = Number(distanciaKm); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` distancia `. |
| 131 | ` if (!origen \|\| !destino) { ` | Decide si ejecuta la rama según ` (!origen \|\| !destino) `. |
| 132 | ` setError("El origen y el destino son obligatorios."); ` | Invoca ` setError ` con los argumentos indicados. |
| 133 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 137 | ` origen.length > 150 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 138 | ` destino.length > 150 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 139 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` setError("Los lugares no pueden superar 150 caracteres."); ` | Invoca ` setError ` con los argumentos indicados. |
| 141 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` if (origen.toLowerCase() === destino.toLowerCase()) { ` | Decide si ejecuta la rama según ` (origen.toLowerCase() === destino.toLowerCase()) `. |
| 145 | ` setError("El origen y destino deben ser diferentes."); ` | Invoca ` setError ` con los argumentos indicados. |
| 146 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 150 | ` !/^\d+(\.\d{1,2})?$/.test(distanciaKm) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 151 | ` !Number.isFinite(distancia) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 152 | ` distancia <= 0 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 153 | ` distancia > 99999999.99 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 154 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 156 | ` "Ingrese una distancia válida, mayor a cero y con máximo dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 157 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 162 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 163 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 165 | ` const payload: DatosRuta = { ` | Declara ` payload ` y le asigna ` { `. |
| 166 | ` origen, ` | Incluye ` origen ` en la lista de elementos, argumentos o campos actual. |
| 167 | ` destino, ` | Incluye ` destino ` en la lista de elementos, argumentos o campos actual. |
| 168 | ` distanciaKm, ` | Incluye ` distanciaKm ` en la lista de elementos, argumentos o campos actual. |
| 169 | ` estado: datos.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` datos.estado `. |
| 170 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 173 | ` const resultado = rutaEditar ` | Declara ` resultado ` y le asigna ` rutaEditar `. |
| 174 | ` ? await actualizarRuta(rutaEditar.id, payload) ` | Invoca ` actualizarRuta ` con los argumentos indicados. |
| 175 | ` : await registrarRuta(payload); ` | Invoca ` registrarRuta ` con los argumentos indicados. |
| 177 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 178 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 179 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 183 | ` setFormularioAbierto(false); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 184 | ` setRutaEditar(null); ` | Invoca ` setRutaEditar ` con los argumentos indicados. |
| 185 | ` setDatos({ ...formularioInicial }); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 186 | ` setRecarga((valor) => valor + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 187 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 188 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 189 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 190 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 191 | ` : "No se pudo guardar la ruta." ` | Continúa la expresión con ` : "No se pudo guardar la ruta." `. |
| 192 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 194 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 195 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 199 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 200 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 201 | ` <div> ` | Agrupa elementos en un contenedor. |
| 202 | ` <p className="text-sm font-semibold text-emerald-700"> ` | Añade un párrafo. |
| 203 | ` Administración ganadera ` | Aporta texto o contenido al elemento abierto. |
| 204 | ` </p> ` | Cierra el elemento ` p `. |
| 206 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 207 | ` Logística ` | Aporta texto o contenido al elemento abierto. |
| 208 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 210 | ` <p className="mt-2 text-slate-500"> ` | Añade un párrafo. |
| 211 | ` Administra las rutas para el transporte del ganado. ` | Aporta texto o contenido al elemento abierto. |
| 212 | ` </p> ` | Cierra el elemento ` p `. |
| 213 | ` </div> ` | Cierra el elemento ` div `. |
| 215 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 216 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 217 | ` onClick={abrirRegistro} ` | Define la acción al pulsar mediante ` {abrirRegistro} `. |
| 218 | ` className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700" `. |
| 219 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 221 | ` Nueva ruta ` | Aporta texto o contenido al elemento abierto. |
| 222 | ` </button> ` | Cierra el elemento ` button `. |
| 223 | ` </div> ` | Cierra el elemento ` div `. |
| 225 | ` <div className="grid gap-4 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 226 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` { titulo: "Rutas registradas", valor: rutas.length }, ` | Aporta texto o contenido al elemento abierto. |
| 228 | ` { titulo: "Rutas activas", valor: activas }, ` | Aporta texto o contenido al elemento abierto. |
| 229 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` titulo: "Rutas inactivas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Rutas inactivas" `. |
| 231 | ` valor: rutas.length - activas, ` | Especifica el valor o tipo de ` valor ` mediante ` rutas.length - activas `. |
| 232 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` ].map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 234 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 235 | ` key={item.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.titulo} `. |
| 236 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 237 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 239 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 240 | ` </p> ` | Cierra el elemento ` p `. |
| 242 | ` <p className="mt-2 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 243 | ` {item.valor} ` | Aporta texto o contenido al elemento abierto. |
| 244 | ` </p> ` | Cierra el elemento ` p `. |
| 245 | ` </div> ` | Cierra el elemento ` div `. |
| 246 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` </div> ` | Cierra el elemento ` div `. |
| 249 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 250 | ` <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"> ` | Agrupa elementos en un contenedor. |
| 251 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 252 | ` </div> ` | Cierra el elemento ` div `. |
| 253 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 256 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 257 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 258 | ` className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" `. |
| 259 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` <AlertCircle size={20} /> ` | Renderiza el componente ` AlertCircle `. |
| 261 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 262 | ` </div> ` | Cierra el elemento ` div `. |
| 263 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` <section className="rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 266 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5"> ` | Agrupa elementos en un contenedor. |
| 267 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 268 | ` <Route className="text-emerald-600" size={22} /> ` | Asocia una ruta con su pantalla o grupo de rutas. |
| 270 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 271 | ` Rutas registradas ` | Aporta texto o contenido al elemento abierto. |
| 272 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 273 | ` </div> ` | Cierra el elemento ` div `. |
| 275 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 276 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 277 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 278 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 279 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 280 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 283 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 284 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 285 | ` placeholder="Buscar ruta..." ` | Asigna o pasa ` "Buscar ruta..." ` al nombre ` placeholder `. |
| 286 | ` className="w-48 rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 outline-none focus:border-emerald-500 sm:w-64" ` | Aplica clases de estilo mediante ` "w-48 rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 outline-none focus:border-emerald-500 sm:w-64" `. |
| 287 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` </div> ` | Cierra el elemento ` div `. |
| 290 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 291 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 292 | ` aria-label="Actualizar rutas" ` | Proporciona un nombre accesible mediante ` "Actualizar rutas" `. |
| 293 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 294 | ` className="rounded-xl border border-slate-200 p-3 hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 p-3 hover:bg-slate-50" `. |
| 295 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 297 | ` </button> ` | Cierra el elemento ` button `. |
| 298 | ` </div> ` | Cierra el elemento ` div `. |
| 299 | ` </div> ` | Cierra el elemento ` div `. |
| 301 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 302 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 303 | ` <thead className="bg-slate-50 text-slate-600"> ` | Agrupa las filas de encabezado. |
| 304 | ` <tr> ` | Define una fila de la tabla. |
| 305 | ` <th className="px-5 py-4">Origen</th> ` | Define una celda de encabezado. |
| 306 | ` <th className="px-5 py-4">Destino</th> ` | Define una celda de encabezado. |
| 307 | ` <th className="px-5 py-4">Distancia</th> ` | Define una celda de encabezado. |
| 308 | ` <th className="px-5 py-4">Estado</th> ` | Define una celda de encabezado. |
| 309 | ` <th className="px-5 py-4">Acciones</th> ` | Define una celda de encabezado. |
| 310 | ` </tr> ` | Cierra el elemento ` tr `. |
| 311 | ` </thead> ` | Cierra el elemento ` thead `. |
| 313 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 314 | ` {rutasFiltradas.map((ruta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 315 | ` <tr key={ruta.id} className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 316 | ` <td className="px-5 py-4 font-medium"> ` | Define una celda de datos. |
| 317 | ` {ruta.origen} ` | Aporta texto o contenido al elemento abierto. |
| 318 | ` </td> ` | Cierra el elemento ` td `. |
| 320 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 321 | ` {ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 322 | ` </td> ` | Cierra el elemento ` td `. |
| 324 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 325 | ` {ruta.distanciaKm} km ` | Aporta texto o contenido al elemento abierto. |
| 326 | ` </td> ` | Cierra el elemento ` td `. |
| 328 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 329 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 330 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${ ``. |
| 331 | ` ruta.estado === "ACTIVA" ` | Aporta texto o contenido al elemento abierto. |
| 332 | ` ? "bg-emerald-100 text-emerald-700" ` | Continúa la expresión con ` ? "bg-emerald-100 text-emerald-700" `. |
| 333 | ` : "bg-slate-100 text-slate-600" ` | Continúa la expresión con ` : "bg-slate-100 text-slate-600" `. |
| 334 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` {ruta.estado} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 337 | ` </span> ` | Cierra el elemento ` span `. |
| 338 | ` </td> ` | Cierra el elemento ` td `. |
| 340 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 341 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 342 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 343 | ` onClick={() => abrirEdicion(ruta)} ` | Define la acción al pulsar mediante ` {() => abrirEdicion(ruta)} `. |
| 344 | ` className="inline-flex items-center gap-1 text-emerald-700 hover:underline" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 text-emerald-700 hover:underline" `. |
| 345 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` <Pencil size={15} /> ` | Renderiza el componente ` Pencil `. |
| 347 | ` Editar ` | Aporta texto o contenido al elemento abierto. |
| 348 | ` </button> ` | Cierra el elemento ` button `. |
| 349 | ` </td> ` | Cierra el elemento ` td `. |
| 350 | ` </tr> ` | Cierra el elemento ` tr `. |
| 351 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` {!cargando && rutasFiltradas.length === 0 && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 354 | ` <tr> ` | Define una fila de la tabla. |
| 355 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 356 | ` colSpan={5} ` | Configura el atributo ` colSpan ` mediante ` {5} `. |
| 357 | ` className="px-5 py-12 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-5 py-12 text-center text-slate-500" `. |
| 358 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` No se encontraron rutas. ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 360 | ` </td> ` | Cierra el elemento ` td `. |
| 361 | ` </tr> ` | Cierra el elemento ` tr `. |
| 362 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` {cargando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 365 | ` <tr> ` | Define una fila de la tabla. |
| 366 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` colSpan={5} ` | Configura el atributo ` colSpan ` mediante ` {5} `. |
| 368 | ` className="px-5 py-12 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-5 py-12 text-center text-slate-500" `. |
| 369 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` Cargando rutas... ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 371 | ` </td> ` | Cierra el elemento ` td `. |
| 372 | ` </tr> ` | Cierra el elemento ` tr `. |
| 373 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 375 | ` </table> ` | Cierra el elemento ` table `. |
| 376 | ` </div> ` | Cierra el elemento ` div `. |
| 377 | ` </section> ` | Cierra el elemento ` section `. |
| 379 | ` {formularioAbierto && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 380 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 381 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"> ` | Agrupa elementos en un contenedor. |
| 382 | ` <div className="flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 383 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 384 | ` {rutaEditar ? "Editar ruta" : "Registrar ruta"} ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 387 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 388 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 389 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 390 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 391 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 392 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 393 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 394 | ` </button> ` | Cierra el elemento ` button `. |
| 395 | ` </div> ` | Cierra el elemento ` div `. |
| 397 | ` <form onSubmit={guardar} className="mt-6 space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 398 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 399 | ` Origen ` | Aporta texto o contenido al elemento abierto. |
| 400 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 401 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 402 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 403 | ` value={datos.origen} ` | Establece el valor mostrado o seleccionado mediante ` {datos.origen} `. |
| 404 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 405 | ` setDatos({ ...datos, origen: e.target.value }) ` | Invoca ` setDatos ` con los argumentos indicados. |
| 406 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` className="mt-2 w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-300 p-3" `. |
| 408 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` </label> ` | Cierra el elemento ` label `. |
| 411 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 412 | ` Destino ` | Aporta texto o contenido al elemento abierto. |
| 413 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 415 | ` maxLength={150} ` | Configura el atributo ` maxLength ` mediante ` {150} `. |
| 416 | ` value={datos.destino} ` | Establece el valor mostrado o seleccionado mediante ` {datos.destino} `. |
| 417 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 418 | ` setDatos({ ...datos, destino: e.target.value }) ` | Invoca ` setDatos ` con los argumentos indicados. |
| 419 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 420 | ` className="mt-2 w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-300 p-3" `. |
| 421 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` </label> ` | Cierra el elemento ` label `. |
| 424 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 425 | ` Distancia en kilómetros ` | Aporta texto o contenido al elemento abierto. |
| 426 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 427 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 428 | ` type="text" ` | Configura el atributo ` type ` mediante ` "text" `. |
| 429 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 430 | ` placeholder="240.50" ` | Configura el atributo ` placeholder ` mediante ` "240.50" `. |
| 431 | ` value={datos.distanciaKm} ` | Establece el valor mostrado o seleccionado mediante ` {datos.distanciaKm} `. |
| 432 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 433 | ` setDatos({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 434 | ` ...datos, ` | Continúa la expresión con ` ...datos, `. |
| 435 | ` distanciaKm: e.target.value, ` | Especifica el valor o tipo de ` distanciaKm ` mediante ` e.target.value `. |
| 436 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 437 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` className="mt-2 w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-300 p-3" `. |
| 439 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 440 | ` </label> ` | Cierra el elemento ` label `. |
| 442 | ` {rutaEditar && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 443 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 444 | ` Estado ` | Aporta texto o contenido al elemento abierto. |
| 445 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 446 | ` value={datos.estado} ` | Establece el valor mostrado o seleccionado mediante ` {datos.estado} `. |
| 447 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 448 | ` setDatos({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 449 | ` ...datos, ` | Continúa la expresión con ` ...datos, `. |
| 450 | ` estado: e.target.value as DatosRuta["estado"], ` | Especifica el valor o tipo de ` estado ` mediante ` e.target.value as DatosRuta["estado"] `. |
| 451 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` className="mt-2 w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-300 p-3" `. |
| 454 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` <option value="ACTIVA">Activa</option> ` | Define una opción seleccionable. |
| 456 | ` <option value="INACTIVA">Inactiva</option> ` | Define una opción seleccionable. |
| 457 | ` </select> ` | Cierra el elemento ` select `. |
| 458 | ` </label> ` | Cierra el elemento ` label `. |
| 459 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 462 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 463 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 464 | ` </p> ` | Cierra el elemento ` p `. |
| 465 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` <div className="flex justify-end gap-3 pt-3"> ` | Agrupa elementos en un contenedor. |
| 468 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 469 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 470 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 471 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 472 | ` className="rounded-xl border px-5 py-3" ` | Aplica clases de estilo mediante ` "rounded-xl border px-5 py-3" `. |
| 473 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 474 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 475 | ` </button> ` | Cierra el elemento ` button `. |
| 477 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 478 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 479 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 480 | ` className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white disabled:opacity-50" `. |
| 481 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 482 | ` {guardando ? "Guardando..." : "Guardar ruta"} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 483 | ` </button> ` | Cierra el elemento ` button `. |
| 484 | ` </div> ` | Cierra el elemento ` div `. |
| 485 | ` </form> ` | Cierra el elemento ` form `. |
| 486 | ` </div> ` | Cierra el elemento ` div `. |
| 487 | ` </div> ` | Cierra el elemento ` div `. |
| 488 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 489 | ` </div> ` | Cierra el elemento ` div `. |
| 490 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` } ` | Abre o cierra los delimitadores de la estructura. |
