# frontend/src/pages/ventas/VentaReservadaModal.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/ventas/VentaReservadaModal.tsx)

465 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 9 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 10 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Loader2, ` | Incluye ` Loader2 ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 16 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 17 | ` obtenerReservasAdministrativas, ` | Incluye ` obtenerReservasAdministrativas ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` obtenerDetalleReserva, ` | Incluye ` obtenerDetalleReserva ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` type ReservaAdministrativa, ` | Declara un tipo con el nombre ` ReservaAdministrativa `. |
| 20 | ` type AnimalReservado, ` | Declara un tipo con el nombre ` AnimalReservado `. |
| 21 | ` } from "../../services/reservasService"; ` | Completa la declaración o expresión en ` AnimalReservado ` con el fragmento indicado. |
| 23 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 24 | ` registrarVentaReservada, ` | Incluye ` registrarVentaReservada ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` } from "../../services/ventasService"; ` | Completa la declaración o expresión en ` AnimalReservado ` con el fragmento indicado. |
| 28 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 29 | ` onClose: () => void; ` | Especifica el valor o tipo de ` onClose ` mediante ` () => void `. |
| 30 | ` onSuccess: (mensaje: string) => void; ` | Especifica el valor o tipo de ` onSuccess ` mediante ` (mensaje: string) => void `. |
| 31 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` function formatoMoneda(valor: number): string { ` | Declara una función con el nombre ` formatoMoneda `. |
| 35 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 36 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 37 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 38 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` export default function VentaReservadaModal({ ` | Declara una función con el nombre ` VentaReservadaModal `. |
| 43 | ` onClose, ` | Incluye ` onClose ` en la lista de elementos, argumentos o campos actual. |
| 44 | ` onSuccess, ` | Incluye ` onSuccess ` en la lista de elementos, argumentos o campos actual. |
| 45 | ` }: Props) { ` | Completa la declaración o expresión en ` VentaReservadaModal ` con el fragmento indicado. |
| 46 | ` const [reservas, setReservas] = useState< ` | Declara ` [reservas, setReservas] ` y le asigna ` useState< `. |
| 47 | ` ReservaAdministrativa[] ` | Completa la declaración o expresión en ` VentaReservadaModal ` con el fragmento indicado. |
| 48 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` const [reservaId, setReservaId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [reservaId, setReservaId] `. |
| 52 | ` const [comprador, setComprador] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [comprador, setComprador] `. |
| 54 | ` const [animales, setAnimales] = useState< ` | Declara ` [animales, setAnimales] ` y le asigna ` useState< `. |
| 55 | ` AnimalReservado[] ` | Completa la declaración o expresión en ` VentaReservadaModal ` con el fragmento indicado. |
| 56 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` const [seleccionados, setSeleccionados] = useState< ` | Declara ` [seleccionados, setSeleccionados] ` y le asigna ` useState< `. |
| 59 | ` Record<string, string> ` | Completa la declaración o expresión en ` VentaReservadaModal ` con el fragmento indicado. |
| 60 | ` >({}); ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` const [observacion, setObservacion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observacion, setObservacion] `. |
| 64 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 65 | ` const [cargandoDetalle, setCargandoDetalle] = ` | Declara ` [cargandoDetalle, setCargandoDetalle] ` con el tipo o valor que sigue. |
| 66 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 68 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 69 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 71 | ` // ===================================== ` | Comentario o separador visual del código. |
| 72 | ` // CARGAR RESERVAS ACTIVAS ` | Comentario que describe ` CARGAR RESERVAS ACTIVAS `. |
| 73 | ` // ===================================== ` | Comentario o separador visual del código. |
| 75 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 76 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 78 | ` async function cargarReservas() { ` | Declara una función con el nombre ` cargarReservas `. |
| 79 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 80 | ` const datos = ` | Declara ` datos ` con el tipo o valor que sigue. |
| 81 | ` await obtenerReservasAdministrativas( ` | Invoca ` obtenerReservasAdministrativas ` con los argumentos indicados. |
| 82 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarReservas ` con el fragmento indicado. |
| 83 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 87 | ` const ahora = Date.now(); ` | Invoca ` Date.now ` con los argumentos indicados y guarda el resultado en ` ahora `. |
| 89 | ` setReservas( ` | Invoca ` setReservas ` con los argumentos indicados. |
| 90 | ` datos.filter( ` | Filtra los resultados con los criterios indicados. |
| 91 | ` (reserva) => ` | Completa la declaración o expresión en ` cargarReservas ` con el fragmento indicado. |
| 92 | ` reserva.estado === "ACTIVA" && ` | Completa la declaración o expresión en ` cargarReservas ` con el fragmento indicado. |
| 93 | ` new Date( ` | Invoca ` Date ` con los argumentos indicados. |
| 94 | ` reserva.fechaVencimiento ` | Completa la declaración o expresión en ` cargarReservas ` con el fragmento indicado. |
| 95 | ` ).getTime() > ahora ` | Invoca ` .getTime ` con los argumentos indicados. |
| 96 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 99 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 100 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 101 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarReservas ` con el fragmento indicado. |
| 102 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 103 | ` : "No se pudieron cargar las reservas." ` | Continúa la expresión con ` : "No se pudieron cargar las reservas." `. |
| 104 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 107 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 108 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 113 | ` void cargarReservas(); ` | Invoca ` cargarReservas ` con los argumentos indicados. |
| 115 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 116 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` // ===================================== ` | Comentario o separador visual del código. |
| 119 | ` // CARGAR ANIMALES DE LA RESERVA ` | Comentario que describe ` CARGAR ANIMALES DE LA RESERVA `. |
| 120 | ` // ===================================== ` | Comentario o separador visual del código. |
| 122 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 123 | ` setAnimales([]); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 124 | ` setSeleccionados({}); ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 125 | ` setComprador(""); ` | Invoca ` setComprador ` con los argumentos indicados. |
| 126 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 128 | ` if (!reservaId) return; ` | Decide si ejecuta la rama según ` (!reservaId) return; `. |
| 130 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 132 | ` async function cargarDetalle() { ` | Declara una función con el nombre ` cargarDetalle `. |
| 133 | ` setCargandoDetalle(true); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 135 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 136 | ` const detalle = await obtenerDetalleReserva( ` | Invoca ` obtenerDetalleReserva ` con los argumentos indicados y guarda el resultado en ` detalle `. |
| 137 | ` Number(reservaId), ` | Invoca ` Number ` con los argumentos indicados. |
| 138 | ` controlador.signal ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 139 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 143 | ` if (!detalle) { ` | Decide si ejecuta la rama según ` (!detalle) `. |
| 144 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 145 | ` "No se encontró la reserva seleccionada." ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 146 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 150 | ` detalle.reserva.estado !== "ACTIVA" \|\| ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 151 | ` new Date( ` | Invoca ` Date ` con los argumentos indicados. |
| 152 | ` detalle.reserva.fechaVencimiento ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 153 | ` ).getTime() <= Date.now() ` | Invoca ` .getTime ` con los argumentos indicados. |
| 154 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 156 | ` "La reserva ya no está activa o ha vencido." ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 157 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` if (detalle.reserva.comprador.estado !== "ACTIVO") { ` | Decide si ejecuta la rama según ` (detalle.reserva.comprador.estado !== "ACTIVO") `. |
| 161 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 162 | ` "El comprador de la reserva está inactivo." ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 163 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` setComprador( ` | Invoca ` setComprador ` con los argumentos indicados. |
| 167 | `` `${detalle.reserva.comprador.nombres} ${ `` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 168 | ` detalle.reserva.comprador.apellidos ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 169 | `` }` `` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` setAnimales( ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 173 | ` detalle.animales.filter( ` | Filtra los resultados con los criterios indicados. |
| 174 | ` (animal) => ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 175 | ` animal.estado === "RESERVADO" ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 176 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 179 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 180 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 181 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 182 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 183 | ` : "No se pudo consultar la reserva." ` | Continúa la expresión con ` : "No se pudo consultar la reserva." `. |
| 184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 187 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 188 | ` setCargandoDetalle(false); ` | Invoca ` setCargandoDetalle ` con los argumentos indicados. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` void cargarDetalle(); ` | Invoca ` cargarDetalle ` con los argumentos indicados. |
| 195 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 196 | ` }, [reservaId]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 198 | ` // ===================================== ` | Comentario o separador visual del código. |
| 199 | ` // CALCULAR TOTAL ` | Comentario que describe ` CALCULAR TOTAL `. |
| 200 | ` // ===================================== ` | Comentario o separador visual del código. |
| 202 | ` const total = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` total `. |
| 203 | ` return Object.values(seleccionados).reduce( ` | Devuelve ` Object.values(seleccionados).reduce( ` al llamador. |
| 204 | ` (suma, precio) => ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 205 | ` suma + (Number(precio) \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 206 | ` 0 ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 207 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` }, [seleccionados]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 210 | ` const cantidadSeleccionada = ` | Declara ` cantidadSeleccionada ` con el tipo o valor que sigue. |
| 211 | ` Object.keys(seleccionados).length; ` | Invoca ` Object.keys ` con los argumentos indicados. |
| 213 | ` // ===================================== ` | Comentario o separador visual del código. |
| 214 | ` // SELECCIONAR ANIMAL ` | Comentario que describe ` SELECCIONAR ANIMAL `. |
| 215 | ` // ===================================== ` | Comentario o separador visual del código. |
| 217 | ` function alternarAnimal(animal: AnimalReservado) { ` | Declara una función con el nombre ` alternarAnimal `. |
| 218 | ` setSeleccionados((actual) => { ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 219 | ` const nuevo = { ...actual }; ` | Declara ` nuevo ` y le asigna ` { ...actual } `. |
| 221 | ` if (nuevo[animal.id] !== undefined) { ` | Decide si ejecuta la rama según ` (nuevo[animal.id] !== undefined) `. |
| 222 | ` delete nuevo[animal.id]; ` | Completa la declaración o expresión en ` alternarAnimal ` con el fragmento indicado. |
| 223 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 224 | ` nuevo[animal.id] = animal.precio; ` | Completa la declaración o expresión en ` alternarAnimal ` con el fragmento indicado. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` return nuevo; ` | Devuelve ` nuevo ` al llamador. |
| 228 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` // ===================================== ` | Comentario o separador visual del código. |
| 232 | ` // REGISTRAR VENTA RESERVADA ` | Comentario que describe ` REGISTRAR VENTA RESERVADA `. |
| 233 | ` // ===================================== ` | Comentario o separador visual del código. |
| 235 | ` async function guardarVenta( ` | Declara una función con el nombre ` guardarVenta `. |
| 236 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 237 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 238 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 240 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 242 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 244 | ` const id = Number(reservaId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` id `. |
| 246 | ` if (!Number.isSafeInteger(id) \|\| id <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(id) \|\| id <= 0) `. |
| 247 | ` setError("Selecciona una reserva válida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 248 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` if (cantidadSeleccionada === 0) { ` | Decide si ejecuta la rama según ` (cantidadSeleccionada === 0) `. |
| 252 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 253 | ` "Debes seleccionar al menos un animal." ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 254 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 256 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` const detalles = Object.entries( ` | Invoca ` Object.entries ` con los argumentos indicados y guarda el resultado en ` detalles `. |
| 259 | ` seleccionados ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 260 | ` ).map(([ganadoId, precioVenta]) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 261 | ` ganadoId: Number(ganadoId), ` | Especifica el valor o tipo de ` ganadoId ` mediante ` Number(ganadoId) `. |
| 262 | ` precioVenta, ` | Incluye ` precioVenta ` en la lista de elementos, argumentos o campos actual. |
| 263 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` const preciosValidos = detalles.every( ` | Invoca ` detalles.every ` con los argumentos indicados y guarda el resultado en ` preciosValidos `. |
| 266 | ` (detalle) => ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 267 | ` Number.isSafeInteger(detalle.ganadoId) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 268 | ` detalle.ganadoId > 0 && ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 269 | ` /^\d+(\.\d{1,2})?$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 270 | ` detalle.precioVenta ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 271 | ` ) && ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 272 | ` Number.isFinite( ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 273 | ` Number(detalle.precioVenta) ` | Invoca ` Number ` con los argumentos indicados. |
| 274 | ` ) && ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 275 | ` Number(detalle.precioVenta) <= ` | Invoca ` Number ` con los argumentos indicados. |
| 276 | ` 9999999999.99 ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 277 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` if (!preciosValidos) { ` | Decide si ejecuta la rama según ` (!preciosValidos) `. |
| 280 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 281 | ` "Los precios deben ser números no negativos " ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 282 | ` + "con máximo dos decimales." ` | Continúa la expresión con ` + "con máximo dos decimales." `. |
| 283 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 285 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 289 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 290 | ` const resultado = await registrarVentaReservada({ ` | Invoca ` registrarVentaReservada ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 291 | ` reservaId: id, ` | Especifica el valor o tipo de ` reservaId ` mediante ` id `. |
| 292 | ` detalles, ` | Incluye ` detalles ` en la lista de elementos, argumentos o campos actual. |
| 293 | ` observacion: observacion.trim(), ` | Especifica el valor o tipo de ` observacion ` mediante ` observacion.trim() `. |
| 294 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 297 | ` setError(resultado.mensaje); ` | Invoca ` setError ` con los argumentos indicados. |
| 298 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 299 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` onSuccess(resultado.mensaje); ` | Invoca ` onSuccess ` con los argumentos indicados. |
| 302 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 303 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 304 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 305 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 306 | ` : "No se pudo registrar la venta." ` | Continúa la expresión con ` : "No se pudo registrar la venta." `. |
| 307 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 308 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 309 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 310 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` // ===================================== ` | Comentario o separador visual del código. |
| 314 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 315 | ` // ===================================== ` | Comentario o separador visual del código. |
| 317 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 318 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 319 | ` <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 321 | ` <div className="mb-6 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 322 | ` <div> ` | Agrupa elementos en un contenedor. |
| 323 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 324 | ` Vender desde reserva ` | Aporta texto o contenido al elemento abierto. |
| 325 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 327 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 328 | ` Registra una venta de ganado reservado. ` | Aporta texto o contenido al elemento abierto. |
| 329 | ` </p> ` | Cierra el elemento ` p `. |
| 330 | ` </div> ` | Cierra el elemento ` div `. |
| 332 | ` <button ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 333 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 334 | ` onClick={onClose} ` | Define la acción al pulsar mediante ` {onClose} `. |
| 335 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 336 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 337 | ` className="rounded-lg p-2 hover:bg-slate-100" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 hover:bg-slate-100" `. |
| 338 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 340 | ` </button> ` | Cierra el elemento ` button `. |
| 341 | ` </div> ` | Cierra el elemento ` div `. |
| 343 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 344 | ` <div className="flex justify-center gap-3 py-10"> ` | Agrupa elementos en un contenedor. |
| 345 | ` <Loader2 className="animate-spin" /> ` | Renderiza el componente ` Loader2 `. |
| 346 | ` <span>Cargando reservas...</span> ` | Agrupa contenido dentro de una línea. |
| 347 | ` </div> ` | Cierra el elemento ` div `. |
| 348 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` <form ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 350 | ` onSubmit={guardarVenta} ` | Define la acción al enviar el formulario mediante ` {guardarVenta} `. |
| 351 | ` className="space-y-5" ` | Aplica clases de estilo mediante ` "space-y-5" `. |
| 352 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 354 | ` Reserva activa ` | Aporta texto o contenido al elemento abierto. |
| 356 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 357 | ` value={reservaId} ` | Establece el valor mostrado o seleccionado mediante ` {reservaId} `. |
| 358 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 359 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 360 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 361 | ` setReservaId(e.target.value) ` | Invoca ` setReservaId ` con los argumentos indicados. |
| 362 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 364 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` <option value=""> ` | Define una opción seleccionable. |
| 366 | ` Seleccionar reserva ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` </option> ` | Cierra el elemento ` option `. |
| 369 | ` {reservas.map((reserva) => ( ` | Transforma cada elemento mediante la función indicada. |
| 370 | ` <option ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 371 | ` key={reserva.id} ` | Identifica el elemento dentro de la lista de React mediante ` {reserva.id} `. |
| 372 | ` value={reserva.id} ` | Establece el valor mostrado o seleccionado mediante ` {reserva.id} `. |
| 373 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` Reserva #{reserva.id} —{" "} ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 375 | ` {reserva.comprador.nombres}{" "} ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 376 | ` {reserva.comprador.apellidos} ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 377 | ` </option> ` | Cierra el elemento ` option `. |
| 378 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` </select> ` | Cierra el elemento ` select `. |
| 380 | ` </label> ` | Cierra el elemento ` label `. |
| 382 | ` {reservaId && ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 383 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 384 | ` {cargandoDetalle ? ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 385 | ` <div className="flex gap-2 py-6 text-sm text-slate-600"> ` | Agrupa elementos en un contenedor. |
| 386 | ` <Loader2 className="animate-spin" size={18} /> ` | Renderiza el componente ` Loader2 `. |
| 387 | ` Cargando animales... ` | Aporta texto o contenido al elemento abierto. |
| 388 | ` </div> ` | Cierra el elemento ` div `. |
| 389 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 392 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 393 | ` Comprador de la reserva ` | Aporta texto o contenido al elemento abierto. |
| 394 | ` </p> ` | Cierra el elemento ` p `. |
| 396 | ` <p className="mt-1 font-semibold text-slate-900"> ` | Añade un párrafo. |
| 397 | ` {comprador \|\| "No disponible"} ` | Aporta texto o contenido al elemento abierto. |
| 398 | ` </p> ` | Cierra el elemento ` p `. |
| 399 | ` </div> ` | Cierra el elemento ` div `. |
| 401 | ` <div> ` | Agrupa elementos en un contenedor. |
| 402 | ` <h3 className="mb-3 text-sm font-semibold"> ` | Abre el elemento ` h3 `. |
| 403 | ` Animales reservados ` | Aporta texto o contenido al elemento abierto. |
| 404 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 406 | ` {animales.length === 0 ? ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 407 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Añade un párrafo. |
| 408 | ` No hay animales reservados disponibles ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` para esta venta. ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` </p> ` | Cierra el elemento ` p `. |
| 411 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 412 | ` <div className="max-h-64 space-y-3 overflow-y-auto rounded-xl border border-slate-200 p-3"> ` | Agrupa elementos en un contenedor. |
| 413 | ` {animales.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 414 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 415 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 416 | ` className="rounded-lg bg-slate-50 p-3" ` | Aplica clases de estilo mediante ` "rounded-lg bg-slate-50 p-3" `. |
| 417 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 418 | ` <label className="flex items-center gap-3 text-sm"> ` | Etiqueta un campo. |
| 419 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 420 | ` type="checkbox" ` | Configura el atributo ` type ` mediante ` "checkbox" `. |
| 421 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 422 | ` checked={ ` | Configura el atributo ` checked ` mediante ` { `. |
| 423 | ` seleccionados[animal.id] !== undefined ` | Aporta texto o contenido al elemento abierto. |
| 424 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` onChange={() => ` | Define la acción al cambiar el valor mediante ` {() => `. |
| 426 | ` alternarAnimal(animal) ` | Invoca ` alternarAnimal ` con los argumentos indicados. |
| 427 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 428 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 431 | ` <strong>{animal.codigo}</strong> ` | Abre el elemento ` strong `. |
| 432 | ` {" — "} ` | Aporta texto o contenido al elemento abierto. |
| 433 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 434 | ` </span> ` | Cierra el elemento ` span `. |
| 435 | ` </label> ` | Cierra el elemento ` label `. |
| 437 | ` {seleccionados[animal.id] !== undefined && ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 438 | ` <div className="mt-3 flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 439 | ` <span className="text-sm">Bs</span> ` | Agrupa contenido dentro de una línea. |
| 441 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 442 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 443 | ` min="0" ` | Configura el atributo ` min ` mediante ` "0" `. |
| 444 | ` step="0.01" ` | Configura el atributo ` step ` mediante ` "0.01" `. |
| 445 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 446 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 447 | ` value={ ` | Establece el valor mostrado o seleccionado mediante ` { `. |
| 448 | ` seleccionados[animal.id] ` | Aporta texto o contenido al elemento abierto. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 451 | ` setSeleccionados( ` | Invoca ` setSeleccionados ` con los argumentos indicados. |
| 452 | ` (actual) => ({ ` | Aporta texto o contenido al elemento abierto. |
| 453 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 454 | ` [animal.id]: ` | Aporta texto o contenido al elemento abierto. |
| 455 | ` e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 456 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 459 | ` className="w-40 rounded-lg border border-slate-200 p-2 text-sm" ` | Aplica clases de estilo mediante ` "w-40 rounded-lg border border-slate-200 p-2 text-sm" `. |
| 460 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` </div> ` | Cierra el elemento ` div `. |
| 462 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` </div> ` | Cierra el elemento ` div `. |
| 464 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 465 | ` </div> ` | Cierra el elemento ` div `. |
| 466 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` </div> ` | Cierra el elemento ` div `. |
| 468 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 470 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 471 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` <div className="rounded-xl bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 474 | ` <p className="text-sm text-emerald-700"> ` | Añade un párrafo. |
| 475 | ` Animales seleccionados: {cantidadSeleccionada} ` | Aporta texto o contenido al elemento abierto. |
| 476 | ` </p> ` | Cierra el elemento ` p `. |
| 478 | ` <p className="mt-2 text-2xl font-bold text-emerald-800"> ` | Añade un párrafo. |
| 479 | ` Total: Bs {formatoMoneda(total)} ` | Especifica el valor o tipo de ` Total ` mediante ` Bs {formatoMoneda(total)} `. |
| 480 | ` </p> ` | Cierra el elemento ` p `. |
| 481 | ` </div> ` | Cierra el elemento ` div `. |
| 483 | ` <label className="block text-sm font-medium"> ` | Etiqueta un campo. |
| 484 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 486 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 487 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 488 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 489 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 490 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 491 | ` setObservacion(e.target.value) ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 492 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 493 | ` className="mt-2 w-full rounded-xl border border-slate-200 p-3" ` | Aplica clases de estilo mediante ` "mt-2 w-full rounded-xl border border-slate-200 p-3" `. |
| 494 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 495 | ` </label> ` | Cierra el elemento ` label `. |
| 497 | ` <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800"> ` | Añade un párrafo. |
| 498 | ` La venta se registrará como PENDIENTE. ` | Aporta texto o contenido al elemento abierto. |
| 499 | ` Los animales permanecerán RESERVADOS ` | Aporta texto o contenido al elemento abierto. |
| 500 | ` hasta que se confirme la venta. ` | Aporta texto o contenido al elemento abierto. |
| 501 | ` </p> ` | Cierra el elemento ` p `. |
| 503 | ` {error && ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 504 | ` <div ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 505 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 506 | ` className="flex items-center gap-2 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 text-sm text-red-700" `. |
| 507 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` <AlertCircle size={17} /> ` | Renderiza el componente ` AlertCircle `. |
| 509 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 510 | ` </div> ` | Cierra el elemento ` div `. |
| 511 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` <div className="flex justify-end gap-3"> ` | Agrupa elementos en un contenedor. |
| 514 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 515 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 516 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 517 | ` onClick={onClose} ` | Define la acción al pulsar mediante ` {onClose} `. |
| 518 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm" `. |
| 519 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` Volver ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 521 | ` </button> ` | Cierra el elemento ` button `. |
| 523 | ` <button ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 524 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 525 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 526 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 527 | ` cargandoDetalle \|\| ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 528 | ` cantidadSeleccionada === 0 ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 530 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 531 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 533 | ` <Loader2 ` | Completa la declaración o expresión en ` guardarVenta ` con el fragmento indicado. |
| 534 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 535 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 536 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 538 | ` <ShoppingCart size={17} /> ` | Renderiza el componente ` ShoppingCart `. |
| 539 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` Registrar venta ` | Aporta texto o contenido al elemento abierto. |
| 542 | ` </button> ` | Cierra el elemento ` button `. |
| 543 | ` </div> ` | Cierra el elemento ` div `. |
| 544 | ` </form> ` | Cierra el elemento ` form `. |
| 545 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 546 | ` </div> ` | Cierra el elemento ` div `. |
| 547 | ` </div> ` | Cierra el elemento ` div `. |
| 548 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 549 | ` } ` | Abre o cierra los delimitadores de la estructura. |
