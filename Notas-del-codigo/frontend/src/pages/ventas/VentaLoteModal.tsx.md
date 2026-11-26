# frontend/src/pages/ventas/VentaLoteModal.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/ventas/VentaLoteModal.tsx)

461 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useMemo, useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { X, ShoppingCart, Loader2 } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` registrarVentaLotePendiente, ` | Incluye ` registrarVentaLotePendiente ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` } from "../../services/ventasService"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 9 | ` // ========================================== ` | Comentario o separador visual del código. |
| 10 | ` // BOVIMEC - TIPOS PARA EL FORMULARIO ` | Comentario que describe ` BOVIMEC - TIPOS PARA EL FORMULARIO `. |
| 11 | ` // ========================================== ` | Comentario o separador visual del código. |
| 13 | ` export interface LoteVentaOpcion { ` | Declara una interfaz con el nombre ` LoteVentaOpcion `. |
| 14 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 15 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 16 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 17 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 18 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 20 | ` export interface AnimalLoteVentaOpcion { ` | Declara una interfaz con el nombre ` AnimalLoteVentaOpcion `. |
| 21 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 22 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 23 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 24 | ` precio: string; ` | Especifica el valor o tipo de ` precio ` mediante ` string `. |
| 25 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 26 | ` loteId: string \| null; ` | Especifica el valor o tipo de ` loteId ` mediante ` string \| null `. |
| 27 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` export interface CompradorLoteVentaOpcion { ` | Declara una interfaz con el nombre ` CompradorLoteVentaOpcion `. |
| 30 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 31 | ` nombres: string; ` | Especifica el valor o tipo de ` nombres ` mediante ` string `. |
| 32 | ` apellidos: string; ` | Especifica el valor o tipo de ` apellidos ` mediante ` string `. |
| 33 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 34 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 37 | ` lotes: LoteVentaOpcion[]; ` | Especifica el valor o tipo de ` lotes ` mediante ` LoteVentaOpcion[] `. |
| 38 | ` animales: AnimalLoteVentaOpcion[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalLoteVentaOpcion[] `. |
| 39 | ` compradores: CompradorLoteVentaOpcion[]; ` | Especifica el valor o tipo de ` compradores ` mediante ` CompradorLoteVentaOpcion[] `. |
| 40 | ` onClose: () => void; ` | Especifica el valor o tipo de ` onClose ` mediante ` () => void `. |
| 41 | ` onSuccess: (mensaje: string) => void; ` | Especifica el valor o tipo de ` onSuccess ` mediante ` (mensaje: string) => void `. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` type ModalidadAnimales = "COMPLETO" \| "SELECCIONADOS"; ` | Declara un tipo con el nombre ` ModalidadAnimales `. |
| 45 | ` type ModalidadPrecio = "NORMAL" \| "NEGOCIADO"; ` | Declara un tipo con el nombre ` ModalidadPrecio `. |
| 47 | ` function moneda(valor: number): string { ` | Declara una función con el nombre ` moneda `. |
| 48 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 49 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 50 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 51 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` export default function VentaLoteModal({ ` | Declara una función con el nombre ` VentaLoteModal `. |
| 55 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 56 | ` animales, ` | Incluye ` animales ` en la lista de elementos, argumentos o campos actual. |
| 57 | ` compradores, ` | Incluye ` compradores ` en la lista de elementos, argumentos o campos actual. |
| 58 | ` onClose, ` | Incluye ` onClose ` en la lista de elementos, argumentos o campos actual. |
| 59 | ` onSuccess, ` | Incluye ` onSuccess ` en la lista de elementos, argumentos o campos actual. |
| 60 | ` }: Props) { ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 61 | ` const [loteId, setLoteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [loteId, setLoteId] `. |
| 62 | ` const [compradorId, setCompradorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [compradorId, setCompradorId] `. |
| 64 | ` const [modalidadAnimales, setModalidadAnimales] = ` | Declara ` [modalidadAnimales, setModalidadAnimales] ` con el tipo o valor que sigue. |
| 65 | ` useState<ModalidadAnimales>("COMPLETO"); ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 67 | ` const [modalidadPrecio, setModalidadPrecio] = ` | Declara ` [modalidadPrecio, setModalidadPrecio] ` con el tipo o valor que sigue. |
| 68 | ` useState<ModalidadPrecio>("NORMAL"); ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 70 | ` const [seleccionados, setSeleccionados] = ` | Declara ` [seleccionados, setSeleccionados] ` con el tipo o valor que sigue. |
| 71 | ` useState<string[]>([]); ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 73 | ` const [precioNegociado, setPrecioNegociado] = ` | Declara ` [precioNegociado, setPrecioNegociado] ` con el tipo o valor que sigue. |
| 74 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 76 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 77 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 78 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 80 | ` // ====================================== ` | Comentario o separador visual del código. |
| 81 | ` // ANIMALES QUE PERTENECEN AL LOTE ` | Comentario que describe ` ANIMALES QUE PERTENECEN AL LOTE `. |
| 82 | ` // ====================================== ` | Comentario o separador visual del código. |
| 84 | ` const animalesDelLote = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesDelLote `. |
| 85 | ` return animales.filter( ` | Devuelve ` animales.filter( ` al llamador. |
| 86 | ` (animal) => animal.loteId === loteId ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 87 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 88 | ` }, [animales, loteId]); ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 90 | ` const animalesParaVenta = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesParaVenta `. |
| 91 | ` if (modalidadAnimales === "COMPLETO") { ` | Decide si ejecuta la rama según ` (modalidadAnimales === "COMPLETO") `. |
| 92 | ` return animalesDelLote; ` | Devuelve ` animalesDelLote ` al llamador. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` return animalesDelLote.filter( ` | Devuelve ` animalesDelLote.filter( ` al llamador. |
| 96 | ` (animal) => seleccionados.includes(animal.id) ` | Invoca ` seleccionados.includes ` con los argumentos indicados. |
| 97 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` }, [ ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` animalesDelLote, ` | Incluye ` animalesDelLote ` en la lista de elementos, argumentos o campos actual. |
| 100 | ` modalidadAnimales, ` | Incluye ` modalidadAnimales ` en la lista de elementos, argumentos o campos actual. |
| 101 | ` seleccionados, ` | Incluye ` seleccionados ` en la lista de elementos, argumentos o campos actual. |
| 102 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` const totalNormal = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalNormal `. |
| 105 | ` return animalesParaVenta.reduce( ` | Devuelve ` animalesParaVenta.reduce( ` al llamador. |
| 106 | ` (suma, animal) => suma + Number(animal.precio), ` | Invoca ` Number ` con los argumentos indicados. |
| 107 | ` 0 ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 108 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` }, [animalesParaVenta]); ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 111 | ` const totalMostrar = ` | Declara ` totalMostrar ` con el tipo o valor que sigue. |
| 112 | ` modalidadPrecio === "NEGOCIADO" ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 113 | ` ? Number(precioNegociado) \|\| 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 114 | ` : totalNormal; ` | Continúa la expresión con ` : totalNormal; `. |
| 116 | ` const hayNoDisponibles = animalesParaVenta.some( ` | Invoca ` animalesParaVenta.some ` con los argumentos indicados y guarda el resultado en ` hayNoDisponibles `. |
| 117 | ` (animal) => animal.estado !== "DISPONIBLE" ` | Completa la declaración o expresión en ` VentaLoteModal ` con el fragmento indicado. |
| 118 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` function cambiarLote(id: string) { ` | Declara una función con el nombre ` cambiarLote `. |
| 121 | ` setLoteId(id); ` | Invoca ` setLoteId ` con los argumentos indicados. |
| 122 | ` setSeleccionados([]); ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 123 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` function cambiarSeleccion(animalId: string) { ` | Declara una función con el nombre ` cambiarSeleccion `. |
| 127 | ` setSeleccionados((actual) => ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 128 | ` actual.includes(animalId) ` | Invoca ` actual.includes ` con los argumentos indicados. |
| 129 | ` ? actual.filter((id) => id !== animalId) ` | Filtra los resultados con los criterios indicados. |
| 130 | ` : [...actual, animalId] ` | Continúa la expresión con ` : [...actual, animalId] `. |
| 131 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` // ====================================== ` | Comentario o separador visual del código. |
| 135 | ` // REGISTRAR VENTA ` | Comentario que describe ` REGISTRAR VENTA `. |
| 136 | ` // ====================================== ` | Comentario o separador visual del código. |
| 138 | ` async function guardar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 139 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 141 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 143 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 145 | ` const idLote = Number(loteId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` idLote `. |
| 146 | ` const idComprador = Number(compradorId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` idComprador `. |
| 148 | ` if (!Number.isSafeInteger(idLote) \|\| idLote <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(idLote) \|\| idLote <= 0) `. |
| 149 | ` setError("Selecciona un lote válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 150 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 151 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 154 | ` !Number.isSafeInteger(idComprador) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 155 | ` idComprador <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 156 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` setError("Selecciona un comprador válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 158 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` if (animalesParaVenta.length === 0) { ` | Decide si ejecuta la rama según ` (animalesParaVenta.length === 0) `. |
| 162 | ` setError("Selecciona al menos un animal."); ` | Invoca ` setError ` con los argumentos indicados. |
| 163 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` if (hayNoDisponibles) { ` | Decide si ejecuta la rama según ` (hayNoDisponibles) `. |
| 167 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 168 | ` "El lote incluye animales reservados o no disponibles. " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 169 | ` "Selecciona únicamente animales disponibles." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 170 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 172 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` let precioTotalNegociado: string \| null = null; ` | Declara ` precioTotalNegociado ` y le asigna ` null `. |
| 176 | ` if (modalidadPrecio === "NEGOCIADO") { ` | Decide si ejecuta la rama según ` (modalidadPrecio === "NEGOCIADO") `. |
| 177 | ` const precio = precioNegociado.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` precio `. |
| 179 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 180 | ` !/^\d+(\.\d{1,2})?$/.test(precio) \|\| ` | Invoca ` .test ` con los argumentos indicados. |
| 181 | ` !Number.isFinite(Number(precio)) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 182 | ` Number(precio) > 999999999999.99 ` | Invoca ` Number ` con los argumentos indicados. |
| 183 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 185 | ` "El precio negociado debe ser válido, " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 186 | ` "no negativo y tener máximo dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 187 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` precioTotalNegociado = precio; ` | Asigna o pasa ` precio; ` al nombre ` precioTotalNegociado `. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 196 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 197 | ` const resultado = await registrarVentaLotePendiente({ ` | Invoca ` registrarVentaLotePendiente ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 198 | ` loteId: idLote, ` | Especifica el valor o tipo de ` loteId ` mediante ` idLote `. |
| 199 | ` compradorId: idComprador, ` | Especifica el valor o tipo de ` compradorId ` mediante ` idComprador `. |
| 201 | ` ganadoIds: ` | Especifica el valor o tipo de ` ganadoIds ` con el contenido que sigue. |
| 202 | ` modalidadAnimales === "COMPLETO" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 203 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 204 | ` : animalesParaVenta.map( ` | Transforma cada elemento mediante la función indicada. |
| 205 | ` (animal) => Number(animal.id) ` | Invoca ` Number ` con los argumentos indicados. |
| 206 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` precioTotalNegociado, ` | Incluye ` precioTotalNegociado ` en la lista de elementos, argumentos o campos actual. |
| 209 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 210 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 213 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 214 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 215 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` onSuccess(resultado.mensaje); ` | Invoca ` onSuccess ` con los argumentos indicados. |
| 218 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 219 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 220 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 221 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 222 | ` : "No se pudo registrar la venta por lote." ` | Continúa la expresión con ` : "No se pudo registrar la venta por lote." `. |
| 223 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 225 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 226 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 230 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 231 | ` <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 233 | ` <div className="mb-6 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 234 | ` <div> ` | Agrupa elementos en un contenedor. |
| 235 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 236 | ` Vender por lote ` | Aporta texto o contenido al elemento abierto. |
| 237 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 238 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 239 | ` Venta completa, parcial o con precio negociado. ` | Aporta texto o contenido al elemento abierto. |
| 240 | ` </p> ` | Cierra el elemento ` p `. |
| 241 | ` </div> ` | Cierra el elemento ` div `. |
| 243 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 244 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 245 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 246 | ` onClick={onClose} ` | Define la acción al pulsar mediante ` {onClose} `. |
| 247 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 248 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 250 | ` </button> ` | Cierra el elemento ` button `. |
| 251 | ` </div> ` | Cierra el elemento ` div `. |
| 253 | ` <form onSubmit={guardar} className="space-y-5"> ` | Agrupa los controles y el envío del formulario. |
| 255 | ` {/* COMPRADOR */} ` | Comentario que describe ` COMPRADOR `. |
| 257 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 258 | ` Comprador ` | Aporta texto o contenido al elemento abierto. |
| 259 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 260 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 261 | ` value={compradorId} ` | Establece el valor mostrado o seleccionado mediante ` {compradorId} `. |
| 262 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 263 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 264 | ` setCompradorId(e.target.value) ` | Invoca ` setCompradorId ` con los argumentos indicados. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 267 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` <option value="">Seleccionar comprador</option> ` | Define una opción seleccionable. |
| 270 | ` {compradores ` | Aporta texto o contenido al elemento abierto. |
| 271 | ` .filter((c) => c.estado === "ACTIVO") ` | Filtra los resultados con los criterios indicados. |
| 272 | ` .map((comprador) => ( ` | Transforma cada elemento mediante la función indicada. |
| 273 | ` <option ` | Aporta texto o contenido al elemento abierto. |
| 274 | ` key={comprador.id} ` | Identifica el elemento dentro de la lista de React mediante ` {comprador.id} `. |
| 275 | ` value={comprador.id} ` | Establece el valor mostrado o seleccionado mediante ` {comprador.id} `. |
| 276 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` {comprador.nombres} {comprador.apellidos} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 278 | ` </option> ` | Cierra el elemento ` option `. |
| 279 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` </select> ` | Cierra el elemento ` select `. |
| 281 | ` </label> ` | Cierra el elemento ` label `. |
| 283 | ` {/* LOTE */} ` | Comentario que describe ` LOTE `. |
| 285 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 286 | ` Lote ` | Aporta texto o contenido al elemento abierto. |
| 287 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 288 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 289 | ` value={loteId} ` | Establece el valor mostrado o seleccionado mediante ` {loteId} `. |
| 290 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 291 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 292 | ` cambiarLote(e.target.value) ` | Invoca ` cambiarLote ` con los argumentos indicados. |
| 293 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 295 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` <option value="">Seleccionar lote</option> ` | Define una opción seleccionable. |
| 298 | ` {lotes ` | Aporta texto o contenido al elemento abierto. |
| 299 | ` .filter((lote) => lote.estado === "ACTIVO") ` | Filtra los resultados con los criterios indicados. |
| 300 | ` .map((lote) => ( ` | Transforma cada elemento mediante la función indicada. |
| 301 | ` <option key={lote.id} value={lote.id}> ` | Define una opción seleccionable. |
| 302 | ` {lote.codigo} — {lote.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 303 | ` </option> ` | Cierra el elemento ` option `. |
| 304 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` </select> ` | Cierra el elemento ` select `. |
| 306 | ` </label> ` | Cierra el elemento ` label `. |
| 308 | ` {/* MODALIDAD */} ` | Comentario que describe ` MODALIDAD `. |
| 310 | ` <div> ` | Agrupa elementos en un contenedor. |
| 311 | ` <p className="mb-3 text-sm font-semibold"> ` | Añade un párrafo. |
| 312 | ` ¿Qué deseas vender? ` | Aporta texto o contenido al elemento abierto. |
| 313 | ` </p> ` | Cierra el elemento ` p `. |
| 315 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 316 | ` <label className="rounded-xl border border-slate-200 p-4 text-sm"> ` | Etiqueta un campo. |
| 317 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 318 | ` type="radio" ` | Configura el atributo ` type ` mediante ` "radio" `. |
| 319 | ` name="modalidadAnimales" ` | Configura el atributo ` name ` mediante ` "modalidadAnimales" `. |
| 320 | ` checked={modalidadAnimales === "COMPLETO"} ` | Configura el atributo ` checked ` mediante ` {modalidadAnimales === "COMPLETO"} `. |
| 321 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 322 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 323 | ` setModalidadAnimales("COMPLETO") ` | Invoca ` setModalidadAnimales ` con los argumentos indicados. |
| 324 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` className="mr-2" ` | Aplica clases de estilo mediante ` "mr-2" `. |
| 326 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` Lote completo ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 328 | ` </label> ` | Cierra el elemento ` label `. |
| 330 | ` <label className="rounded-xl border border-slate-200 p-4 text-sm"> ` | Etiqueta un campo. |
| 331 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 332 | ` type="radio" ` | Configura el atributo ` type ` mediante ` "radio" `. |
| 333 | ` name="modalidadAnimales" ` | Configura el atributo ` name ` mediante ` "modalidadAnimales" `. |
| 334 | ` checked={modalidadAnimales === "SELECCIONADOS"} ` | Configura el atributo ` checked ` mediante ` {modalidadAnimales === "SELECCIONADOS"} `. |
| 335 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 336 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 337 | ` setModalidadAnimales("SELECCIONADOS") ` | Invoca ` setModalidadAnimales ` con los argumentos indicados. |
| 338 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` className="mr-2" ` | Aplica clases de estilo mediante ` "mr-2" `. |
| 340 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` Animales seleccionados ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 342 | ` </label> ` | Cierra el elemento ` label `. |
| 343 | ` </div> ` | Cierra el elemento ` div `. |
| 344 | ` </div> ` | Cierra el elemento ` div `. |
| 346 | ` {/* ANIMALES */} ` | Comentario que describe ` ANIMALES `. |
| 348 | ` {loteId && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 349 | ` <div> ` | Agrupa elementos en un contenedor. |
| 350 | ` <h3 className="mb-3 text-sm font-semibold"> ` | Abre el elemento ` h3 `. |
| 351 | ` Animales del lote ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 354 | ` <div className="max-h-64 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 355 | ` {animalesDelLote.length === 0 ? ( ` | Aporta texto o contenido al elemento abierto. |
| 356 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 357 | ` Este lote no tiene animales registrados. ` | Aporta texto o contenido al elemento abierto. |
| 358 | ` </p> ` | Cierra el elemento ` p `. |
| 359 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` animalesDelLote.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 361 | ` <label ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 362 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 363 | ` className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3 text-sm" ` | Aplica clases de estilo mediante ` "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3 text-sm" `. |
| 364 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 366 | ` {modalidadAnimales === "SELECCIONADOS" && ( ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 368 | ` type="checkbox" ` | Configura el atributo ` type ` mediante ` "checkbox" `. |
| 369 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 370 | ` guardando \|\| ` | Aporta texto o contenido al elemento abierto. |
| 371 | ` animal.estado !== "DISPONIBLE" ` | Aporta texto o contenido al elemento abierto. |
| 372 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` checked={seleccionados.includes( ` | Configura el atributo ` checked ` mediante ` {seleccionados.includes( `. |
| 374 | ` animal.id ` | Aporta texto o contenido al elemento abierto. |
| 375 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 377 | ` cambiarSeleccion(animal.id) ` | Invoca ` cambiarSeleccion ` con los argumentos indicados. |
| 378 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 382 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 383 | ` <strong>{animal.codigo}</strong> ` | Abre el elemento ` strong `. |
| 384 | ` {" — "} ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` </span> ` | Cierra el elemento ` span `. |
| 387 | ` </span> ` | Cierra el elemento ` span `. |
| 389 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 390 | ` Bs {moneda(Number(animal.precio))} ` | Invoca ` moneda ` con los argumentos indicados. |
| 391 | ` <span className="ml-2 text-xs text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 392 | ` {animal.estado} ` | Aporta texto o contenido al elemento abierto. |
| 393 | ` </span> ` | Cierra el elemento ` span `. |
| 394 | ` </span> ` | Cierra el elemento ` span `. |
| 395 | ` </label> ` | Cierra el elemento ` label `. |
| 396 | ` )) ` | Abre o cierra los delimitadores de la estructura. |
| 397 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 398 | ` </div> ` | Cierra el elemento ` div `. |
| 399 | ` </div> ` | Cierra el elemento ` div `. |
| 400 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 402 | ` {/* PRECIOS */} ` | Comentario que describe ` PRECIOS `. |
| 404 | ` <div> ` | Agrupa elementos en un contenedor. |
| 405 | ` <p className="mb-3 text-sm font-semibold"> ` | Añade un párrafo. |
| 406 | ` Modalidad del precio ` | Aporta texto o contenido al elemento abierto. |
| 407 | ` </p> ` | Cierra el elemento ` p `. |
| 409 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 410 | ` <label className="rounded-xl border border-slate-200 p-4 text-sm"> ` | Etiqueta un campo. |
| 411 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 412 | ` type="radio" ` | Configura el atributo ` type ` mediante ` "radio" `. |
| 413 | ` name="modalidadPrecio" ` | Configura el atributo ` name ` mediante ` "modalidadPrecio" `. |
| 414 | ` checked={modalidadPrecio === "NORMAL"} ` | Configura el atributo ` checked ` mediante ` {modalidadPrecio === "NORMAL"} `. |
| 415 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 416 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 417 | ` setModalidadPrecio("NORMAL") ` | Invoca ` setModalidadPrecio ` con los argumentos indicados. |
| 418 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` className="mr-2" ` | Aplica clases de estilo mediante ` "mr-2" `. |
| 420 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` Sumar precios individuales ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 422 | ` </label> ` | Cierra el elemento ` label `. |
| 424 | ` <label className="rounded-xl border border-slate-200 p-4 text-sm"> ` | Etiqueta un campo. |
| 425 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 426 | ` type="radio" ` | Configura el atributo ` type ` mediante ` "radio" `. |
| 427 | ` name="modalidadPrecio" ` | Configura el atributo ` name ` mediante ` "modalidadPrecio" `. |
| 428 | ` checked={modalidadPrecio === "NEGOCIADO"} ` | Configura el atributo ` checked ` mediante ` {modalidadPrecio === "NEGOCIADO"} `. |
| 429 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 430 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 431 | ` setModalidadPrecio("NEGOCIADO") ` | Invoca ` setModalidadPrecio ` con los argumentos indicados. |
| 432 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` className="mr-2" ` | Aplica clases de estilo mediante ` "mr-2" `. |
| 434 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` Precio total negociado ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 436 | ` </label> ` | Cierra el elemento ` label `. |
| 437 | ` </div> ` | Cierra el elemento ` div `. |
| 439 | ` {modalidadPrecio === "NEGOCIADO" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 440 | ` <label className="mt-4 block text-sm font-medium"> ` | Etiqueta un campo. |
| 441 | ` Precio total acordado (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 442 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 443 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 444 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 445 | ` min="0" ` | Configura el atributo ` min ` mediante ` "0" `. |
| 446 | ` step="0.01" ` | Configura el atributo ` step ` mediante ` "0.01" `. |
| 447 | ` value={precioNegociado} ` | Establece el valor mostrado o seleccionado mediante ` {precioNegociado} `. |
| 448 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 449 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 450 | ` setPrecioNegociado(e.target.value) ` | Invoca ` setPrecioNegociado ` con los argumentos indicados. |
| 451 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 453 | ` placeholder="18000.00" ` | Configura el atributo ` placeholder ` mediante ` "18000.00" `. |
| 454 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` </label> ` | Cierra el elemento ` label `. |
| 456 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` </div> ` | Cierra el elemento ` div `. |
| 459 | ` {/* TOTAL */} ` | Comentario que describe ` TOTAL `. |
| 461 | ` <div className="rounded-xl bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 462 | ` <p className="text-sm text-emerald-700"> ` | Añade un párrafo. |
| 463 | ` Animales seleccionados: {animalesParaVenta.length} ` | Aporta texto o contenido al elemento abierto. |
| 464 | ` </p> ` | Cierra el elemento ` p `. |
| 465 | ` <p className="mt-2 text-2xl font-bold text-emerald-800"> ` | Añade un párrafo. |
| 466 | ` Total: Bs {moneda(totalMostrar)} ` | Especifica el valor o tipo de ` Total ` mediante ` Bs {moneda(totalMostrar)} `. |
| 467 | ` </p> ` | Cierra el elemento ` p `. |
| 468 | ` <p className="mt-1 text-xs text-emerald-700"> ` | Añade un párrafo. |
| 469 | ` El precio final será calculado y validado ` | Aporta texto o contenido al elemento abierto. |
| 470 | ` nuevamente en Django. ` | Aporta texto o contenido al elemento abierto. |
| 471 | ` </p> ` | Cierra el elemento ` p `. |
| 472 | ` </div> ` | Cierra el elemento ` div `. |
| 474 | ` {/* OBSERVACIONES */} ` | Comentario que describe ` OBSERVACIONES `. |
| 476 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 477 | ` Observaciones ` | Aporta texto o contenido al elemento abierto. |
| 478 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 479 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 480 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 481 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 482 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 483 | ` setObservacion(e.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 484 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 485 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 486 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` </label> ` | Cierra el elemento ` label `. |
| 489 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 490 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 491 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 492 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 493 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 494 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 495 | ` </p> ` | Cierra el elemento ` p `. |
| 496 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 498 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800"> ` | Añade un párrafo. |
| 499 | ` La venta se registrará como PENDIENTE. ` | Aporta texto o contenido al elemento abierto. |
| 500 | ` El ganado no cambiará a VENDIDO hasta ` | Aporta texto o contenido al elemento abierto. |
| 501 | ` que se confirme la operación. ` | Aporta texto o contenido al elemento abierto. |
| 502 | ` </p> ` | Cierra el elemento ` p `. |
| 504 | ` {/* ACCIONES */} ` | Comentario que describe ` ACCIONES `. |
| 506 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 507 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 508 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 509 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 510 | ` onClick={onClose} ` | Define la acción al pulsar mediante ` {onClose} `. |
| 511 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 512 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` Volver ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 514 | ` </button> ` | Cierra el elemento ` button `. |
| 516 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 517 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 518 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 519 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 520 | ` animalesParaVenta.length === 0 \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 521 | ` hayNoDisponibles ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 522 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 524 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 525 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 526 | ` <Loader2 size={17} className="animate-spin" /> ` | Renderiza el componente ` Loader2 `. |
| 527 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 528 | ` <ShoppingCart size={17} /> ` | Renderiza el componente ` ShoppingCart `. |
| 529 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` Registrar venta pendiente ` | Aporta texto o contenido al elemento abierto. |
| 532 | ` </button> ` | Cierra el elemento ` button `. |
| 533 | ` </div> ` | Cierra el elemento ` div `. |
| 534 | ` </form> ` | Cierra el elemento ` form `. |
| 535 | ` </div> ` | Cierra el elemento ` div `. |
| 536 | ` </div> ` | Cierra el elemento ` div `. |
| 537 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 538 | ` } ` | Abre o cierra los delimitadores de la estructura. |
