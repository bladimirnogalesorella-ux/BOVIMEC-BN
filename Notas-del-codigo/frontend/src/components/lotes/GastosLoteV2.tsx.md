# frontend/src/components/lotes/GastosLoteV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/GastosLoteV2.tsx)

1.051 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 8 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 9 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` Droplets, ` | Incluye ` Droplets ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` MoreHorizontal, ` | Incluye ` MoreHorizontal ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Package, ` | Incluye ` Package ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Pill, ` | Incluye ` Pill ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` Receipt, ` | Incluye ` Receipt ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` Users, ` | Incluye ` Users ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 29 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 30 | ` listarCategoriasGasto, ` | Incluye ` listarCategoriasGasto ` en la lista de elementos, argumentos o campos actual. |
| 31 | ` listarGastosOperativos, ` | Incluye ` listarGastosOperativos ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` registrarCategoriaGasto, ` | Incluye ` registrarCategoriaGasto ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` registrarGastoOperativo, ` | Incluye ` registrarGastoOperativo ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` type CategoriaGasto, ` | Declara un tipo con el nombre ` CategoriaGasto `. |
| 35 | ` type GastoOperativo, ` | Declara un tipo con el nombre ` GastoOperativo `. |
| 36 | ` } from "../../services/gastosService"; ` | Completa la declaración o expresión en ` GastoOperativo ` con el fragmento indicado. |
| 38 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 39 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 40 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` type TipoCategoria = ` | Declara un tipo con el nombre ` TipoCategoria `. |
| 43 | ` \| "GANADO" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 44 | ` \| "ALIMENTO" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 45 | ` \| "BEBEDERO" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 46 | ` \| "COMEDERO" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 47 | ` \| "MEDICAMENTO" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 48 | ` \| "MANO_OBRA" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 49 | ` \| "TRANSPORTE" ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 50 | ` \| "OTROS"; ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 52 | ` const CATEGORIAS = [ ` | Declara ` CATEGORIAS ` y le asigna ` [ `. |
| 53 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` id: "GANADO", ` | Especifica el valor o tipo de ` id ` mediante ` "GANADO" `. |
| 55 | ` nombre: "Ganado", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Ganado" `. |
| 56 | ` nombreBD: "Manejo de ganado", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Manejo de ganado" `. |
| 57 | ` icono: Beef, ` | Especifica el valor o tipo de ` icono ` mediante ` Beef `. |
| 58 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` id: "ALIMENTO", ` | Especifica el valor o tipo de ` id ` mediante ` "ALIMENTO" `. |
| 61 | ` nombre: "Alimento", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Alimento" `. |
| 62 | ` nombreBD: "Alimentación", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Alimentación" `. |
| 63 | ` icono: Wheat, ` | Especifica el valor o tipo de ` icono ` mediante ` Wheat `. |
| 64 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` id: "BEBEDERO", ` | Especifica el valor o tipo de ` id ` mediante ` "BEBEDERO" `. |
| 67 | ` nombre: "Bebedero", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Bebedero" `. |
| 68 | ` nombreBD: "Bebederos", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Bebederos" `. |
| 69 | ` icono: Droplets, ` | Especifica el valor o tipo de ` icono ` mediante ` Droplets `. |
| 70 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 72 | ` id: "COMEDERO", ` | Especifica el valor o tipo de ` id ` mediante ` "COMEDERO" `. |
| 73 | ` nombre: "Comedero", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Comedero" `. |
| 74 | ` nombreBD: "Comederos", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Comederos" `. |
| 75 | ` icono: Package, ` | Especifica el valor o tipo de ` icono ` mediante ` Package `. |
| 76 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` id: "MEDICAMENTO", ` | Especifica el valor o tipo de ` id ` mediante ` "MEDICAMENTO" `. |
| 79 | ` nombre: "Medicamentos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Medicamentos" `. |
| 80 | ` nombreBD: "Medicamentos", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Medicamentos" `. |
| 81 | ` icono: Pill, ` | Especifica el valor o tipo de ` icono ` mediante ` Pill `. |
| 82 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` id: "MANO_OBRA", ` | Especifica el valor o tipo de ` id ` mediante ` "MANO_OBRA" `. |
| 85 | ` nombre: "Mano de obra", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Mano de obra" `. |
| 86 | ` nombreBD: "Mano de obra", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Mano de obra" `. |
| 87 | ` icono: Users, ` | Especifica el valor o tipo de ` icono ` mediante ` Users `. |
| 88 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` id: "TRANSPORTE", ` | Especifica el valor o tipo de ` id ` mediante ` "TRANSPORTE" `. |
| 91 | ` nombre: "Transporte", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Transporte" `. |
| 92 | ` nombreBD: "Transporte", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Transporte" `. |
| 93 | ` icono: Truck, ` | Especifica el valor o tipo de ` icono ` mediante ` Truck `. |
| 94 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` id: "OTROS", ` | Especifica el valor o tipo de ` id ` mediante ` "OTROS" `. |
| 97 | ` nombre: "Otros", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Otros" `. |
| 98 | ` nombreBD: "Otros gastos", ` | Especifica el valor o tipo de ` nombreBD ` mediante ` "Otros gastos" `. |
| 99 | ` icono: MoreHorizontal, ` | Especifica el valor o tipo de ` icono ` mediante ` MoreHorizontal `. |
| 100 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` ] as const; ` | Completa la declaración o expresión en ` TipoCategoria ` con el fragmento indicado. |
| 103 | ` const API_MONEDA = new Intl.NumberFormat("es-BO", { ` | Invoca ` Intl.NumberFormat ` con los argumentos indicados y guarda el resultado en ` API_MONEDA `. |
| 104 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 105 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 106 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` function fechaHoyBolivia(): string { ` | Declara una función con el nombre ` fechaHoyBolivia `. |
| 109 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 110 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 111 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 112 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 113 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 114 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 116 | ` const buscar = (tipo: string) => ` | Declara ` buscar ` y le asigna ` (tipo: string) => `. |
| 117 | ` partes.find((parte) => parte.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 119 | `` return `${buscar("year")}-${buscar("month")}-${buscar("day")}`; `` | Devuelve `` `${buscar("year")}-${buscar("month")}-${buscar("day")}` `` al llamador. |
| 120 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` function normalizarNombre(valor: string): string { ` | Declara una función con el nombre ` normalizarNombre `. |
| 123 | ` return valor ` | Devuelve ` valor ` al llamador. |
| 124 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 125 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 126 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 127 | ` .trim(); ` | Quita los espacios al inicio y al final del texto. |
| 128 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 130 | ` function dinero(valor: number): string { ` | Declara una función con el nombre ` dinero `. |
| 131 | `` return `Bs ${API_MONEDA.format(valor)}`; `` | Devuelve `` `Bs ${API_MONEDA.format(valor)}` `` al llamador. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` function numeroPositivo( ` | Declara una función con el nombre ` numeroPositivo `. |
| 135 | ` valor: string, ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 136 | ` decimales = 2 ` | Asigna o pasa ` 2 ` al nombre ` decimales `. |
| 137 | ` ): number \| null { ` | Completa la declaración o expresión en ` numeroPositivo ` con el fragmento indicado. |
| 138 | ` const texto = valor.trim().replace(",", "."); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 140 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 141 | ` !new RegExp( ` | Invoca ` RegExp ` con los argumentos indicados. |
| 142 | `` `^\\d+(?:\\.\\d{1,${decimales}})?$` `` | Completa la declaración o expresión en ` numeroPositivo ` con el fragmento indicado. |
| 143 | ` ).test(texto) ` | Invoca ` .test ` con los argumentos indicados. |
| 144 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` return null; ` | Devuelve ` null ` al llamador. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 148 | ` const numero = Number(texto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 150 | ` return Number.isFinite(numero) && ` | Devuelve ` Number.isFinite(numero) && ` al llamador. |
| 151 | ` numero > 0 && ` | Completa la declaración o expresión en ` numeroPositivo ` con el fragmento indicado. |
| 152 | ` numero <= 1_000_000_000 ` | Completa la declaración o expresión en ` numeroPositivo ` con el fragmento indicado. |
| 153 | ` ? numero ` | Continúa la expresión con ` ? numero `. |
| 154 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` function montoEnBs(valor: number): string { ` | Declara una función con el nombre ` montoEnBs `. |
| 158 | ` return valor.toFixed(2); ` | Devuelve ` valor.toFixed(2) ` al llamador. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` export default function GastosLoteV2({ ` | Declara una función con el nombre ` GastosLoteV2 `. |
| 162 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 163 | ` }: Props) { ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 164 | ` const [categorias, setCategorias] = useState< ` | Declara ` [categorias, setCategorias] ` y le asigna ` useState< `. |
| 165 | ` CategoriaGasto[] ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 166 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` const [gastos, setGastos] = useState< ` | Declara ` [gastos, setGastos] ` y le asigna ` useState< `. |
| 169 | ` GastoOperativo[] ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 170 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 172 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 173 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 175 | ` const [errorCarga, setErrorCarga] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorCarga, setErrorCarga] `. |
| 176 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 177 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 179 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 180 | ` const [abierto, setAbierto] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [abierto, setAbierto] `. |
| 182 | ` const [categoria, setCategoria] = ` | Declara ` [categoria, setCategoria] ` con el tipo o valor que sigue. |
| 183 | ` useState<TipoCategoria>("GANADO"); ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 185 | ` const [modoGanado, setModoGanado] = useState< ` | Declara ` [modoGanado, setModoGanado] ` y le asigna ` useState< `. |
| 186 | ` "GASTO" \| "INICIAL" \| "ADICIONAL" ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 187 | ` >("GASTO"); ` | Completa la declaración o expresión en ` GastosLoteV2 ` con el fragmento indicado. |
| 189 | ` const [nombreProducto, setNombreProducto] = ` | Declara ` [nombreProducto, setNombreProducto] ` con el tipo o valor que sigue. |
| 190 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 192 | ` const [cantidad, setCantidad] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cantidad, setCantidad] `. |
| 193 | ` const [unidad, setUnidad] = useState("unidad"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [unidad, setUnidad] `. |
| 195 | ` const [precioUnitario, setPrecioUnitario] = ` | Declara ` [precioUnitario, setPrecioUnitario] ` con el tipo o valor que sigue. |
| 196 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 198 | ` const [precioTotal, setPrecioTotal] = ` | Declara ` [precioTotal, setPrecioTotal] ` con el tipo o valor que sigue. |
| 199 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 201 | ` const [etapa, setEtapa] = useState("Engorde"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [etapa, setEtapa] `. |
| 202 | ` const [via, setVia] = useState("Oral"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [via, setVia] `. |
| 204 | ` const [observacion, setObservacion] = ` | Declara ` [observacion, setObservacion] ` con el tipo o valor que sigue. |
| 205 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 207 | ` const [fecha, setFecha] = ` | Declara ` [fecha, setFecha] ` con el tipo o valor que sigue. |
| 208 | ` useState(fechaHoyBolivia()); ` | Declara un estado de React y la función para actualizarlo. |
| 210 | ` // ========================================== ` | Comentario o separador visual del código. |
| 211 | ` // CONSULTAR GASTOS REALES ` | Comentario que describe ` CONSULTAR GASTOS REALES `. |
| 212 | ` // ========================================== ` | Comentario o separador visual del código. |
| 214 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 215 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 217 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 218 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 219 | ` setErrorCarga(""); ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 221 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 222 | ` const [categoriasBD, gastosBD] = ` | Declara ` [categoriasBD, gastosBD] ` con el tipo o valor que sigue. |
| 223 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 224 | ` listarCategoriasGasto(controlador.signal), ` | Invoca ` listarCategoriasGasto ` con los argumentos indicados. |
| 225 | ` listarGastosOperativos(controlador.signal), ` | Invoca ` listarGastosOperativos ` con los argumentos indicados. |
| 226 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 229 | ` setCategorias(categoriasBD); ` | Invoca ` setCategorias ` con los argumentos indicados. |
| 230 | ` setGastos(gastosBD); ` | Invoca ` setGastos ` con los argumentos indicados. |
| 231 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 233 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 234 | ` setErrorCarga( ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 235 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 236 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 237 | ` : "No se pudieron consultar los gastos." ` | Continúa la expresión con ` : "No se pudieron consultar los gastos." `. |
| 238 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 239 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 241 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 242 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 243 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 249 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 250 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 252 | ` // ========================================== ` | Comentario o separador visual del código. |
| 253 | ` // CONFIGURACIÓN DINÁMICA ` | Comentario que describe ` CONFIGURACIÓN DINÁMICA `. |
| 254 | ` // ========================================== ` | Comentario o separador visual del código. |
| 256 | ` const esAlimento = categoria === "ALIMENTO"; ` | Declara ` esAlimento ` y le asigna ` categoria === "ALIMENTO" `. |
| 257 | ` const esMedicamento = categoria === "MEDICAMENTO"; ` | Declara ` esMedicamento ` y le asigna ` categoria === "MEDICAMENTO" `. |
| 259 | ` const requiereProducto = ` | Declara ` requiereProducto ` con el tipo o valor que sigue. |
| 260 | ` esAlimento \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 261 | ` esMedicamento \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 262 | ` categoria === "MANO_OBRA" \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 263 | ` categoria === "TRANSPORTE" \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 264 | ` categoria === "OTROS"; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 266 | ` const usaPrecioUnitario = ` | Declara ` usaPrecioUnitario ` con el tipo o valor que sigue. |
| 267 | ` categoria === "GANADO" \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 268 | ` esAlimento \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 269 | ` esMedicamento \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 270 | ` categoria === "BEBEDERO" \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 271 | ` categoria === "COMEDERO"; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 273 | ` const categoriaActual = CATEGORIAS.find( ` | Invoca ` CATEGORIAS.find ` con los argumentos indicados y guarda el resultado en ` categoriaActual `. |
| 274 | ` (item) => item.id === categoria ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 275 | ` )!; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 277 | ` const cantidadNumero = numeroPositivo( ` | Invoca ` numeroPositivo ` con los argumentos indicados y guarda el resultado en ` cantidadNumero `. |
| 278 | ` cantidad, ` | Incluye ` cantidad ` en la lista de elementos, argumentos o campos actual. |
| 279 | ` 3 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 280 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` const precioNumero = numeroPositivo( ` | Invoca ` numeroPositivo ` con los argumentos indicados y guarda el resultado en ` precioNumero `. |
| 283 | ` precioUnitario ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 284 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` const totalCalculado = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalCalculado `. |
| 287 | ` if (usaPrecioUnitario) { ` | Decide si ejecuta la rama según ` (usaPrecioUnitario) `. |
| 288 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 289 | ` cantidadNumero === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 290 | ` precioNumero === null ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 291 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` return null; ` | Devuelve ` null ` al llamador. |
| 293 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 296 | ` Math.round( ` | Invoca ` Math.round ` con los argumentos indicados. |
| 297 | ` cantidadNumero * precioNumero * 100 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 298 | ` ) / 100; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 300 | ` return resultado > 0 ` | Devuelve ` resultado > 0 ` al llamador. |
| 301 | ` ? resultado ` | Continúa la expresión con ` ? resultado `. |
| 302 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 303 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` return numeroPositivo(precioTotal); ` | Devuelve ` numeroPositivo(precioTotal) ` al llamador. |
| 306 | ` }, [ ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` usaPrecioUnitario, ` | Incluye ` usaPrecioUnitario ` en la lista de elementos, argumentos o campos actual. |
| 308 | ` cantidadNumero, ` | Incluye ` cantidadNumero ` en la lista de elementos, argumentos o campos actual. |
| 309 | ` precioNumero, ` | Incluye ` precioNumero ` en la lista de elementos, argumentos o campos actual. |
| 310 | ` precioTotal, ` | Incluye ` precioTotal ` en la lista de elementos, argumentos o campos actual. |
| 311 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` // ========================================== ` | Comentario o separador visual del código. |
| 314 | ` // GASTOS ASIGNADOS A ESTE LOTE ` | Comentario que describe ` GASTOS ASIGNADOS A ESTE LOTE `. |
| 315 | ` // ========================================== ` | Comentario o separador visual del código. |
| 317 | ` const historial = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` historial `. |
| 318 | ` return gastos ` | Devuelve ` gastos ` al llamador. |
| 319 | ` .map((gasto) => { ` | Transforma cada elemento mediante la función indicada. |
| 320 | ` const montoLote = ` | Declara ` montoLote ` con el tipo o valor que sigue. |
| 321 | ` gasto.distribuciones ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 322 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 323 | ` (asignacion) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 324 | ` String(asignacion.loteId) === ` | Invoca ` String ` con los argumentos indicados. |
| 325 | ` String(loteId) ` | Invoca ` String ` con los argumentos indicados. |
| 326 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 327 | ` .reduce( ` | Acumula los elementos en un resultado. |
| 328 | ` (total, asignacion) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 329 | ` total + ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 330 | ` (Number(asignacion.montoAsignado) \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 331 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 332 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` return { ` | Devuelve ` { ` al llamador. |
| 335 | ` gasto, ` | Incluye ` gasto ` en la lista de elementos, argumentos o campos actual. |
| 336 | ` montoLote, ` | Incluye ` montoLote ` en la lista de elementos, argumentos o campos actual. |
| 337 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 338 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` .filter((item) => item.montoLote > 0) ` | Filtra los resultados con los criterios indicados. |
| 340 | ` .sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 341 | ` b.gasto.fechaGasto.localeCompare( ` | Invoca ` b.gasto.fechaGasto.localeCompare ` con los argumentos indicados. |
| 342 | ` a.gasto.fechaGasto ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 343 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` }, [gastos, loteId]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 347 | ` const totalGastos = historial.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalGastos `. |
| 348 | ` (total, item) => total + item.montoLote, ` | Incluye ` (total, item) => total + item.montoLote ` en la lista de elementos, argumentos o campos actual. |
| 349 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 350 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` // ========================================== ` | Comentario o separador visual del código. |
| 353 | ` // RESTABLECER FORMULARIO ` | Comentario que describe ` RESTABLECER FORMULARIO `. |
| 354 | ` // ========================================== ` | Comentario o separador visual del código. |
| 356 | ` function limpiarFormulario() { ` | Declara una función con el nombre ` limpiarFormulario `. |
| 357 | ` setModoGanado("GASTO"); ` | Invoca ` setModoGanado ` con los argumentos indicados. |
| 358 | ` setNombreProducto(""); ` | Invoca ` setNombreProducto ` con los argumentos indicados. |
| 359 | ` setCantidad(""); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 360 | ` setPrecioUnitario(""); ` | Invoca ` setPrecioUnitario ` con los argumentos indicados. |
| 361 | ` setPrecioTotal(""); ` | Invoca ` setPrecioTotal ` con los argumentos indicados. |
| 362 | ` setObservacion(""); ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 363 | ` setEtapa("Engorde"); ` | Invoca ` setEtapa ` con los argumentos indicados. |
| 364 | ` setVia("Oral"); ` | Invoca ` setVia ` con los argumentos indicados. |
| 365 | ` setUnidad("unidad"); ` | Invoca ` setUnidad ` con los argumentos indicados. |
| 366 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 367 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 369 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 370 | ` limpiarFormulario(); ` | Invoca ` limpiarFormulario ` con los argumentos indicados. |
| 371 | ` setFecha(fechaHoyBolivia()); ` | Invoca ` setFecha ` con los argumentos indicados. |
| 372 | ` setCategoria("GANADO"); ` | Invoca ` setCategoria ` con los argumentos indicados. |
| 373 | ` setAbierto(true); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 374 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` function cambiarCategoria( ` | Declara una función con el nombre ` cambiarCategoria `. |
| 377 | ` nuevaCategoria: TipoCategoria ` | Especifica el valor o tipo de ` nuevaCategoria ` mediante ` TipoCategoria `. |
| 378 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` setCategoria(nuevaCategoria); ` | Invoca ` setCategoria ` con los argumentos indicados. |
| 380 | ` setModoGanado("GASTO"); ` | Invoca ` setModoGanado ` con los argumentos indicados. |
| 381 | ` setNombreProducto(""); ` | Invoca ` setNombreProducto ` con los argumentos indicados. |
| 382 | ` setCantidad(""); ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 383 | ` setPrecioUnitario(""); ` | Invoca ` setPrecioUnitario ` con los argumentos indicados. |
| 384 | ` setPrecioTotal(""); ` | Invoca ` setPrecioTotal ` con los argumentos indicados. |
| 385 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 387 | ` setUnidad( ` | Invoca ` setUnidad ` con los argumentos indicados. |
| 388 | ` nuevaCategoria === "ALIMENTO" ` | Completa la declaración o expresión en ` cambiarCategoria ` con el fragmento indicado. |
| 389 | ` ? "kg" ` | Continúa la expresión con ` ? "kg" `. |
| 390 | ` : nuevaCategoria === "MEDICAMENTO" ` | Continúa la expresión con ` : nuevaCategoria === "MEDICAMENTO" `. |
| 391 | ` ? "mL" ` | Continúa la expresión con ` ? "mL" `. |
| 392 | ` : "unidad" ` | Continúa la expresión con ` : "unidad" `. |
| 393 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 396 | ` // ========================================== ` | Comentario o separador visual del código. |
| 397 | ` // OBTENER O CREAR CATEGORÍA EN POSTGRESQL ` | Comentario que describe ` OBTENER O CREAR CATEGORÍA EN POSTGRESQL `. |
| 398 | ` // ========================================== ` | Comentario o separador visual del código. |
| 400 | ` async function resolverCategoriaId(): Promise<string> { ` | Declara una función con el nombre ` resolverCategoriaId `. |
| 401 | ` const nombre = categoriaActual.nombreBD; ` | Declara ` nombre ` y le asigna ` categoriaActual.nombreBD `. |
| 403 | ` const encontrada = categorias.find( ` | Invoca ` categorias.find ` con los argumentos indicados y guarda el resultado en ` encontrada `. |
| 404 | ` (item) => ` | Completa la declaración o expresión en ` resolverCategoriaId ` con el fragmento indicado. |
| 405 | ` normalizarNombre(item.nombre) === ` | Invoca ` normalizarNombre ` con los argumentos indicados. |
| 406 | ` normalizarNombre(nombre) ` | Invoca ` normalizarNombre ` con los argumentos indicados. |
| 407 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` if (encontrada) { ` | Decide si ejecuta la rama según ` (encontrada) `. |
| 410 | ` if (!encontrada.activo) { ` | Decide si ejecuta la rama según ` (!encontrada.activo) `. |
| 411 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 412 | ` "Esta categoría está inactiva. Actívala desde la administración de gastos." ` | Completa la declaración o expresión en ` resolverCategoriaId ` con el fragmento indicado. |
| 413 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 414 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` return String(encontrada.id); ` | Devuelve ` String(encontrada.id) ` al llamador. |
| 417 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` const resultado = await registrarCategoriaGasto( ` | Invoca ` registrarCategoriaGasto ` con los argumentos indicados y guarda el resultado en ` resultado `. |
| 420 | ` nombre, ` | Incluye ` nombre ` en la lista de elementos, argumentos o campos actual. |
| 421 | `` `Gastos de ${nombre.toLowerCase()} en lotes bovinos.` `` | Invoca ` nombre.toLowerCase ` con los argumentos indicados. |
| 422 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` if (!resultado.exito \|\| !resultado.categoria) { ` | Decide si ejecuta la rama según ` (!resultado.exito \|\| !resultado.categoria) `. |
| 425 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 426 | ` resultado.mensaje \|\| ` | Completa la declaración o expresión en ` resolverCategoriaId ` con el fragmento indicado. |
| 427 | ` "No se pudo preparar la categoría del gasto." ` | Completa la declaración o expresión en ` resolverCategoriaId ` con el fragmento indicado. |
| 428 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` setCategorias((anteriores) => [ ` | Invoca ` setCategorias ` con los argumentos indicados. |
| 432 | ` ...anteriores, ` | Continúa la expresión con ` ...anteriores, `. |
| 433 | ` resultado.categoria!, ` | Incluye ` resultado.categoria! ` en la lista de elementos, argumentos o campos actual. |
| 434 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` return String(resultado.categoria.id); ` | Devuelve ` String(resultado.categoria.id) ` al llamador. |
| 437 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` // ========================================== ` | Comentario o separador visual del código. |
| 440 | ` // GUARDAR GASTO EN EL LOTE ` | Comentario que describe ` GUARDAR GASTO EN EL LOTE `. |
| 441 | ` // ========================================== ` | Comentario o separador visual del código. |
| 443 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 444 | ` mantenerAbierto: boolean ` | Especifica el valor o tipo de ` mantenerAbierto ` mediante ` boolean `. |
| 445 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 448 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 449 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 451 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 452 | ` !Number.isSafeInteger(loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 453 | ` loteId <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 454 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` setError("El lote seleccionado no es válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 456 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 457 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 459 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 460 | ` requiereProducto && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 461 | ` !nombreProducto.trim() ` | Quita los espacios al inicio y al final del texto. |
| 462 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 464 | ` "Ingresa el nombre del producto o concepto." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 465 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 466 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 467 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` if (cantidadNumero === null) { ` | Decide si ejecuta la rama según ` (cantidadNumero === null) `. |
| 470 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 471 | ` "Ingresa una cantidad válida mayor a cero." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 472 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 474 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` if (totalCalculado === null) { ` | Decide si ejecuta la rama según ` (totalCalculado === null) `. |
| 477 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 478 | ` "Revisa los precios. El total debe ser mayor a cero." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 479 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 480 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 481 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 484 | ` !Number.isFinite(totalCalculado) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 485 | ` totalCalculado > 1_000_000_000 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 486 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` setError("El importe está fuera del rango permitido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 488 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 489 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` if (!fecha) { ` | Decide si ejecuta la rama según ` (!fecha) `. |
| 492 | ` setError("Selecciona la fecha del gasto."); ` | Invoca ` setError ` con los argumentos indicados. |
| 493 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 494 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 496 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 497 | ` categoria === "GANADO" && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 498 | ` modoGanado !== "GASTO" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 499 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 501 | ` cantidadNumero === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 502 | ` !Number.isSafeInteger(cantidadNumero) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 503 | ` cantidadNumero <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 504 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 505 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 506 | ` "La compra de bovinos requiere una " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 507 | ` "cantidad entera y positiva." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 508 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 509 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 510 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 512 | ` if (unidad !== "unidad") { ` | Decide si ejecuta la rama según ` (unidad !== "unidad") `. |
| 513 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 514 | ` "Las compras de bovinos deben " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 515 | ` "registrarse por unidad." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 516 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 517 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 518 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 521 | ` precioNumero === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 522 | ` precioNumero <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 523 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 525 | ` "Ingresá un precio unitario válido." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 526 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 527 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 528 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 530 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 531 | ` !Number.isSafeInteger(loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 532 | ` loteId <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 533 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` setError("El lote no es válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 535 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 536 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 539 | ` const monto = montoEnBs(totalCalculado); ` | Invoca ` montoEnBs ` con los argumentos indicados y guarda el resultado en ` monto `. |
| 541 | ` const concepto = ` | Declara ` concepto ` con el tipo o valor que sigue. |
| 542 | ` nombreProducto.trim() \|\| ` | Quita los espacios al inicio y al final del texto. |
| 543 | ` categoriaActual.nombreBD; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 545 | ` const detalle = [ ` | Declara ` detalle ` y le asigna ` [ `. |
| 546 | `` `Categoría: ${categoriaActual.nombre}`, `` | Incluye `` `Categoría: ${categoriaActual.nombre}` `` en la lista de elementos, argumentos o campos actual. |
| 547 | `` `Cantidad: ${cantidad.replace(",", ".")}`, `` | Invoca ` cantidad.replace ` con los argumentos indicados. |
| 548 | `` `Unidad: ${unidad}`, `` | Incluye `` `Unidad: ${unidad}` `` en la lista de elementos, argumentos o campos actual. |
| 549 | ` usaPrecioUnitario ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 550 | `` ? `Precio unitario: Bs ${precioUnitario.replace(",", ".")}` `` | Invoca ` precioUnitario.replace ` con los argumentos indicados. |
| 551 | ` : "", ` | Continúa la expresión con ` : "", `. |
| 552 | `` esAlimento ? `Etapa: ${etapa}` : "", `` | Incluye `` esAlimento ? `Etapa: ${etapa}` : "" `` en la lista de elementos, argumentos o campos actual. |
| 553 | ` esMedicamento ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 554 | `` ? `Vía de administración: ${via}` `` | Continúa la expresión con `` ? `Vía de administración: ${via}` ``. |
| 555 | ` : "", ` | Continúa la expresión con ` : "", `. |
| 556 | ` observacion.trim() ` | Quita los espacios al inicio y al final del texto. |
| 557 | `` ? `Observación: ${observacion.trim()}` `` | Quita los espacios al inicio y al final del texto. |
| 558 | ` : "", ` | Continúa la expresión con ` : "", `. |
| 559 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` .filter(Boolean) ` | Filtra los resultados con los criterios indicados. |
| 561 | ` .join(" \| "); ` | Invoca ` .join ` con los argumentos indicados. |
| 563 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 565 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 566 | ` const categoriaId = ` | Declara ` categoriaId ` con el tipo o valor que sigue. |
| 567 | ` await resolverCategoriaId(); ` | Invoca ` resolverCategoriaId ` con los argumentos indicados. |
| 569 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 570 | ` await registrarGastoOperativo({ ` | Invoca ` registrarGastoOperativo ` con los argumentos indicados. |
| 571 | ` categoriaId, ` | Incluye ` categoriaId ` en la lista de elementos, argumentos o campos actual. |
| 572 | ` fechaGasto: fecha, ` | Especifica el valor o tipo de ` fechaGasto ` mediante ` fecha `. |
| 573 | ` concepto, ` | Incluye ` concepto ` en la lista de elementos, argumentos o campos actual. |
| 574 | ` descripcion: detalle, ` | Especifica el valor o tipo de ` descripcion ` mediante ` detalle `. |
| 575 | ` monto, ` | Incluye ` monto ` en la lista de elementos, argumentos o campos actual. |
| 576 | ` adquisicion: ` | Especifica el valor o tipo de ` adquisicion ` con el contenido que sigue. |
| 577 | ` categoria === "GANADO" && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 578 | ` modoGanado !== "GASTO" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 579 | ` ? { ` | Continúa la expresión con ` ? { `. |
| 580 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 581 | ` tipo: modoGanado, ` | Especifica el valor o tipo de ` tipo ` mediante ` modoGanado `. |
| 582 | ` cantidad: cantidadNumero!, ` | Especifica el valor o tipo de ` cantidad ` mediante ` cantidadNumero! `. |
| 583 | ` precioUnitario: precioUnitario ` | Especifica el valor o tipo de ` precioUnitario ` mediante ` precioUnitario `. |
| 584 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 585 | ` .replace(",", "."), ` | Invoca ` .replace ` con los argumentos indicados. |
| 586 | ` proveedorId: null, ` | Especifica el valor o tipo de ` proveedorId ` mediante ` null `. |
| 587 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 588 | ` : undefined, ` | Continúa la expresión con ` : undefined, `. |
| 589 | ` distribuciones: [ ` | Especifica el valor o tipo de ` distribuciones ` mediante ` [ `. |
| 590 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 591 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 592 | ` ganadoId: null, ` | Especifica el valor o tipo de ` ganadoId ` mediante ` null `. |
| 593 | ` montoAsignado: monto, ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` monto `. |
| 594 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 595 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 599 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 600 | ` resultado.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 601 | ` "No se pudo registrar el gasto." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 602 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 603 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` setRecarga((anterior) => anterior + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 607 | ` if (mantenerAbierto) { ` | Decide si ejecuta la rama según ` (mantenerAbierto) `. |
| 608 | ` limpiarFormulario(); ` | Invoca ` limpiarFormulario ` con los argumentos indicados. |
| 609 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 610 | ` setAbierto(false); ` | Invoca ` setAbierto ` con los argumentos indicados. |
| 611 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 613 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 614 | `` `Gasto de ${dinero(totalCalculado)} registrado correctamente en el lote.` `` | Invoca ` dinero ` con los argumentos indicados. |
| 615 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 616 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 617 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 618 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 619 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 620 | ` : "Ocurrió un problema al guardar." ` | Continúa la expresión con ` : "Ocurrió un problema al guardar." `. |
| 621 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 622 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 623 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 624 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 625 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` function enviar(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` enviar `. |
| 628 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 629 | ` void guardar(false); ` | Invoca ` guardar ` con los argumentos indicados. |
| 630 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 632 | ` // ========================================== ` | Comentario o separador visual del código. |
| 633 | ` // ESTILOS DEL FORMULARIO ` | Comentario que describe ` ESTILOS DEL FORMULARIO `. |
| 634 | ` // ========================================== ` | Comentario o separador visual del código. |
| 636 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 637 | ` "w-full rounded-2xl border border-slate-200 bg-[#f5f6f8] px-4 py-4 text-base text-slate-900 outline-none focus:border-[#1c2c50] focus:ring-2 focus:ring-sl… ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 639 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 640 | ` <div className="space-y-6 px-4 py-6 pb-12 sm:px-6"> ` | Agrupa elementos en un contenedor. |
| 641 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 642 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 643 | ` <div> ` | Agrupa elementos en un contenedor. |
| 644 | ` <h2 className="text-2xl font-extrabold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 645 | ` Gastos del lote ` | Aporta texto o contenido al elemento abierto. |
| 646 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 648 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 649 | ` Registra y consulta los gastos de esta producción ` | Aporta texto o contenido al elemento abierto. |
| 650 | ` </p> ` | Cierra el elemento ` p `. |
| 651 | ` </div> ` | Cierra el elemento ` div `. |
| 653 | ` <button ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 654 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 655 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 656 | ` className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950" `. |
| 657 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` <Plus size={21} /> ` | Renderiza el componente ` Plus `. |
| 659 | ` Nuevo gasto ` | Aporta texto o contenido al elemento abierto. |
| 660 | ` </button> ` | Cierra el elemento ` button `. |
| 661 | ` </div> ` | Cierra el elemento ` div `. |
| 663 | ` {/* TOTAL REAL */} ` | Comentario que describe ` TOTAL REAL `. |
| 664 | ` <div className="rounded-3xl bg-[#1c2c50] p-6 text-white"> ` | Agrupa elementos en un contenedor. |
| 665 | ` <p className="text-sm text-slate-300"> ` | Añade un párrafo. |
| 666 | ` Gastos asignados al lote ` | Aporta texto o contenido al elemento abierto. |
| 667 | ` </p> ` | Cierra el elemento ` p `. |
| 669 | ` <p className="mt-2 text-3xl font-extrabold"> ` | Añade un párrafo. |
| 670 | ` {dinero(totalGastos)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 671 | ` </p> ` | Cierra el elemento ` p `. |
| 673 | ` <p className="mt-2 text-xs text-slate-300"> ` | Añade un párrafo. |
| 674 | ` Calculado a partir de las distribuciones ` | Aporta texto o contenido al elemento abierto. |
| 675 | ` registradas para este lote. ` | Aporta texto o contenido al elemento abierto. |
| 676 | ` </p> ` | Cierra el elemento ` p `. |
| 677 | ` </div> ` | Cierra el elemento ` div `. |
| 679 | ` {mensaje && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 680 | ` <p ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 681 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 682 | ` className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700" `. |
| 683 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 684 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 685 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 686 | ` </p> ` | Cierra el elemento ` p `. |
| 687 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 689 | ` {errorCarga && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 690 | ` <p ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 691 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 692 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 693 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 694 | ` {errorCarga} ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 695 | ` </p> ` | Cierra el elemento ` p `. |
| 696 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 698 | ` {/* HISTORIAL */} ` | Comentario que describe ` HISTORIAL `. |
| 699 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 700 | ` <h3 className="text-lg font-extrabold"> ` | Abre el elemento ` h3 `. |
| 701 | ` Historial de gastos ` | Aporta texto o contenido al elemento abierto. |
| 702 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 704 | ` <button ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 705 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 706 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 707 | ` setRecarga((anterior) => anterior + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 708 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 709 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 710 | ` className="rounded-xl border bg-white p-3 text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border bg-white p-3 text-slate-700 disabled:opacity-50" `. |
| 711 | ` title="Actualizar gastos" ` | Asigna o pasa ` "Actualizar gastos" ` al nombre ` title `. |
| 712 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 713 | ` <RefreshCw ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 714 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 715 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 716 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 717 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 718 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` </button> ` | Cierra el elemento ` button `. |
| 720 | ` </div> ` | Cierra el elemento ` div `. |
| 722 | ` {cargando ? ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 723 | ` <p className="flex items-center gap-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 724 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 725 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 726 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 727 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 728 | ` Consultando gastos... ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 729 | ` </p> ` | Cierra el elemento ` p `. |
| 730 | ` ) : historial.length === 0 ? ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 731 | ` <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-12 text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 732 | ` <Receipt size={49} /> ` | Renderiza el componente ` Receipt `. |
| 733 | ` <p>No hay gastos asignados al lote.</p> ` | Añade un párrafo. |
| 734 | ` </div> ` | Cierra el elemento ` div `. |
| 735 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 736 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 737 | ` {historial.map(({ gasto, montoLote }) => ( ` | Transforma cada elemento mediante la función indicada. |
| 738 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 739 | ` key={gasto.id} ` | Identifica el elemento dentro de la lista de React mediante ` {gasto.id} `. |
| 740 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 741 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 742 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 743 | ` <div> ` | Agrupa elementos en un contenedor. |
| 744 | ` <h4 className="font-bold text-slate-900"> ` | Abre el elemento ` h4 `. |
| 745 | ` {gasto.concepto} ` | Aporta texto o contenido al elemento abierto. |
| 746 | ` </h4> ` | Cierra el elemento ` h4 `. |
| 748 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 749 | ` {gasto.categoriaNombre} ` | Aporta texto o contenido al elemento abierto. |
| 750 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 751 | ` {gasto.fechaGasto} ` | Aporta texto o contenido al elemento abierto. |
| 752 | ` </p> ` | Cierra el elemento ` p `. |
| 753 | ` </div> ` | Cierra el elemento ` div `. |
| 755 | ` <p className="font-extrabold text-orange-700"> ` | Añade un párrafo. |
| 756 | ` {dinero(montoLote)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 757 | ` </p> ` | Cierra el elemento ` p `. |
| 758 | ` </div> ` | Cierra el elemento ` div `. |
| 760 | ` {gasto.descripcion && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 761 | ` <p className="mt-3 text-sm leading-6 text-slate-600"> ` | Añade un párrafo. |
| 762 | ` {gasto.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 763 | ` </p> ` | Cierra el elemento ` p `. |
| 764 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 765 | ` </article> ` | Cierra el elemento ` article `. |
| 766 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 767 | ` </div> ` | Cierra el elemento ` div `. |
| 768 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 770 | ` {/* FORMULARIO EMERGENTE */} ` | Comentario que describe ` FORMULARIO EMERGENTE `. |
| 771 | ` {abierto && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 772 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 773 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 774 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 775 | ` aria-label="Cerrar ventana" ` | Proporciona un nombre accesible mediante ` "Cerrar ventana" `. |
| 776 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 777 | ` if (!guardando) setAbierto(false); ` | Decide si ejecuta la rama según ` (!guardando) setAbierto(false); `. |
| 778 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 779 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 780 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 782 | ` <section ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 783 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 784 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 785 | ` aria-labelledby="titulo-gasto" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-gasto" `. |
| 786 | ` className="relative z-10 flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-[32px]" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-[32px]" `. |
| 787 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 788 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 789 | ` <div className="border-b border-slate-200 bg-white px-5 pb-5 pt-4 sm:px-7"> ` | Agrupa elementos en un contenedor. |
| 790 | ` <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 792 | ` <div className="flex items-center gap-4"> ` | Agrupa elementos en un contenedor. |
| 793 | ` <span className="rounded-2xl bg-orange-50 p-3 text-orange-600"> ` | Agrupa contenido dentro de una línea. |
| 794 | ` <Receipt size={28} /> ` | Renderiza el componente ` Receipt `. |
| 795 | ` </span> ` | Cierra el elemento ` span `. |
| 797 | ` <div className="min-w-0 flex-1"> ` | Agrupa elementos en un contenedor. |
| 798 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 799 | ` id="titulo-gasto" ` | Configura el atributo ` id ` mediante ` "titulo-gasto" `. |
| 800 | ` className="text-2xl font-extrabold text-slate-950" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold text-slate-950" `. |
| 801 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 802 | ` Nuevo Gasto ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 803 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 805 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 806 | ` Registra un gasto de producción bovina ` | Aporta texto o contenido al elemento abierto. |
| 807 | ` </p> ` | Cierra el elemento ` p `. |
| 808 | ` </div> ` | Cierra el elemento ` div `. |
| 810 | ` <button ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 811 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 812 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 813 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 814 | ` onClick={() => setAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setAbierto(false)} `. |
| 815 | ` className="rounded-xl p-2 text-slate-600 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl p-2 text-slate-600 disabled:opacity-50" `. |
| 816 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` <X size={23} /> ` | Renderiza el componente ` X `. |
| 818 | ` </button> ` | Cierra el elemento ` button `. |
| 819 | ` </div> ` | Cierra el elemento ` div `. |
| 820 | ` </div> ` | Cierra el elemento ` div `. |
| 822 | ` <form ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 823 | ` onSubmit={enviar} ` | Define la acción al enviar el formulario mediante ` {enviar} `. |
| 824 | ` className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7" `. |
| 825 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 826 | ` {/* CATEGORÍAS */} ` | Comentario que describe ` CATEGORÍAS `. |
| 827 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 828 | ` <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold"> ` | Abre el elemento ` h3 `. |
| 829 | ` Categoría ` | Aporta texto o contenido al elemento abierto. |
| 830 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 832 | ` <div className="flex gap-3 overflow-x-auto pb-2"> ` | Agrupa elementos en un contenedor. |
| 833 | ` {CATEGORIAS.map((opcion) => { ` | Transforma cada elemento mediante la función indicada. |
| 834 | ` const Icono = opcion.icono; ` | Declara ` Icono ` y le asigna ` opcion.icono `. |
| 835 | ` const activo = ` | Declara ` activo ` con el tipo o valor que sigue. |
| 836 | ` categoria === opcion.id; ` | Aporta texto o contenido al elemento abierto. |
| 838 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 839 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 840 | ` key={opcion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion.id} `. |
| 841 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 842 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 843 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 844 | ` cambiarCategoria(opcion.id) ` | Invoca ` cambiarCategoria ` con los argumentos indicados. |
| 845 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 846 | `` className={`flex min-h-28 w-28 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-3 text-sm ${ `` | Aplica clases de estilo mediante `` {`flex min-h-28 w-28 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-3 text-sm ${ ``. |
| 847 | ` activo ` | Aporta texto o contenido al elemento abierto. |
| 848 | ` ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]" ` | Continúa la expresión con ` ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]" `. |
| 849 | ` : "border-slate-200 bg-[#f5f6f8] text-slate-600" ` | Continúa la expresión con ` : "border-slate-200 bg-[#f5f6f8] text-slate-600" `. |
| 850 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 851 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 852 | ` <Icono size={25} /> ` | Renderiza el componente ` Icono `. |
| 853 | ` <span>{opcion.nombre}</span> ` | Agrupa contenido dentro de una línea. |
| 854 | ` </button> ` | Cierra el elemento ` button `. |
| 855 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 856 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 857 | ` </div> ` | Cierra el elemento ` div `. |
| 858 | ` </section> ` | Cierra el elemento ` section `. |
| 860 | ` {/* DETALLE */} ` | Comentario que describe ` DETALLE `. |
| 861 | ` <section className="space-y-4"> ` | Abre el elemento ` section `. |
| 862 | ` <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold"> ` | Abre el elemento ` h3 `. |
| 863 | ` Detalle del gasto ` | Aporta texto o contenido al elemento abierto. |
| 864 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 866 | ` {categoria === "GANADO" && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 867 | ` <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 868 | ` <p className="text-sm font-bold text-slate-900"> ` | Añade un párrafo. |
| 869 | ` Tipo de operación de ganado ` | Aporta texto o contenido al elemento abierto. |
| 870 | ` </p> ` | Cierra el elemento ` p `. |
| 872 | ` <div className="grid gap-2 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 873 | ` {([ ` | Abre o cierra los delimitadores de la estructura. |
| 874 | ` ["GASTO", "Gasto de manejo"], ` | Aporta texto o contenido al elemento abierto. |
| 875 | ` ["INICIAL", "Compra inicial"], ` | Aporta texto o contenido al elemento abierto. |
| 876 | ` ["ADICIONAL", "Compra adicional"], ` | Aporta texto o contenido al elemento abierto. |
| 877 | ` ] as const).map(([valor, texto]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 878 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 879 | ` key={valor} ` | Identifica el elemento dentro de la lista de React mediante ` {valor} `. |
| 880 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 881 | ` "flex cursor-pointer items-center gap-2 " + ` | Aporta texto o contenido al elemento abierto. |
| 882 | ` "rounded-xl border p-3 text-sm " + ` | Aporta texto o contenido al elemento abierto. |
| 883 | ` (modoGanado === valor ` | Aporta texto o contenido al elemento abierto. |
| 884 | ` ? "border-[#1c2c50] bg-white font-bold" ` | Continúa la expresión con ` ? "border-[#1c2c50] bg-white font-bold" `. |
| 885 | ` : "border-slate-200 bg-slate-100") ` | Continúa la expresión con ` : "border-slate-200 bg-slate-100") `. |
| 886 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 887 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 888 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 889 | ` type="radio" ` | Asigna o pasa ` "radio" ` al nombre ` type `. |
| 890 | ` name="modo-ganado" ` | Asigna o pasa ` "modo-ganado" ` al nombre ` name `. |
| 891 | ` value={valor} ` | Establece el valor mostrado o seleccionado mediante ` {valor} `. |
| 892 | ` checked={modoGanado === valor} ` | Asigna o pasa ` {modoGanado === valor} ` al nombre ` checked `. |
| 893 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 894 | ` onChange={() => setModoGanado(valor)} ` | Define la acción al cambiar el valor mediante ` {() => setModoGanado(valor)} `. |
| 895 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 896 | ` <span>{texto}</span> ` | Agrupa contenido dentro de una línea. |
| 897 | ` </label> ` | Cierra el elemento ` label `. |
| 898 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 899 | ` </div> ` | Cierra el elemento ` div `. |
| 901 | ` <p className="text-xs leading-5 text-slate-600"> ` | Añade un párrafo. |
| 902 | ` {modoGanado === "GASTO" ` | Aporta texto o contenido al elemento abierto. |
| 903 | ` ? "Registra un gasto operativo sin aumentar las existencias." ` | Continúa la expresión con ` ? "Registra un gasto operativo sin aumentar las existencias." `. |
| 904 | ` : modoGanado === "INICIAL" ` | Continúa la expresión con ` : modoGanado === "INICIAL" `. |
| 905 | ` ? "Respalda el costo de las cabezas iniciales ya declaradas. No aumenta las existencias." ` | Continúa la expresión con ` ? "Respalda el costo de las cabezas iniciales ya declaradas. No aumenta las existencias." `. |
| 906 | ` : "Registra una compra nueva y aumenta las cabezas disponibles del lote."} ` | Continúa la expresión con ` : "Registra una compra nueva y aumenta las cabezas disponibles del lote."} `. |
| 907 | ` </p> ` | Cierra el elemento ` p `. |
| 909 | ` {modoGanado !== "GASTO" && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 910 | ` <p className="text-xs font-medium text-amber-800"> ` | Añade un párrafo. |
| 911 | ` Indicá una cantidad entera de bovinos y ` | Aporta texto o contenido al elemento abierto. |
| 912 | ` el precio por cabeza. El total debe ` | Aporta texto o contenido al elemento abierto. |
| 913 | ` corresponder al valor de la adquisición. ` | Aporta texto o contenido al elemento abierto. |
| 914 | ` </p> ` | Cierra el elemento ` p `. |
| 915 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 916 | ` </div> ` | Cierra el elemento ` div `. |
| 917 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 919 | ` {requiereProducto && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 920 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 921 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 922 | ` required ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 923 | ` maxLength={180} ` | Asigna o pasa ` {180} ` al nombre ` maxLength `. |
| 924 | ` value={nombreProducto} ` | Establece el valor mostrado o seleccionado mediante ` {nombreProducto} `. |
| 925 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 926 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 927 | ` setNombreProducto( ` | Invoca ` setNombreProducto ` con los argumentos indicados. |
| 928 | ` evento.target.value ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 929 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 930 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 931 | ` placeholder={ ` | Asigna o pasa ` { ` al nombre ` placeholder `. |
| 932 | ` esAlimento \|\| esMedicamento ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 933 | ` ? "Nombre del producto" ` | Continúa la expresión con ` ? "Nombre del producto" `. |
| 934 | ` : "Nombre o concepto del gasto" ` | Continúa la expresión con ` : "Nombre o concepto del gasto" `. |
| 935 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 936 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 937 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 939 | ` {esAlimento && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 940 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 941 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 942 | ` Etapa de alimentación ` | Aporta texto o contenido al elemento abierto. |
| 943 | ` </p> ` | Cierra el elemento ` p `. |
| 945 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 946 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 947 | ` "Cría", ` | Aporta texto o contenido al elemento abierto. |
| 948 | ` "Recría", ` | Aporta texto o contenido al elemento abierto. |
| 949 | ` "Engorde", ` | Aporta texto o contenido al elemento abierto. |
| 950 | ` "Finalización", ` | Aporta texto o contenido al elemento abierto. |
| 951 | ` ].map((opcion) => ( ` | Transforma cada elemento mediante la función indicada. |
| 952 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 953 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 954 | ` key={opcion} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion} `. |
| 955 | ` onClick={() => setEtapa(opcion)} ` | Define la acción al pulsar mediante ` {() => setEtapa(opcion)} `. |
| 956 | `` className={`rounded-full border px-4 py-2 text-sm ${ `` | Aplica clases de estilo mediante `` {`rounded-full border px-4 py-2 text-sm ${ ``. |
| 957 | ` etapa === opcion ` | Aporta texto o contenido al elemento abierto. |
| 958 | ` ? "border-orange-500 bg-orange-50 font-bold text-orange-700" ` | Continúa la expresión con ` ? "border-orange-500 bg-orange-50 font-bold text-orange-700" `. |
| 959 | ` : "border-slate-200 bg-slate-100" ` | Continúa la expresión con ` : "border-slate-200 bg-slate-100" `. |
| 960 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 961 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 962 | ` {opcion} ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 963 | ` </button> ` | Cierra el elemento ` button `. |
| 964 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 965 | ` </div> ` | Cierra el elemento ` div `. |
| 966 | ` </div> ` | Cierra el elemento ` div `. |
| 967 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 969 | ` {esMedicamento && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 970 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 971 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 972 | ` Vía de administración ` | Aporta texto o contenido al elemento abierto. |
| 973 | ` </p> ` | Cierra el elemento ` p `. |
| 975 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 976 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 977 | ` "Oral", ` | Aporta texto o contenido al elemento abierto. |
| 978 | ` "En agua", ` | Aporta texto o contenido al elemento abierto. |
| 979 | ` "Inyectable", ` | Aporta texto o contenido al elemento abierto. |
| 980 | ` "Tópico", ` | Aporta texto o contenido al elemento abierto. |
| 981 | ` "Otra", ` | Aporta texto o contenido al elemento abierto. |
| 982 | ` ].map((opcion) => ( ` | Transforma cada elemento mediante la función indicada. |
| 983 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 984 | ` key={opcion} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion} `. |
| 985 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 986 | ` onClick={() => setVia(opcion)} ` | Define la acción al pulsar mediante ` {() => setVia(opcion)} `. |
| 987 | `` className={`rounded-full border px-4 py-2 text-sm ${ `` | Aplica clases de estilo mediante `` {`rounded-full border px-4 py-2 text-sm ${ ``. |
| 988 | ` via === opcion ` | Aporta texto o contenido al elemento abierto. |
| 989 | ` ? "border-orange-500 bg-orange-50 font-bold text-orange-700" ` | Continúa la expresión con ` ? "border-orange-500 bg-orange-50 font-bold text-orange-700" `. |
| 990 | ` : "border-slate-200 bg-slate-100" ` | Continúa la expresión con ` : "border-slate-200 bg-slate-100" `. |
| 991 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 992 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 993 | ` {opcion} ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 994 | ` </button> ` | Cierra el elemento ` button `. |
| 995 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 996 | ` </div> ` | Cierra el elemento ` div `. |
| 997 | ` </div> ` | Cierra el elemento ` div `. |
| 998 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1001 | ` <label className="space-y-2"> ` | Etiqueta un campo. |
| 1002 | ` <span className="text-xs font-semibold text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1003 | ` Cantidad ` | Aporta texto o contenido al elemento abierto. |
| 1004 | ` </span> ` | Cierra el elemento ` span `. |
| 1006 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1007 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1008 | ` required ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1009 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1010 | ` value={cantidad} ` | Establece el valor mostrado o seleccionado mediante ` {cantidad} `. |
| 1011 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1012 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1013 | ` setCantidad(evento.target.value) ` | Invoca ` setCantidad ` con los argumentos indicados. |
| 1014 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1015 | ` placeholder="Cantidad" ` | Asigna o pasa ` "Cantidad" ` al nombre ` placeholder `. |
| 1016 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1017 | ` </label> ` | Cierra el elemento ` label `. |
| 1019 | ` {usaPrecioUnitario ? ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1020 | ` <label className="space-y-2"> ` | Etiqueta un campo. |
| 1021 | ` <span className="text-xs font-semibold text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1022 | ` Precio unitario (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 1023 | ` </span> ` | Cierra el elemento ` span `. |
| 1025 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1026 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1027 | ` required ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1028 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1029 | ` value={precioUnitario} ` | Establece el valor mostrado o seleccionado mediante ` {precioUnitario} `. |
| 1030 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1031 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1032 | ` setPrecioUnitario( ` | Invoca ` setPrecioUnitario ` con los argumentos indicados. |
| 1033 | ` evento.target.value ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1034 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1035 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1036 | ` placeholder="Precio unitario" ` | Asigna o pasa ` "Precio unitario" ` al nombre ` placeholder `. |
| 1037 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` </label> ` | Cierra el elemento ` label `. |
| 1039 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1040 | ` <label className="space-y-2"> ` | Etiqueta un campo. |
| 1041 | ` <span className="text-xs font-semibold text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1042 | ` Precio total (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 1043 | ` </span> ` | Cierra el elemento ` span `. |
| 1045 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1046 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1047 | ` required ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1048 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1049 | ` value={precioTotal} ` | Establece el valor mostrado o seleccionado mediante ` {precioTotal} `. |
| 1050 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1051 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1052 | ` setPrecioTotal( ` | Invoca ` setPrecioTotal ` con los argumentos indicados. |
| 1053 | ` evento.target.value ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1054 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1055 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1056 | ` placeholder="Precio total" ` | Asigna o pasa ` "Precio total" ` al nombre ` placeholder `. |
| 1057 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1058 | ` </label> ` | Cierra el elemento ` label `. |
| 1059 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1060 | ` </div> ` | Cierra el elemento ` div `. |
| 1062 | ` {(esAlimento \|\| esMedicamento) && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1063 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1064 | ` <span className="text-xs font-semibold text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1065 | ` Unidad ` | Aporta texto o contenido al elemento abierto. |
| 1066 | ` </span> ` | Cierra el elemento ` span `. |
| 1068 | ` <select ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1069 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1070 | ` value={unidad} ` | Establece el valor mostrado o seleccionado mediante ` {unidad} `. |
| 1071 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1072 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1073 | ` setUnidad(evento.target.value) ` | Invoca ` setUnidad ` con los argumentos indicados. |
| 1074 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1075 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1076 | ` <option value="kg">Kilogramos</option> ` | Define una opción seleccionable. |
| 1077 | ` <option value="g">Gramos</option> ` | Define una opción seleccionable. |
| 1078 | ` <option value="L">Litros</option> ` | Define una opción seleccionable. |
| 1079 | ` <option value="mL">Mililitros</option> ` | Define una opción seleccionable. |
| 1080 | ` <option value="saco">Sacos</option> ` | Define una opción seleccionable. |
| 1081 | ` <option value="dosis">Dosis</option> ` | Define una opción seleccionable. |
| 1082 | ` <option value="unidad">Unidades</option> ` | Define una opción seleccionable. |
| 1083 | ` </select> ` | Cierra el elemento ` select `. |
| 1084 | ` </label> ` | Cierra el elemento ` label `. |
| 1085 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1087 | ` {usaPrecioUnitario && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1088 | ` <div className="rounded-2xl bg-slate-100 p-4"> ` | Agrupa elementos en un contenedor. |
| 1089 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1090 | ` Precio total calculado ` | Aporta texto o contenido al elemento abierto. |
| 1091 | ` </p> ` | Cierra el elemento ` p `. |
| 1093 | ` <p className="mt-1 text-xl font-extrabold text-slate-900"> ` | Añade un párrafo. |
| 1094 | ` {totalCalculado !== null ` | Aporta texto o contenido al elemento abierto. |
| 1095 | ` ? dinero(totalCalculado) ` | Invoca ` dinero ` con los argumentos indicados. |
| 1096 | ` : "Bs —"} ` | Continúa la expresión con ` : "Bs —"} `. |
| 1097 | ` </p> ` | Cierra el elemento ` p `. |
| 1098 | ` </div> ` | Cierra el elemento ` div `. |
| 1099 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1100 | ` </section> ` | Cierra el elemento ` section `. |
| 1102 | ` {/* NOTA */} ` | Comentario que describe ` NOTA `. |
| 1103 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1104 | ` <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold"> ` | Abre el elemento ` h3 `. |
| 1105 | ` Nota (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 1106 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1108 | ` <textarea ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1109 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 1110 | ` maxLength={1500} ` | Asigna o pasa ` {1500} ` al nombre ` maxLength `. |
| 1111 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1112 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1113 | ` placeholder="Añade una observación..." ` | Asigna o pasa ` "Añade una observación..." ` al nombre ` placeholder `. |
| 1114 | ` value={observacion} ` | Establece el valor mostrado o seleccionado mediante ` {observacion} `. |
| 1115 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1116 | ` setObservacion( ` | Invoca ` setObservacion ` con los argumentos indicados. |
| 1117 | ` evento.target.value ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1118 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1120 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1121 | ` </section> ` | Cierra el elemento ` section `. |
| 1123 | ` {/* FECHA */} ` | Comentario que describe ` FECHA `. |
| 1124 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 1125 | ` <h3 className="flex items-center gap-2 border-l-4 border-[#1c2c50] pl-3 font-bold"> ` | Abre el elemento ` h3 `. |
| 1126 | ` <CalendarDays size={19} /> ` | Renderiza el componente ` CalendarDays `. |
| 1127 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1128 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1130 | ` <input ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1131 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1132 | ` required ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1133 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1134 | ` value={fecha} ` | Establece el valor mostrado o seleccionado mediante ` {fecha} `. |
| 1135 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1136 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1137 | ` setFecha(evento.target.value) ` | Invoca ` setFecha ` con los argumentos indicados. |
| 1138 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1139 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1140 | ` </section> ` | Cierra el elemento ` section `. |
| 1142 | ` {/* ERRORES */} ` | Comentario que describe ` ERRORES `. |
| 1143 | ` {error && ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1144 | ` <p ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1145 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1146 | ` className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 1147 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1148 | ` <AlertCircle size={19} /> ` | Renderiza el componente ` AlertCircle `. |
| 1149 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 1150 | ` </p> ` | Cierra el elemento ` p `. |
| 1151 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1153 | ` {/* BOTONES */} ` | Comentario que describe ` BOTONES `. |
| 1154 | ` <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5"> ` | Agrupa elementos en un contenedor. |
| 1155 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1156 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 1157 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1158 | ` className="flex items-center justify-center gap-2 rounded-2xl bg-[#1c2c50] px-4 py-4 font-bold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center justify-center gap-2 rounded-2xl bg-[#1c2c50] px-4 py-4 font-bold text-white disabled:opacity-50" `. |
| 1159 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1160 | ` {guardando ? ( ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1161 | ` <LoaderCircle ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1162 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 1163 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1164 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1165 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1166 | ` <Wallet size={20} /> ` | Renderiza el componente ` Wallet `. |
| 1167 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1169 | ` Guardar ` | Aporta texto o contenido al elemento abierto. |
| 1170 | ` </button> ` | Cierra el elemento ` button `. |
| 1172 | ` <button ` | Completa la declaración o expresión en ` enviar ` con el fragmento indicado. |
| 1173 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1174 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1175 | ` onClick={() => void guardar(true)} ` | Define la acción al pulsar mediante ` {() => void guardar(true)} `. |
| 1176 | ` className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#1c2c50] px-3 py-4 font-bold text-[#1c2c50] disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center justify-center gap-2 rounded-2xl border-2 border-[#1c2c50] px-3 py-4 font-bold text-[#1c2c50] disabled:opacity-50" `. |
| 1177 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1178 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 1179 | ` Agregar otro ` | Aporta texto o contenido al elemento abierto. |
| 1180 | ` </button> ` | Cierra el elemento ` button `. |
| 1181 | ` </div> ` | Cierra el elemento ` div `. |
| 1183 | ` <p className="text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 1184 | ` Este formulario registra gastos económicos ` | Aporta texto o contenido al elemento abierto. |
| 1185 | ` del lote. El inventario físico de alimento ` | Aporta texto o contenido al elemento abierto. |
| 1186 | ` se controla mediante las entradas y ` | Aporta texto o contenido al elemento abierto. |
| 1187 | ` consumos de Alimentación y Bodega. ` | Aporta texto o contenido al elemento abierto. |
| 1188 | ` </p> ` | Cierra el elemento ` p `. |
| 1189 | ` </form> ` | Cierra el elemento ` form `. |
| 1190 | ` </section> ` | Cierra el elemento ` section `. |
| 1191 | ` </div> ` | Cierra el elemento ` div `. |
| 1192 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1193 | ` </div> ` | Cierra el elemento ` div `. |
| 1194 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1195 | ` } ` | Abre o cierra los delimitadores de la estructura. |
