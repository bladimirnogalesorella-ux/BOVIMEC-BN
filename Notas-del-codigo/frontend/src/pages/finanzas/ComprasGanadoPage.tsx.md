# frontend/src/pages/finanzas/ComprasGanadoPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/finanzas/ComprasGanadoPage.tsx)

1.267 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ChevronDown, ` | Incluye ` ChevronDown ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` ShoppingBag, ` | Incluye ` ShoppingBag ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 24 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 25 | ` listarAnimalesGastos, ` | Incluye ` listarAnimalesGastos ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` type AnimalGasto, ` | Declara un tipo con el nombre ` AnimalGasto `. |
| 27 | ` } from "../../services/gastosService"; ` | Completa la declaración o expresión en ` AnimalGasto ` con el fragmento indicado. |
| 29 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 30 | ` listarProveedoresGanado, ` | Incluye ` listarProveedoresGanado ` en la lista de elementos, argumentos o campos actual. |
| 31 | ` listarComprasGanado, ` | Incluye ` listarComprasGanado ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` crearProveedorGanado, ` | Incluye ` crearProveedorGanado ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` crearCompraGanado, ` | Incluye ` crearCompraGanado ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` type ProveedorGanado, ` | Declara un tipo con el nombre ` ProveedorGanado `. |
| 35 | ` type CompraGanado, ` | Declara un tipo con el nombre ` CompraGanado `. |
| 36 | ` } from "../../services/comprasGanadoService"; ` | Completa la declaración o expresión en ` CompraGanado ` con el fragmento indicado. |
| 38 | ` // ========================================== ` | Comentario o separador visual del código. |
| 39 | ` // TIPOS ` | Comentario que describe ` TIPOS `. |
| 40 | ` // ========================================== ` | Comentario o separador visual del código. |
| 42 | ` interface FilaCompra { ` | Declara una interfaz con el nombre ` FilaCompra `. |
| 43 | ` clave: string; ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 44 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 45 | ` precioCompra: string; ` | Especifica el valor o tipo de ` precioCompra ` mediante ` string `. |
| 46 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` // ========================================== ` | Comentario o separador visual del código. |
| 49 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 50 | ` // ========================================== ` | Comentario o separador visual del código. |
| 52 | ` function nuevaFila(): FilaCompra { ` | Declara una función con el nombre ` nuevaFila `. |
| 53 | ` return { ` | Devuelve ` { ` al llamador. |
| 54 | ` clave: crypto.randomUUID(), ` | Especifica el valor o tipo de ` clave ` mediante ` crypto.randomUUID() `. |
| 55 | ` ganadoId: "", ` | Especifica el valor o tipo de ` ganadoId ` mediante ` "" `. |
| 56 | ` precioCompra: "", ` | Especifica el valor o tipo de ` precioCompra ` mediante ` "" `. |
| 57 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` function normalizarPrecio(valor: string): string { ` | Declara una función con el nombre ` normalizarPrecio `. |
| 61 | ` return valor.trim().replace(",", "."); ` | Devuelve ` valor.trim().replace(",", ".") ` al llamador. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` function aCentavos(valor: string): number \| null { ` | Declara una función con el nombre ` aCentavos `. |
| 65 | ` const texto = normalizarPrecio(valor); ` | Invoca ` normalizarPrecio ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 67 | ` const partes = ` | Declara ` partes ` con el tipo o valor que sigue. |
| 68 | ` /^(0\|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.exec(texto); ` | Invoca ` . ` con los argumentos indicados. |
| 70 | ` if (!partes) return null; ` | Decide si ejecuta la rama según ` (!partes) return null; `. |
| 72 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 73 | ` Number(partes[1]) * 100 + ` | Invoca ` Number ` con los argumentos indicados. |
| 74 | ` Number((partes[2] ?? "").padEnd(2, "0")); ` | Invoca ` Number ` con los argumentos indicados. |
| 76 | ` return Number.isSafeInteger(resultado) ` | Devuelve ` Number.isSafeInteger(resultado) ` al llamador. |
| 77 | ` ? resultado ` | Continúa la expresión con ` ? resultado `. |
| 78 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 79 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` function dinero(centavos: number): string { ` | Declara una función con el nombre ` dinero `. |
| 82 | `` return `Bs ${(centavos / 100).toLocaleString( `` | Devuelve `` `Bs ${(centavos / 100).toLocaleString( `` al llamador. |
| 83 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 84 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 86 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 88 | `` )}`; `` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` function fechaHoyBolivia(): string { ` | Declara una función con el nombre ` fechaHoyBolivia `. |
| 92 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 93 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 94 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 95 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 96 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 97 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 99 | ` const buscar = (nombre: string) => ` | Declara ` buscar ` y le asigna ` (nombre: string) => `. |
| 100 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 101 | ` (parte) => parte.type === nombre ` | Completa la declaración o expresión en ` fechaHoyBolivia ` con el fragmento indicado. |
| 102 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` fechaHoyBolivia ` con el fragmento indicado. |
| 104 | `` return `${buscar("year")}-${buscar("month")}-${buscar("day")}`; `` | Devuelve `` `${buscar("year")}-${buscar("month")}-${buscar("day")}` `` al llamador. |
| 105 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` function fechaLegible(valor: string): string { ` | Declara una función con el nombre ` fechaLegible `. |
| 108 | ` if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) { ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) `. |
| 109 | ` return valor; ` | Devuelve ` valor ` al llamador. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | `` const fecha = new Date(`${valor}T12:00:00`); `` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 114 | ` if (Number.isNaN(fecha.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(fecha.getTime())) `. |
| 115 | ` return valor; ` | Devuelve ` valor ` al llamador. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` return new Intl.DateTimeFormat("es-BO", { ` | Devuelve ` new Intl.DateTimeFormat("es-BO", { ` al llamador. |
| 119 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 120 | ` month: "short", ` | Especifica el valor o tipo de ` month ` mediante ` "short" `. |
| 121 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 122 | ` }).format(fecha); ` | Invoca ` .format ` con los argumentos indicados. |
| 123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` // ========================================== ` | Comentario o separador visual del código. |
| 126 | ` // ESTILOS REUTILIZABLES ` | Comentario que describe ` ESTILOS REUTILIZABLES `. |
| 127 | ` // ========================================== ` | Comentario o separador visual del código. |
| 129 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 130 | ` "w-full min-w-0 rounded-xl border border-slate-200 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 131 | ` "bg-white px-4 py-3 text-sm text-slate-900 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 132 | ` "outline-none transition placeholder:text-slate-400 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 133 | ` "hover:border-slate-300 " + ` | Especifica el valor o tipo de ` hover ` mediante ` border-slate-300 " + `. |
| 134 | ` "focus:border-indigo-500 focus:ring-4 " + ` | Especifica el valor o tipo de ` focus ` mediante ` border-indigo-500 focus:ring-4 " + `. |
| 135 | ` "focus:ring-indigo-500/10 " + ` | Especifica el valor o tipo de ` focus ` mediante ` ring-indigo-500/10 " + `. |
| 136 | ` "disabled:bg-slate-100 disabled:text-slate-400"; ` | Especifica el valor o tipo de ` disabled ` mediante ` bg-slate-100 disabled:text-slate-400" `. |
| 138 | ` const etiqueta = ` | Declara ` etiqueta ` con el tipo o valor que sigue. |
| 139 | ` "mb-2 block text-xs font-semibold " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 140 | ` "uppercase tracking-wide text-slate-500"; ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 142 | ` const botonPrincipal = ` | Declara ` botonPrincipal ` con el tipo o valor que sigue. |
| 143 | ` "inline-flex items-center justify-center gap-2 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 144 | ` "rounded-xl bg-indigo-600 px-5 py-3 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 145 | ` "text-sm font-bold text-white shadow-sm " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 146 | ` "transition hover:bg-indigo-700 " + ` | Completa la declaración o expresión en ` fechaLegible ` con el fragmento indicado. |
| 147 | ` "focus-visible:outline-none focus-visible:ring-4 " + ` | Especifica el valor o tipo de ` focus-visible ` mediante ` outline-none focus-visible:ring-4 " + `. |
| 148 | ` "focus-visible:ring-indigo-300 " + ` | Especifica el valor o tipo de ` focus-visible ` mediante ` ring-indigo-300 " + `. |
| 149 | ` "disabled:cursor-not-allowed disabled:opacity-50"; ` | Especifica el valor o tipo de ` disabled ` mediante ` cursor-not-allowed disabled:opacity-50" `. |
| 151 | ` // ========================================== ` | Comentario o separador visual del código. |
| 152 | ` // PÁGINA ` | Comentario que describe ` PÁGINA `. |
| 153 | ` // ========================================== ` | Comentario o separador visual del código. |
| 155 | ` export default function ComprasGanadoPage() { ` | Declara una función con el nombre ` ComprasGanadoPage `. |
| 156 | ` // ======================================== ` | Comentario o separador visual del código. |
| 157 | ` // DATOS ` | Comentario que describe ` DATOS `. |
| 158 | ` // ======================================== ` | Comentario o separador visual del código. |
| 160 | ` const [proveedores, setProveedores] = ` | Declara ` [proveedores, setProveedores] ` con el tipo o valor que sigue. |
| 161 | ` useState<ProveedorGanado[]>([]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 163 | ` const [compras, setCompras] = ` | Declara ` [compras, setCompras] ` con el tipo o valor que sigue. |
| 164 | ` useState<CompraGanado[]>([]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 166 | ` const [animales, setAnimales] = ` | Declara ` [animales, setAnimales] ` con el tipo o valor que sigue. |
| 167 | ` useState<AnimalGasto[]>([]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 169 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 170 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 171 | ` const [guardandoProveedor, setGuardandoProveedor] = ` | Declara ` [guardandoProveedor, setGuardandoProveedor] ` con el tipo o valor que sigue. |
| 172 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 174 | ` const [errorCarga, setErrorCarga] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorCarga, setErrorCarga] `. |
| 175 | ` const [errorFormulario, setErrorFormulario] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorFormulario, setErrorFormulario] `. |
| 176 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 178 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 180 | ` // ======================================== ` | Comentario o separador visual del código. |
| 181 | ` // FORMULARIO DE COMPRA ` | Comentario que describe ` FORMULARIO DE COMPRA `. |
| 182 | ` // ======================================== ` | Comentario o separador visual del código. |
| 184 | ` const [proveedorId, setProveedorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [proveedorId, setProveedorId] `. |
| 185 | ` const [fechaCompra, setFechaCompra] = ` | Declara ` [fechaCompra, setFechaCompra] ` con el tipo o valor que sigue. |
| 186 | ` useState(fechaHoyBolivia); ` | Declara un estado de React y la función para actualizarlo. |
| 188 | ` const [observaciones, setObservaciones] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observaciones, setObservaciones] `. |
| 190 | ` const [detalles, setDetalles] = ` | Declara ` [detalles, setDetalles] ` con el tipo o valor que sigue. |
| 191 | ` useState<FilaCompra[]>([nuevaFila()]); ` | Invoca ` nuevaFila ` con los argumentos indicados. |
| 193 | ` // ======================================== ` | Comentario o separador visual del código. |
| 194 | ` // NUEVO PROVEEDOR ` | Comentario que describe ` NUEVO PROVEEDOR `. |
| 195 | ` // ======================================== ` | Comentario o separador visual del código. |
| 197 | ` const [mostrarProveedor, setMostrarProveedor] = ` | Declara ` [mostrarProveedor, setMostrarProveedor] ` con el tipo o valor que sigue. |
| 198 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 200 | ` const [nombreProveedor, setNombreProveedor] = ` | Declara ` [nombreProveedor, setNombreProveedor] ` con el tipo o valor que sigue. |
| 201 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 203 | ` const [documentoProveedor, setDocumentoProveedor] = ` | Declara ` [documentoProveedor, setDocumentoProveedor] ` con el tipo o valor que sigue. |
| 204 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 206 | ` const [telefonoProveedor, setTelefonoProveedor] = ` | Declara ` [telefonoProveedor, setTelefonoProveedor] ` con el tipo o valor que sigue. |
| 207 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 209 | ` const [direccionProveedor, setDireccionProveedor] = ` | Declara ` [direccionProveedor, setDireccionProveedor] ` con el tipo o valor que sigue. |
| 210 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 212 | ` // ======================================== ` | Comentario o separador visual del código. |
| 213 | ` // HISTORIAL ` | Comentario que describe ` HISTORIAL `. |
| 214 | ` // ======================================== ` | Comentario o separador visual del código. |
| 216 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 217 | ` const [compraExpandida, setCompraExpandida] = ` | Declara ` [compraExpandida, setCompraExpandida] ` con el tipo o valor que sigue. |
| 218 | ` useState<string \| null>(null); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 220 | ` // ======================================== ` | Comentario o separador visual del código. |
| 221 | ` // CARGAR INFORMACIÓN ` | Comentario que describe ` CARGAR INFORMACIÓN `. |
| 222 | ` // ======================================== ` | Comentario o separador visual del código. |
| 224 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 225 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 227 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 228 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 229 | ` setErrorCarga(""); ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 231 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 232 | ` const [ ` | Declara ` [ ` con el tipo o valor que sigue. |
| 233 | ` datosProveedores, ` | Incluye ` datosProveedores ` en la lista de elementos, argumentos o campos actual. |
| 234 | ` datosCompras, ` | Incluye ` datosCompras ` en la lista de elementos, argumentos o campos actual. |
| 235 | ` datosAnimales, ` | Incluye ` datosAnimales ` en la lista de elementos, argumentos o campos actual. |
| 236 | ` ] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 237 | ` listarProveedoresGanado(controlador.signal), ` | Invoca ` listarProveedoresGanado ` con los argumentos indicados. |
| 238 | ` listarComprasGanado(controlador.signal), ` | Invoca ` listarComprasGanado ` con los argumentos indicados. |
| 239 | ` listarAnimalesGastos(controlador.signal), ` | Invoca ` listarAnimalesGastos ` con los argumentos indicados. |
| 240 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 244 | ` setProveedores(datosProveedores); ` | Invoca ` setProveedores ` con los argumentos indicados. |
| 245 | ` setCompras(datosCompras); ` | Invoca ` setCompras ` con los argumentos indicados. |
| 246 | ` setAnimales(datosAnimales); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 247 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 248 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 249 | ` setErrorCarga( ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 250 | ` error instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 251 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 252 | ` : "No se pudo cargar el módulo de compras." ` | Continúa la expresión con ` : "No se pudo cargar el módulo de compras." `. |
| 253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 256 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 257 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 258 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 260 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 264 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 265 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 267 | ` // ======================================== ` | Comentario o separador visual del código. |
| 268 | ` // DATOS DERIVADOS ` | Comentario que describe ` DATOS DERIVADOS `. |
| 269 | ` // ======================================== ` | Comentario o separador visual del código. |
| 271 | ` const animalesComprados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesComprados `. |
| 272 | ` return new Set( ` | Devuelve ` new Set( ` al llamador. |
| 273 | ` compras.flatMap((compra) => ` | Invoca ` compras.flatMap ` con los argumentos indicados. |
| 274 | ` compra.detalles.map( ` | Transforma cada elemento mediante la función indicada. |
| 275 | ` (detalle) => String(detalle.ganadoId) ` | Invoca ` String ` con los argumentos indicados. |
| 276 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 277 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 278 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` }, [compras]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 281 | ` const animalesDisponibles = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesDisponibles `. |
| 282 | ` return animales.filter( ` | Devuelve ` animales.filter( ` al llamador. |
| 283 | ` (animal) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 284 | ` !animalesComprados.has(String(animal.id)) ` | Invoca ` animalesComprados.has ` con los argumentos indicados. |
| 285 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` }, [animales, animalesComprados]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 288 | ` const animalesPorId = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesPorId `. |
| 289 | ` return new Map( ` | Devuelve ` new Map( ` al llamador. |
| 290 | ` animales.map((animal) => [ ` | Transforma cada elemento mediante la función indicada. |
| 291 | ` String(animal.id), ` | Invoca ` String ` con los argumentos indicados. |
| 292 | ` animal, ` | Incluye ` animal ` en la lista de elementos, argumentos o campos actual. |
| 293 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 294 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` }, [animales]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 297 | ` const proveedorSeleccionado = proveedores.find( ` | Invoca ` proveedores.find ` con los argumentos indicados y guarda el resultado en ` proveedorSeleccionado `. |
| 298 | ` (proveedor) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 299 | ` String(proveedor.id) === proveedorId ` | Invoca ` String ` con los argumentos indicados. |
| 300 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` const resumenFormulario = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumenFormulario `. |
| 303 | ` let total = 0; ` | Declara ` total ` y le asigna ` 0 `. |
| 304 | ` let filasConPrecio = 0; ` | Declara ` filasConPrecio ` y le asigna ` 0 `. |
| 305 | ` let valido = true; ` | Declara ` valido ` y le asigna ` true `. |
| 307 | ` for (const detalle of detalles) { ` | Recorre los elementos según ` (const detalle of detalles) `. |
| 308 | ` const precio = aCentavos(detalle.precioCompra); ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` precio `. |
| 310 | ` if (precio === null) { ` | Decide si ejecuta la rama según ` (precio === null) `. |
| 311 | ` valido = false; ` | Asigna o pasa ` false; ` al nombre ` valido `. |
| 312 | ` continue; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 313 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` total += precio; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 316 | ` filasConPrecio += 1; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 317 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 319 | ` return { ` | Devuelve ` { ` al llamador. |
| 320 | ` total, ` | Incluye ` total ` en la lista de elementos, argumentos o campos actual. |
| 321 | ` filasConPrecio, ` | Incluye ` filasConPrecio ` en la lista de elementos, argumentos o campos actual. |
| 322 | ` valido: valido && Number.isSafeInteger(total), ` | Especifica el valor o tipo de ` valido ` mediante ` valido && Number.isSafeInteger(total) `. |
| 323 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` }, [detalles]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 326 | ` const indicadores = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` indicadores `. |
| 327 | ` const total = compras.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` total `. |
| 328 | ` (suma, compra) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 329 | ` suma + (aCentavos(compra.total) ?? 0), ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 330 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 331 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` const cantidadAnimales = compras.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` cantidadAnimales `. |
| 334 | ` (suma, compra) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 335 | ` suma + compra.detalles.length, ` | Incluye ` suma + compra.detalles.length ` en la lista de elementos, argumentos o campos actual. |
| 336 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 337 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` return { ` | Devuelve ` { ` al llamador. |
| 340 | ` totalCompras: compras.length, ` | Especifica el valor o tipo de ` totalCompras ` mediante ` compras.length `. |
| 341 | ` totalAnimales: cantidadAnimales, ` | Especifica el valor o tipo de ` totalAnimales ` mediante ` cantidadAnimales `. |
| 342 | ` totalInversion: total, ` | Especifica el valor o tipo de ` totalInversion ` mediante ` total `. |
| 343 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` }, [compras]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 346 | ` const comprasFiltradas = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` comprasFiltradas `. |
| 347 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 349 | ` if (!texto) return compras; ` | Decide si ejecuta la rama según ` (!texto) return compras; `. |
| 351 | ` return compras.filter( ` | Devuelve ` compras.filter( ` al llamador. |
| 352 | ` (compra) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 353 | ` compra.proveedorNombre ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 354 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 355 | ` .includes(texto) \|\| ` | Invoca ` .includes ` con los argumentos indicados. |
| 356 | ` String(compra.id).includes(texto) \|\| ` | Invoca ` String ` con los argumentos indicados. |
| 357 | ` compra.fechaCompra.includes(texto) ` | Invoca ` compra.fechaCompra.includes ` con los argumentos indicados. |
| 358 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` }, [compras, busqueda]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 361 | ` // ======================================== ` | Comentario o separador visual del código. |
| 362 | ` // FORMULARIO DE ANIMALES ` | Comentario que describe ` FORMULARIO DE ANIMALES `. |
| 363 | ` // ======================================== ` | Comentario o separador visual del código. |
| 365 | ` function modificarDetalle( ` | Declara una función con el nombre ` modificarDetalle `. |
| 366 | ` clave: string, ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 367 | ` campo: "ganadoId" \| "precioCompra", ` | Especifica el valor o tipo de ` campo ` mediante ` "ganadoId" \| "precioCompra" `. |
| 368 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 369 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` setDetalles((anteriores) => ` | Invoca ` setDetalles ` con los argumentos indicados. |
| 371 | ` anteriores.map((detalle) => ` | Transforma cada elemento mediante la función indicada. |
| 372 | ` detalle.clave === clave ` | Completa la declaración o expresión en ` modificarDetalle ` con el fragmento indicado. |
| 373 | ` ? { ` | Continúa la expresión con ` ? { `. |
| 374 | ` ...detalle, ` | Continúa la expresión con ` ...detalle, `. |
| 375 | ` [campo]: valor, ` | Incluye ` [campo]: valor ` en la lista de elementos, argumentos o campos actual. |
| 376 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 377 | ` : detalle ` | Continúa la expresión con ` : detalle `. |
| 378 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 380 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 382 | ` function quitarDetalle(clave: string) { ` | Declara una función con el nombre ` quitarDetalle `. |
| 383 | ` setDetalles((anteriores) => ` | Invoca ` setDetalles ` con los argumentos indicados. |
| 384 | ` anteriores.length === 1 ` | Completa la declaración o expresión en ` quitarDetalle ` con el fragmento indicado. |
| 385 | ` ? [nuevaFila()] ` | Invoca ` nuevaFila ` con los argumentos indicados. |
| 386 | ` : anteriores.filter( ` | Filtra los resultados con los criterios indicados. |
| 387 | ` (detalle) => detalle.clave !== clave ` | Completa la declaración o expresión en ` quitarDetalle ` con el fragmento indicado. |
| 388 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` // ======================================== ` | Comentario o separador visual del código. |
| 393 | ` // CREAR PROVEEDOR ` | Comentario que describe ` CREAR PROVEEDOR `. |
| 394 | ` // ======================================== ` | Comentario o separador visual del código. |
| 396 | ` async function guardarProveedor() { ` | Declara una función con el nombre ` guardarProveedor `. |
| 397 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 398 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 400 | ` if (!nombreProveedor.trim()) { ` | Decide si ejecuta la rama según ` (!nombreProveedor.trim()) `. |
| 401 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 402 | ` "Debes introducir el nombre del proveedor." ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 403 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 405 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` if (guardandoProveedor) return; ` | Decide si ejecuta la rama según ` (guardandoProveedor) return; `. |
| 409 | ` setGuardandoProveedor(true); ` | Invoca ` setGuardandoProveedor ` con los argumentos indicados. |
| 411 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 412 | ` const resultado = await crearProveedorGanado({ ` | Invoca ` crearProveedorGanado ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 413 | ` nombre: nombreProveedor.trim(), ` | Especifica el valor o tipo de ` nombre ` mediante ` nombreProveedor.trim() `. |
| 414 | ` numeroDocumento: ` | Especifica el valor o tipo de ` numeroDocumento ` con el contenido que sigue. |
| 415 | ` documentoProveedor.trim() \|\| null, ` | Quita los espacios al inicio y al final del texto. |
| 416 | ` telefono: telefonoProveedor.trim(), ` | Especifica el valor o tipo de ` telefono ` mediante ` telefonoProveedor.trim() `. |
| 417 | ` direccion: direccionProveedor.trim(), ` | Especifica el valor o tipo de ` direccion ` mediante ` direccionProveedor.trim() `. |
| 418 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 420 | ` if (!resultado.exito \|\| !resultado.proveedor) { ` | Decide si ejecuta la rama según ` (!resultado.exito \|\| !resultado.proveedor) `. |
| 421 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 422 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` setProveedores((anteriores) => ` | Invoca ` setProveedores ` con los argumentos indicados. |
| 425 | ` [...anteriores, resultado.proveedor!].sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 426 | ` (a, b) => a.nombre.localeCompare(b.nombre) ` | Invoca ` a.nombre.localeCompare ` con los argumentos indicados. |
| 427 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 428 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 430 | ` setProveedorId(String(resultado.proveedor.id)); ` | Invoca ` setProveedorId ` con los argumentos indicados. |
| 432 | ` setNombreProveedor(""); ` | Invoca ` setNombreProveedor ` con los argumentos indicados. |
| 433 | ` setDocumentoProveedor(""); ` | Invoca ` setDocumentoProveedor ` con los argumentos indicados. |
| 434 | ` setTelefonoProveedor(""); ` | Invoca ` setTelefonoProveedor ` con los argumentos indicados. |
| 435 | ` setDireccionProveedor(""); ` | Invoca ` setDireccionProveedor ` con los argumentos indicados. |
| 436 | ` setMostrarProveedor(false); ` | Invoca ` setMostrarProveedor ` con los argumentos indicados. |
| 438 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 439 | ` "Proveedor registrado correctamente. Ya puedes continuar con la compra." ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 440 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 441 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 442 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 443 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 444 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 445 | ` : "No se pudo guardar el proveedor." ` | Continúa la expresión con ` : "No se pudo guardar el proveedor." `. |
| 446 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 448 | ` setGuardandoProveedor(false); ` | Invoca ` setGuardandoProveedor ` con los argumentos indicados. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` // ======================================== ` | Comentario o separador visual del código. |
| 453 | ` // REGISTRAR COMPRA ` | Comentario que describe ` REGISTRAR COMPRA `. |
| 454 | ` // ======================================== ` | Comentario o separador visual del código. |
| 456 | ` async function guardarCompra() { ` | Declara una función con el nombre ` guardarCompra `. |
| 457 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 459 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 460 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 462 | ` if (!proveedorId) { ` | Decide si ejecuta la rama según ` (!proveedorId) `. |
| 463 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 464 | ` "Selecciona un proveedor para la compra." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 465 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 467 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` if (!fechaCompra) { ` | Decide si ejecuta la rama según ` (!fechaCompra) `. |
| 470 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 471 | ` "Selecciona la fecha de adquisición." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 472 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 474 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` if (detalles.length === 0) { ` | Decide si ejecuta la rama según ` (detalles.length === 0) `. |
| 477 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 478 | ` "Agrega al menos un animal." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 479 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 480 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 481 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` const ids = new Set<string>(); ` | Declara ` ids ` y le asigna ` new Set<string>() `. |
| 485 | ` for (const detalle of detalles) { ` | Recorre los elementos según ` (const detalle of detalles) `. |
| 486 | ` if (!detalle.ganadoId) { ` | Decide si ejecuta la rama según ` (!detalle.ganadoId) `. |
| 487 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 488 | ` "Selecciona un animal en cada fila." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 489 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 490 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 491 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 493 | ` if (ids.has(detalle.ganadoId)) { ` | Decide si ejecuta la rama según ` (ids.has(detalle.ganadoId)) `. |
| 494 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 495 | ` "No puedes agregar el mismo animal dos veces." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 496 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 498 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` if (animalesComprados.has(detalle.ganadoId)) { ` | Decide si ejecuta la rama según ` (animalesComprados.has(detalle.ganadoId)) `. |
| 501 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 502 | ` "Uno de los animales ya tiene una adquisición registrada." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 503 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 504 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 505 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 507 | ` if (aCentavos(detalle.precioCompra) === null) { ` | Decide si ejecuta la rama según ` (aCentavos(detalle.precioCompra) === null) `. |
| 508 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 509 | ` "Revisa los precios. Deben ser importes no negativos con máximo dos decimales." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 510 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 511 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 512 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 514 | ` ids.add(detalle.ganadoId); ` | Invoca ` ids.add ` con los argumentos indicados. |
| 515 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 517 | ` if (!resumenFormulario.valido) { ` | Decide si ejecuta la rama según ` (!resumenFormulario.valido) `. |
| 518 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 519 | ` "El total contiene importes inválidos." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 520 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 522 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 526 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 527 | ` const resultado = await crearCompraGanado({ ` | Invoca ` crearCompraGanado ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 528 | ` proveedorId, ` | Incluye ` proveedorId ` en la lista de elementos, argumentos o campos actual. |
| 529 | ` fechaCompra, ` | Incluye ` fechaCompra ` en la lista de elementos, argumentos o campos actual. |
| 530 | ` observaciones: observaciones.trim(), ` | Especifica el valor o tipo de ` observaciones ` mediante ` observaciones.trim() `. |
| 531 | ` detalles: detalles.map((detalle) => ({ ` | Especifica el valor o tipo de ` detalles ` mediante ` detalles.map((detalle) => ({ `. |
| 532 | ` ganadoId: detalle.ganadoId, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` detalle.ganadoId `. |
| 533 | ` precioCompra: normalizarPrecio( ` | Especifica el valor o tipo de ` precioCompra ` mediante ` normalizarPrecio( `. |
| 534 | ` detalle.precioCompra ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 535 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 536 | ` })), ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 539 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 540 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 541 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 543 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 544 | `` `Compra #${resultado.compra?.id ?? ""} registrada correctamente.` `` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 545 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 547 | ` setDetalles([nuevaFila()]); ` | Invoca ` setDetalles ` con los argumentos indicados. |
| 548 | ` setObservaciones(""); ` | Invoca ` setObservaciones ` con los argumentos indicados. |
| 549 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 550 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 551 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 552 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 553 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 554 | ` : "No se pudo registrar la compra." ` | Continúa la expresión con ` : "No se pudo registrar la compra." `. |
| 555 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 556 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 557 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 558 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 559 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 561 | ` // ======================================== ` | Comentario o separador visual del código. |
| 562 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 563 | ` // ======================================== ` | Comentario o separador visual del código. |
| 565 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 566 | ` <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900"> ` | Agrupa elementos en un contenedor. |
| 568 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 569 | ` ENCABEZADO ` | Comentario que describe ` ENCABEZADO `. |
| 570 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 572 | ` <section className="flex flex-wrap items-start justify-between gap-5"> ` | Abre el elemento ` section `. |
| 573 | ` <div> ` | Agrupa elementos en un contenedor. |
| 574 | ` <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 575 | ` <span>Finanzas</span> ` | Agrupa contenido dentro de una línea. |
| 576 | ` <span className="text-slate-300">/</span> ` | Agrupa contenido dentro de una línea. |
| 577 | ` <span className="text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 578 | ` Compras de ganado ` | Aporta texto o contenido al elemento abierto. |
| 579 | ` </span> ` | Cierra el elemento ` span `. |
| 580 | ` </div> ` | Cierra el elemento ` div `. |
| 582 | ` <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]"> ` | Muestra el encabezado principal. |
| 583 | ` Compras de ganado ` | Aporta texto o contenido al elemento abierto. |
| 584 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 586 | ` <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500"> ` | Añade un párrafo. |
| 587 | ` Registra las adquisiciones de la finca, ` | Aporta texto o contenido al elemento abierto. |
| 588 | ` controla el costo individual de cada animal ` | Aporta texto o contenido al elemento abierto. |
| 589 | ` y consulta todas las compras realizadas. ` | Aporta texto o contenido al elemento abierto. |
| 590 | ` </p> ` | Cierra el elemento ` p `. |
| 591 | ` </div> ` | Cierra el elemento ` div `. |
| 593 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 594 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 595 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 596 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 597 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 599 | ` className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transitio… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm… `. |
| 600 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 601 | ` <RefreshCw ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 602 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 603 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 604 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` Actualizar datos ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 606 | ` </button> ` | Cierra el elemento ` button `. |
| 607 | ` </section> ` | Cierra el elemento ` section `. |
| 609 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 610 | ` MENSAJES ` | Comentario que describe ` MENSAJES `. |
| 611 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 613 | ` {errorCarga && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 614 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 615 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 616 | ` className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" `. |
| 617 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` <AlertCircle ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 619 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 620 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 621 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 622 | ` <span>{errorCarga}</span> ` | Agrupa contenido dentro de una línea. |
| 623 | ` </div> ` | Cierra el elemento ` div `. |
| 624 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 627 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 628 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 629 | ` className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" `. |
| 630 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 631 | ` <AlertCircle ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 632 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 633 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 634 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` <span>{errorFormulario}</span> ` | Agrupa contenido dentro de una línea. |
| 636 | ` </div> ` | Cierra el elemento ` div `. |
| 637 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 639 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 640 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 641 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 642 | ` className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 643 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 644 | ` <CheckCircle2 size={20} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 645 | ` <span>{mensaje}</span> ` | Agrupa contenido dentro de una línea. |
| 646 | ` </div> ` | Cierra el elemento ` div `. |
| 647 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 649 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 650 | ` INDICADORES ` | Comentario que describe ` INDICADORES `. |
| 651 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 653 | ` <section className="grid gap-4 md:grid-cols-3"> ` | Abre el elemento ` section `. |
| 654 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 655 | ` <div className="flex items-start justify-between"> ` | Agrupa elementos en un contenedor. |
| 656 | ` <span className="text-sm font-medium text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 657 | ` Compras registradas ` | Aporta texto o contenido al elemento abierto. |
| 658 | ` </span> ` | Cierra el elemento ` span `. |
| 659 | ` <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 660 | ` <ShoppingBag size={19} /> ` | Renderiza el componente ` ShoppingBag `. |
| 661 | ` </span> ` | Cierra el elemento ` span `. |
| 662 | ` </div> ` | Cierra el elemento ` div `. |
| 664 | ` <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 665 | ` {cargando ? "—" : indicadores.totalCompras} ` | Aporta texto o contenido al elemento abierto. |
| 666 | ` </p> ` | Cierra el elemento ` p `. |
| 668 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 669 | ` Adquisiciones registradas ` | Aporta texto o contenido al elemento abierto. |
| 670 | ` </p> ` | Cierra el elemento ` p `. |
| 671 | ` </div> ` | Cierra el elemento ` div `. |
| 673 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 674 | ` <div className="flex items-start justify-between"> ` | Agrupa elementos en un contenedor. |
| 675 | ` <span className="text-sm font-medium text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 676 | ` Animales adquiridos ` | Aporta texto o contenido al elemento abierto. |
| 677 | ` </span> ` | Cierra el elemento ` span `. |
| 678 | ` <span className="rounded-xl bg-sky-50 p-2.5 text-sky-600"> ` | Agrupa contenido dentro de una línea. |
| 679 | ` <Beef size={19} /> ` | Renderiza el componente ` Beef `. |
| 680 | ` </span> ` | Cierra el elemento ` span `. |
| 681 | ` </div> ` | Cierra el elemento ` div `. |
| 683 | ` <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 684 | ` {cargando ? "—" : indicadores.totalAnimales} ` | Aporta texto o contenido al elemento abierto. |
| 685 | ` </p> ` | Cierra el elemento ` p `. |
| 687 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 688 | ` Animales con compra registrada ` | Aporta texto o contenido al elemento abierto. |
| 689 | ` </p> ` | Cierra el elemento ` p `. |
| 690 | ` </div> ` | Cierra el elemento ` div `. |
| 692 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 693 | ` <div className="flex items-start justify-between"> ` | Agrupa elementos en un contenedor. |
| 694 | ` <span className="text-sm font-medium text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 695 | ` Inversión registrada ` | Aporta texto o contenido al elemento abierto. |
| 696 | ` </span> ` | Cierra el elemento ` span `. |
| 697 | ` <span className="rounded-xl bg-violet-50 p-2.5 text-violet-600"> ` | Agrupa contenido dentro de una línea. |
| 698 | ` <Wallet size={19} /> ` | Renderiza el componente ` Wallet `. |
| 699 | ` </span> ` | Cierra el elemento ` span `. |
| 700 | ` </div> ` | Cierra el elemento ` div `. |
| 702 | ` <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 703 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 704 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 705 | ` : dinero(indicadores.totalInversion)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 706 | ` </p> ` | Cierra el elemento ` p `. |
| 708 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 709 | ` Costo de adquisición acumulado ` | Aporta texto o contenido al elemento abierto. |
| 710 | ` </p> ` | Cierra el elemento ` p `. |
| 711 | ` </div> ` | Cierra el elemento ` div `. |
| 712 | ` </section> ` | Cierra el elemento ` section `. |
| 714 | ` {/* ====================================== ` | Comentario o separador visual del código. |
| 715 | ` ESTADO DE CARGA ` | Comentario que describe ` ESTADO DE CARGA `. |
| 716 | ` ====================================== */} ` | Comentario o separador visual del código. |
| 718 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 719 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 720 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 721 | ` className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" `. |
| 722 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 723 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 724 | ` size={23} ` | Asigna o pasa ` {23} ` al nombre ` size `. |
| 725 | ` className="animate-spin text-indigo-600" ` | Aplica clases de estilo mediante ` "animate-spin text-indigo-600" `. |
| 726 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 727 | ` Cargando información de compras... ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 728 | ` </div> ` | Cierra el elemento ` div `. |
| 729 | ` ) : errorCarga ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 730 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 731 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 732 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 733 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 734 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 735 | ` className={botonPrincipal} ` | Aplica clases de estilo mediante ` {botonPrincipal} `. |
| 736 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 738 | ` Reintentar ` | Aporta texto o contenido al elemento abierto. |
| 739 | ` </button> ` | Cierra el elemento ` button `. |
| 740 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 741 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 742 | ` {/* ================================== ` | Comentario o separador visual del código. |
| 743 | ` FORMULARIO Y RESUMEN ` | Comentario que describe ` FORMULARIO Y RESUMEN `. |
| 744 | ` ================================== */} ` | Comentario o separador visual del código. |
| 746 | ` <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]"> ` | Agrupa elementos en un contenedor. |
| 748 | ` {/* COLUMNA PRINCIPAL */} ` | Comentario que describe ` COLUMNA PRINCIPAL `. |
| 750 | ` <div className="space-y-5"> ` | Agrupa elementos en un contenedor. |
| 752 | ` {/* DATOS DE ADQUISICIÓN */} ` | Comentario que describe ` DATOS DE ADQUISICIÓN `. |
| 754 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 756 | ` <div className="flex items-center gap-4 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 757 | ` <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600"> ` | Agrupa elementos en un contenedor. |
| 758 | ` 01 ` | Aporta texto o contenido al elemento abierto. |
| 759 | ` </div> ` | Cierra el elemento ` div `. |
| 761 | ` <div> ` | Agrupa elementos en un contenedor. |
| 762 | ` <h2 className="text-base font-bold text-slate-950"> ` | Muestra el encabezado de una sección. |
| 763 | ` Datos de adquisición ` | Aporta texto o contenido al elemento abierto. |
| 764 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 766 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 767 | ` Información general de la compra ` | Aporta texto o contenido al elemento abierto. |
| 768 | ` </p> ` | Cierra el elemento ` p `. |
| 769 | ` </div> ` | Cierra el elemento ` div `. |
| 770 | ` </div> ` | Cierra el elemento ` div `. |
| 772 | ` <div className="space-y-5 p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 773 | ` <div className="grid gap-5 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 775 | ` <label> ` | Etiqueta un campo. |
| 776 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 777 | ` Proveedor ` | Aporta texto o contenido al elemento abierto. |
| 778 | ` </span> ` | Cierra el elemento ` span `. |
| 780 | ` <select ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 781 | ` value={proveedorId} ` | Establece el valor mostrado o seleccionado mediante ` {proveedorId} `. |
| 782 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 783 | ` setProveedorId(e.target.value) ` | Invoca ` setProveedorId ` con los argumentos indicados. |
| 784 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 785 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 786 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 787 | ` <option value=""> ` | Define una opción seleccionable. |
| 788 | ` Seleccionar proveedor ` | Aporta texto o contenido al elemento abierto. |
| 789 | ` </option> ` | Cierra el elemento ` option `. |
| 791 | ` {proveedores ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 792 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 793 | ` (proveedor) => proveedor.activo ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 794 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 795 | ` .map((proveedor) => ( ` | Transforma cada elemento mediante la función indicada. |
| 796 | ` <option ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 797 | ` key={proveedor.id} ` | Identifica el elemento dentro de la lista de React mediante ` {proveedor.id} `. |
| 798 | ` value={proveedor.id} ` | Establece el valor mostrado o seleccionado mediante ` {proveedor.id} `. |
| 799 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 800 | ` {proveedor.nombre} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 801 | ` </option> ` | Cierra el elemento ` option `. |
| 802 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` </select> ` | Cierra el elemento ` select `. |
| 804 | ` </label> ` | Cierra el elemento ` label `. |
| 806 | ` <label> ` | Etiqueta un campo. |
| 807 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 808 | ` Fecha de adquisición ` | Aporta texto o contenido al elemento abierto. |
| 809 | ` </span> ` | Cierra el elemento ` span `. |
| 811 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 812 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 813 | ` value={fechaCompra} ` | Establece el valor mostrado o seleccionado mediante ` {fechaCompra} `. |
| 814 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 815 | ` setFechaCompra(e.target.value) ` | Invoca ` setFechaCompra ` con los argumentos indicados. |
| 816 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 818 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` </label> ` | Cierra el elemento ` label `. |
| 820 | ` </div> ` | Cierra el elemento ` div `. |
| 822 | ` {/* NUEVO PROVEEDOR */} ` | Comentario que describe ` NUEVO PROVEEDOR `. |
| 824 | ` <div> ` | Agrupa elementos en un contenedor. |
| 825 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 827 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 828 | ` setMostrarProveedor( ` | Invoca ` setMostrarProveedor ` con los argumentos indicados. |
| 829 | ` (actual) => !actual ` | Aporta texto o contenido al elemento abierto. |
| 830 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 831 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 832 | ` className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800" `. |
| 833 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 834 | ` {mostrarProveedor ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 835 | ` <X size={16} /> ` | Renderiza el componente ` X `. |
| 836 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` <Plus size={16} /> ` | Renderiza el componente ` Plus `. |
| 838 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 840 | ` {mostrarProveedor ` | Aporta texto o contenido al elemento abierto. |
| 841 | ` ? "Cancelar nuevo proveedor" ` | Continúa la expresión con ` ? "Cancelar nuevo proveedor" `. |
| 842 | ` : "Registrar un nuevo proveedor"} ` | Continúa la expresión con ` : "Registrar un nuevo proveedor"} `. |
| 843 | ` </button> ` | Cierra el elemento ` button `. |
| 844 | ` </div> ` | Cierra el elemento ` div `. |
| 846 | ` {mostrarProveedor && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 847 | ` <div className="space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 848 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 849 | ` <UserRound ` | Aporta texto o contenido al elemento abierto. |
| 850 | ` size={18} ` | Configura el atributo ` size ` mediante ` {18} `. |
| 851 | ` className="text-indigo-600" ` | Aplica clases de estilo mediante ` "text-indigo-600" `. |
| 852 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 854 | ` <h3 className="text-sm font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 855 | ` Nuevo proveedor ` | Aporta texto o contenido al elemento abierto. |
| 856 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 857 | ` </div> ` | Cierra el elemento ` div `. |
| 859 | ` <div className="grid gap-4 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 860 | ` <label> ` | Etiqueta un campo. |
| 861 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 862 | ` Nombre completo * ` | Aporta texto o contenido al elemento abierto. |
| 863 | ` </span> ` | Cierra el elemento ` span `. |
| 865 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 866 | ` value={nombreProveedor} ` | Establece el valor mostrado o seleccionado mediante ` {nombreProveedor} `. |
| 867 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 868 | ` setNombreProveedor( ` | Invoca ` setNombreProveedor ` con los argumentos indicados. |
| 869 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 870 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 871 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 872 | ` maxLength={160} ` | Asigna o pasa ` {160} ` al nombre ` maxLength `. |
| 873 | ` placeholder="Nombre del proveedor" ` | Asigna o pasa ` "Nombre del proveedor" ` al nombre ` placeholder `. |
| 874 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 875 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 876 | ` </label> ` | Cierra el elemento ` label `. |
| 878 | ` <label> ` | Etiqueta un campo. |
| 879 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 880 | ` CI / NIT ` | Aporta texto o contenido al elemento abierto. |
| 881 | ` </span> ` | Cierra el elemento ` span `. |
| 883 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 884 | ` value={documentoProveedor} ` | Establece el valor mostrado o seleccionado mediante ` {documentoProveedor} `. |
| 885 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 886 | ` setDocumentoProveedor( ` | Invoca ` setDocumentoProveedor ` con los argumentos indicados. |
| 887 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 888 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 889 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 890 | ` maxLength={40} ` | Asigna o pasa ` {40} ` al nombre ` maxLength `. |
| 891 | ` placeholder="Opcional" ` | Asigna o pasa ` "Opcional" ` al nombre ` placeholder `. |
| 892 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 893 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 894 | ` </label> ` | Cierra el elemento ` label `. |
| 896 | ` <label> ` | Etiqueta un campo. |
| 897 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 898 | ` Teléfono ` | Aporta texto o contenido al elemento abierto. |
| 899 | ` </span> ` | Cierra el elemento ` span `. |
| 901 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 902 | ` value={telefonoProveedor} ` | Establece el valor mostrado o seleccionado mediante ` {telefonoProveedor} `. |
| 903 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 904 | ` setTelefonoProveedor( ` | Invoca ` setTelefonoProveedor ` con los argumentos indicados. |
| 905 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 906 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 907 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 908 | ` maxLength={30} ` | Asigna o pasa ` {30} ` al nombre ` maxLength `. |
| 909 | ` placeholder="Número de contacto" ` | Asigna o pasa ` "Número de contacto" ` al nombre ` placeholder `. |
| 910 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 911 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 912 | ` </label> ` | Cierra el elemento ` label `. |
| 914 | ` <label> ` | Etiqueta un campo. |
| 915 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 916 | ` Dirección ` | Aporta texto o contenido al elemento abierto. |
| 917 | ` </span> ` | Cierra el elemento ` span `. |
| 919 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 920 | ` value={direccionProveedor} ` | Establece el valor mostrado o seleccionado mediante ` {direccionProveedor} `. |
| 921 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 922 | ` setDireccionProveedor( ` | Invoca ` setDireccionProveedor ` con los argumentos indicados. |
| 923 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 924 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 926 | ` maxLength={250} ` | Asigna o pasa ` {250} ` al nombre ` maxLength `. |
| 927 | ` placeholder="Ubicación del proveedor" ` | Asigna o pasa ` "Ubicación del proveedor" ` al nombre ` placeholder `. |
| 928 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 929 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 930 | ` </label> ` | Cierra el elemento ` label `. |
| 931 | ` </div> ` | Cierra el elemento ` div `. |
| 933 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 934 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 935 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 936 | ` void guardarProveedor() ` | Invoca ` guardarProveedor ` con los argumentos indicados. |
| 937 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 938 | ` disabled={guardandoProveedor} ` | Determina si el control está deshabilitado mediante ` {guardandoProveedor} `. |
| 939 | ` className={botonPrincipal} ` | Aplica clases de estilo mediante ` {botonPrincipal} `. |
| 940 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 941 | ` {guardandoProveedor ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 942 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 943 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 944 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 945 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 946 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 947 | ` <CheckCircle2 size={17} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 948 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 950 | ` {guardandoProveedor ` | Aporta texto o contenido al elemento abierto. |
| 951 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 952 | ` : "Guardar proveedor"} ` | Continúa la expresión con ` : "Guardar proveedor"} `. |
| 953 | ` </button> ` | Cierra el elemento ` button `. |
| 954 | ` </div> ` | Cierra el elemento ` div `. |
| 955 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 957 | ` <label className="block"> ` | Etiqueta un campo. |
| 958 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 959 | ` Observaciones ` | Aporta texto o contenido al elemento abierto. |
| 960 | ` </span> ` | Cierra el elemento ` span `. |
| 962 | ` <textarea ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 963 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 964 | ` value={observaciones} ` | Establece el valor mostrado o seleccionado mediante ` {observaciones} `. |
| 965 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 966 | ` setObservaciones(e.target.value) ` | Invoca ` setObservaciones ` con los argumentos indicados. |
| 967 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 968 | ` placeholder="Detalles adicionales de esta adquisición..." ` | Asigna o pasa ` "Detalles adicionales de esta adquisición..." ` al nombre ` placeholder `. |
| 969 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 970 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 971 | ` </label> ` | Cierra el elemento ` label `. |
| 972 | ` </div> ` | Cierra el elemento ` div `. |
| 973 | ` </section> ` | Cierra el elemento ` section `. |
| 975 | ` {/* ANIMALES ADQUIRIDOS */} ` | Comentario que describe ` ANIMALES ADQUIRIDOS `. |
| 977 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 978 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 979 | ` <div className="flex items-center gap-4"> ` | Agrupa elementos en un contenedor. |
| 980 | ` <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600"> ` | Agrupa elementos en un contenedor. |
| 981 | ` 02 ` | Aporta texto o contenido al elemento abierto. |
| 982 | ` </div> ` | Cierra el elemento ` div `. |
| 984 | ` <div> ` | Agrupa elementos en un contenedor. |
| 985 | ` <h2 className="text-base font-bold text-slate-950"> ` | Muestra el encabezado de una sección. |
| 986 | ` Animales adquiridos ` | Aporta texto o contenido al elemento abierto. |
| 987 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 989 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 990 | ` Selecciona los animales y sus precios ` | Aporta texto o contenido al elemento abierto. |
| 991 | ` </p> ` | Cierra el elemento ` p `. |
| 992 | ` </div> ` | Cierra el elemento ` div `. |
| 993 | ` </div> ` | Cierra el elemento ` div `. |
| 995 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 996 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 997 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 998 | ` setDetalles((anteriores) => [ ` | Invoca ` setDetalles ` con los argumentos indicados. |
| 999 | ` ...anteriores, ` | Continúa la expresión con ` ...anteriores, `. |
| 1000 | ` nuevaFila(), ` | Invoca ` nuevaFila ` con los argumentos indicados. |
| 1001 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 1002 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1003 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1004 | ` animalesDisponibles.length === 0 ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1005 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1006 | ` className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-xs font-bold text-indigo-600 transition hover:bg… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-xs font-bold text-indigo-600 transitio… `. |
| 1007 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1008 | ` <Plus size={16} /> ` | Renderiza el componente ` Plus `. |
| 1009 | ` Añadir animal ` | Aporta texto o contenido al elemento abierto. |
| 1010 | ` </button> ` | Cierra el elemento ` button `. |
| 1011 | ` </div> ` | Cierra el elemento ` div `. |
| 1013 | ` <div className="space-y-4 p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 1014 | ` <div className="hidden grid-cols-[36px_minmax(0,1fr)_170px_42px] items-center gap-3 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 md:… ` | Agrupa elementos en un contenedor. |
| 1015 | ` <span>N.º</span> ` | Agrupa contenido dentro de una línea. |
| 1016 | ` <span>Animal</span> ` | Agrupa contenido dentro de una línea. |
| 1017 | ` <span>Precio (Bs)</span> ` | Agrupa contenido dentro de una línea. |
| 1018 | ` <span /> ` | Agrupa contenido dentro de una línea. |
| 1019 | ` </div> ` | Cierra el elemento ` div `. |
| 1021 | ` {detalles.map((detalle, indice) => { ` | Transforma cada elemento mediante la función indicada. |
| 1022 | ` const seleccionados = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` seleccionados `. |
| 1023 | ` detalles ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1024 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 1025 | ` (otro) => ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1026 | ` otro.clave !== detalle.clave ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1027 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1028 | ` .map((otro) => otro.ganadoId) ` | Transforma cada elemento mediante la función indicada. |
| 1029 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1031 | ` const opciones = animalesDisponibles.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` opciones `. |
| 1032 | ` (animal) => ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1033 | ` !seleccionados.has( ` | Invoca ` seleccionados.has ` con los argumentos indicados. |
| 1034 | ` String(animal.id) ` | Invoca ` String ` con los argumentos indicados. |
| 1035 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1036 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1039 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1040 | ` key={detalle.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {detalle.clave} `. |
| 1041 | ` className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 md:grid-cols-[36px_minmax(0,1fr)_170px_42px] md:items-center md:border-transpa… ` | Aplica clases de estilo mediante ` "grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 md:grid-cols-[36px_minmax(0,1fr)_170px_42px] md:items-center md:bord… `. |
| 1042 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1043 | ` <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xs font-bold text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1044 | ` {String(indice + 1).padStart(2, "0")} ` | Invoca ` String ` con los argumentos indicados. |
| 1045 | ` </span> ` | Cierra el elemento ` span `. |
| 1047 | ` <select ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1048 | `` aria-label={`Animal ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Animal ${indice + 1}`} ``. |
| 1049 | ` value={detalle.ganadoId} ` | Establece el valor mostrado o seleccionado mediante ` {detalle.ganadoId} `. |
| 1050 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1051 | ` modificarDetalle( ` | Invoca ` modificarDetalle ` con los argumentos indicados. |
| 1052 | ` detalle.clave, ` | Incluye ` detalle.clave ` en la lista de elementos, argumentos o campos actual. |
| 1053 | ` "ganadoId", ` | Incluye ` "ganadoId" ` en la lista de elementos, argumentos o campos actual. |
| 1054 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1055 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1056 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1057 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1058 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1059 | ` <option value=""> ` | Define una opción seleccionable. |
| 1060 | ` Seleccionar animal ` | Aporta texto o contenido al elemento abierto. |
| 1061 | ` </option> ` | Cierra el elemento ` option `. |
| 1063 | ` {opciones.map((animal) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1064 | ` <option ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1065 | ` key={animal.id} ` | Identifica el elemento dentro de la lista de React mediante ` {animal.id} `. |
| 1066 | ` value={animal.id} ` | Establece el valor mostrado o seleccionado mediante ` {animal.id} `. |
| 1067 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1068 | ` {animal.codigo} —{" "} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1069 | ` {animal.nombreIdentificador \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1070 | ` "Sin nombre"} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1071 | ` </option> ` | Cierra el elemento ` option `. |
| 1072 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1073 | ` </select> ` | Cierra el elemento ` select `. |
| 1075 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1076 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 1077 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1078 | `` aria-label={`Precio de compra ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Precio de compra ${indice + 1}`} ``. |
| 1079 | ` placeholder="0.00" ` | Asigna o pasa ` "0.00" ` al nombre ` placeholder `. |
| 1080 | ` value={detalle.precioCompra} ` | Establece el valor mostrado o seleccionado mediante ` {detalle.precioCompra} `. |
| 1081 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1082 | ` modificarDetalle( ` | Invoca ` modificarDetalle ` con los argumentos indicados. |
| 1083 | ` detalle.clave, ` | Incluye ` detalle.clave ` en la lista de elementos, argumentos o campos actual. |
| 1084 | ` "precioCompra", ` | Incluye ` "precioCompra" ` en la lista de elementos, argumentos o campos actual. |
| 1085 | ` e.target.value ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1086 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1087 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1088 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1089 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1091 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1092 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1093 | `` aria-label={`Eliminar animal ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Eliminar animal ${indice + 1}`} ``. |
| 1094 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1095 | ` quitarDetalle(detalle.clave) ` | Invoca ` quitarDetalle ` con los argumentos indicados. |
| 1096 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1097 | ` className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" ` | Aplica clases de estilo mediante ` "flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" `. |
| 1098 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1099 | ` <Trash2 size={18} /> ` | Renderiza el componente ` Trash2 `. |
| 1100 | ` </button> ` | Cierra el elemento ` button `. |
| 1101 | ` </div> ` | Cierra el elemento ` div `. |
| 1102 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1103 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 1105 | ` {animalesDisponibles.length === 0 && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1106 | ` <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-800"> ` | Agrupa elementos en un contenedor. |
| 1107 | ` No hay animales sin una adquisición ` | Aporta texto o contenido al elemento abierto. |
| 1108 | ` registrada. Primero puedes agregar ` | Aporta texto o contenido al elemento abierto. |
| 1109 | ` nuevos animales desde{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1110 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 1111 | ` to="/ganado" ` | Indica la ruta de destino mediante ` "/ganado" `. |
| 1112 | ` className="font-bold underline" ` | Aplica clases de estilo mediante ` "font-bold underline" `. |
| 1113 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1114 | ` Gestión de ganado ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1115 | ` </Link>. ` | Cierra el elemento ` Link `. |
| 1116 | ` </div> ` | Cierra el elemento ` div `. |
| 1117 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1119 | ` <p className="text-xs leading-5 text-slate-400"> ` | Añade un párrafo. |
| 1120 | ` Cada animal puede tener una sola ` | Aporta texto o contenido al elemento abierto. |
| 1121 | ` adquisición registrada en esta versión ` | Aporta texto o contenido al elemento abierto. |
| 1122 | ` del sistema. ` | Aporta texto o contenido al elemento abierto. |
| 1123 | ` </p> ` | Cierra el elemento ` p `. |
| 1124 | ` </div> ` | Cierra el elemento ` div `. |
| 1125 | ` </section> ` | Cierra el elemento ` section `. |
| 1126 | ` </div> ` | Cierra el elemento ` div `. |
| 1128 | ` {/* ================================== ` | Comentario o separador visual del código. |
| 1129 | ` RESUMEN LATERAL ` | Comentario que describe ` RESUMEN LATERAL `. |
| 1130 | ` ================================== */} ` | Comentario o separador visual del código. |
| 1132 | ` <aside className="space-y-4 xl:sticky xl:top-6"> ` | Abre el elemento ` aside `. |
| 1133 | ` <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 1134 | ` <div className="border-b border-slate-100 px-5 py-5"> ` | Agrupa elementos en un contenedor. |
| 1135 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 1136 | ` <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600"> ` | Agrupa elementos en un contenedor. |
| 1137 | ` <ClipboardList size={20} /> ` | Renderiza el componente ` ClipboardList `. |
| 1138 | ` </div> ` | Cierra el elemento ` div `. |
| 1140 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1141 | ` <h2 className="text-sm font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 1142 | ` Resumen de compra ` | Aporta texto o contenido al elemento abierto. |
| 1143 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1145 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 1146 | ` Revisa antes de registrar ` | Aporta texto o contenido al elemento abierto. |
| 1147 | ` </p> ` | Cierra el elemento ` p `. |
| 1148 | ` </div> ` | Cierra el elemento ` div `. |
| 1149 | ` </div> ` | Cierra el elemento ` div `. |
| 1150 | ` </div> ` | Cierra el elemento ` div `. |
| 1152 | ` <div className="space-y-5 p-5"> ` | Agrupa elementos en un contenedor. |
| 1153 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1154 | ` <p className="text-xs font-semibold uppercase tracking-wide text-slate-400"> ` | Añade un párrafo. |
| 1155 | ` Total de adquisición ` | Aporta texto o contenido al elemento abierto. |
| 1156 | ` </p> ` | Cierra el elemento ` p `. |
| 1158 | ` <p className="mt-2 break-words text-[32px] font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 1159 | ` {resumenFormulario.valido ` | Aporta texto o contenido al elemento abierto. |
| 1160 | ` ? dinero(resumenFormulario.total) ` | Invoca ` dinero ` con los argumentos indicados. |
| 1161 | ` : "Importe inválido"} ` | Continúa la expresión con ` : "Importe inválido"} `. |
| 1162 | ` </p> ` | Cierra el elemento ` p `. |
| 1163 | ` </div> ` | Cierra el elemento ` div `. |
| 1165 | ` <div className="space-y-3 border-y border-slate-100 py-5"> ` | Agrupa elementos en un contenedor. |
| 1166 | ` <div className="flex items-start justify-between gap-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 1167 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1168 | ` Proveedor ` | Aporta texto o contenido al elemento abierto. |
| 1169 | ` </span> ` | Cierra el elemento ` span `. |
| 1171 | ` <strong className="max-w-[170px] text-right text-slate-800"> ` | Abre el elemento ` strong `. |
| 1172 | ` {proveedorSeleccionado?.nombre ?? ` | Aporta texto o contenido al elemento abierto. |
| 1173 | ` "Sin seleccionar"} ` | Aporta texto o contenido al elemento abierto. |
| 1174 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1175 | ` </div> ` | Cierra el elemento ` div `. |
| 1177 | ` <div className="flex items-center justify-between gap-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 1178 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1179 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1180 | ` </span> ` | Cierra el elemento ` span `. |
| 1182 | ` <strong className="text-slate-800"> ` | Abre el elemento ` strong `. |
| 1183 | ` {fechaLegible(fechaCompra)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 1184 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1185 | ` </div> ` | Cierra el elemento ` div `. |
| 1187 | ` <div className="flex items-center justify-between gap-4 text-sm"> ` | Agrupa elementos en un contenedor. |
| 1188 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1189 | ` Animales ` | Aporta texto o contenido al elemento abierto. |
| 1190 | ` </span> ` | Cierra el elemento ` span `. |
| 1192 | ` <strong className="text-slate-800"> ` | Abre el elemento ` strong `. |
| 1193 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1194 | ` detalles.filter( ` | Filtra los resultados con los criterios indicados. |
| 1195 | ` (detalle) => detalle.ganadoId ` | Aporta texto o contenido al elemento abierto. |
| 1196 | ` ).length ` | Aporta texto o contenido al elemento abierto. |
| 1197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1198 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1199 | ` </div> ` | Cierra el elemento ` div `. |
| 1200 | ` </div> ` | Cierra el elemento ` div `. |
| 1202 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1203 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1204 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1205 | ` void guardarCompra() ` | Invoca ` guardarCompra ` con los argumentos indicados. |
| 1206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1207 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1208 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1209 | ` animalesDisponibles.length === 0 ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1210 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1211 | `` className={`${botonPrincipal} w-full`} `` | Aplica clases de estilo mediante `` {`${botonPrincipal} w-full`} ``. |
| 1212 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1213 | ` {guardando ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1214 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1215 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 1216 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1217 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1218 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1219 | ` <CheckCircle2 size={18} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 1220 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1222 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 1223 | ` ? "Registrando compra..." ` | Continúa la expresión con ` ? "Registrando compra..." `. |
| 1224 | ` : "Registrar compra"} ` | Continúa la expresión con ` : "Registrar compra"} `. |
| 1225 | ` {!guardando && <ArrowRight size={17} />} ` | Aporta texto o contenido al elemento abierto. |
| 1226 | ` </button> ` | Cierra el elemento ` button `. |
| 1228 | ` <p className="text-center text-xs leading-5 text-slate-400"> ` | Añade un párrafo. |
| 1229 | ` La operación registra el costo de ` | Aporta texto o contenido al elemento abierto. |
| 1230 | ` adquisición, no un pago realizado. ` | Aporta texto o contenido al elemento abierto. |
| 1231 | ` </p> ` | Cierra el elemento ` p `. |
| 1232 | ` </div> ` | Cierra el elemento ` div `. |
| 1233 | ` </div> ` | Cierra el elemento ` div `. |
| 1235 | ` <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5"> ` | Agrupa elementos en un contenedor. |
| 1236 | ` <p className="text-xs font-bold uppercase tracking-wider text-indigo-500"> ` | Añade un párrafo. |
| 1237 | ` Control económico ` | Aporta texto o contenido al elemento abierto. |
| 1238 | ` </p> ` | Cierra el elemento ` p `. |
| 1240 | ` <p className="mt-2 text-sm font-semibold text-slate-800"> ` | Añade un párrafo. |
| 1241 | ` Mantén la inversión organizada. ` | Aporta texto o contenido al elemento abierto. |
| 1242 | ` </p> ` | Cierra el elemento ` p `. |
| 1244 | ` <p className="mt-2 text-xs leading-6 text-slate-500"> ` | Añade un párrafo. |
| 1245 | ` Los precios de adquisición se utilizarán ` | Aporta texto o contenido al elemento abierto. |
| 1246 | ` para los futuros cálculos de rentabilidad ` | Aporta texto o contenido al elemento abierto. |
| 1247 | ` por animal y por lote. ` | Aporta texto o contenido al elemento abierto. |
| 1248 | ` </p> ` | Cierra el elemento ` p `. |
| 1249 | ` </div> ` | Cierra el elemento ` div `. |
| 1250 | ` </aside> ` | Cierra el elemento ` aside `. |
| 1251 | ` </div> ` | Cierra el elemento ` div `. |
| 1253 | ` {/* ================================== ` | Comentario o separador visual del código. |
| 1254 | ` HISTORIAL DE COMPRAS ` | Comentario que describe ` HISTORIAL DE COMPRAS `. |
| 1255 | ` ================================== */} ` | Comentario o separador visual del código. |
| 1257 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1258 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 1259 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1260 | ` <h2 className="text-lg font-bold text-slate-950"> ` | Muestra el encabezado de una sección. |
| 1261 | ` Historial de compras ` | Aporta texto o contenido al elemento abierto. |
| 1262 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1264 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1265 | ` Consulta los registros y los animales ` | Aporta texto o contenido al elemento abierto. |
| 1266 | ` de cada adquisición. ` | Aporta texto o contenido al elemento abierto. |
| 1267 | ` </p> ` | Cierra el elemento ` p `. |
| 1268 | ` </div> ` | Cierra el elemento ` div `. |
| 1270 | ` <div className="relative w-full sm:w-64"> ` | Agrupa elementos en un contenedor. |
| 1271 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 1272 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 1273 | ` className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" `. |
| 1274 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1276 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1277 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 1278 | ` placeholder="Buscar proveedor o compra..." ` | Asigna o pasa ` "Buscar proveedor o compra..." ` al nombre ` placeholder `. |
| 1279 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 1280 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1281 | ` setBusqueda(e.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 1282 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1283 | ` className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-in… ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 foc… `. |
| 1284 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1285 | ` </div> ` | Cierra el elemento ` div `. |
| 1286 | ` </div> ` | Cierra el elemento ` div `. |
| 1288 | ` {comprasFiltradas.length === 0 ? ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1289 | ` <div className="px-6 py-14 text-center"> ` | Agrupa elementos en un contenedor. |
| 1290 | ` <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 1291 | ` <ShoppingBag size={27} /> ` | Renderiza el componente ` ShoppingBag `. |
| 1292 | ` </div> ` | Cierra el elemento ` div `. |
| 1294 | ` <p className="mt-4 font-semibold text-slate-800"> ` | Añade un párrafo. |
| 1295 | ` {compras.length === 0 ` | Aporta texto o contenido al elemento abierto. |
| 1296 | ` ? "Todavía no hay compras registradas" ` | Continúa la expresión con ` ? "Todavía no hay compras registradas" `. |
| 1297 | ` : "No se encontraron resultados"} ` | Continúa la expresión con ` : "No se encontraron resultados"} `. |
| 1298 | ` </p> ` | Cierra el elemento ` p `. |
| 1300 | ` <p className="mt-2 text-sm text-slate-400"> ` | Añade un párrafo. |
| 1301 | ` {compras.length === 0 ` | Aporta texto o contenido al elemento abierto. |
| 1302 | ` ? "Las nuevas adquisiciones aparecerán aquí." ` | Continúa la expresión con ` ? "Las nuevas adquisiciones aparecerán aquí." `. |
| 1303 | ` : "Prueba con otro nombre o número de compra."} ` | Continúa la expresión con ` : "Prueba con otro nombre o número de compra."} `. |
| 1304 | ` </p> ` | Cierra el elemento ` p `. |
| 1305 | ` </div> ` | Cierra el elemento ` div `. |
| 1306 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1307 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 1308 | ` <table className="w-full min-w-[700px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 1309 | ` <thead className="bg-slate-50"> ` | Agrupa las filas de encabezado. |
| 1310 | ` <tr className="text-xs uppercase tracking-wide text-slate-500"> ` | Define una fila de la tabla. |
| 1311 | ` <th className="px-6 py-4 font-semibold"> ` | Define una celda de encabezado. |
| 1312 | ` Compra ` | Aporta texto o contenido al elemento abierto. |
| 1313 | ` </th> ` | Cierra el elemento ` th `. |
| 1315 | ` <th className="px-6 py-4 font-semibold"> ` | Define una celda de encabezado. |
| 1316 | ` Proveedor ` | Aporta texto o contenido al elemento abierto. |
| 1317 | ` </th> ` | Cierra el elemento ` th `. |
| 1319 | ` <th className="px-6 py-4 font-semibold"> ` | Define una celda de encabezado. |
| 1320 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1321 | ` </th> ` | Cierra el elemento ` th `. |
| 1323 | ` <th className="px-6 py-4 text-center font-semibold"> ` | Define una celda de encabezado. |
| 1324 | ` Animales ` | Aporta texto o contenido al elemento abierto. |
| 1325 | ` </th> ` | Cierra el elemento ` th `. |
| 1327 | ` <th className="px-6 py-4 text-right font-semibold"> ` | Define una celda de encabezado. |
| 1328 | ` Total ` | Aporta texto o contenido al elemento abierto. |
| 1329 | ` </th> ` | Cierra el elemento ` th `. |
| 1331 | ` <th className="px-6 py-4" /> ` | Define una celda de encabezado. |
| 1332 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1333 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1335 | ` {comprasFiltradas.map((compra) => { ` | Transforma cada elemento mediante la función indicada. |
| 1336 | ` const expandida = ` | Declara ` expandida ` con el tipo o valor que sigue. |
| 1337 | ` compraExpandida === compra.id; ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1339 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1340 | ` <tbody ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1341 | ` key={compra.id} ` | Identifica el elemento dentro de la lista de React mediante ` {compra.id} `. |
| 1342 | ` className="border-t border-slate-100" ` | Aplica clases de estilo mediante ` "border-t border-slate-100" `. |
| 1343 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1344 | ` <tr className="transition hover:bg-slate-50/70"> ` | Define una fila de la tabla. |
| 1345 | ` <td className="px-6 py-4"> ` | Define una celda de datos. |
| 1346 | ` <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-indigo-700"> ` | Agrupa contenido dentro de una línea. |
| 1347 | ` #{compra.id} ` | Comentario que describe ` compra.id `. |
| 1348 | ` </span> ` | Cierra el elemento ` span `. |
| 1349 | ` </td> ` | Cierra el elemento ` td `. |
| 1351 | ` <td className="px-6 py-4 font-semibold text-slate-800"> ` | Define una celda de datos. |
| 1352 | ` {compra.proveedorNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1353 | ` </td> ` | Cierra el elemento ` td `. |
| 1355 | ` <td className="px-6 py-4 text-slate-500"> ` | Define una celda de datos. |
| 1356 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 1357 | ` <CalendarDays size={15} /> ` | Renderiza el componente ` CalendarDays `. |
| 1358 | ` {fechaLegible(compra.fechaCompra)} ` | Invoca ` fechaLegible ` con los argumentos indicados. |
| 1359 | ` </span> ` | Cierra el elemento ` span `. |
| 1360 | ` </td> ` | Cierra el elemento ` td `. |
| 1362 | ` <td className="px-6 py-4 text-center text-slate-600"> ` | Define una celda de datos. |
| 1363 | ` {compra.detalles.length} ` | Aporta texto o contenido al elemento abierto. |
| 1364 | ` </td> ` | Cierra el elemento ` td `. |
| 1366 | ` <td className="px-6 py-4 text-right font-bold text-slate-900"> ` | Define una celda de datos. |
| 1367 | ` {dinero( ` | Invoca ` dinero ` con los argumentos indicados. |
| 1368 | ` aCentavos(compra.total) ?? 0 ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 1369 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1370 | ` </td> ` | Cierra el elemento ` td `. |
| 1372 | ` <td className="px-6 py-4 text-right"> ` | Define una celda de datos. |
| 1373 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1374 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1375 | ` aria-expanded={expandida} ` | Configura el atributo ` aria-expanded ` mediante ` {expandida} `. |
| 1376 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1377 | ` setCompraExpandida( ` | Invoca ` setCompraExpandida ` con los argumentos indicados. |
| 1378 | ` expandida ` | Aporta texto o contenido al elemento abierto. |
| 1379 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 1380 | ` : compra.id ` | Continúa la expresión con ` : compra.id `. |
| 1381 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1382 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1383 | ` className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800" `. |
| 1384 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1385 | ` {expandida ? "Cerrar" : "Ver"} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1386 | ` <ChevronDown ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1387 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 1388 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 1389 | ` expandida ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1390 | ` ? "rotate-180" ` | Continúa la expresión con ` ? "rotate-180" `. |
| 1391 | ` : "" ` | Continúa la expresión con ` : "" `. |
| 1392 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1393 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1394 | ` </button> ` | Cierra el elemento ` button `. |
| 1395 | ` </td> ` | Cierra el elemento ` td `. |
| 1396 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1398 | ` {expandida && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1399 | ` <tr> ` | Define una fila de la tabla. |
| 1400 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 1401 | ` colSpan={6} ` | Configura el atributo ` colSpan ` mediante ` {6} `. |
| 1402 | ` className="bg-slate-50 px-6 py-5" ` | Aplica clases de estilo mediante ` "bg-slate-50 px-6 py-5" `. |
| 1403 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1404 | ` <div className="rounded-xl border border-slate-200 bg-white p-4"> ` | Agrupa elementos en un contenedor. |
| 1405 | ` <h3 className="text-sm font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 1406 | ` Animales de la compra ` | Aporta texto o contenido al elemento abierto. |
| 1407 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1409 | ` <div className="mt-4 space-y-3"> ` | Agrupa elementos en un contenedor. |
| 1410 | ` {compra.detalles.map( ` | Transforma cada elemento mediante la función indicada. |
| 1411 | ` (detalle) => { ` | Aporta texto o contenido al elemento abierto. |
| 1412 | ` const animal = ` | Declara ` animal ` con el tipo o valor que sigue. |
| 1413 | ` animalesPorId.get( ` | Invoca ` animalesPorId.get ` con los argumentos indicados. |
| 1414 | ` String( ` | Invoca ` String ` con los argumentos indicados. |
| 1415 | ` detalle.ganadoId ` | Aporta texto o contenido al elemento abierto. |
| 1416 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1417 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1419 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1420 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1421 | ` key={detalle.id} ` | Identifica el elemento dentro de la lista de React mediante ` {detalle.id} `. |
| 1422 | ` className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0" ` | Aplica clases de estilo mediante ` "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0" `. |
| 1423 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1424 | ` <span className="inline-flex items-center gap-2 text-sm text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 1425 | ` <Beef ` | Aporta texto o contenido al elemento abierto. |
| 1426 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 1427 | ` className="text-indigo-500" ` | Aplica clases de estilo mediante ` "text-indigo-500" `. |
| 1428 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1430 | ` {animal ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1431 | `` ? `${animal.codigo} — ${ `` | Continúa la expresión con `` ? `${animal.codigo} — ${ ``. |
| 1432 | ` animal.nombreIdentificador \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1433 | ` "Sin nombre" ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1434 | `` }` `` | Abre o cierra los delimitadores de la estructura. |
| 1435 | `` : `Animal #${detalle.ganadoId}`} `` | Continúa la expresión con `` : `Animal #${detalle.ganadoId}`} ``. |
| 1436 | ` </span> ` | Cierra el elemento ` span `. |
| 1438 | ` <strong className="text-sm text-slate-900"> ` | Abre el elemento ` strong `. |
| 1439 | ` {dinero( ` | Invoca ` dinero ` con los argumentos indicados. |
| 1440 | ` aCentavos( ` | Invoca ` aCentavos ` con los argumentos indicados. |
| 1441 | ` detalle.precioCompra ` | Aporta texto o contenido al elemento abierto. |
| 1442 | ` ) ?? 0 ` | Aporta texto o contenido al elemento abierto. |
| 1443 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1444 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1445 | ` </div> ` | Cierra el elemento ` div `. |
| 1446 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1447 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1448 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1449 | ` </div> ` | Cierra el elemento ` div `. |
| 1451 | ` {compra.observaciones && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1452 | ` <p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1453 | ` {compra.observaciones} ` | Aporta texto o contenido al elemento abierto. |
| 1454 | ` </p> ` | Cierra el elemento ` p `. |
| 1455 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1456 | ` </div> ` | Cierra el elemento ` div `. |
| 1457 | ` </td> ` | Cierra el elemento ` td `. |
| 1458 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1459 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1460 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1461 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1462 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 1463 | ` </table> ` | Cierra el elemento ` table `. |
| 1464 | ` </div> ` | Cierra el elemento ` div `. |
| 1465 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1467 | ` {compras.length > 0 && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1468 | ` <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-xs text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1469 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1470 | ` Mostrando {comprasFiltradas.length} de{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1471 | ` {compras.length} compras ` | Aporta texto o contenido al elemento abierto. |
| 1472 | ` </span> ` | Cierra el elemento ` span `. |
| 1474 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1475 | ` Registros de adquisiciones ` | Aporta texto o contenido al elemento abierto. |
| 1476 | ` </span> ` | Cierra el elemento ` span `. |
| 1477 | ` </div> ` | Cierra el elemento ` div `. |
| 1478 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1479 | ` </section> ` | Cierra el elemento ` section `. |
| 1480 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1481 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1482 | ` </div> ` | Cierra el elemento ` div `. |
| 1483 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1484 | ` } ` | Abre o cierra los delimitadores de la estructura. |
