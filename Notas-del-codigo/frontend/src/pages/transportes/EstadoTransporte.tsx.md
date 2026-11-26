# frontend/src/pages/transportes/EstadoTransporte.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/EstadoTransporte.tsx)

202 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` listarTransportes, ` | Incluye ` listarTransportes ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` cambiarEstadoTransporte, ` | Incluye ` cambiarEstadoTransporte ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 8 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 10 | ` export default function EstadoTransporte() { ` | Declara una función con el nombre ` EstadoTransporte `. |
| 11 | ` const [transportes, setTransportes] = useState<Transporte[]>([]); ` | Declara ` [transportes, setTransportes] ` y le asigna ` useState<Transporte[]>([]) `. |
| 12 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 13 | ` const [procesando, setProcesando] = useState<string \| null>(null); ` | Declara ` [procesando, setProcesando] ` y le asigna ` useState<string \| null>(null) `. |
| 14 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 15 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 17 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 18 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 20 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 21 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 22 | ` const datos = await listarTransportes(); ` | Invoca ` listarTransportes ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 23 | ` if (activo) setTransportes(datos); ` | Decide si ejecuta la rama según ` (activo) setTransportes(datos); `. |
| 24 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 25 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 26 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 27 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 28 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 29 | ` : "No se pudieron cargar los transportes." ` | Continúa la expresión con ` : "No se pudieron cargar los transportes." `. |
| 30 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 32 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 33 | ` if (activo) setCargando(false); ` | Decide si ejecuta la rama según ` (activo) setCargando(false); `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 39 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 40 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 41 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` async function cambiarEstado( ` | Declara una función con el nombre ` cambiarEstado `. |
| 45 | ` transporte: Transporte, ` | Especifica el valor o tipo de ` transporte ` mediante ` Transporte `. |
| 46 | ` nuevoEstado: string ` | Especifica el valor o tipo de ` nuevoEstado ` mediante ` string `. |
| 47 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` if (nuevoEstado === "CANCELADO") { ` | Decide si ejecuta la rama según ` (nuevoEstado === "CANCELADO") `. |
| 49 | ` const confirmar = window.confirm( ` | Invoca ` window.confirm ` con los argumentos indicados y guarda el resultado en ` confirmar `. |
| 50 | `` `¿Estás seguro de cancelar el transporte #${transporte.id}?` `` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 51 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` if (!confirmar) return; ` | Decide si ejecuta la rama según ` (!confirmar) return; `. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` setProcesando(transporte.id); ` | Invoca ` setProcesando ` con los argumentos indicados. |
| 57 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 58 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 60 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 61 | ` const resultado = await cambiarEstadoTransporte( ` | Invoca ` cambiarEstadoTransporte ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 62 | ` transporte.id, ` | Incluye ` transporte.id ` en la lista de elementos, argumentos o campos actual. |
| 63 | ` nuevoEstado ` | Completa la declaración o expresión en ` cambiarEstado ` con el fragmento indicado. |
| 64 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 67 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 68 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` const actualizados = await listarTransportes(); ` | Invoca ` listarTransportes ` con los argumentos indicados y guarda el resultado en ` actualizados `. |
| 73 | ` setTransportes(actualizados); ` | Invoca ` setTransportes ` con los argumentos indicados. |
| 74 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 76 | ` // Notificar al panel de estadísticas ` | Comentario que describe ` Notificar al panel de estadísticas `. |
| 77 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 78 | ` new Event("bovimec:transportes-actualizados") ` | Invoca ` Event ` con los argumentos indicados. |
| 79 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 81 | ` setProcesando(null); ` | Invoca ` setProcesando ` con los argumentos indicados. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` function colorEstado(estado: string) { ` | Declara una función con el nombre ` colorEstado `. |
| 86 | ` switch (estado) { ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 87 | ` case "PROGRAMADO": ` | Selecciona la rama que corresponde a ` "PROGRAMADO" `. |
| 88 | ` return "bg-blue-100 text-blue-700"; ` | Devuelve ` "bg-blue-100 text-blue-700" ` al llamador. |
| 89 | ` case "EN_RUTA": ` | Selecciona la rama que corresponde a ` "EN_RUTA" `. |
| 90 | ` return "bg-amber-100 text-amber-700"; ` | Devuelve ` "bg-amber-100 text-amber-700" ` al llamador. |
| 91 | ` case "FINALIZADO": ` | Selecciona la rama que corresponde a ` "FINALIZADO" `. |
| 92 | ` return "bg-green-100 text-green-700"; ` | Devuelve ` "bg-green-100 text-green-700" ` al llamador. |
| 93 | ` case "CANCELADO": ` | Selecciona la rama que corresponde a ` "CANCELADO" `. |
| 94 | ` return "bg-red-100 text-red-700"; ` | Devuelve ` "bg-red-100 text-red-700" ` al llamador. |
| 95 | ` default: ` | Especifica el valor o tipo de ` default ` con el contenido que sigue. |
| 96 | ` return "bg-gray-100 text-gray-700"; ` | Devuelve ` "bg-gray-100 text-gray-700" ` al llamador. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 101 | ` <section className="rounded-2xl border bg-white p-6 shadow-sm"> ` | Abre el elemento ` section `. |
| 102 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 103 | ` Control de estados de transporte ` | Aporta texto o contenido al elemento abierto. |
| 104 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 106 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 107 | ` Inicia, finaliza o cancela los viajes registrados. ` | Aporta texto o contenido al elemento abierto. |
| 108 | ` </p> ` | Cierra el elemento ` p `. |
| 110 | ` {mensaje && ( ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 111 | ` <p className="mt-4 rounded-lg bg-green-50 p-3 text-green-700"> ` | Añade un párrafo. |
| 112 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 113 | ` </p> ` | Cierra el elemento ` p `. |
| 114 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` {error && ( ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 117 | ` <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-red-700"> ` | Añade un párrafo. |
| 118 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 119 | ` </p> ` | Cierra el elemento ` p `. |
| 120 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` {cargando ? ( ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 123 | ` <p className="mt-5">Cargando transportes...</p> ` | Añade un párrafo. |
| 124 | ` ) : transportes.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 125 | ` <p className="mt-5 text-slate-500"> ` | Añade un párrafo. |
| 126 | ` No existen transportes registrados. ` | Aporta texto o contenido al elemento abierto. |
| 127 | ` </p> ` | Cierra el elemento ` p `. |
| 128 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` <div className="mt-5 overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 130 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 131 | ` <thead className="bg-slate-100"> ` | Agrupa las filas de encabezado. |
| 132 | ` <tr> ` | Define una fila de la tabla. |
| 133 | ` <th className="p-3">ID</th> ` | Define una celda de encabezado. |
| 134 | ` <th className="p-3">Ruta</th> ` | Define una celda de encabezado. |
| 135 | ` <th className="p-3">Conductor</th> ` | Define una celda de encabezado. |
| 136 | ` <th className="p-3">Estado</th> ` | Define una celda de encabezado. |
| 137 | ` <th className="p-3">Acciones</th> ` | Define una celda de encabezado. |
| 138 | ` </tr> ` | Cierra el elemento ` tr `. |
| 139 | ` </thead> ` | Cierra el elemento ` thead `. |
| 141 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 142 | ` {transportes.map((transporte) => ( ` | Transforma cada elemento mediante la función indicada. |
| 143 | ` <tr key={transporte.id}> ` | Define una fila de la tabla. |
| 144 | ` <td className="p-3">{transporte.id}</td> ` | Define una celda de datos. |
| 146 | ` <td className="p-3"> ` | Define una celda de datos. |
| 147 | ` {transporte.ruta.origen} ` | Aporta texto o contenido al elemento abierto. |
| 148 | ` {" → "} ` | Aporta texto o contenido al elemento abierto. |
| 149 | ` {transporte.ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 150 | ` </td> ` | Cierra el elemento ` td `. |
| 152 | ` <td className="p-3">{transporte.conductor}</td> ` | Define una celda de datos. |
| 154 | ` <td className="p-3"> ` | Define una celda de datos. |
| 155 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 156 | `` className={`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado( `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado( ``. |
| 157 | ` transporte.estado ` | Aporta texto o contenido al elemento abierto. |
| 158 | `` )}`} `` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` {transporte.estado.replace("_", " ")} ` | Invoca ` transporte.estado.replace ` con los argumentos indicados. |
| 161 | ` </span> ` | Cierra el elemento ` span `. |
| 162 | ` </td> ` | Cierra el elemento ` td `. |
| 164 | ` <td className="p-3"> ` | Define una celda de datos. |
| 165 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 166 | ` {transporte.estado === "PROGRAMADO" && ( ` | Aporta texto o contenido al elemento abierto. |
| 167 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 169 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 170 | ` disabled={procesando !== null} ` | Determina si el control está deshabilitado mediante ` {procesando !== null} `. |
| 171 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 172 | ` void cambiarEstado( ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 173 | ` transporte, ` | Aporta texto o contenido al elemento abierto. |
| 174 | ` "EN_RUTA" ` | Aporta texto o contenido al elemento abierto. |
| 175 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` className="rounded-lg bg-blue-600 px-3 py-2 text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg bg-blue-600 px-3 py-2 text-white disabled:opacity-50" `. |
| 178 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` Iniciar viaje ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 180 | ` </button> ` | Cierra el elemento ` button `. |
| 182 | ` <button ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 183 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 184 | ` disabled={procesando !== null} ` | Determina si el control está deshabilitado mediante ` {procesando !== null} `. |
| 185 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 186 | ` void cambiarEstado( ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 187 | ` transporte, ` | Incluye ` transporte ` en la lista de elementos, argumentos o campos actual. |
| 188 | ` "CANCELADO" ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 189 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` className="rounded-lg bg-red-600 px-3 py-2 text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg bg-red-600 px-3 py-2 text-white disabled:opacity-50" `. |
| 192 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` Cancelar ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 194 | ` </button> ` | Cierra el elemento ` button `. |
| 195 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` {transporte.estado === "EN_RUTA" && ( ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 199 | ` <button ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 200 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 201 | ` disabled={procesando !== null} ` | Determina si el control está deshabilitado mediante ` {procesando !== null} `. |
| 202 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 203 | ` void cambiarEstado( ` | Invoca ` cambiarEstado ` con los argumentos indicados. |
| 204 | ` transporte, ` | Incluye ` transporte ` en la lista de elementos, argumentos o campos actual. |
| 205 | ` "FINALIZADO" ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 206 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` className="rounded-lg bg-green-600 px-3 py-2 text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg bg-green-600 px-3 py-2 text-white disabled:opacity-50" `. |
| 209 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 210 | ` Finalizar viaje ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 211 | ` </button> ` | Cierra el elemento ` button `. |
| 212 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 214 | ` {["FINALIZADO", "CANCELADO"].includes( ` | Invoca ` .includes ` con los argumentos indicados. |
| 215 | ` transporte.estado ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 216 | ` ) && ( ` | Completa la declaración o expresión en ` colorEstado ` con el fragmento indicado. |
| 217 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 218 | ` Sin acciones disponibles ` | Aporta texto o contenido al elemento abierto. |
| 219 | ` </span> ` | Cierra el elemento ` span `. |
| 220 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` </div> ` | Cierra el elemento ` div `. |
| 222 | ` </td> ` | Cierra el elemento ` td `. |
| 223 | ` </tr> ` | Cierra el elemento ` tr `. |
| 224 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 226 | ` </table> ` | Cierra el elemento ` table `. |
| 227 | ` </div> ` | Cierra el elemento ` div `. |
| 228 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` </section> ` | Cierra el elemento ` section `. |
| 230 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
