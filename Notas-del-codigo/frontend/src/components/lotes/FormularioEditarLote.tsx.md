# frontend/src/components/lotes/FormularioEditarLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/FormularioEditarLote.tsx)

256 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Save, ` | Incluye ` Save ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 11 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 12 | ` actualizarLote, ` | Incluye ` actualizarLote ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 14 | ` type EditarLoteDatos, ` | Declara un tipo con el nombre ` EditarLoteDatos `. |
| 15 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` EditarLoteDatos ` con el fragmento indicado. |
| 16 | ` import { CamposSexoInicialLote, leerSexoInicial } from "./SexoInicialLote"; ` | Importa los símbolos indicados desde ` ./SexoInicialLote `. |
| 18 | ` interface FormularioEditarLoteProps { ` | Declara una interfaz con el nombre ` FormularioEditarLoteProps `. |
| 19 | ` lote: LoteAdministrativo; ` | Especifica el valor o tipo de ` lote ` mediante ` LoteAdministrativo `. |
| 20 | ` onCerrar: () => void; ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 21 | ` onGuardado: () => void; ` | Especifica el valor o tipo de ` onGuardado ` mediante ` () => void `. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` export default function FormularioEditarLote({ ` | Declara una función con el nombre ` FormularioEditarLote `. |
| 25 | ` lote, ` | Incluye ` lote ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` onGuardado, ` | Incluye ` onGuardado ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` }: FormularioEditarLoteProps) { ` | Completa la declaración o expresión en ` FormularioEditarLote ` con el fragmento indicado. |
| 29 | ` const [datos, setDatos] = useState<EditarLoteDatos>({ ` | Declara ` [datos, setDatos] ` y le asigna ` useState<EditarLoteDatos>({ `. |
| 30 | ` loteId: Number(lote.id), ` | Especifica el valor o tipo de ` loteId ` mediante ` Number(lote.id) `. |
| 31 | ` nombre: lote.nombre, ` | Especifica el valor o tipo de ` nombre ` mediante ` lote.nombre `. |
| 32 | ` descripcion: lote.descripcion, ` | Especifica el valor o tipo de ` descripcion ` mediante ` lote.descripcion `. |
| 33 | ` estado: ` | Especifica el valor o tipo de ` estado ` con el contenido que sigue. |
| 34 | ` lote.estado === "INACTIVO" ? "INACTIVO" : "ACTIVO", ` | Incluye ` lote.estado === "INACTIVO" ? "INACTIVO" : "ACTIVO" ` en la lista de elementos, argumentos o campos actual. |
| 35 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 38 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 39 | ` const [sexo, setSexo] = useState({ ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [sexo, setSexo] `. |
| 40 | ` machos: lote.machosIniciales ? String(lote.machosIniciales) : "", ` | Especifica el valor o tipo de ` machos ` mediante ` lote.machosIniciales ? String(lote.machosIniciales) : "" `. |
| 41 | ` hembras: lote.hembrasIniciales ? String(lote.hembrasIniciales) : "", ` | Especifica el valor o tipo de ` hembras ` mediante ` lote.hembrasIniciales ? String(lote.hembrasIniciales) : "" `. |
| 42 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` function actualizarCampo( ` | Declara una función con el nombre ` actualizarCampo `. |
| 45 | ` campo: "nombre" \| "descripcion" \| "estado", ` | Especifica el valor o tipo de ` campo ` mediante ` "nombre" \| "descripcion" \| "estado" `. |
| 46 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 47 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` setDatos((actual) => ({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 49 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 50 | ` [campo]: valor, ` | Incluye ` [campo]: valor ` en la lista de elementos, argumentos o campos actual. |
| 51 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 57 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 59 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 61 | ` if (!datos.nombre.trim()) { ` | Decide si ejecuta la rama según ` (!datos.nombre.trim()) `. |
| 62 | ` setError("El nombre del lote es obligatorio."); ` | Invoca ` setError ` con los argumentos indicados. |
| 63 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 64 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` const composicion = leerSexoInicial(sexo, lote.cantidadInicial); ` | Invoca ` leerSexoInicial ` con los argumentos indicados y guarda el resultado en ` composicion `. |
| 67 | ` if (!composicion) { ` | Decide si ejecuta la rama según ` (!composicion) `. |
| 68 | ` setError("Ingresá cantidades enteras de machos y hembras que no superen el total del lote."); ` | Invoca ` setError ` con los argumentos indicados. |
| 69 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 70 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 73 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 75 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 76 | ` const resultado = await actualizarLote({ ` | Invoca ` actualizarLote ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 77 | ` ...datos, ` | Continúa la expresión con ` ...datos, `. |
| 78 | ` ...composicion, ` | Continúa la expresión con ` ...composicion, `. |
| 79 | ` nombre: datos.nombre.trim(), ` | Especifica el valor o tipo de ` nombre ` mediante ` datos.nombre.trim() `. |
| 80 | ` descripcion: datos.descripcion.trim(), ` | Especifica el valor o tipo de ` descripcion ` mediante ` datos.descripcion.trim() `. |
| 81 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 84 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 85 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 86 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` onGuardado(); ` | Invoca ` onGuardado ` con los argumentos indicados. |
| 89 | ` } catch (errorDesconocido) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 90 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 91 | ` errorDesconocido instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 92 | ` ? errorDesconocido.message ` | Continúa la expresión con ` ? errorDesconocido.message `. |
| 93 | ` : "No se pudo actualizar el lote." ` | Continúa la expresión con ` : "No se pudo actualizar el lote." `. |
| 94 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 96 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` const tieneAnimales = lote.totalAnimales > 0; ` | Declara ` tieneAnimales ` y le asigna ` lote.totalAnimales > 0 `. |
| 102 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 103 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 104 | ` className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" ` | Aplica clases de estilo mediante ` "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" `. |
| 105 | ` onMouseDown={(evento) => { ` | Asigna o pasa ` {(evento) => { ` al nombre ` onMouseDown `. |
| 106 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 107 | ` evento.target === evento.currentTarget && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 108 | ` !guardando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 109 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` onCerrar(); ` | Invoca ` onCerrar ` con los argumentos indicados. |
| 111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 115 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 116 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 117 | ` aria-labelledby="titulo-editar-lote" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-editar-lote" `. |
| 118 | ` className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl" ` | Aplica clases de estilo mediante ` "w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl" `. |
| 119 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` <div className="flex items-center justify-between border-b border-slate-100 p-6"> ` | Agrupa elementos en un contenedor. |
| 121 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 122 | ` <div className="rounded-xl bg-blue-50 p-3 text-blue-700"> ` | Agrupa elementos en un contenedor. |
| 123 | ` <Pencil size={23} /> ` | Renderiza el componente ` Pencil `. |
| 124 | ` </div> ` | Cierra el elemento ` div `. |
| 126 | ` <div> ` | Agrupa elementos en un contenedor. |
| 127 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 128 | ` id="titulo-editar-lote" ` | Configura el atributo ` id ` mediante ` "titulo-editar-lote" `. |
| 129 | ` className="text-xl font-bold text-slate-900" ` | Aplica clases de estilo mediante ` "text-xl font-bold text-slate-900" `. |
| 130 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` Editar lote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 132 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 134 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 135 | ` Modifica los datos del lote {lote.codigo}. ` | Aporta texto o contenido al elemento abierto. |
| 136 | ` </p> ` | Cierra el elemento ` p `. |
| 137 | ` </div> ` | Cierra el elemento ` div `. |
| 138 | ` </div> ` | Cierra el elemento ` div `. |
| 140 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 141 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 142 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 143 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 144 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 145 | ` className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" `. |
| 146 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` <X size={21} /> ` | Renderiza el componente ` X `. |
| 148 | ` </button> ` | Cierra el elemento ` button `. |
| 149 | ` </div> ` | Cierra el elemento ` div `. |
| 151 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 152 | ` onSubmit={guardar} ` | Define la acción al enviar el formulario mediante ` {guardar} `. |
| 153 | ` className="max-h-[75vh] space-y-5 overflow-y-auto p-6" ` | Aplica clases de estilo mediante ` "max-h-[75vh] space-y-5 overflow-y-auto p-6" `. |
| 154 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` <div> ` | Agrupa elementos en un contenedor. |
| 156 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 157 | ` htmlFor="editar-lote-codigo" ` | Configura el atributo ` htmlFor ` mediante ` "editar-lote-codigo" `. |
| 158 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 159 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` Código del lote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 161 | ` </label> ` | Cierra el elemento ` label `. |
| 163 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 164 | ` id="editar-lote-codigo" ` | Asigna o pasa ` "editar-lote-codigo" ` al nombre ` id `. |
| 165 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 166 | ` value={lote.codigo} ` | Establece el valor mostrado o seleccionado mediante ` {lote.codigo} `. |
| 167 | ` disabled ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 168 | ` className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500" `. |
| 169 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 172 | ` El código identificador no puede modificarse. ` | Aporta texto o contenido al elemento abierto. |
| 173 | ` </p> ` | Cierra el elemento ` p `. |
| 174 | ` </div> ` | Cierra el elemento ` div `. |
| 176 | ` <div> ` | Agrupa elementos en un contenedor. |
| 177 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 178 | ` htmlFor="editar-lote-nombre" ` | Configura el atributo ` htmlFor ` mediante ` "editar-lote-nombre" `. |
| 179 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 180 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` Nombre del lote * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 182 | ` </label> ` | Cierra el elemento ` label `. |
| 184 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 185 | ` id="editar-lote-nombre" ` | Asigna o pasa ` "editar-lote-nombre" ` al nombre ` id `. |
| 186 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 187 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 188 | ` value={datos.nombre} ` | Establece el valor mostrado o seleccionado mediante ` {datos.nombre} `. |
| 189 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 190 | ` actualizarCampo("nombre", evento.target.value) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 191 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500" `. |
| 193 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` </div> ` | Cierra el elemento ` div `. |
| 196 | ` <div> ` | Agrupa elementos en un contenedor. |
| 197 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 198 | ` htmlFor="editar-lote-descripcion" ` | Configura el atributo ` htmlFor ` mediante ` "editar-lote-descripcion" `. |
| 199 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 200 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` Descripción ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 202 | ` </label> ` | Cierra el elemento ` label `. |
| 204 | ` <textarea ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 205 | ` id="editar-lote-descripcion" ` | Asigna o pasa ` "editar-lote-descripcion" ` al nombre ` id `. |
| 206 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 207 | ` value={datos.descripcion} ` | Establece el valor mostrado o seleccionado mediante ` {datos.descripcion} `. |
| 208 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 209 | ` actualizarCampo("descripcion", evento.target.value) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 210 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500" ` | Aplica clases de estilo mediante ` "w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500" `. |
| 212 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` </div> ` | Cierra el elemento ` div `. |
| 215 | ` <div> ` | Agrupa elementos en un contenedor. |
| 216 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 217 | ` htmlFor="editar-lote-estado" ` | Configura el atributo ` htmlFor ` mediante ` "editar-lote-estado" `. |
| 218 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 219 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` Estado del lote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 221 | ` </label> ` | Cierra el elemento ` label `. |
| 223 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 224 | ` id="editar-lote-estado" ` | Asigna o pasa ` "editar-lote-estado" ` al nombre ` id `. |
| 225 | ` value={datos.estado} ` | Establece el valor mostrado o seleccionado mediante ` {datos.estado} `. |
| 226 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 227 | ` actualizarCampo("estado", evento.target.value) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500" `. |
| 230 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` <option value="ACTIVO">Activo</option> ` | Define una opción seleccionable. |
| 232 | ` <option value="INACTIVO" disabled={tieneAnimales}> ` | Define una opción seleccionable. |
| 233 | ` Inactivo ` | Aporta texto o contenido al elemento abierto. |
| 234 | ` </option> ` | Cierra el elemento ` option `. |
| 235 | ` </select> ` | Cierra el elemento ` select `. |
| 236 | ` </div> ` | Cierra el elemento ` div `. |
| 238 | ` <CamposSexoInicialLote ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 239 | ` campos={sexo} ` | Asigna o pasa ` {sexo} ` al nombre ` campos `. |
| 240 | ` onChange={setSexo} ` | Define la acción al cambiar el valor mediante ` {setSexo} `. |
| 241 | ` cantidadInicial={lote.cantidadInicial} ` | Asigna o pasa ` {lote.cantidadInicial} ` al nombre ` cantidadInicial `. |
| 242 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 243 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` {tieneAnimales && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 246 | ` <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"> ` | Agrupa elementos en un contenedor. |
| 247 | ` Este lote tiene {lote.totalAnimales} animal(es) ` | Invoca ` animal ` con los argumentos indicados. |
| 248 | ` asignado(s). Para desactivarlo, primero debes ` | Invoca ` asignado ` con los argumentos indicados. |
| 249 | ` trasladar o retirar los animales. ` | Aporta texto o contenido al elemento abierto. |
| 250 | ` </div> ` | Cierra el elemento ` div `. |
| 251 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 254 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 255 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 256 | ` className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 257 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` <AlertCircle size={19} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 259 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 260 | ` </div> ` | Cierra el elemento ` div `. |
| 261 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` <div className="flex justify-end gap-3 border-t border-slate-100 pt-5"> ` | Agrupa elementos en un contenedor. |
| 264 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 265 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 266 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 267 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 268 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50" `. |
| 269 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 271 | ` </button> ` | Cierra el elemento ` button `. |
| 273 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 274 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 275 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 276 | ` className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-6… `. |
| 277 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 279 | ` <Loader2 size={18} className="animate-spin" /> ` | Renderiza el componente ` Loader2 `. |
| 280 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` <Save size={18} /> ` | Renderiza el componente ` Save `. |
| 282 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` {guardando ? "Guardando..." : "Guardar cambios"} ` | Aporta texto o contenido al elemento abierto. |
| 285 | ` </button> ` | Cierra el elemento ` button `. |
| 286 | ` </div> ` | Cierra el elemento ` div `. |
| 287 | ` </form> ` | Cierra el elemento ` form `. |
| 288 | ` </div> ` | Cierra el elemento ` div `. |
| 289 | ` </div> ` | Cierra el elemento ` div `. |
| 290 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` } ` | Abre o cierra los delimitadores de la estructura. |
