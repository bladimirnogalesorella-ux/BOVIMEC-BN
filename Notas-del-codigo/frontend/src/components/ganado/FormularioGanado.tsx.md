# frontend/src/components/ganado/FormularioGanado.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/ganado/FormularioGanado.tsx)

410 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState, type FormEvent } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Save, ` | Incluye ` Save ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` } from 'lucide-react' ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 12 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 13 | ` crearGanado, ` | Incluye ` crearGanado ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` obtenerOpcionesRegistroGanado, ` | Incluye ` obtenerOpcionesRegistroGanado ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` type OpcionesRegistroGanado, ` | Declara un tipo con el nombre ` OpcionesRegistroGanado `. |
| 16 | ` type RegistroGanadoInput, ` | Declara un tipo con el nombre ` RegistroGanadoInput `. |
| 17 | ` } from '../../services/ganadoService' ` | Completa la declaración o expresión en ` RegistroGanadoInput ` con el fragmento indicado. |
| 19 | ` interface FormularioGanadoProps { ` | Declara una interfaz con el nombre ` FormularioGanadoProps `. |
| 20 | ` onCerrar: () => void ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 21 | ` onRegistrado: () => void ` | Especifica el valor o tipo de ` onRegistrado ` mediante ` () => void `. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` interface CamposFormulario { ` | Declara una interfaz con el nombre ` CamposFormulario `. |
| 25 | ` codigo: string ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 26 | ` nombreIdentificador: string ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 27 | ` razaId: string ` | Especifica el valor o tipo de ` razaId ` mediante ` string `. |
| 28 | ` sexo: 'MACHO' \| 'HEMBRA' ` | Especifica el valor o tipo de ` sexo ` mediante ` 'MACHO' \| 'HEMBRA' `. |
| 29 | ` precio: string ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 30 | ` fechaNacimiento: string ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` string `. |
| 31 | ` loteId: string ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 32 | ` publicado: boolean ` | Especifica el valor o tipo de ` publicado ` mediante ` boolean `. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` const valoresIniciales: CamposFormulario = { ` | Declara ` valoresIniciales ` y le asigna ` { `. |
| 36 | ` codigo: '', ` | Especifica el valor o tipo de ` codigo ` mediante ` '' `. |
| 37 | ` nombreIdentificador: '', ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` '' `. |
| 38 | ` razaId: '', ` | Especifica el valor o tipo de ` razaId ` mediante ` '' `. |
| 39 | ` sexo: 'MACHO', ` | Especifica el valor o tipo de ` sexo ` mediante ` 'MACHO' `. |
| 40 | ` precio: '', ` | Especifica el valor o tipo de ` precio ` mediante ` '' `. |
| 41 | ` fechaNacimiento: '', ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` '' `. |
| 42 | ` loteId: '', ` | Especifica el valor o tipo de ` loteId ` mediante ` '' `. |
| 43 | ` publicado: false, ` | Especifica el valor o tipo de ` publicado ` mediante ` false `. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` export default function FormularioGanado({ ` | Declara una función con el nombre ` FormularioGanado `. |
| 47 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 48 | ` onRegistrado, ` | Incluye ` onRegistrado ` en la lista de elementos, argumentos o campos actual. |
| 49 | ` }: FormularioGanadoProps) { ` | Completa la declaración o expresión en ` FormularioGanado ` con el fragmento indicado. |
| 50 | ` const [campos, setCampos] = useState<CamposFormulario>( ` | Declara ` [campos, setCampos] ` y le asigna ` useState<CamposFormulario>( `. |
| 51 | ` valoresIniciales, ` | Incluye ` valoresIniciales ` en la lista de elementos, argumentos o campos actual. |
| 52 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` const [opciones, setOpciones] = ` | Declara ` [opciones, setOpciones] ` con el tipo o valor que sigue. |
| 55 | ` useState<OpcionesRegistroGanado>({ ` | Completa la declaración o expresión en ` FormularioGanado ` con el fragmento indicado. |
| 56 | ` razas: [], ` | Especifica el valor o tipo de ` razas ` mediante ` [] `. |
| 57 | ` lotes: [], ` | Especifica el valor o tipo de ` lotes ` mediante ` [] `. |
| 58 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` const [cargandoOpciones, setCargandoOpciones] = useState(true) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargandoOpciones, setCargandoOpciones] `. |
| 61 | ` const [guardando, setGuardando] = useState(false) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 62 | ` const [error, setError] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 63 | ` const [exito, setExito] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [exito, setExito] `. |
| 65 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 66 | ` const controlador = new AbortController() ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 68 | ` async function cargarOpciones() { ` | Declara una función con el nombre ` cargarOpciones `. |
| 69 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 70 | ` const datos = await obtenerOpcionesRegistroGanado( ` | Invoca ` obtenerOpcionesRegistroGanado ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 71 | ` controlador.signal, ` | Incluye ` controlador.signal ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 74 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 75 | ` setOpciones(datos) ` | Invoca ` setOpciones ` con los argumentos indicados. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 78 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 79 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 80 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarOpciones ` con el fragmento indicado. |
| 81 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 82 | ` : 'No se pudieron cargar las razas y lotes.', ` | Continúa la expresión con ` : 'No se pudieron cargar las razas y lotes.', `. |
| 83 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 86 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 87 | ` setCargandoOpciones(false) ` | Invoca ` setCargandoOpciones ` con los argumentos indicados. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 92 | ` void cargarOpciones() ` | Invoca ` cargarOpciones ` con los argumentos indicados. |
| 94 | ` return () => controlador.abort() ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 95 | ` }, []) ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` function actualizarCampo<K extends keyof CamposFormulario>( ` | Declara una función con el nombre ` actualizarCampo `. |
| 98 | ` campo: K, ` | Especifica el valor o tipo de ` campo ` mediante ` K `. |
| 99 | ` valor: CamposFormulario[K], ` | Especifica el valor o tipo de ` valor ` mediante ` CamposFormulario[K] `. |
| 100 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` setCampos((actual) => ({ ` | Invoca ` setCampos ` con los argumentos indicados. |
| 102 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 103 | ` [campo]: valor, ` | Incluye ` [campo]: valor ` en la lista de elementos, argumentos o campos actual. |
| 104 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 108 | ` evento.preventDefault() ` | Cancela la acción predeterminada del evento. |
| 110 | ` if (guardando \|\| cargandoOpciones) return ` | Decide si ejecuta la rama según ` (guardando \|\| cargandoOpciones) return `. |
| 112 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 113 | ` setExito('') ` | Invoca ` setExito ` con los argumentos indicados. |
| 115 | ` const codigo = campos.codigo.trim() ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` codigo `. |
| 116 | ` const nombre = campos.nombreIdentificador.trim() ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` nombre `. |
| 117 | ` const precio = Number(campos.precio) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` precio `. |
| 119 | ` if (!codigo \|\| !nombre) { ` | Decide si ejecuta la rama según ` (!codigo \|\| !nombre) `. |
| 120 | ` setError('El código y el nombre son obligatorios.') ` | Invoca ` setError ` con los argumentos indicados. |
| 121 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 122 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` const razaId = Number(campos.razaId) ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` razaId `. |
| 126 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 127 | ` !Number.isInteger(razaId) \|\| ` | Invoca ` Number.isInteger ` con los argumentos indicados. |
| 128 | ` !opciones.razas.some((raza) => Number(raza.id) === razaId) ` | Invoca ` opciones.razas.some ` con los argumentos indicados. |
| 129 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` setError('Selecciona una raza válida.') ` | Invoca ` setError ` con los argumentos indicados. |
| 131 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 135 | ` campos.precio.trim() === '' \|\| ` | Quita los espacios al inicio y al final del texto. |
| 136 | ` !Number.isFinite(precio) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 137 | ` precio < 0 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 138 | ` !/^\d+(\.\d{1,2})?$/.test(campos.precio.trim()) ` | Invoca ` .test ` con los argumentos indicados. |
| 139 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` setError('Ingresa un precio válido con máximo dos decimales.') ` | Invoca ` setError ` con los argumentos indicados. |
| 141 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` const loteId = campos.loteId ` | Declara ` loteId ` y le asigna ` campos.loteId `. |
| 145 | ` ? Number(campos.loteId) ` | Invoca ` Number ` con los argumentos indicados. |
| 146 | ` : null ` | Continúa la expresión con ` : null `. |
| 148 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 149 | ` loteId !== null && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 150 | ` !opciones.lotes.some((lote) => Number(lote.id) === loteId) ` | Invoca ` opciones.lotes.some ` con los argumentos indicados. |
| 151 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` setError('Selecciona un lote válido.') ` | Invoca ` setError ` con los argumentos indicados. |
| 153 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 154 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` const hoy = new Date() ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 157 | ` const fechaMaxima = [ ` | Declara ` fechaMaxima ` y le asigna ` [ `. |
| 158 | ` hoy.getFullYear(), ` | Invoca ` hoy.getFullYear ` con los argumentos indicados. |
| 159 | ` String(hoy.getMonth() + 1).padStart(2, '0'), ` | Invoca ` String ` con los argumentos indicados. |
| 160 | ` String(hoy.getDate()).padStart(2, '0'), ` | Invoca ` String ` con los argumentos indicados. |
| 161 | ` ].join('-') ` | Invoca ` .join ` con los argumentos indicados. |
| 163 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 164 | ` campos.fechaNacimiento && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 165 | ` campos.fechaNacimiento > fechaMaxima ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 166 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` setError('La fecha de nacimiento no puede ser futura.') ` | Invoca ` setError ` con los argumentos indicados. |
| 168 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` const datos: RegistroGanadoInput = { ` | Declara ` datos ` y le asigna ` { `. |
| 172 | ` codigo, ` | Incluye ` codigo ` en la lista de elementos, argumentos o campos actual. |
| 173 | ` nombreIdentificador: nombre, ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` nombre `. |
| 174 | ` razaId, ` | Incluye ` razaId ` en la lista de elementos, argumentos o campos actual. |
| 175 | ` sexo: campos.sexo, ` | Especifica el valor o tipo de ` sexo ` mediante ` campos.sexo `. |
| 176 | ` precio: campos.precio.trim(), ` | Especifica el valor o tipo de ` precio ` mediante ` campos.precio.trim() `. |
| 177 | ` fechaNacimiento: campos.fechaNacimiento \|\| null, ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` campos.fechaNacimiento \|\| null `. |
| 178 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 179 | ` publicado: campos.publicado, ` | Especifica el valor o tipo de ` publicado ` mediante ` campos.publicado `. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` setGuardando(true) ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 184 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 185 | ` const resultado = await crearGanado(datos) ` | Invoca ` crearGanado ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 187 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 188 | ` setError(resultado.mensaje) ` | Invoca ` setError ` con los argumentos indicados. |
| 189 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 190 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` setExito(resultado.mensaje) ` | Invoca ` setExito ` con los argumentos indicados. |
| 194 | ` // Actualizar el listado de ganado. ` | Comentario que describe ` Actualizar el listado de ganado. `. |
| 195 | ` onRegistrado() ` | Invoca ` onRegistrado ` con los argumentos indicados. |
| 196 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 197 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 198 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 199 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 200 | ` : 'Ocurrió un error al registrar el ganado.', ` | Continúa la expresión con ` : 'Ocurrió un error al registrar el ganado.', `. |
| 201 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 203 | ` setGuardando(false) ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 204 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 208 | ` <div className="rounded-2xl border border-slate-200 bg-white shadow-lg"> ` | Agrupa elementos en un contenedor. |
| 209 | ` <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-6"> ` | Agrupa elementos en un contenedor. |
| 210 | ` <div> ` | Agrupa elementos en un contenedor. |
| 211 | ` <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 212 | ` <Beef size={18} /> ` | Renderiza el componente ` Beef `. |
| 213 | ` Registro ganadero ` | Aporta texto o contenido al elemento abierto. |
| 214 | ` </div> ` | Cierra el elemento ` div `. |
| 216 | ` <h2 className="text-2xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 217 | ` Registrar nuevo animal ` | Aporta texto o contenido al elemento abierto. |
| 218 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 220 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 221 | ` Completa los datos para incorporar un animal a BoviMec. ` | Aporta texto o contenido al elemento abierto. |
| 222 | ` </p> ` | Cierra el elemento ` p `. |
| 223 | ` </div> ` | Cierra el elemento ` div `. |
| 225 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 226 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 227 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 228 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 229 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 230 | ` className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" `. |
| 231 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 233 | ` </button> ` | Cierra el elemento ` button `. |
| 234 | ` </div> ` | Cierra el elemento ` div `. |
| 236 | ` <form onSubmit={guardar} className="space-y-6 p-6"> ` | Agrupa los controles y el envío del formulario. |
| 237 | ` {error && ( ` | Aporta texto o contenido al elemento abierto. |
| 238 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 239 | ` role="alert" ` | Configura el atributo ` role ` mediante ` "alert" `. |
| 240 | ` className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 241 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` <AlertCircle size={20} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 243 | ` <p>{error}</p> ` | Añade un párrafo. |
| 244 | ` </div> ` | Cierra el elemento ` div `. |
| 245 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` {exito && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 248 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 249 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 250 | ` className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700" `. |
| 251 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` <CheckCircle2 size={20} className="shrink-0" /> ` | Renderiza el componente ` CheckCircle2 `. |
| 253 | ` <p>{exito}</p> ` | Añade un párrafo. |
| 254 | ` </div> ` | Cierra el elemento ` div `. |
| 255 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` <div className="grid gap-5 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 258 | ` <div> ` | Agrupa elementos en un contenedor. |
| 259 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 260 | ` htmlFor="ganado-codigo" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-codigo" `. |
| 261 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 262 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 263 | ` Código del animal * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 264 | ` </label> ` | Cierra el elemento ` label `. |
| 265 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 266 | ` id="ganado-codigo" ` | Asigna o pasa ` "ganado-codigo" ` al nombre ` id `. |
| 267 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 268 | ` value={campos.codigo} ` | Establece el valor mostrado o seleccionado mediante ` {campos.codigo} `. |
| 269 | ` onChange={(e) => actualizarCampo('codigo', e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => actualizarCampo('codigo', e.target.value)} `. |
| 270 | ` placeholder="Ej. BOV-002" ` | Asigna o pasa ` "Ej. BOV-002" ` al nombre ` placeholder `. |
| 271 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 272 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` </div> ` | Cierra el elemento ` div `. |
| 275 | ` <div> ` | Agrupa elementos en un contenedor. |
| 276 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 277 | ` htmlFor="ganado-nombre" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-nombre" `. |
| 278 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 279 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` Nombre identificador * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 281 | ` </label> ` | Cierra el elemento ` label `. |
| 282 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 283 | ` id="ganado-nombre" ` | Asigna o pasa ` "ganado-nombre" ` al nombre ` id `. |
| 284 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 285 | ` value={campos.nombreIdentificador} ` | Establece el valor mostrado o seleccionado mediante ` {campos.nombreIdentificador} `. |
| 286 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 287 | ` actualizarCampo('nombreIdentificador', e.target.value) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 288 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` placeholder="Ej. Toro Brahman" ` | Asigna o pasa ` "Ej. Toro Brahman" ` al nombre ` placeholder `. |
| 290 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 291 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` </div> ` | Cierra el elemento ` div `. |
| 294 | ` <div> ` | Agrupa elementos en un contenedor. |
| 295 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 296 | ` htmlFor="ganado-raza" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-raza" `. |
| 297 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 298 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` Raza * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 300 | ` </label> ` | Cierra el elemento ` label `. |
| 301 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 302 | ` id="ganado-raza" ` | Asigna o pasa ` "ganado-raza" ` al nombre ` id `. |
| 303 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 304 | ` disabled={cargandoOpciones \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargandoOpciones \|\| guardando} `. |
| 305 | ` value={campos.razaId} ` | Establece el valor mostrado o seleccionado mediante ` {campos.razaId} `. |
| 306 | ` onChange={(e) => actualizarCampo('razaId', e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => actualizarCampo('razaId', e.target.value)} `. |
| 307 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" `. |
| 308 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` <option value="">Selecciona una raza</option> ` | Define una opción seleccionable. |
| 311 | ` {opciones.razas.map((raza) => ( ` | Transforma cada elemento mediante la función indicada. |
| 312 | ` <option key={raza.id} value={raza.id}> ` | Define una opción seleccionable. |
| 313 | ` {raza.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 314 | ` </option> ` | Cierra el elemento ` option `. |
| 315 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` </select> ` | Cierra el elemento ` select `. |
| 317 | ` </div> ` | Cierra el elemento ` div `. |
| 319 | ` <div> ` | Agrupa elementos en un contenedor. |
| 320 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 321 | ` htmlFor="ganado-sexo" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-sexo" `. |
| 322 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 323 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` Sexo * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 325 | ` </label> ` | Cierra el elemento ` label `. |
| 326 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 327 | ` id="ganado-sexo" ` | Asigna o pasa ` "ganado-sexo" ` al nombre ` id `. |
| 328 | ` value={campos.sexo} ` | Establece el valor mostrado o seleccionado mediante ` {campos.sexo} `. |
| 329 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 330 | ` actualizarCampo( ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 331 | ` 'sexo', ` | Incluye ` 'sexo' ` en la lista de elementos, argumentos o campos actual. |
| 332 | ` e.target.value as 'MACHO' \| 'HEMBRA', ` | Incluye ` e.target.value as 'MACHO' \| 'HEMBRA' ` en la lista de elementos, argumentos o campos actual. |
| 333 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 336 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` <option value="MACHO">Macho</option> ` | Define una opción seleccionable. |
| 338 | ` <option value="HEMBRA">Hembra</option> ` | Define una opción seleccionable. |
| 339 | ` </select> ` | Cierra el elemento ` select `. |
| 340 | ` </div> ` | Cierra el elemento ` div `. |
| 342 | ` <div> ` | Agrupa elementos en un contenedor. |
| 343 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 344 | ` htmlFor="ganado-fecha" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-fecha" `. |
| 345 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 346 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 347 | ` Fecha de nacimiento ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 348 | ` </label> ` | Cierra el elemento ` label `. |
| 349 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 350 | ` id="ganado-fecha" ` | Asigna o pasa ` "ganado-fecha" ` al nombre ` id `. |
| 351 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 352 | ` value={campos.fechaNacimiento} ` | Establece el valor mostrado o seleccionado mediante ` {campos.fechaNacimiento} `. |
| 353 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 354 | ` actualizarCampo('fechaNacimiento', e.target.value) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 355 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 357 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` </div> ` | Cierra el elemento ` div `. |
| 360 | ` <div> ` | Agrupa elementos en un contenedor. |
| 361 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 362 | ` htmlFor="ganado-precio" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-precio" `. |
| 363 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 364 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` Precio de venta (Bs) * ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 366 | ` </label> ` | Cierra el elemento ` label `. |
| 367 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 368 | ` id="ganado-precio" ` | Asigna o pasa ` "ganado-precio" ` al nombre ` id `. |
| 369 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 370 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 371 | ` min="0" ` | Asigna o pasa ` "0" ` al nombre ` min `. |
| 372 | ` step="0.01" ` | Asigna o pasa ` "0.01" ` al nombre ` step `. |
| 373 | ` value={campos.precio} ` | Establece el valor mostrado o seleccionado mediante ` {campos.precio} `. |
| 374 | ` onChange={(e) => actualizarCampo('precio', e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => actualizarCampo('precio', e.target.value)} `. |
| 375 | ` placeholder="Ej. 6500.00" ` | Asigna o pasa ` "Ej. 6500.00" ` al nombre ` placeholder `. |
| 376 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600" `. |
| 377 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` </div> ` | Cierra el elemento ` div `. |
| 380 | ` <div className="md:col-span-2"> ` | Agrupa elementos en un contenedor. |
| 381 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 382 | ` htmlFor="ganado-lote" ` | Configura el atributo ` htmlFor ` mediante ` "ganado-lote" `. |
| 383 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 384 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` Lote de destino ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 386 | ` </label> ` | Cierra el elemento ` label `. |
| 387 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 388 | ` id="ganado-lote" ` | Asigna o pasa ` "ganado-lote" ` al nombre ` id `. |
| 389 | ` disabled={cargandoOpciones \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargandoOpciones \|\| guardando} `. |
| 390 | ` value={campos.loteId} ` | Establece el valor mostrado o seleccionado mediante ` {campos.loteId} `. |
| 391 | ` onChange={(e) => actualizarCampo('loteId', e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => actualizarCampo('loteId', e.target.value)} `. |
| 392 | ` className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50" `. |
| 393 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` <option value="">Sin lote</option> ` | Define una opción seleccionable. |
| 396 | ` {opciones.lotes.map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 397 | ` <option key={lote.id} value={lote.id}> ` | Define una opción seleccionable. |
| 398 | ` {lote.codigo} — {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 399 | ` </option> ` | Cierra el elemento ` option `. |
| 400 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 401 | ` </select> ` | Cierra el elemento ` select `. |
| 402 | ` </div> ` | Cierra el elemento ` div `. |
| 403 | ` </div> ` | Cierra el elemento ` div `. |
| 405 | ` <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"> ` | Etiqueta un campo. |
| 406 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 407 | ` type="checkbox" ` | Configura el atributo ` type ` mediante ` "checkbox" `. |
| 408 | ` checked={campos.publicado} ` | Configura el atributo ` checked ` mediante ` {campos.publicado} `. |
| 409 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 410 | ` actualizarCampo('publicado', e.target.checked) ` | Invoca ` actualizarCampo ` con los argumentos indicados. |
| 411 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 412 | ` className="mt-1 h-4 w-4 accent-emerald-700" ` | Aplica clases de estilo mediante ` "mt-1 h-4 w-4 accent-emerald-700" `. |
| 413 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 416 | ` <span className="block text-sm font-semibold text-slate-800"> ` | Agrupa contenido dentro de una línea. |
| 417 | ` Publicar en el catálogo ` | Aporta texto o contenido al elemento abierto. |
| 418 | ` </span> ` | Cierra el elemento ` span `. |
| 420 | ` <span className="mt-1 block text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 421 | ` Si activas esta opción, el animal estará visible ` | Aporta texto o contenido al elemento abierto. |
| 422 | ` en el catálogo público mientras permanezca disponible. ` | Aporta texto o contenido al elemento abierto. |
| 423 | ` </span> ` | Cierra el elemento ` span `. |
| 424 | ` </span> ` | Cierra el elemento ` span `. |
| 425 | ` </label> ` | Cierra el elemento ` label `. |
| 427 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 428 | ` * Campos obligatorios. El animal se registra inicialmente ` | Aporta texto o contenido al elemento abierto. |
| 429 | ` como disponible. Si seleccionas un lote, BoviMec registrará ` | Aporta texto o contenido al elemento abierto. |
| 430 | ` automáticamente su movimiento de ingreso. ` | Aporta texto o contenido al elemento abierto. |
| 431 | ` </p> ` | Cierra el elemento ` p `. |
| 433 | ` <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end"> ` | Agrupa elementos en un contenedor. |
| 434 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 435 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 436 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 437 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 438 | ` className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50" `. |
| 439 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 440 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 441 | ` </button> ` | Cierra el elemento ` button `. |
| 443 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 444 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 445 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 446 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 447 | ` cargandoOpciones \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 448 | ` opciones.razas.length === 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:cursor… ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disab… `. |
| 451 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 453 | ` <LoaderCircle className="animate-spin" size={19} /> ` | Renderiza el componente ` LoaderCircle `. |
| 454 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` <Save size={19} /> ` | Renderiza el componente ` Save `. |
| 456 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` {guardando ? 'Guardando...' : 'Registrar animal'} ` | Aporta texto o contenido al elemento abierto. |
| 458 | ` </button> ` | Cierra el elemento ` button `. |
| 459 | ` </div> ` | Cierra el elemento ` div `. |
| 460 | ` </form> ` | Cierra el elemento ` form `. |
| 461 | ` </div> ` | Cierra el elemento ` div `. |
| 462 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
