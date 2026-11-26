# frontend/src/pages/ganado/RegistroMasivoPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/ganado/RegistroMasivoPage.tsx)

410 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useRef, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import type { FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { Link, useParams } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` ArrowLeft, ` | Incluye ` ArrowLeft ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Save, ` | Incluye ` Save ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 14 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 15 | ` obtenerOpcionesRegistroGanado, ` | Incluye ` obtenerOpcionesRegistroGanado ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` type RazaAdministrativa, ` | Declara un tipo con el nombre ` RazaAdministrativa `. |
| 17 | ` type LoteActivo, ` | Declara un tipo con el nombre ` LoteActivo `. |
| 18 | ` } from "../../services/ganadoService"; ` | Completa la declaración o expresión en ` LoteActivo ` con el fragmento indicado. |
| 20 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 21 | ` registrarGanadoMasivo, ` | Incluye ` registrarGanadoMasivo ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` type AnimalMasivoInput, ` | Declara un tipo con el nombre ` AnimalMasivoInput `. |
| 23 | ` type ResultadoRegistroMasivo, ` | Declara un tipo con el nombre ` ResultadoRegistroMasivo `. |
| 24 | ` } from "../../services/registroMasivoService"; ` | Completa la declaración o expresión en ` ResultadoRegistroMasivo ` con el fragmento indicado. |
| 26 | ` interface FilaAnimal { ` | Declara una interfaz con el nombre ` FilaAnimal `. |
| 27 | ` id: number; ` | Especifica el valor o tipo de ` id ` mediante ` number `. |
| 28 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 29 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 30 | ` razaId: string; ` | Especifica el valor o tipo de ` razaId ` mediante ` string `. |
| 31 | ` sexo: "MACHO" \| "HEMBRA"; ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" \| "HEMBRA" `. |
| 32 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 33 | ` fechaNacimiento: string; ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` string `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` function nuevaFila(id: number): FilaAnimal { ` | Declara una función con el nombre ` nuevaFila `. |
| 37 | ` return { ` | Devuelve ` { ` al llamador. |
| 38 | ` id, ` | Incluye ` id ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` codigo: "", ` | Especifica el valor o tipo de ` codigo ` mediante ` "" `. |
| 40 | ` nombreIdentificador: "", ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` "" `. |
| 41 | ` razaId: "", ` | Especifica el valor o tipo de ` razaId ` mediante ` "" `. |
| 42 | ` sexo: "MACHO", ` | Especifica el valor o tipo de ` sexo ` mediante ` "MACHO" `. |
| 43 | ` precio: "0.00", ` | Especifica el valor o tipo de ` precio ` mediante ` "0.00" `. |
| 44 | ` fechaNacimiento: "", ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` "" `. |
| 45 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 49 | ` "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-600"; ` | Completa la declaración o expresión en ` nuevaFila ` con el fragmento indicado. |
| 51 | ` export default function RegistroMasivoPage() { ` | Declara una función con el nombre ` RegistroMasivoPage `. |
| 52 | ` const { loteId: parametroLote } = useParams(); ` | Invoca ` useParams ` con los argumentos indicados y guarda el resultado en ` { loteId `. |
| 53 | ` const loteId = Number(parametroLote); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` loteId `. |
| 54 | ` const siguienteId = useRef(2); ` | Invoca ` useRef ` con los argumentos indicados y guarda el resultado en ` siguienteId `. |
| 56 | ` const [lote, setLote] = useState<LoteActivo \| null>(null); ` | Declara ` [lote, setLote] ` y le asigna ` useState<LoteActivo \| null>(null) `. |
| 57 | ` const [razas, setRazas] = useState<RazaAdministrativa[]>([]); ` | Declara ` [razas, setRazas] ` y le asigna ` useState<RazaAdministrativa[]>([]) `. |
| 58 | ` const [filas, setFilas] = useState<FilaAnimal[]>([nuevaFila(1)]); ` | Invoca ` nuevaFila ` con los argumentos indicados y guarda el resultado en ` [filas, setFilas] `. |
| 60 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 61 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 62 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 63 | ` const [resultado, setResultado] = ` | Declara ` [resultado, setResultado] ` con el tipo o valor que sigue. |
| 64 | ` useState<ResultadoRegistroMasivo \| null>(null); ` | Completa la declaración o expresión en ` RegistroMasivoPage ` con el fragmento indicado. |
| 66 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 67 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 69 | ` async function cargarOpciones() { ` | Declara una función con el nombre ` cargarOpciones `. |
| 70 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 71 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 72 | ` setLote(null); ` | Invoca ` setLote ` con los argumentos indicados. |
| 74 | ` if (!Number.isSafeInteger(loteId) \|\| loteId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(loteId) \|\| loteId <= 0) `. |
| 75 | ` setError("El identificador del lote no es válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 76 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 77 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 78 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 81 | ` const opciones = await obtenerOpcionesRegistroGanado( ` | Invoca ` obtenerOpcionesRegistroGanado ` con los argumentos indicados y guarda el resultado en ` opciones `. |
| 82 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarOpciones ` con el fragmento indicado. |
| 83 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 87 | ` setRazas(opciones.razas); ` | Invoca ` setRazas ` con los argumentos indicados. |
| 89 | ` const encontrado = opciones.lotes.find( ` | Invoca ` opciones.lotes.find ` con los argumentos indicados y guarda el resultado en ` encontrado `. |
| 90 | ` (item) => Number(item.id) === loteId ` | Invoca ` Number ` con los argumentos indicados. |
| 91 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` if (!encontrado) { ` | Decide si ejecuta la rama según ` (!encontrado) `. |
| 94 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 95 | ` "El lote no existe o no está activo para registrar ganado." ` | Completa la declaración o expresión en ` cargarOpciones ` con el fragmento indicado. |
| 96 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 98 | ` setLote(encontrado); ` | Invoca ` setLote ` con los argumentos indicados. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 101 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 102 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 103 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarOpciones ` con el fragmento indicado. |
| 104 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 105 | ` : "No se pudieron cargar las opciones." ` | Continúa la expresión con ` : "No se pudieron cargar las opciones." `. |
| 106 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 109 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 110 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` void cargarOpciones(); ` | Invoca ` cargarOpciones ` con los argumentos indicados. |
| 117 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 118 | ` }, [loteId]); ` | Completa la declaración o expresión en ` cargarOpciones ` con el fragmento indicado. |
| 120 | ` function actualizarFila( ` | Declara una función con el nombre ` actualizarFila `. |
| 121 | ` id: number, ` | Especifica el valor o tipo de ` id ` mediante ` number `. |
| 122 | ` cambios: Partial<FilaAnimal> ` | Especifica el valor o tipo de ` cambios ` mediante ` Partial<FilaAnimal> `. |
| 123 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` setResultado(null); ` | Invoca ` setResultado ` con los argumentos indicados. |
| 125 | ` setFilas((anteriores) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 126 | ` anteriores.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 127 | ` fila.id === id ? { ...fila, ...cambios } : fila ` | Completa la declaración o expresión en ` actualizarFila ` con el fragmento indicado. |
| 128 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` function agregarFila() { ` | Declara una función con el nombre ` agregarFila `. |
| 133 | ` setResultado(null); ` | Invoca ` setResultado ` con los argumentos indicados. |
| 134 | ` setFilas((anteriores) => [ ` | Invoca ` setFilas ` con los argumentos indicados. |
| 135 | ` ...anteriores, ` | Continúa la expresión con ` ...anteriores, `. |
| 136 | ` nuevaFila(siguienteId.current++), ` | Invoca ` nuevaFila ` con los argumentos indicados. |
| 137 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` function quitarFila(id: number) { ` | Declara una función con el nombre ` quitarFila `. |
| 141 | ` if (filas.length === 1) return; ` | Decide si ejecuta la rama según ` (filas.length === 1) return; `. |
| 143 | ` setResultado(null); ` | Invoca ` setResultado ` con los argumentos indicados. |
| 144 | ` setFilas((anteriores) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 145 | ` anteriores.filter((fila) => fila.id !== id) ` | Filtra los resultados con los criterios indicados. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` function validarAnimales(): AnimalMasivoInput[] { ` | Declara una función con el nombre ` validarAnimales `. |
| 150 | ` const codigos = new Set<string>(); ` | Declara ` codigos ` y le asigna ` new Set<string>() `. |
| 152 | ` return filas.map((fila, indice) => { ` | Devuelve ` filas.map((fila, indice) => { ` al llamador. |
| 153 | ` const codigo = fila.codigo.trim().toUpperCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` codigo `. |
| 154 | ` const nombre = fila.nombreIdentificador.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` nombre `. |
| 155 | ` const razaId = Number(fila.razaId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` razaId `. |
| 156 | ` const precio = fila.precio.trim().replace(",", "."); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` precio `. |
| 158 | ` if (!codigo \|\| !nombre) { ` | Decide si ejecuta la rama según ` (!codigo \|\| !nombre) `. |
| 159 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 160 | `` `Animal ${indice + 1}: completa el código y el nombre.` `` | Completa la declaración o expresión en ` validarAnimales ` con el fragmento indicado. |
| 161 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` if (codigos.has(codigo)) { ` | Decide si ejecuta la rama según ` (codigos.has(codigo)) `. |
| 165 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 166 | `` `El código ${codigo} está repetido en el formulario.` `` | Completa la declaración o expresión en ` validarAnimales ` con el fragmento indicado. |
| 167 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` codigos.add(codigo); ` | Invoca ` codigos.add ` con los argumentos indicados. |
| 172 | ` if (!Number.isSafeInteger(razaId) \|\| razaId <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(razaId) \|\| razaId <= 0) `. |
| 173 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 174 | `` `Animal ${indice + 1}: selecciona una raza.` `` | Completa la declaración o expresión en ` validarAnimales ` con el fragmento indicado. |
| 175 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 179 | ` !/^\d+(\.\d{1,2})?$/.test(precio) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 180 | ` !Number.isFinite(Number(precio)) ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 181 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 183 | `` `Animal ${indice + 1}: el precio debe tener máximo dos decimales.` `` | Completa la declaración o expresión en ` validarAnimales ` con el fragmento indicado. |
| 184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` return { ` | Devuelve ` { ` al llamador. |
| 188 | ` codigo, ` | Incluye ` codigo ` en la lista de elementos, argumentos o campos actual. |
| 189 | ` nombreIdentificador: nombre, ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` nombre `. |
| 190 | ` razaId, ` | Incluye ` razaId ` en la lista de elementos, argumentos o campos actual. |
| 191 | ` sexo: fila.sexo, ` | Especifica el valor o tipo de ` sexo ` mediante ` fila.sexo `. |
| 192 | ` precio, ` | Incluye ` precio ` en la lista de elementos, argumentos o campos actual. |
| 193 | ` fechaNacimiento: fila.fechaNacimiento \|\| null, ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` fila.fechaNacimiento \|\| null `. |
| 194 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 199 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 201 | ` if (guardando \|\| !lote) return; ` | Decide si ejecuta la rama según ` (guardando \|\| !lote) return; `. |
| 203 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 204 | ` setResultado(null); ` | Invoca ` setResultado ` con los argumentos indicados. |
| 206 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 207 | ` const animales = validarAnimales(); ` | Invoca ` validarAnimales ` con los argumentos indicados y guarda el resultado en ` animales `. |
| 209 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 211 | ` const respuesta = await registrarGanadoMasivo( ` | Invoca ` registrarGanadoMasivo ` con los argumentos indicados y guarda el resultado en ` respuesta `. |
| 212 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 213 | ` animales ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 214 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` if (!respuesta.exito) { ` | Decide si ejecuta la rama según ` (!respuesta.exito) `. |
| 217 | ` throw new Error(respuesta.mensaje); ` | Interrumpe la operación con ` new Error(respuesta.mensaje); `. |
| 218 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` setResultado(respuesta); ` | Invoca ` setResultado ` con los argumentos indicados. |
| 221 | ` setFilas([nuevaFila(siguienteId.current++)]); ` | Invoca ` setFilas ` con los argumentos indicados. |
| 222 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 223 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 224 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 225 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 226 | ` : "No se pudo registrar el ganado." ` | Continúa la expresión con ` : "No se pudo registrar el ganado." `. |
| 227 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 229 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 230 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 233 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 234 | ` <div className="mx-auto max-w-5xl space-y-6"> ` | Agrupa elementos en un contenedor. |
| 236 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 237 | `` to={`/lotes/${encodeURIComponent(String(parametroLote))}`} `` | Indica la ruta de destino mediante `` {`/lotes/${encodeURIComponent(String(parametroLote))}`} ``. |
| 238 | ` className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 text-sm font-bold text-emerald-700" `. |
| 239 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` <ArrowLeft size={18} /> ` | Renderiza el componente ` ArrowLeft `. |
| 241 | ` Volver al lote ` | Aporta texto o contenido al elemento abierto. |
| 242 | ` </Link> ` | Cierra el elemento ` Link `. |
| 244 | ` <header className="rounded-3xl bg-amber-400 p-6 text-slate-950"> ` | Identifica el encabezado de la página o sección. |
| 245 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 246 | ` <Beef size={30} /> ` | Renderiza el componente ` Beef `. |
| 247 | ` <div> ` | Agrupa elementos en un contenedor. |
| 248 | ` <p className="text-sm font-semibold"> ` | Añade un párrafo. |
| 249 | ` BoviMec V2 ` | Aporta texto o contenido al elemento abierto. |
| 250 | ` </p> ` | Cierra el elemento ` p `. |
| 251 | ` <h1 className="text-2xl font-extrabold"> ` | Muestra el encabezado principal. |
| 252 | ` Registro masivo de ganado ` | Aporta texto o contenido al elemento abierto. |
| 253 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 254 | ` </div> ` | Cierra el elemento ` div `. |
| 255 | ` </div> ` | Cierra el elemento ` div `. |
| 257 | ` <p className="mt-4 text-sm"> ` | Añade un párrafo. |
| 258 | ` {lote ` | Aporta texto o contenido al elemento abierto. |
| 259 | `` ? `Lote: ${lote.nombre} (${lote.codigo})` `` | Continúa la expresión con `` ? `Lote: ${lote.nombre} (${lote.codigo})` ``. |
| 260 | ` : "Consultando información del lote..."} ` | Continúa la expresión con ` : "Consultando información del lote..."} `. |
| 261 | ` </p> ` | Cierra el elemento ` p `. |
| 262 | ` </header> ` | Cierra el elemento ` header `. |
| 264 | ` {cargando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 265 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 266 | ` Cargando razas y datos del lote... ` | Aporta texto o contenido al elemento abierto. |
| 267 | ` </p> ` | Cierra el elemento ` p `. |
| 268 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 271 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 272 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 273 | ` className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 274 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 276 | ` </div> ` | Cierra el elemento ` div `. |
| 277 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` {resultado && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 280 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 281 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 282 | ` className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800" `. |
| 283 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` <div className="flex items-center gap-2 font-bold"> ` | Agrupa elementos en un contenedor. |
| 285 | ` <CheckCircle2 size={22} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 286 | ` {resultado.mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 287 | ` </div> ` | Cierra el elemento ` div `. |
| 289 | ` <p className="mt-2 text-sm"> ` | Añade un párrafo. |
| 290 | ` Animales registrados: {resultado.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` </p> ` | Cierra el elemento ` p `. |
| 293 | ` {resultado.codigos.length > 0 && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 294 | ` <p className="mt-2 break-words text-sm"> ` | Añade un párrafo. |
| 295 | ` Códigos: {resultado.codigos.join(", ")} ` | Especifica el valor o tipo de ` Códigos ` mediante ` {resultado.codigos.join(", ")} `. |
| 296 | ` </p> ` | Cierra el elemento ` p `. |
| 297 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` <Link ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 300 | `` to={`/lotes/${loteId}`} `` | Indica la ruta de destino mediante `` {`/lotes/${loteId}`} ``. |
| 301 | ` className="mt-4 inline-block rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white" ` | Aplica clases de estilo mediante ` "mt-4 inline-block rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white" `. |
| 302 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` Ver lote actualizado ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 304 | ` </Link> ` | Cierra el elemento ` Link `. |
| 305 | ` </div> ` | Cierra el elemento ` div `. |
| 306 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` {lote && !cargando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 309 | ` <form onSubmit={guardar} className="space-y-5"> ` | Agrupa los controles y el envío del formulario. |
| 310 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 311 | ` <h2 className="text-lg font-extrabold"> ` | Muestra el encabezado de una sección. |
| 312 | ` Animales a registrar ({filas.length}) ` | Aporta texto o contenido al elemento abierto. |
| 313 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 315 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 316 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 317 | ` onClick={agregarFila} ` | Define la acción al pulsar mediante ` {agregarFila} `. |
| 318 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 319 | ` className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white disabled:opacity-50" `. |
| 320 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 322 | ` Agregar ` | Aporta texto o contenido al elemento abierto. |
| 323 | ` </button> ` | Cierra el elemento ` button `. |
| 324 | ` </div> ` | Cierra el elemento ` div `. |
| 326 | ` {filas.map((fila, indice) => ( ` | Transforma cada elemento mediante la función indicada. |
| 327 | ` <section ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 328 | ` key={fila.id} ` | Identifica el elemento dentro de la lista de React mediante ` {fila.id} `. |
| 329 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 330 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 331 | ` <div className="mb-4 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 332 | ` <h3 className="font-extrabold"> ` | Abre el elemento ` h3 `. |
| 333 | ` Animal {indice + 1} ` | Aporta texto o contenido al elemento abierto. |
| 334 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 336 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 337 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 338 | ` disabled={guardando \|\| filas.length === 1} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| filas.length === 1} `. |
| 339 | ` onClick={() => quitarFila(fila.id)} ` | Define la acción al pulsar mediante ` {() => quitarFila(fila.id)} `. |
| 340 | `` aria-label={`Quitar animal ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Quitar animal ${indice + 1}`} ``. |
| 341 | ` className="rounded-lg p-2 text-red-600 disabled:opacity-30" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-red-600 disabled:opacity-30" `. |
| 342 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 343 | ` <Trash2 size={19} /> ` | Renderiza el componente ` Trash2 `. |
| 344 | ` </button> ` | Cierra el elemento ` button `. |
| 345 | ` </div> ` | Cierra el elemento ` div `. |
| 347 | ` <div className="grid gap-4 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 348 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 349 | ` Código único * ` | Aporta texto o contenido al elemento abierto. |
| 350 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 351 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` maxLength={30} ` | Configura el atributo ` maxLength ` mediante ` {30} `. |
| 353 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 354 | ` value={fila.codigo} ` | Establece el valor mostrado o seleccionado mediante ` {fila.codigo} `. |
| 355 | ` placeholder="BOV-001" ` | Configura el atributo ` placeholder ` mediante ` "BOV-001" `. |
| 356 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 357 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 358 | ` codigo: e.target.value, ` | Especifica el valor o tipo de ` codigo ` mediante ` e.target.value `. |
| 359 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` </label> ` | Cierra el elemento ` label `. |
| 364 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 365 | ` Nombre o identificador * ` | Aporta texto o contenido al elemento abierto. |
| 366 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 368 | ` maxLength={100} ` | Configura el atributo ` maxLength ` mediante ` {100} `. |
| 369 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 370 | ` value={fila.nombreIdentificador} ` | Establece el valor mostrado o seleccionado mediante ` {fila.nombreIdentificador} `. |
| 371 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 372 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 373 | ` nombreIdentificador: e.target.value, ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` e.target.value `. |
| 374 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 377 | ` </label> ` | Cierra el elemento ` label `. |
| 379 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 380 | ` Raza * ` | Aporta texto o contenido al elemento abierto. |
| 381 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 382 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 383 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 384 | ` value={fila.razaId} ` | Establece el valor mostrado o seleccionado mediante ` {fila.razaId} `. |
| 385 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 386 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 387 | ` razaId: e.target.value, ` | Especifica el valor o tipo de ` razaId ` mediante ` e.target.value `. |
| 388 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` <option value="">Seleccionar raza</option> ` | Define una opción seleccionable. |
| 392 | ` {razas.map((raza) => ( ` | Transforma cada elemento mediante la función indicada. |
| 393 | ` <option key={raza.id} value={raza.id}> ` | Define una opción seleccionable. |
| 394 | ` {raza.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 395 | ` </option> ` | Cierra el elemento ` option `. |
| 396 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 397 | ` </select> ` | Cierra el elemento ` select `. |
| 398 | ` </label> ` | Cierra el elemento ` label `. |
| 400 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 401 | ` Sexo * ` | Aporta texto o contenido al elemento abierto. |
| 402 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 404 | ` value={fila.sexo} ` | Establece el valor mostrado o seleccionado mediante ` {fila.sexo} `. |
| 405 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 406 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 407 | ` sexo: e.target.value as ` | Especifica el valor o tipo de ` sexo ` mediante ` e.target.value as `. |
| 408 | ` \| "MACHO" ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` \| "HEMBRA", ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 412 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` <option value="MACHO">Macho</option> ` | Define una opción seleccionable. |
| 414 | ` <option value="HEMBRA">Hembra</option> ` | Define una opción seleccionable. |
| 415 | ` </select> ` | Cierra el elemento ` select `. |
| 416 | ` </label> ` | Cierra el elemento ` label `. |
| 418 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 419 | ` Precio referencial (Bs) * ` | Aporta texto o contenido al elemento abierto. |
| 420 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 421 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 422 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 423 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 424 | ` value={fila.precio} ` | Establece el valor mostrado o seleccionado mediante ` {fila.precio} `. |
| 425 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 426 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 427 | ` precio: e.target.value, ` | Especifica el valor o tipo de ` precio ` mediante ` e.target.value `. |
| 428 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` </label> ` | Cierra el elemento ` label `. |
| 433 | ` <label className="space-y-2 text-sm font-semibold"> ` | Etiqueta un campo. |
| 434 | ` Fecha de nacimiento ` | Aporta texto o contenido al elemento abierto. |
| 435 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 436 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 437 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 438 | ` value={fila.fechaNacimiento} ` | Establece el valor mostrado o seleccionado mediante ` {fila.fechaNacimiento} `. |
| 439 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 440 | ` actualizarFila(fila.id, { ` | Invoca ` actualizarFila ` con los argumentos indicados. |
| 441 | ` fechaNacimiento: e.target.value, ` | Especifica el valor o tipo de ` fechaNacimiento ` mediante ` e.target.value `. |
| 442 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 444 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` </label> ` | Cierra el elemento ` label `. |
| 446 | ` </div> ` | Cierra el elemento ` div `. |
| 447 | ` </section> ` | Cierra el elemento ` section `. |
| 448 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` {razas.length === 0 && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 451 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Añade un párrafo. |
| 452 | ` No hay razas disponibles. Registra al menos ` | Aporta texto o contenido al elemento abierto. |
| 453 | ` una raza en Django antes de guardar animales. ` | Aporta texto o contenido al elemento abierto. |
| 454 | ` </p> ` | Cierra el elemento ` p `. |
| 455 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 458 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 459 | ` disabled={guardando \|\| razas.length === 0} ` | Determina si el control está deshabilitado mediante ` {guardando \|\| razas.length === 0} `. |
| 460 | ` className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 font-extrabold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 font-extrabold text-white disabled:opacity-… `. |
| 461 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` <Save size={21} /> ` | Renderiza el componente ` Save `. |
| 463 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 464 | ` ? "Guardando animales..." ` | Continúa la expresión con ` ? "Guardando animales..." `. |
| 465 | `` : `Guardar ${filas.length} animal(es)`} `` | Invoca ` animal ` con los argumentos indicados. |
| 466 | ` </button> ` | Cierra el elemento ` button `. |
| 467 | ` </form> ` | Cierra el elemento ` form `. |
| 468 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` </div> ` | Cierra el elemento ` div `. |
| 470 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 471 | ` } ` | Abre o cierra los delimitadores de la estructura. |
