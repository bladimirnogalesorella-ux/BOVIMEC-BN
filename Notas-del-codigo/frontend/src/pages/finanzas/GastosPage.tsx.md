# frontend/src/pages/finanzas/GastosPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/finanzas/GastosPage.tsx)

1.479 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type Dispatch, ` | Declara un tipo con el nombre ` Dispatch `. |
| 7 | ` type SetStateAction, ` | Declara un tipo con el nombre ` SetStateAction `. |
| 8 | ` } from "react"; ` | Completa la declaración o expresión en ` SetStateAction ` con el fragmento indicado. |
| 10 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 12 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 13 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` ChevronDown, ` | Incluye ` ChevronDown ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` Layers, ` | Incluye ` Layers ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` SetStateAction ` con el fragmento indicado. |
| 31 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 32 | ` obtenerLotesAdministrativos, ` | Incluye ` obtenerLotesAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` type LoteAdministrativo, ` | Declara un tipo con el nombre ` LoteAdministrativo `. |
| 34 | ` } from "../../services/lotesService"; ` | Completa la declaración o expresión en ` LoteAdministrativo ` con el fragmento indicado. |
| 36 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 37 | ` listarAnimalesGastos, ` | Incluye ` listarAnimalesGastos ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` listarCategoriasGasto, ` | Incluye ` listarCategoriasGasto ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` listarGastosOperativos, ` | Incluye ` listarGastosOperativos ` en la lista de elementos, argumentos o campos actual. |
| 40 | ` registrarCategoriaGasto, ` | Incluye ` registrarCategoriaGasto ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` registrarGastoOperativo, ` | Incluye ` registrarGastoOperativo ` en la lista de elementos, argumentos o campos actual. |
| 42 | ` reemplazarDistribucionesGasto, ` | Incluye ` reemplazarDistribucionesGasto ` en la lista de elementos, argumentos o campos actual. |
| 43 | ` type AnimalGasto, ` | Declara un tipo con el nombre ` AnimalGasto `. |
| 44 | ` type CategoriaGasto, ` | Declara un tipo con el nombre ` CategoriaGasto `. |
| 45 | ` type DistribucionGastoEntrada, ` | Declara un tipo con el nombre ` DistribucionGastoEntrada `. |
| 46 | ` type GastoOperativo, ` | Declara un tipo con el nombre ` GastoOperativo `. |
| 47 | ` } from "../../services/gastosService"; ` | Completa la declaración o expresión en ` GastoOperativo ` con el fragmento indicado. |
| 49 | ` // ========================================== ` | Comentario o separador visual del código. |
| 50 | ` // TIPOS Y ESTILOS ` | Comentario que describe ` TIPOS Y ESTILOS `. |
| 51 | ` // ========================================== ` | Comentario o separador visual del código. |
| 53 | ` type Destino = "LOTE" \| "GANADO"; ` | Declara un tipo con el nombre ` Destino `. |
| 55 | ` type Fila = { ` | Declara un tipo con el nombre ` Fila `. |
| 56 | ` clave: string; ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 57 | ` tipo: Destino; ` | Especifica el valor o tipo de ` tipo ` mediante ` Destino `. |
| 58 | ` destinoId: string; ` | Especifica el valor o tipo de ` destinoId ` mediante ` string `. |
| 59 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 60 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 63 | ` "w-full min-w-0 rounded-xl border border-slate-200 " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 64 | ` "bg-white px-3.5 py-3 text-sm text-slate-900 " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 65 | ` "outline-none transition focus:border-indigo-500 " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 66 | ` "focus:ring-4 focus:ring-indigo-100 " + ` | Especifica el valor o tipo de ` focus ` mediante ` ring-4 focus:ring-indigo-100 " + `. |
| 67 | ` "placeholder:text-slate-400"; ` | Especifica el valor o tipo de ` placeholder ` mediante ` text-slate-400" `. |
| 69 | ` const etiqueta = ` | Declara ` etiqueta ` con el tipo o valor que sigue. |
| 70 | ` "mb-2 block text-xs font-bold uppercase " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 71 | ` "tracking-wide text-slate-500"; ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 73 | ` const primario = ` | Declara ` primario ` con el tipo o valor que sigue. |
| 74 | ` "inline-flex items-center justify-center gap-2 " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 75 | ` "rounded-xl bg-indigo-600 px-5 py-3 " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 76 | ` "text-sm font-bold text-white transition " + ` | Completa la declaración o expresión en ` Fila ` con el fragmento indicado. |
| 77 | ` "hover:bg-indigo-700 disabled:cursor-not-allowed " + ` | Especifica el valor o tipo de ` hover ` mediante ` bg-indigo-700 disabled:cursor-not-allowed " + `. |
| 78 | ` "disabled:opacity-50"; ` | Especifica el valor o tipo de ` disabled ` mediante ` opacity-50" `. |
| 80 | ` // ========================================== ` | Comentario o separador visual del código. |
| 81 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 82 | ` // ========================================== ` | Comentario o separador visual del código. |
| 84 | ` function filaNueva(): Fila { ` | Declara una función con el nombre ` filaNueva `. |
| 85 | ` return { ` | Devuelve ` { ` al llamador. |
| 86 | ` clave: crypto.randomUUID(), ` | Especifica el valor o tipo de ` clave ` mediante ` crypto.randomUUID() `. |
| 87 | ` tipo: "LOTE", ` | Especifica el valor o tipo de ` tipo ` mediante ` "LOTE" `. |
| 88 | ` destinoId: "", ` | Especifica el valor o tipo de ` destinoId ` mediante ` "" `. |
| 89 | ` monto: "", ` | Especifica el valor o tipo de ` monto ` mediante ` "" `. |
| 90 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` function centavos(valor: string): number \| null { ` | Declara una función con el nombre ` centavos `. |
| 94 | ` const texto = valor.trim().replace(",", "."); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 96 | ` const partes = ` | Declara ` partes ` con el tipo o valor que sigue. |
| 97 | ` /^(0\|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.exec(texto); ` | Invoca ` . ` con los argumentos indicados. |
| 99 | ` if (!partes) return null; ` | Decide si ejecuta la rama según ` (!partes) return null; `. |
| 101 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 102 | ` Number(partes[1]) * 100 + ` | Invoca ` Number ` con los argumentos indicados. |
| 103 | ` Number((partes[2] ?? "").padEnd(2, "0")); ` | Invoca ` Number ` con los argumentos indicados. |
| 105 | ` return Number.isSafeInteger(resultado) ` | Devuelve ` Number.isSafeInteger(resultado) ` al llamador. |
| 106 | ` ? resultado ` | Continúa la expresión con ` ? resultado `. |
| 107 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` function formatoDinero(valor: number \| null): string { ` | Declara una función con el nombre ` formatoDinero `. |
| 111 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 112 | ` valor === null \|\| ` | Completa la declaración o expresión en ` formatoDinero ` con el fragmento indicado. |
| 113 | ` !Number.isSafeInteger(valor) ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 114 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` return "Bs —"; ` | Devuelve ` "Bs —" ` al llamador. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | `` return `Bs ${(valor / 100).toLocaleString( `` | Devuelve `` `Bs ${(valor / 100).toLocaleString( `` al llamador. |
| 119 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 120 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 122 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 123 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 124 | `` )}`; `` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 128 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 129 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 130 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 131 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 132 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 133 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 135 | ` const valor = (tipo: string) => ` | Declara ` valor ` y le asigna ` (tipo: string) => `. |
| 136 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 137 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 138 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` hoyBolivia ` con el fragmento indicado. |
| 140 | `` return `${valor("year")}-${valor("month")}-${valor("day")}`; `` | Devuelve `` `${valor("year")}-${valor("month")}-${valor("day")}` `` al llamador. |
| 141 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` function calcular(filas: Fila[], monto: string) { ` | Declara una función con el nombre ` calcular `. |
| 144 | ` const total = centavos(monto); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` total `. |
| 146 | ` let asignado = 0; ` | Declara ` asignado ` y le asigna ` 0 `. |
| 147 | ` let correcto = true; ` | Declara ` correcto ` y le asigna ` true `. |
| 149 | ` for (const fila of filas) { ` | Recorre los elementos según ` (const fila of filas) `. |
| 150 | ` const importe = centavos(fila.monto); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` importe `. |
| 152 | ` if (importe === null \|\| importe <= 0) { ` | Decide si ejecuta la rama según ` (importe === null \|\| importe <= 0) `. |
| 153 | ` correcto = false; ` | Asigna o pasa ` false; ` al nombre ` correcto `. |
| 154 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 155 | ` asignado += importe; ` | Completa la declaración o expresión en ` calcular ` con el fragmento indicado. |
| 156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` return { ` | Devuelve ` { ` al llamador. |
| 160 | ` total, ` | Incluye ` total ` en la lista de elementos, argumentos o campos actual. |
| 161 | ` asignado, ` | Incluye ` asignado ` en la lista de elementos, argumentos o campos actual. |
| 162 | ` pendiente: ` | Especifica el valor o tipo de ` pendiente ` con el contenido que sigue. |
| 163 | ` total === null ? null : total - asignado, ` | Incluye ` total === null ? null : total - asignado ` en la lista de elementos, argumentos o campos actual. |
| 164 | ` correcto: ` | Especifica el valor o tipo de ` correcto ` con el contenido que sigue. |
| 165 | ` correcto && Number.isSafeInteger(asignado), ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 166 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` function revisarFilas( ` | Declara una función con el nombre ` revisarFilas `. |
| 170 | ` filas: Fila[], ` | Especifica el valor o tipo de ` filas ` mediante ` Fila[] `. |
| 171 | ` limite: number ` | Especifica el valor o tipo de ` limite ` mediante ` number `. |
| 172 | ` ): DistribucionGastoEntrada[] { ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 173 | ` const vistos = new Set<string>(); ` | Declara ` vistos ` y le asigna ` new Set<string>() `. |
| 175 | ` let asignado = 0; ` | Declara ` asignado ` y le asigna ` 0 `. |
| 177 | ` const entradas: DistribucionGastoEntrada[] = []; ` | Declara ` entradas ` y le asigna ` [] `. |
| 179 | ` for (const fila of filas) { ` | Recorre los elementos según ` (const fila of filas) `. |
| 180 | ` if (!fila.destinoId) { ` | Decide si ejecuta la rama según ` (!fila.destinoId) `. |
| 181 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 182 | ` "Selecciona un animal o lote en cada asignación." ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 183 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 186 | `` const destino = `${fila.tipo}:${fila.destinoId}`; `` | Declara ` destino ` y le asigna `` `${fila.tipo}:${fila.destinoId}` ``. |
| 188 | ` if (vistos.has(destino)) { ` | Decide si ejecuta la rama según ` (vistos.has(destino)) `. |
| 189 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 190 | ` "Un mismo animal o lote no puede repetirse." ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 191 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` vistos.add(destino); ` | Invoca ` vistos.add ` con los argumentos indicados. |
| 196 | ` const importe = centavos(fila.monto); ` | Invoca ` centavos ` con los argumentos indicados y guarda el resultado en ` importe `. |
| 198 | ` if (importe === null \|\| importe <= 0) { ` | Decide si ejecuta la rama según ` (importe === null \|\| importe <= 0) `. |
| 199 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 200 | ` "Las asignaciones deben ser mayores a cero " + ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 201 | ` "y tener máximo dos decimales." ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 202 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` asignado += importe; ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 207 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 208 | ` !Number.isSafeInteger(asignado) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 209 | ` asignado > limite ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 210 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 212 | ` "La suma asignada supera el monto del gasto." ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 213 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` entradas.push({ ` | Invoca ` entradas.push ` con los argumentos indicados. |
| 217 | ` ganadoId: ` | Especifica el valor o tipo de ` ganadoId ` con el contenido que sigue. |
| 218 | ` fila.tipo === "GANADO" ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 219 | ` ? fila.destinoId ` | Continúa la expresión con ` ? fila.destinoId `. |
| 220 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 221 | ` loteId: ` | Especifica el valor o tipo de ` loteId ` con el contenido que sigue. |
| 222 | ` fila.tipo === "LOTE" ` | Completa la declaración o expresión en ` revisarFilas ` con el fragmento indicado. |
| 223 | ` ? fila.destinoId ` | Continúa la expresión con ` ? fila.destinoId `. |
| 224 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 225 | ` montoAsignado: fila.monto ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` fila.monto `. |
| 226 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 227 | ` .replace(",", "."), ` | Invoca ` .replace ` con los argumentos indicados. |
| 228 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` return entradas; ` | Devuelve ` entradas ` al llamador. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` // ========================================== ` | Comentario o separador visual del código. |
| 235 | ` // EDITOR REUTILIZABLE DE DESTINOS ` | Comentario que describe ` EDITOR REUTILIZABLE DE DESTINOS `. |
| 236 | ` // ========================================== ` | Comentario o separador visual del código. |
| 238 | ` function EditorDestinos({ ` | Declara una función con el nombre ` EditorDestinos `. |
| 239 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 240 | ` setFilas, ` | Incluye ` setFilas ` en la lista de elementos, argumentos o campos actual. |
| 241 | ` animales, ` | Incluye ` animales ` en la lista de elementos, argumentos o campos actual. |
| 242 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 243 | ` bloqueado, ` | Incluye ` bloqueado ` en la lista de elementos, argumentos o campos actual. |
| 244 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` filas: Fila[]; ` | Especifica el valor o tipo de ` filas ` mediante ` Fila[] `. |
| 246 | ` setFilas: Dispatch<SetStateAction<Fila[]>>; ` | Especifica el valor o tipo de ` setFilas ` mediante ` Dispatch<SetStateAction<Fila[]>> `. |
| 247 | ` animales: AnimalGasto[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalGasto[] `. |
| 248 | ` lotes: LoteAdministrativo[]; ` | Especifica el valor o tipo de ` lotes ` mediante ` LoteAdministrativo[] `. |
| 249 | ` bloqueado: boolean; ` | Especifica el valor o tipo de ` bloqueado ` mediante ` boolean `. |
| 250 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` function cambiar( ` | Declara una función con el nombre ` cambiar `. |
| 252 | ` clave: string, ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 253 | ` cambios: Partial<Fila> ` | Especifica el valor o tipo de ` cambios ` mediante ` Partial<Fila> `. |
| 254 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` setFilas((actual) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 256 | ` actual.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 257 | ` fila.clave === clave ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 258 | ` ? { ...fila, ...cambios } ` | Continúa la expresión con ` ? { ...fila, ...cambios } `. |
| 259 | ` : fila ` | Continúa la expresión con ` : fila `. |
| 260 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 265 | ` <div className="space-y-4"> ` | Agrupa elementos en un contenedor. |
| 267 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 268 | ` <div> ` | Agrupa elementos en un contenedor. |
| 269 | ` <h3 className="text-sm font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 270 | ` Distribución de costos ` | Aporta texto o contenido al elemento abierto. |
| 271 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 273 | ` <p className="mt-1 text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 274 | ` Opcional. Asigna el gasto a animales o lotes. ` | Aporta texto o contenido al elemento abierto. |
| 275 | ` </p> ` | Cierra el elemento ` p `. |
| 276 | ` </div> ` | Cierra el elemento ` div `. |
| 278 | ` <button ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 279 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 280 | ` disabled={bloqueado} ` | Determina si el control está deshabilitado mediante ` {bloqueado} `. |
| 281 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 282 | ` setFilas((actual) => [ ` | Invoca ` setFilas ` con los argumentos indicados. |
| 283 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 284 | ` filaNueva(), ` | Invoca ` filaNueva ` con los argumentos indicados. |
| 285 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-700 hover… `. |
| 288 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` <Plus size={16} /> ` | Renderiza el componente ` Plus `. |
| 290 | ` Añadir asignación ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` </button> ` | Cierra el elemento ` button `. |
| 292 | ` </div> ` | Cierra el elemento ` div `. |
| 294 | ` {filas.length === 0 ? ( ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 295 | ` <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-6 text-center text-xs leading-5 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 296 | ` Todavía no hay asignaciones. Puedes ` | Aporta texto o contenido al elemento abierto. |
| 297 | ` registrar el gasto ahora y distribuirlo después. ` | Aporta texto o contenido al elemento abierto. |
| 298 | ` </div> ` | Cierra el elemento ` div `. |
| 299 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 300 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 301 | ` {filas.map((fila, indice) => { ` | Transforma cada elemento mediante la función indicada. |
| 302 | ` const opciones = ` | Declara ` opciones ` con el tipo o valor que sigue. |
| 303 | ` fila.tipo === "LOTE" ` | Aporta texto o contenido al elemento abierto. |
| 304 | ` ? lotes.map((lote) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 305 | ` id: String(lote.id), ` | Especifica el valor o tipo de ` id ` mediante ` String(lote.id) `. |
| 306 | ` nombre: ` | Especifica el valor o tipo de ` nombre ` con el contenido que sigue. |
| 307 | `` `${lote.codigo} — ${lote.nombre}`, `` | Aporta texto o contenido al elemento abierto. |
| 308 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` : animales.map((animal) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 310 | ` id: String(animal.id), ` | Especifica el valor o tipo de ` id ` mediante ` String(animal.id) `. |
| 311 | ` nombre: ` | Especifica el valor o tipo de ` nombre ` con el contenido que sigue. |
| 312 | `` `${animal.codigo} — ${ `` | Aporta texto o contenido al elemento abierto. |
| 313 | ` animal.nombreIdentificador \|\| ` | Aporta texto o contenido al elemento abierto. |
| 314 | ` "Sin nombre" ` | Aporta texto o contenido al elemento abierto. |
| 315 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 316 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` const ausente = ` | Declara ` ausente ` con el tipo o valor que sigue. |
| 319 | ` fila.destinoId !== "" && ` | Aporta texto o contenido al elemento abierto. |
| 320 | ` !opciones.some( ` | Invoca ` opciones.some ` con los argumentos indicados. |
| 321 | ` (opcion) => ` | Aporta texto o contenido al elemento abierto. |
| 322 | ` opcion.id === fila.destinoId ` | Aporta texto o contenido al elemento abierto. |
| 323 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 326 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 327 | ` key={fila.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {fila.clave} `. |
| 328 | ` className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-[115px_minmax(0,1fr)_135px_40px] md:items-center" ` | Aplica clases de estilo mediante ` "grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-[115px_minmax(0,1fr)_135px_40px] md:items-center" `. |
| 329 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 330 | ` <select ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 331 | `` aria-label={`Tipo de destino ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Tipo de destino ${indice + 1}`} ``. |
| 332 | ` value={fila.tipo} ` | Establece el valor mostrado o seleccionado mediante ` {fila.tipo} `. |
| 333 | ` disabled={bloqueado} ` | Determina si el control está deshabilitado mediante ` {bloqueado} `. |
| 334 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 335 | ` cambiar(fila.clave, { ` | Invoca ` cambiar ` con los argumentos indicados. |
| 336 | ` tipo: e.target.value as Destino, ` | Especifica el valor o tipo de ` tipo ` mediante ` e.target.value as Destino `. |
| 337 | ` destinoId: "", ` | Especifica el valor o tipo de ` destinoId ` mediante ` "" `. |
| 338 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 340 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 341 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` <option value="LOTE">Lote</option> ` | Define una opción seleccionable. |
| 343 | ` <option value="GANADO">Animal</option> ` | Define una opción seleccionable. |
| 344 | ` </select> ` | Cierra el elemento ` select `. |
| 346 | ` <select ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 347 | `` aria-label={`Destino ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Destino ${indice + 1}`} ``. |
| 348 | ` value={fila.destinoId} ` | Establece el valor mostrado o seleccionado mediante ` {fila.destinoId} `. |
| 349 | ` disabled={bloqueado} ` | Determina si el control está deshabilitado mediante ` {bloqueado} `. |
| 350 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 351 | ` cambiar(fila.clave, { ` | Invoca ` cambiar ` con los argumentos indicados. |
| 352 | ` destinoId: e.target.value, ` | Especifica el valor o tipo de ` destinoId ` mediante ` e.target.value `. |
| 353 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 354 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 356 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` <option value=""> ` | Define una opción seleccionable. |
| 358 | ` Seleccionar destino ` | Aporta texto o contenido al elemento abierto. |
| 359 | ` </option> ` | Cierra el elemento ` option `. |
| 361 | ` {ausente && ( ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 362 | ` <option value={fila.destinoId}> ` | Define una opción seleccionable. |
| 363 | ` Registro #{fila.destinoId} ` | Aporta texto o contenido al elemento abierto. |
| 364 | ` </option> ` | Cierra el elemento ` option `. |
| 365 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` {opciones.map((opcion) => ( ` | Transforma cada elemento mediante la función indicada. |
| 368 | ` <option ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 369 | ` key={opcion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion.id} `. |
| 370 | ` value={opcion.id} ` | Establece el valor mostrado o seleccionado mediante ` {opcion.id} `. |
| 371 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` {opcion.nombre} ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 373 | ` </option> ` | Cierra el elemento ` option `. |
| 374 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` </select> ` | Cierra el elemento ` select `. |
| 377 | ` <input ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 378 | `` aria-label={`Monto asignado ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Monto asignado ${indice + 1}`} ``. |
| 379 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 380 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 381 | ` placeholder="Bs 0,00" ` | Asigna o pasa ` "Bs 0,00" ` al nombre ` placeholder `. |
| 382 | ` value={fila.monto} ` | Establece el valor mostrado o seleccionado mediante ` {fila.monto} `. |
| 383 | ` disabled={bloqueado} ` | Determina si el control está deshabilitado mediante ` {bloqueado} `. |
| 384 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 385 | ` cambiar(fila.clave, { ` | Invoca ` cambiar ` con los argumentos indicados. |
| 386 | ` monto: e.target.value, ` | Especifica el valor o tipo de ` monto ` mediante ` e.target.value `. |
| 387 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 388 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 390 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` <button ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 393 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 394 | ` disabled={bloqueado} ` | Determina si el control está deshabilitado mediante ` {bloqueado} `. |
| 395 | `` aria-label={`Eliminar asignación ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Eliminar asignación ${indice + 1}`} ``. |
| 396 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 397 | ` setFilas((actual) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 398 | ` actual.filter( ` | Filtra los resultados con los criterios indicados. |
| 399 | ` (item) => ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 400 | ` item.clave !== fila.clave ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 401 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 402 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 403 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50" `. |
| 405 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` <Trash2 size={18} /> ` | Renderiza el componente ` Trash2 `. |
| 407 | ` </button> ` | Cierra el elemento ` button `. |
| 408 | ` </div> ` | Cierra el elemento ` div `. |
| 409 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 410 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 411 | ` </div> ` | Cierra el elemento ` div `. |
| 412 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 413 | ` </div> ` | Cierra el elemento ` div `. |
| 414 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` // ========================================== ` | Comentario o separador visual del código. |
| 418 | ` // PÁGINA PRINCIPAL ` | Comentario que describe ` PÁGINA PRINCIPAL `. |
| 419 | ` // ========================================== ` | Comentario o separador visual del código. |
| 421 | ` export default function GastosPage() { ` | Declara una función con el nombre ` GastosPage `. |
| 422 | ` // DATOS ` | Comentario que describe ` DATOS `. |
| 424 | ` const [categorias, setCategorias] = ` | Declara ` [categorias, setCategorias] ` con el tipo o valor que sigue. |
| 425 | ` useState<CategoriaGasto[]>([]); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 427 | ` const [gastos, setGastos] = ` | Declara ` [gastos, setGastos] ` con el tipo o valor que sigue. |
| 428 | ` useState<GastoOperativo[]>([]); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 430 | ` const [lotes, setLotes] = ` | Declara ` [lotes, setLotes] ` con el tipo o valor que sigue. |
| 431 | ` useState<LoteAdministrativo[]>([]); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 433 | ` const [animales, setAnimales] = ` | Declara ` [animales, setAnimales] ` con el tipo o valor que sigue. |
| 434 | ` useState<AnimalGasto[]>([]); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 436 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 437 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 439 | ` const [guardandoCategoria, setGuardandoCategoria] = ` | Declara ` [guardandoCategoria, setGuardandoCategoria] ` con el tipo o valor que sigue. |
| 440 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 442 | ` const [guardandoEdicion, setGuardandoEdicion] = ` | Declara ` [guardandoEdicion, setGuardandoEdicion] ` con el tipo o valor que sigue. |
| 443 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 445 | ` const [errorCarga, setErrorCarga] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorCarga, setErrorCarga] `. |
| 446 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 447 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 449 | ` const [errorEdicion, setErrorEdicion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorEdicion, setErrorEdicion] `. |
| 450 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 451 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 453 | ` // NUEVO GASTO ` | Comentario que describe ` NUEVO GASTO `. |
| 455 | ` const [categoriaId, setCategoriaId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [categoriaId, setCategoriaId] `. |
| 456 | ` const [fechaGasto, setFechaGasto] = ` | Declara ` [fechaGasto, setFechaGasto] ` con el tipo o valor que sigue. |
| 457 | ` useState(hoyBolivia); ` | Declara un estado de React y la función para actualizarlo. |
| 459 | ` const [concepto, setConcepto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [concepto, setConcepto] `. |
| 460 | ` const [descripcion, setDescripcion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [descripcion, setDescripcion] `. |
| 461 | ` const [monto, setMonto] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [monto, setMonto] `. |
| 462 | ` const [filas, setFilas] = useState<Fila[]>([]); ` | Declara ` [filas, setFilas] ` y le asigna ` useState<Fila[]>([]) `. |
| 464 | ` // NUEVA CATEGORÍA ` | Comentario que describe ` NUEVA CATEGORÍA `. |
| 466 | ` const [mostrarCategoria, setMostrarCategoria] = ` | Declara ` [mostrarCategoria, setMostrarCategoria] ` con el tipo o valor que sigue. |
| 467 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 469 | ` const [nombreCategoria, setNombreCategoria] = ` | Declara ` [nombreCategoria, setNombreCategoria] ` con el tipo o valor que sigue. |
| 470 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 472 | ` const [descripcionCategoria, setDescripcionCategoria] = ` | Declara ` [descripcionCategoria, setDescripcionCategoria] ` con el tipo o valor que sigue. |
| 473 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 475 | ` // HISTORIAL Y EDICIÓN ` | Comentario que describe ` HISTORIAL Y EDICIÓN `. |
| 477 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 478 | ` const [expandido, setExpandido] = ` | Declara ` [expandido, setExpandido] ` con el tipo o valor que sigue. |
| 479 | ` useState<string \| null>(null); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 481 | ` const [gastoEditar, setGastoEditar] = ` | Declara ` [gastoEditar, setGastoEditar] ` con el tipo o valor que sigue. |
| 482 | ` useState<GastoOperativo \| null>(null); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 484 | ` const [filasEdicion, setFilasEdicion] = ` | Declara ` [filasEdicion, setFilasEdicion] ` con el tipo o valor que sigue. |
| 485 | ` useState<Fila[]>([]); ` | Completa la declaración o expresión en ` GastosPage ` con el fragmento indicado. |
| 487 | ` // ======================================== ` | Comentario o separador visual del código. |
| 488 | ` // CARGAR DATOS ` | Comentario que describe ` CARGAR DATOS `. |
| 489 | ` // ======================================== ` | Comentario o separador visual del código. |
| 491 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 492 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 494 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 495 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 496 | ` setErrorCarga(""); ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 498 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 499 | ` const [ ` | Declara ` [ ` con el tipo o valor que sigue. |
| 500 | ` listaCategorias, ` | Incluye ` listaCategorias ` en la lista de elementos, argumentos o campos actual. |
| 501 | ` listaGastos, ` | Incluye ` listaGastos ` en la lista de elementos, argumentos o campos actual. |
| 502 | ` listaLotes, ` | Incluye ` listaLotes ` en la lista de elementos, argumentos o campos actual. |
| 503 | ` listaAnimales, ` | Incluye ` listaAnimales ` en la lista de elementos, argumentos o campos actual. |
| 504 | ` ] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 505 | ` listarCategoriasGasto(controlador.signal), ` | Invoca ` listarCategoriasGasto ` con los argumentos indicados. |
| 506 | ` listarGastosOperativos(controlador.signal), ` | Invoca ` listarGastosOperativos ` con los argumentos indicados. |
| 507 | ` obtenerLotesAdministrativos( ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados. |
| 508 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 509 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` listarAnimalesGastos(controlador.signal), ` | Invoca ` listarAnimalesGastos ` con los argumentos indicados. |
| 511 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` if (controlador.signal.aborted) return; ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) return; `. |
| 515 | ` setCategorias(listaCategorias); ` | Invoca ` setCategorias ` con los argumentos indicados. |
| 516 | ` setGastos(listaGastos); ` | Invoca ` setGastos ` con los argumentos indicados. |
| 517 | ` setLotes(listaLotes); ` | Invoca ` setLotes ` con los argumentos indicados. |
| 518 | ` setAnimales(listaAnimales); ` | Invoca ` setAnimales ` con los argumentos indicados. |
| 519 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 520 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 521 | ` setErrorCarga( ` | Invoca ` setErrorCarga ` con los argumentos indicados. |
| 522 | ` error instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 523 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 524 | ` : "No se pudieron cargar los gastos." ` | Continúa la expresión con ` : "No se pudieron cargar los gastos." `. |
| 525 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 527 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 528 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 529 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 530 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 536 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 537 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 539 | ` // ======================================== ` | Comentario o separador visual del código. |
| 540 | ` // CÁLCULOS ` | Comentario que describe ` CÁLCULOS `. |
| 541 | ` // ======================================== ` | Comentario o separador visual del código. |
| 543 | ` const resumen = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 544 | ` () => calcular(filas, monto), ` | Invoca ` calcular ` con los argumentos indicados. |
| 545 | ` [filas, monto] ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 546 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 548 | ` const resumenEdicion = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumenEdicion `. |
| 549 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` calcular( ` | Invoca ` calcular ` con los argumentos indicados. |
| 551 | ` filasEdicion, ` | Incluye ` filasEdicion ` en la lista de elementos, argumentos o campos actual. |
| 552 | ` gastoEditar?.monto ?? "" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 553 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` [filasEdicion, gastoEditar] ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 555 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` const indicadores = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` indicadores `. |
| 558 | ` const total = gastos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` total `. |
| 559 | ` (suma, gasto) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 560 | ` suma + (centavos(gasto.monto) ?? 0), ` | Invoca ` centavos ` con los argumentos indicados. |
| 561 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 562 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 564 | ` const asignado = gastos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` asignado `. |
| 565 | ` (suma, gasto) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 566 | ` suma + (centavos(gasto.montoAsignado) ?? 0), ` | Invoca ` centavos ` con los argumentos indicados. |
| 567 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 568 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 570 | ` return { ` | Devuelve ` { ` al llamador. |
| 571 | ` total, ` | Incluye ` total ` en la lista de elementos, argumentos o campos actual. |
| 572 | ` asignado, ` | Incluye ` asignado ` en la lista de elementos, argumentos o campos actual. |
| 573 | ` pendiente: total - asignado, ` | Especifica el valor o tipo de ` pendiente ` mediante ` total - asignado `. |
| 574 | ` cantidad: gastos.length, ` | Especifica el valor o tipo de ` cantidad ` mediante ` gastos.length `. |
| 575 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 576 | ` }, [gastos]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 578 | ` const gastosFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` gastosFiltrados `. |
| 579 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 581 | ` return gastos.filter( ` | Devuelve ` gastos.filter( ` al llamador. |
| 582 | ` (gasto) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 583 | ` !texto \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 584 | ` gasto.concepto.toLowerCase().includes(texto) \|\| ` | Invoca ` gasto.concepto.toLowerCase ` con los argumentos indicados. |
| 585 | ` gasto.categoriaNombre ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 586 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 587 | ` .includes(texto) \|\| ` | Invoca ` .includes ` con los argumentos indicados. |
| 588 | ` gasto.fechaGasto.includes(texto) \|\| ` | Invoca ` gasto.fechaGasto.includes ` con los argumentos indicados. |
| 589 | ` String(gasto.id).includes(texto) ` | Invoca ` String ` con los argumentos indicados. |
| 590 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 591 | ` }, [gastos, busqueda]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 593 | ` // ======================================== ` | Comentario o separador visual del código. |
| 594 | ` // REGISTRAR CATEGORÍA ` | Comentario que describe ` REGISTRAR CATEGORÍA `. |
| 595 | ` // ======================================== ` | Comentario o separador visual del código. |
| 597 | ` async function guardarCategoria() { ` | Declara una función con el nombre ` guardarCategoria `. |
| 598 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 599 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 601 | ` if (!nombreCategoria.trim()) { ` | Decide si ejecuta la rama según ` (!nombreCategoria.trim()) `. |
| 602 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 603 | ` "Escribe el nombre de la categoría." ` | Completa la declaración o expresión en ` guardarCategoria ` con el fragmento indicado. |
| 604 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 606 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 608 | ` if (guardandoCategoria) return; ` | Decide si ejecuta la rama según ` (guardandoCategoria) return; `. |
| 610 | ` setGuardandoCategoria(true); ` | Invoca ` setGuardandoCategoria ` con los argumentos indicados. |
| 612 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 613 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 614 | ` await registrarCategoriaGasto( ` | Invoca ` registrarCategoriaGasto ` con los argumentos indicados. |
| 615 | ` nombreCategoria.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 616 | ` descripcionCategoria.trim() ` | Quita los espacios al inicio y al final del texto. |
| 617 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 619 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 620 | ` !resultado.exito \|\| ` | Completa la declaración o expresión en ` guardarCategoria ` con el fragmento indicado. |
| 621 | ` !resultado.categoria ` | Completa la declaración o expresión en ` guardarCategoria ` con el fragmento indicado. |
| 622 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 623 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 624 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 626 | ` const nuevaCategoria = resultado.categoria; ` | Declara ` nuevaCategoria ` y le asigna ` resultado.categoria `. |
| 628 | ` setCategorias((actual) => ` | Invoca ` setCategorias ` con los argumentos indicados. |
| 629 | ` [...actual, nuevaCategoria].sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 630 | ` (a, b) => ` | Completa la declaración o expresión en ` guardarCategoria ` con el fragmento indicado. |
| 631 | ` a.nombre.localeCompare(b.nombre) ` | Invoca ` a.nombre.localeCompare ` con los argumentos indicados. |
| 632 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 633 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` setCategoriaId(nuevaCategoria.id); ` | Invoca ` setCategoriaId ` con los argumentos indicados. |
| 636 | ` setNombreCategoria(""); ` | Invoca ` setNombreCategoria ` con los argumentos indicados. |
| 637 | ` setDescripcionCategoria(""); ` | Invoca ` setDescripcionCategoria ` con los argumentos indicados. |
| 638 | ` setMostrarCategoria(false); ` | Invoca ` setMostrarCategoria ` con los argumentos indicados. |
| 640 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 641 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 642 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 643 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarCategoria ` con el fragmento indicado. |
| 644 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 645 | ` : "No se pudo guardar la categoría." ` | Continúa la expresión con ` : "No se pudo guardar la categoría." `. |
| 646 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 647 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 648 | ` setGuardandoCategoria(false); ` | Invoca ` setGuardandoCategoria ` con los argumentos indicados. |
| 649 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 650 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` // ======================================== ` | Comentario o separador visual del código. |
| 653 | ` // REGISTRAR GASTO ` | Comentario que describe ` REGISTRAR GASTO `. |
| 654 | ` // ======================================== ` | Comentario o separador visual del código. |
| 656 | ` async function guardarGasto() { ` | Declara una función con el nombre ` guardarGasto `. |
| 657 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 659 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 660 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 662 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 663 | ` !categoriaId \|\| ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 664 | ` !fechaGasto \|\| ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 665 | ` !concepto.trim() ` | Quita los espacios al inicio y al final del texto. |
| 666 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 667 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 668 | ` "Completa la categoría, fecha y concepto." ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 669 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 670 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 671 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 674 | ` resumen.total === null \|\| ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 675 | ` resumen.total <= 0 ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 676 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 677 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 678 | ` "El gasto debe ser mayor a cero, " + ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 679 | ` "con máximo dos decimales." ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 680 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 681 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 682 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 684 | ` let distribuciones: DistribucionGastoEntrada[]; ` | Declara ` distribuciones ` con el tipo o valor que sigue. |
| 686 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 687 | ` distribuciones = revisarFilas( ` | Asigna o pasa ` revisarFilas( ` al nombre ` distribuciones `. |
| 688 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 689 | ` resumen.total ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 690 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 691 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 692 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 693 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 694 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 695 | ` : "Revisa las distribuciones." ` | Continúa la expresión con ` : "Revisa las distribuciones." `. |
| 696 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 698 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 702 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 703 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 704 | ` await registrarGastoOperativo({ ` | Invoca ` registrarGastoOperativo ` con los argumentos indicados. |
| 705 | ` categoriaId, ` | Incluye ` categoriaId ` en la lista de elementos, argumentos o campos actual. |
| 706 | ` fechaGasto, ` | Incluye ` fechaGasto ` en la lista de elementos, argumentos o campos actual. |
| 707 | ` concepto: concepto.trim(), ` | Especifica el valor o tipo de ` concepto ` mediante ` concepto.trim() `. |
| 708 | ` descripcion: descripcion.trim(), ` | Especifica el valor o tipo de ` descripcion ` mediante ` descripcion.trim() `. |
| 709 | ` monto: monto.trim().replace(",", "."), ` | Especifica el valor o tipo de ` monto ` mediante ` monto.trim().replace(",", ".") `. |
| 710 | ` distribuciones, ` | Incluye ` distribuciones ` en la lista de elementos, argumentos o campos actual. |
| 711 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 713 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 714 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 715 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 717 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 718 | `` `Gasto #${resultado.gasto?.id ?? ""} ` + `` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 719 | ` "registrado correctamente." ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 720 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 722 | ` setConcepto(""); ` | Invoca ` setConcepto ` con los argumentos indicados. |
| 723 | ` setDescripcion(""); ` | Invoca ` setDescripcion ` con los argumentos indicados. |
| 724 | ` setMonto(""); ` | Invoca ` setMonto ` con los argumentos indicados. |
| 725 | ` setFilas([]); ` | Invoca ` setFilas ` con los argumentos indicados. |
| 727 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 728 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 729 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 730 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarGasto ` con el fragmento indicado. |
| 731 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 732 | ` : "No se pudo registrar el gasto." ` | Continúa la expresión con ` : "No se pudo registrar el gasto." `. |
| 733 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 734 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 735 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 736 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 739 | ` // ======================================== ` | Comentario o separador visual del código. |
| 740 | ` // EDITAR DISTRIBUCIONES ` | Comentario que describe ` EDITAR DISTRIBUCIONES `. |
| 741 | ` // ======================================== ` | Comentario o separador visual del código. |
| 743 | ` function abrirEdicion(gasto: GastoOperativo) { ` | Declara una función con el nombre ` abrirEdicion `. |
| 744 | ` setErrorEdicion(""); ` | Invoca ` setErrorEdicion ` con los argumentos indicados. |
| 745 | ` setGastoEditar(gasto); ` | Invoca ` setGastoEditar ` con los argumentos indicados. |
| 747 | ` setFilasEdicion( ` | Invoca ` setFilasEdicion ` con los argumentos indicados. |
| 748 | ` gasto.distribuciones.map((fila) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 749 | ` clave: crypto.randomUUID(), ` | Especifica el valor o tipo de ` clave ` mediante ` crypto.randomUUID() `. |
| 750 | ` tipo: ` | Especifica el valor o tipo de ` tipo ` con el contenido que sigue. |
| 751 | ` fila.ganadoId !== null ` | Completa la declaración o expresión en ` abrirEdicion ` con el fragmento indicado. |
| 752 | ` ? "GANADO" ` | Continúa la expresión con ` ? "GANADO" `. |
| 753 | ` : "LOTE", ` | Continúa la expresión con ` : "LOTE", `. |
| 754 | ` destinoId: String( ` | Especifica el valor o tipo de ` destinoId ` mediante ` String( `. |
| 755 | ` fila.ganadoId ?? fila.loteId ?? "" ` | Completa la declaración o expresión en ` abrirEdicion ` con el fragmento indicado. |
| 756 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 757 | ` monto: fila.montoAsignado, ` | Especifica el valor o tipo de ` monto ` mediante ` fila.montoAsignado `. |
| 758 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 759 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 760 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` async function guardarEdicion() { ` | Declara una función con el nombre ` guardarEdicion `. |
| 763 | ` if (!gastoEditar \|\| guardandoEdicion) return; ` | Decide si ejecuta la rama según ` (!gastoEditar \|\| guardandoEdicion) return; `. |
| 765 | ` setErrorEdicion(""); ` | Invoca ` setErrorEdicion ` con los argumentos indicados. |
| 767 | ` if (resumenEdicion.total === null) { ` | Decide si ejecuta la rama según ` (resumenEdicion.total === null) `. |
| 768 | ` setErrorEdicion( ` | Invoca ` setErrorEdicion ` con los argumentos indicados. |
| 769 | ` "El monto original es inválido." ` | Completa la declaración o expresión en ` guardarEdicion ` con el fragmento indicado. |
| 770 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 771 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 772 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 774 | ` let entradas: DistribucionGastoEntrada[]; ` | Declara ` entradas ` con el tipo o valor que sigue. |
| 776 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 777 | ` entradas = revisarFilas( ` | Asigna o pasa ` revisarFilas( ` al nombre ` entradas `. |
| 778 | ` filasEdicion, ` | Incluye ` filasEdicion ` en la lista de elementos, argumentos o campos actual. |
| 779 | ` resumenEdicion.total ` | Completa la declaración o expresión en ` guardarEdicion ` con el fragmento indicado. |
| 780 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 781 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 782 | ` setErrorEdicion( ` | Invoca ` setErrorEdicion ` con los argumentos indicados. |
| 783 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarEdicion ` con el fragmento indicado. |
| 784 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 785 | ` : "Revisa las asignaciones." ` | Continúa la expresión con ` : "Revisa las asignaciones." `. |
| 786 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 787 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 788 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 790 | ` setGuardandoEdicion(true); ` | Invoca ` setGuardandoEdicion ` con los argumentos indicados. |
| 792 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 793 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 794 | ` await reemplazarDistribucionesGasto( ` | Invoca ` reemplazarDistribucionesGasto ` con los argumentos indicados. |
| 795 | ` gastoEditar.id, ` | Incluye ` gastoEditar.id ` en la lista de elementos, argumentos o campos actual. |
| 796 | ` entradas ` | Completa la declaración o expresión en ` guardarEdicion ` con el fragmento indicado. |
| 797 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 799 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 800 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 801 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` setGastoEditar(null); ` | Invoca ` setGastoEditar ` con los argumentos indicados. |
| 804 | ` setFilasEdicion([]); ` | Invoca ` setFilasEdicion ` con los argumentos indicados. |
| 805 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 807 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 808 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 809 | ` setErrorEdicion( ` | Invoca ` setErrorEdicion ` con los argumentos indicados. |
| 810 | ` error instanceof Error ` | Completa la declaración o expresión en ` guardarEdicion ` con el fragmento indicado. |
| 811 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 812 | ` : "No se pudo guardar la distribución." ` | Continúa la expresión con ` : "No se pudo guardar la distribución." `. |
| 813 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 814 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 815 | ` setGuardandoEdicion(false); ` | Invoca ` setGuardandoEdicion ` con los argumentos indicados. |
| 816 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` function etiquetaAnimal(id: string \| null) { ` | Declara una función con el nombre ` etiquetaAnimal `. |
| 820 | ` const animal = animales.find( ` | Invoca ` animales.find ` con los argumentos indicados y guarda el resultado en ` animal `. |
| 821 | ` (item) => String(item.id) === id ` | Invoca ` String ` con los argumentos indicados. |
| 822 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 824 | ` return animal ` | Devuelve ` animal ` al llamador. |
| 825 | `` ? `${animal.codigo} — ${ `` | Continúa la expresión con `` ? `${animal.codigo} — ${ ``. |
| 826 | ` animal.nombreIdentificador \|\| "Sin nombre" ` | Completa la declaración o expresión en ` etiquetaAnimal ` con el fragmento indicado. |
| 827 | `` }` `` | Abre o cierra los delimitadores de la estructura. |
| 828 | `` : `Animal #${id}`; `` | Continúa la expresión con `` : `Animal #${id}`; ``. |
| 829 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 831 | ` function etiquetaLote(id: string \| null) { ` | Declara una función con el nombre ` etiquetaLote `. |
| 832 | ` const lote = lotes.find( ` | Invoca ` lotes.find ` con los argumentos indicados y guarda el resultado en ` lote `. |
| 833 | ` (item) => String(item.id) === id ` | Invoca ` String ` con los argumentos indicados. |
| 834 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 836 | ` return lote ` | Devuelve ` lote ` al llamador. |
| 837 | `` ? `${lote.codigo} — ${lote.nombre}` `` | Continúa la expresión con `` ? `${lote.codigo} — ${lote.nombre}` ``. |
| 838 | `` : `Lote #${id}`; `` | Continúa la expresión con `` : `Lote #${id}`; ``. |
| 839 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 841 | ` // ======================================== ` | Comentario o separador visual del código. |
| 842 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 843 | ` // ======================================== ` | Comentario o separador visual del código. |
| 845 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 846 | ` <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900"> ` | Agrupa elementos en un contenedor. |
| 848 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 850 | ` <header className="flex flex-wrap items-start justify-between gap-4"> ` | Identifica el encabezado de la página o sección. |
| 851 | ` <div> ` | Agrupa elementos en un contenedor. |
| 852 | ` <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 853 | ` <span>Finanzas</span> ` | Agrupa contenido dentro de una línea. |
| 854 | ` <span className="text-slate-300">/</span> ` | Agrupa contenido dentro de una línea. |
| 855 | ` <span className="text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 856 | ` Gastos operativos ` | Aporta texto o contenido al elemento abierto. |
| 857 | ` </span> ` | Cierra el elemento ` span `. |
| 858 | ` </div> ` | Cierra el elemento ` div `. |
| 860 | ` <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]"> ` | Muestra el encabezado principal. |
| 861 | ` Gastos operativos ` | Aporta texto o contenido al elemento abierto. |
| 862 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 864 | ` <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500"> ` | Añade un párrafo. |
| 865 | ` Registra costos de la finca, distribúyelos ` | Aporta texto o contenido al elemento abierto. |
| 866 | ` entre animales y lotes y consulta su historial. ` | Aporta texto o contenido al elemento abierto. |
| 867 | ` </p> ` | Cierra el elemento ` p `. |
| 868 | ` </div> ` | Cierra el elemento ` div `. |
| 870 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 871 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 872 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 873 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 874 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 875 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 876 | ` className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm… `. |
| 877 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 878 | ` <RefreshCw ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 879 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 880 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 881 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 882 | ` Actualizar datos ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 883 | ` </button> ` | Cierra el elemento ` button `. |
| 884 | ` </header> ` | Cierra el elemento ` header `. |
| 886 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 888 | ` {errorCarga && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 889 | ` <div ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 890 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 891 | ` className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" `. |
| 892 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 893 | ` <AlertCircle size={19} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 894 | ` {errorCarga} ` | Aporta texto o contenido al elemento abierto. |
| 895 | ` </div> ` | Cierra el elemento ` div `. |
| 896 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 898 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 899 | ` <div ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 900 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 901 | ` className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" `. |
| 902 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 903 | ` <AlertCircle size={19} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 904 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 905 | ` </div> ` | Cierra el elemento ` div `. |
| 906 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 908 | ` {mensaje && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 909 | ` <div ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 910 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 911 | ` className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 912 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 913 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 914 | ` {mensaje} ` | Aporta texto o contenido al elemento abierto. |
| 915 | ` </div> ` | Cierra el elemento ` div `. |
| 916 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 918 | ` {/* INDICADORES REALES */} ` | Comentario que describe ` INDICADORES REALES `. |
| 920 | ` <section className="grid gap-4 md:grid-cols-3"> ` | Abre el elemento ` section `. |
| 921 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 923 | ` titulo: "Gastos registrados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos registrados" `. |
| 924 | ` valor: formatoDinero(indicadores.total), ` | Especifica el valor o tipo de ` valor ` mediante ` formatoDinero(indicadores.total) `. |
| 925 | ` subtitulo: "Total histórico de gastos operativos", ` | Especifica el valor o tipo de ` subtitulo ` mediante ` "Total histórico de gastos operativos" `. |
| 926 | ` icono: Wallet, ` | Especifica el valor o tipo de ` icono ` mediante ` Wallet `. |
| 927 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 928 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 929 | ` titulo: "Costos asignados", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Costos asignados" `. |
| 930 | ` valor: formatoDinero(indicadores.asignado), ` | Especifica el valor o tipo de ` valor ` mediante ` formatoDinero(indicadores.asignado) `. |
| 931 | ` subtitulo: "Distribuidos entre animales y lotes", ` | Especifica el valor o tipo de ` subtitulo ` mediante ` "Distribuidos entre animales y lotes" `. |
| 932 | ` icono: Layers, ` | Especifica el valor o tipo de ` icono ` mediante ` Layers `. |
| 933 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 934 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 935 | ` titulo: "Sin asignar", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Sin asignar" `. |
| 936 | ` valor: formatoDinero(indicadores.pendiente), ` | Especifica el valor o tipo de ` valor ` mediante ` formatoDinero(indicadores.pendiente) `. |
| 937 | ` subtitulo: ` | Especifica el valor o tipo de ` subtitulo ` con el contenido que sigue. |
| 938 | `` `${indicadores.cantidad} gastos registrados`, `` | Aporta texto o contenido al elemento abierto. |
| 939 | ` icono: ClipboardList, ` | Especifica el valor o tipo de ` icono ` mediante ` ClipboardList `. |
| 940 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 941 | ` ].map((item) => { ` | Transforma cada elemento mediante la función indicada. |
| 942 | ` const Icono = item.icono; ` | Declara ` Icono ` y le asigna ` item.icono `. |
| 944 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 945 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 946 | ` key={item.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.titulo} `. |
| 947 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 948 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 949 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 950 | ` <p className="text-sm font-medium text-slate-500"> ` | Añade un párrafo. |
| 951 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 952 | ` </p> ` | Cierra el elemento ` p `. |
| 954 | ` <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 955 | ` <Icono size={19} /> ` | Renderiza el componente ` Icono `. |
| 956 | ` </span> ` | Cierra el elemento ` span `. |
| 957 | ` </div> ` | Cierra el elemento ` div `. |
| 959 | ` <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 960 | ` {cargando \|\| errorCarga ` | Aporta texto o contenido al elemento abierto. |
| 961 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 962 | ` : item.valor} ` | Continúa la expresión con ` : item.valor} `. |
| 963 | ` </p> ` | Cierra el elemento ` p `. |
| 965 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 966 | ` {item.subtitulo} ` | Aporta texto o contenido al elemento abierto. |
| 967 | ` </p> ` | Cierra el elemento ` p `. |
| 968 | ` </div> ` | Cierra el elemento ` div `. |
| 969 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 971 | ` </section> ` | Cierra el elemento ` section `. |
| 973 | ` {cargando ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 974 | ` <div ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 975 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 976 | ` className="flex min-h-56 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "flex min-h-56 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" `. |
| 977 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 978 | ` <LoaderCircle ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 979 | ` className="animate-spin text-indigo-600" ` | Aplica clases de estilo mediante ` "animate-spin text-indigo-600" `. |
| 980 | ` size={22} ` | Asigna o pasa ` {22} ` al nombre ` size `. |
| 981 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 982 | ` Cargando información... ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 983 | ` </div> ` | Cierra el elemento ` div `. |
| 984 | ` ) : errorCarga ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 985 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 986 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 987 | ` className={primario} ` | Aplica clases de estilo mediante ` {primario} `. |
| 988 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 989 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 990 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 991 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 992 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 993 | ` Reintentar ` | Aporta texto o contenido al elemento abierto. |
| 994 | ` </button> ` | Cierra el elemento ` button `. |
| 995 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 996 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 997 | ` {/* FORMULARIO Y RESUMEN LATERAL */} ` | Comentario que describe ` FORMULARIO Y RESUMEN LATERAL `. |
| 999 | ` <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]"> ` | Agrupa elementos en un contenedor. |
| 1000 | ` <div className="space-y-5"> ` | Agrupa elementos en un contenedor. |
| 1002 | ` {/* DATOS DEL GASTO */} ` | Comentario que describe ` DATOS DEL GASTO `. |
| 1004 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1005 | ` <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 1006 | ` <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 1007 | ` 01 ` | Aporta texto o contenido al elemento abierto. |
| 1008 | ` </span> ` | Cierra el elemento ` span `. |
| 1010 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1011 | ` <h2 className="text-base font-bold"> ` | Muestra el encabezado de una sección. |
| 1012 | ` Datos del gasto ` | Aporta texto o contenido al elemento abierto. |
| 1013 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1015 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1016 | ` Información de la operación ` | Aporta texto o contenido al elemento abierto. |
| 1017 | ` </p> ` | Cierra el elemento ` p `. |
| 1018 | ` </div> ` | Cierra el elemento ` div `. |
| 1019 | ` </div> ` | Cierra el elemento ` div `. |
| 1021 | ` <div className="space-y-5 p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 1022 | ` <div className="grid gap-5 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 1023 | ` <label> ` | Etiqueta un campo. |
| 1024 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1025 | ` Categoría ` | Aporta texto o contenido al elemento abierto. |
| 1026 | ` </span> ` | Cierra el elemento ` span `. |
| 1028 | ` <select ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1029 | ` value={categoriaId} ` | Establece el valor mostrado o seleccionado mediante ` {categoriaId} `. |
| 1030 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1031 | ` setCategoriaId(e.target.value) ` | Invoca ` setCategoriaId ` con los argumentos indicados. |
| 1032 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1033 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1034 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1035 | ` <option value=""> ` | Define una opción seleccionable. |
| 1036 | ` Seleccionar categoría ` | Aporta texto o contenido al elemento abierto. |
| 1037 | ` </option> ` | Cierra el elemento ` option `. |
| 1039 | ` {categorias ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1040 | ` .filter((item) => item.activo) ` | Filtra los resultados con los criterios indicados. |
| 1041 | ` .map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1042 | ` <option ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1043 | ` key={item.id} ` | Identifica el elemento dentro de la lista de React mediante ` {item.id} `. |
| 1044 | ` value={item.id} ` | Establece el valor mostrado o seleccionado mediante ` {item.id} `. |
| 1045 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1046 | ` {item.nombre} ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1047 | ` </option> ` | Cierra el elemento ` option `. |
| 1048 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1049 | ` </select> ` | Cierra el elemento ` select `. |
| 1050 | ` </label> ` | Cierra el elemento ` label `. |
| 1052 | ` <label> ` | Etiqueta un campo. |
| 1053 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1054 | ` Fecha del gasto ` | Aporta texto o contenido al elemento abierto. |
| 1055 | ` </span> ` | Cierra el elemento ` span `. |
| 1057 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1058 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1059 | ` value={fechaGasto} ` | Establece el valor mostrado o seleccionado mediante ` {fechaGasto} `. |
| 1060 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1061 | ` setFechaGasto(e.target.value) ` | Invoca ` setFechaGasto ` con los argumentos indicados. |
| 1062 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1063 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1064 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1065 | ` </label> ` | Cierra el elemento ` label `. |
| 1067 | ` <label> ` | Etiqueta un campo. |
| 1068 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1069 | ` Concepto ` | Aporta texto o contenido al elemento abierto. |
| 1070 | ` </span> ` | Cierra el elemento ` span `. |
| 1072 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1073 | ` maxLength={200} ` | Asigna o pasa ` {200} ` al nombre ` maxLength `. |
| 1074 | ` value={concepto} ` | Establece el valor mostrado o seleccionado mediante ` {concepto} `. |
| 1075 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1076 | ` setConcepto(e.target.value) ` | Invoca ` setConcepto ` con los argumentos indicados. |
| 1077 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1078 | ` placeholder="Ej. Alimentación del ganado" ` | Asigna o pasa ` "Ej. Alimentación del ganado" ` al nombre ` placeholder `. |
| 1079 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1080 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1081 | ` </label> ` | Cierra el elemento ` label `. |
| 1083 | ` <label> ` | Etiqueta un campo. |
| 1084 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1085 | ` Monto total (Bs) ` | Aporta texto o contenido al elemento abierto. |
| 1086 | ` </span> ` | Cierra el elemento ` span `. |
| 1088 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1089 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1090 | ` value={monto} ` | Establece el valor mostrado o seleccionado mediante ` {monto} `. |
| 1091 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1092 | ` setMonto(e.target.value) ` | Invoca ` setMonto ` con los argumentos indicados. |
| 1093 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1094 | ` placeholder="0,00" ` | Asigna o pasa ` "0,00" ` al nombre ` placeholder `. |
| 1095 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1096 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1097 | ` </label> ` | Cierra el elemento ` label `. |
| 1098 | ` </div> ` | Cierra el elemento ` div `. |
| 1100 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1101 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1102 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1103 | ` setMostrarCategoria( ` | Invoca ` setMostrarCategoria ` con los argumentos indicados. |
| 1104 | ` (actual) => !actual ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1105 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1107 | ` className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800" `. |
| 1108 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1109 | ` {mostrarCategoria ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1110 | ` <X size={16} /> ` | Renderiza el componente ` X `. |
| 1111 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1112 | ` <Plus size={16} /> ` | Renderiza el componente ` Plus `. |
| 1113 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1115 | ` {mostrarCategoria ` | Aporta texto o contenido al elemento abierto. |
| 1116 | ` ? "Cancelar nueva categoría" ` | Continúa la expresión con ` ? "Cancelar nueva categoría" `. |
| 1117 | ` : "Registrar nueva categoría"} ` | Continúa la expresión con ` : "Registrar nueva categoría"} `. |
| 1118 | ` </button> ` | Cierra el elemento ` button `. |
| 1120 | ` {mostrarCategoria && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1121 | ` <div className="space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4"> ` | Agrupa elementos en un contenedor. |
| 1122 | ` <h3 className="text-sm font-bold"> ` | Abre el elemento ` h3 `. |
| 1123 | ` Nueva categoría ` | Aporta texto o contenido al elemento abierto. |
| 1124 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1126 | ` <div className="grid gap-4 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 1127 | ` <label> ` | Etiqueta un campo. |
| 1128 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1129 | ` Nombre ` | Aporta texto o contenido al elemento abierto. |
| 1130 | ` </span> ` | Cierra el elemento ` span `. |
| 1132 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1133 | ` maxLength={100} ` | Asigna o pasa ` {100} ` al nombre ` maxLength `. |
| 1134 | ` value={nombreCategoria} ` | Establece el valor mostrado o seleccionado mediante ` {nombreCategoria} `. |
| 1135 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1136 | ` setNombreCategoria( ` | Invoca ` setNombreCategoria ` con los argumentos indicados. |
| 1137 | ` e.target.value ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1138 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1140 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1141 | ` placeholder="Ej. Sanidad" ` | Asigna o pasa ` "Ej. Sanidad" ` al nombre ` placeholder `. |
| 1142 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1143 | ` </label> ` | Cierra el elemento ` label `. |
| 1145 | ` <label> ` | Etiqueta un campo. |
| 1146 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1147 | ` Descripción ` | Aporta texto o contenido al elemento abierto. |
| 1148 | ` </span> ` | Cierra el elemento ` span `. |
| 1150 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1151 | ` value={descripcionCategoria} ` | Establece el valor mostrado o seleccionado mediante ` {descripcionCategoria} `. |
| 1152 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1153 | ` setDescripcionCategoria( ` | Invoca ` setDescripcionCategoria ` con los argumentos indicados. |
| 1154 | ` e.target.value ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1155 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1156 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1157 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1158 | ` placeholder="Opcional" ` | Asigna o pasa ` "Opcional" ` al nombre ` placeholder `. |
| 1159 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1160 | ` </label> ` | Cierra el elemento ` label `. |
| 1161 | ` </div> ` | Cierra el elemento ` div `. |
| 1163 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1164 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1165 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1166 | ` void guardarCategoria() ` | Invoca ` guardarCategoria ` con los argumentos indicados. |
| 1167 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1168 | ` disabled={guardandoCategoria} ` | Determina si el control está deshabilitado mediante ` {guardandoCategoria} `. |
| 1169 | ` className={primario} ` | Aplica clases de estilo mediante ` {primario} `. |
| 1170 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1171 | ` {guardandoCategoria ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1172 | ` <LoaderCircle ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1173 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 1174 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1175 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1176 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1177 | ` <CheckCircle2 size={17} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 1178 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1180 | ` {guardandoCategoria ` | Aporta texto o contenido al elemento abierto. |
| 1181 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1182 | ` : "Guardar categoría"} ` | Continúa la expresión con ` : "Guardar categoría"} `. |
| 1183 | ` </button> ` | Cierra el elemento ` button `. |
| 1184 | ` </div> ` | Cierra el elemento ` div `. |
| 1185 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1187 | ` <label className="block"> ` | Etiqueta un campo. |
| 1188 | ` <span className={etiqueta}> ` | Agrupa contenido dentro de una línea. |
| 1189 | ` Descripción adicional ` | Aporta texto o contenido al elemento abierto. |
| 1190 | ` </span> ` | Cierra el elemento ` span `. |
| 1192 | ` <textarea ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1193 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 1194 | ` value={descripcion} ` | Establece el valor mostrado o seleccionado mediante ` {descripcion} `. |
| 1195 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1196 | ` setDescripcion(e.target.value) ` | Invoca ` setDescripcion ` con los argumentos indicados. |
| 1197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1198 | ` placeholder="Detalles del gasto..." ` | Asigna o pasa ` "Detalles del gasto..." ` al nombre ` placeholder `. |
| 1199 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1200 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1201 | ` </label> ` | Cierra el elemento ` label `. |
| 1202 | ` </div> ` | Cierra el elemento ` div `. |
| 1203 | ` </section> ` | Cierra el elemento ` section `. |
| 1205 | ` {/* ASIGNACIÓN DEL GASTO */} ` | Comentario que describe ` ASIGNACIÓN DEL GASTO `. |
| 1207 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1208 | ` <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 1209 | ` <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 1210 | ` 02 ` | Aporta texto o contenido al elemento abierto. |
| 1211 | ` </span> ` | Cierra el elemento ` span `. |
| 1213 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1214 | ` <h2 className="text-base font-bold"> ` | Muestra el encabezado de una sección. |
| 1215 | ` Asignación del gasto ` | Aporta texto o contenido al elemento abierto. |
| 1216 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1218 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1219 | ` Indica a qué animales o lotes corresponde ` | Aporta texto o contenido al elemento abierto. |
| 1220 | ` </p> ` | Cierra el elemento ` p `. |
| 1221 | ` </div> ` | Cierra el elemento ` div `. |
| 1222 | ` </div> ` | Cierra el elemento ` div `. |
| 1224 | ` <div className="p-5 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 1225 | ` <EditorDestinos ` | Aporta texto o contenido al elemento abierto. |
| 1226 | ` filas={filas} ` | Configura el atributo ` filas ` mediante ` {filas} `. |
| 1227 | ` setFilas={setFilas} ` | Configura el atributo ` setFilas ` mediante ` {setFilas} `. |
| 1228 | ` animales={animales} ` | Configura el atributo ` animales ` mediante ` {animales} `. |
| 1229 | ` lotes={lotes} ` | Configura el atributo ` lotes ` mediante ` {lotes} `. |
| 1230 | ` bloqueado={guardando} ` | Configura el atributo ` bloqueado ` mediante ` {guardando} `. |
| 1231 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1232 | ` </div> ` | Cierra el elemento ` div `. |
| 1233 | ` </section> ` | Cierra el elemento ` section `. |
| 1234 | ` </div> ` | Cierra el elemento ` div `. |
| 1236 | ` {/* RESUMEN LATERAL */} ` | Comentario que describe ` RESUMEN LATERAL `. |
| 1238 | ` <aside className="space-y-4 xl:sticky xl:top-6"> ` | Abre el elemento ` aside `. |
| 1239 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1240 | ` <div className="border-b border-slate-100 px-5 py-5"> ` | Agrupa elementos en un contenedor. |
| 1241 | ` <h2 className="flex items-center gap-2 text-sm font-bold"> ` | Muestra el encabezado de una sección. |
| 1242 | ` <ClipboardList ` | Aporta texto o contenido al elemento abierto. |
| 1243 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 1244 | ` className="text-indigo-600" ` | Aplica clases de estilo mediante ` "text-indigo-600" `. |
| 1245 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1246 | ` Resumen del gasto ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1247 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1249 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1250 | ` Comprueba los importes antes de guardar. ` | Aporta texto o contenido al elemento abierto. |
| 1251 | ` </p> ` | Cierra el elemento ` p `. |
| 1252 | ` </div> ` | Cierra el elemento ` div `. |
| 1254 | ` <div className="space-y-5 p-5"> ` | Agrupa elementos en un contenedor. |
| 1255 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1256 | ` <p className="text-xs font-semibold uppercase tracking-wide text-slate-400"> ` | Añade un párrafo. |
| 1257 | ` Monto total ` | Aporta texto o contenido al elemento abierto. |
| 1258 | ` </p> ` | Cierra el elemento ` p `. |
| 1260 | ` <p className="mt-2 break-words text-3xl font-bold tracking-tight"> ` | Añade un párrafo. |
| 1261 | ` {formatoDinero(resumen.total)} ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1262 | ` </p> ` | Cierra el elemento ` p `. |
| 1263 | ` </div> ` | Cierra el elemento ` div `. |
| 1265 | ` <div className="space-y-3 border-y border-slate-100 py-5 text-sm"> ` | Agrupa elementos en un contenedor. |
| 1266 | ` <div className="flex justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1267 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1268 | ` Asignado ` | Aporta texto o contenido al elemento abierto. |
| 1269 | ` </span> ` | Cierra el elemento ` span `. |
| 1271 | ` <strong> ` | Abre el elemento ` strong `. |
| 1272 | ` {resumen.correcto ` | Aporta texto o contenido al elemento abierto. |
| 1273 | ` ? formatoDinero(resumen.asignado) ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1274 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 1275 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1276 | ` </div> ` | Cierra el elemento ` div `. |
| 1278 | ` <div className="flex justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1279 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1280 | ` Sin asignar ` | Aporta texto o contenido al elemento abierto. |
| 1281 | ` </span> ` | Cierra el elemento ` span `. |
| 1283 | ` <strong> ` | Abre el elemento ` strong `. |
| 1284 | ` {resumen.correcto ` | Aporta texto o contenido al elemento abierto. |
| 1285 | ` ? formatoDinero(resumen.pendiente) ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1286 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 1287 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1288 | ` </div> ` | Cierra el elemento ` div `. |
| 1290 | ` <div className="flex justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1291 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 1292 | ` Destinos ` | Aporta texto o contenido al elemento abierto. |
| 1293 | ` </span> ` | Cierra el elemento ` span `. |
| 1295 | ` <strong>{filas.length}</strong> ` | Abre el elemento ` strong `. |
| 1296 | ` </div> ` | Cierra el elemento ` div `. |
| 1297 | ` </div> ` | Cierra el elemento ` div `. |
| 1299 | ` {resumen.pendiente !== null && ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1300 | ` resumen.pendiente < 0 && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1301 | ` <p className="text-xs font-semibold text-rose-600"> ` | Añade un párrafo. |
| 1302 | ` El importe asignado supera el total. ` | Aporta texto o contenido al elemento abierto. |
| 1303 | ` </p> ` | Cierra el elemento ` p `. |
| 1304 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1306 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1307 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1308 | ` onClick={() => void guardarGasto()} ` | Define la acción al pulsar mediante ` {() => void guardarGasto()} `. |
| 1309 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1310 | ` guardando \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1311 | ` resumen.total === null \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1312 | ` resumen.total <= 0 \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1313 | ` !resumen.correcto \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1314 | ` (resumen.pendiente !== null && ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1315 | ` resumen.pendiente < 0) ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1317 | `` className={`${primario} w-full`} `` | Aplica clases de estilo mediante `` {`${primario} w-full`} ``. |
| 1318 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1319 | ` {guardando ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1320 | ` <LoaderCircle ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1321 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 1322 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1323 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1324 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1325 | ` <CheckCircle2 size={17} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 1326 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1328 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 1329 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 1330 | ` : "Registrar gasto"} ` | Continúa la expresión con ` : "Registrar gasto"} `. |
| 1332 | ` <ArrowRight size={16} /> ` | Renderiza el componente ` ArrowRight `. |
| 1333 | ` </button> ` | Cierra el elemento ` button `. |
| 1335 | ` <p className="text-center text-xs leading-5 text-slate-400"> ` | Añade un párrafo. |
| 1336 | ` Un gasto registrado no implica ` | Aporta texto o contenido al elemento abierto. |
| 1337 | ` necesariamente un pago realizado. ` | Aporta texto o contenido al elemento abierto. |
| 1338 | ` </p> ` | Cierra el elemento ` p `. |
| 1339 | ` </div> ` | Cierra el elemento ` div `. |
| 1340 | ` </section> ` | Cierra el elemento ` section `. |
| 1342 | ` <Link ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1343 | ` to="/finanzas/reportes/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/reportes/gastos" `. |
| 1344 | ` className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-sm font-bold text-indigo-700 hover:bg-ind… ` | Aplica clases de estilo mediante ` "flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-sm font-bold text-indigo-700 ho… `. |
| 1345 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1346 | ` <span className="flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 1347 | ` <BarChart3 size={20} /> ` | Renderiza el componente ` BarChart3 `. |
| 1348 | ` Ver reporte mensual ` | Aporta texto o contenido al elemento abierto. |
| 1349 | ` </span> ` | Cierra el elemento ` span `. |
| 1351 | ` <ArrowRight size={17} /> ` | Renderiza el componente ` ArrowRight `. |
| 1352 | ` </Link> ` | Cierra el elemento ` Link `. |
| 1353 | ` </aside> ` | Cierra el elemento ` aside `. |
| 1354 | ` </div> ` | Cierra el elemento ` div `. |
| 1356 | ` {/* HISTORIAL */} ` | Comentario que describe ` HISTORIAL `. |
| 1358 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1359 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 1360 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1361 | ` <h2 className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 1362 | ` Historial de gastos ` | Aporta texto o contenido al elemento abierto. |
| 1363 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1365 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1366 | ` Consulta y edita las distribuciones. ` | Aporta texto o contenido al elemento abierto. |
| 1367 | ` </p> ` | Cierra el elemento ` p `. |
| 1368 | ` </div> ` | Cierra el elemento ` div `. |
| 1370 | ` <div className="relative w-full sm:w-72"> ` | Agrupa elementos en un contenedor. |
| 1371 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 1372 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 1373 | ` className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" ` | Aplica clases de estilo mediante ` "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" `. |
| 1374 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1376 | ` <input ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1377 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 1378 | ` placeholder="Buscar gastos..." ` | Asigna o pasa ` "Buscar gastos..." ` al nombre ` placeholder `. |
| 1379 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 1380 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1381 | ` setBusqueda(e.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 1382 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1383 | ` className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500" `. |
| 1384 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1385 | ` </div> ` | Cierra el elemento ` div `. |
| 1386 | ` </div> ` | Cierra el elemento ` div `. |
| 1388 | ` {gastosFiltrados.length === 0 ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1389 | ` <div className="px-6 py-12 text-center text-sm text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1390 | ` {gastos.length === 0 ` | Aporta texto o contenido al elemento abierto. |
| 1391 | ` ? "Todavía no existen gastos registrados." ` | Continúa la expresión con ` ? "Todavía no existen gastos registrados." `. |
| 1392 | ` : "No hay resultados para esta búsqueda."} ` | Continúa la expresión con ` : "No hay resultados para esta búsqueda."} `. |
| 1393 | ` </div> ` | Cierra el elemento ` div `. |
| 1394 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1395 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 1396 | ` <table className="w-full min-w-[720px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 1397 | ` <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"> ` | Agrupa las filas de encabezado. |
| 1398 | ` <tr> ` | Define una fila de la tabla. |
| 1399 | ` <th className="px-6 py-4">Concepto</th> ` | Define una celda de encabezado. |
| 1400 | ` <th className="px-6 py-4">Categoría</th> ` | Define una celda de encabezado. |
| 1401 | ` <th className="px-6 py-4">Fecha</th> ` | Define una celda de encabezado. |
| 1402 | ` <th className="px-6 py-4 text-right">Monto</th> ` | Define una celda de encabezado. |
| 1403 | ` <th className="px-6 py-4 text-right">Pendiente</th> ` | Define una celda de encabezado. |
| 1404 | ` <th className="px-6 py-4" /> ` | Define una celda de encabezado. |
| 1405 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1406 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1408 | ` {gastosFiltrados.map((gasto) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1409 | ` <tbody ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1410 | ` key={gasto.id} ` | Identifica el elemento dentro de la lista de React mediante ` {gasto.id} `. |
| 1411 | ` className="border-t border-slate-100" ` | Aplica clases de estilo mediante ` "border-t border-slate-100" `. |
| 1412 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1413 | ` <tr className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 1414 | ` <td className="px-6 py-4 font-semibold"> ` | Define una celda de datos. |
| 1415 | ` {gasto.concepto} ` | Aporta texto o contenido al elemento abierto. |
| 1416 | ` </td> ` | Cierra el elemento ` td `. |
| 1418 | ` <td className="px-6 py-4 text-slate-500"> ` | Define una celda de datos. |
| 1419 | ` {gasto.categoriaNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1420 | ` </td> ` | Cierra el elemento ` td `. |
| 1422 | ` <td className="px-6 py-4 text-slate-500"> ` | Define una celda de datos. |
| 1423 | ` {gasto.fechaGasto} ` | Aporta texto o contenido al elemento abierto. |
| 1424 | ` </td> ` | Cierra el elemento ` td `. |
| 1426 | ` <td className="px-6 py-4 text-right font-bold"> ` | Define una celda de datos. |
| 1427 | ` {formatoDinero( ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1428 | ` centavos(gasto.monto) ` | Invoca ` centavos ` con los argumentos indicados. |
| 1429 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1430 | ` </td> ` | Cierra el elemento ` td `. |
| 1432 | ` <td className="px-6 py-4 text-right text-slate-600"> ` | Define una celda de datos. |
| 1433 | ` {formatoDinero( ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1434 | ` centavos(gasto.montoSinAsignar) ` | Invoca ` centavos ` con los argumentos indicados. |
| 1435 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1436 | ` </td> ` | Cierra el elemento ` td `. |
| 1438 | ` <td className="px-6 py-4 text-right"> ` | Define una celda de datos. |
| 1439 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1440 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1441 | ` aria-expanded={ ` | Configura el atributo ` aria-expanded ` mediante ` { `. |
| 1442 | ` expandido === gasto.id ` | Aporta texto o contenido al elemento abierto. |
| 1443 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1444 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1445 | ` setExpandido((actual) => ` | Invoca ` setExpandido ` con los argumentos indicados. |
| 1446 | ` actual === gasto.id ` | Aporta texto o contenido al elemento abierto. |
| 1447 | ` ? null ` | Continúa la expresión con ` ? null `. |
| 1448 | ` : gasto.id ` | Continúa la expresión con ` : gasto.id `. |
| 1449 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1450 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1451 | ` className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 text-xs font-bold text-indigo-600" `. |
| 1452 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1453 | ` {expandido === gasto.id ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1454 | ` ? "Cerrar" ` | Continúa la expresión con ` ? "Cerrar" `. |
| 1455 | ` : "Ver"} ` | Continúa la expresión con ` : "Ver"} `. |
| 1457 | ` <ChevronDown ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1458 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 1459 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 1460 | ` expandido === gasto.id ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1461 | ` ? "rotate-180" ` | Continúa la expresión con ` ? "rotate-180" `. |
| 1462 | ` : "" ` | Continúa la expresión con ` : "" `. |
| 1463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1464 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1465 | ` </button> ` | Cierra el elemento ` button `. |
| 1466 | ` </td> ` | Cierra el elemento ` td `. |
| 1467 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1469 | ` {expandido === gasto.id && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1470 | ` <tr> ` | Define una fila de la tabla. |
| 1471 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 1472 | ` colSpan={6} ` | Configura el atributo ` colSpan ` mediante ` {6} `. |
| 1473 | ` className="bg-slate-50 p-5" ` | Aplica clases de estilo mediante ` "bg-slate-50 p-5" `. |
| 1474 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1475 | ` <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"> ` | Agrupa elementos en un contenedor. |
| 1476 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1477 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1478 | ` <h3 className="font-bold"> ` | Abre el elemento ` h3 `. |
| 1479 | ` Distribuciones registradas ` | Aporta texto o contenido al elemento abierto. |
| 1480 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 1482 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 1483 | ` Asignado:{" "} ` | Especifica el valor o tipo de ` Asignado ` mediante ` {" "} `. |
| 1484 | ` {formatoDinero( ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1485 | ` centavos( ` | Invoca ` centavos ` con los argumentos indicados. |
| 1486 | ` gasto.montoAsignado ` | Aporta texto o contenido al elemento abierto. |
| 1487 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1488 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1489 | ` </p> ` | Cierra el elemento ` p `. |
| 1490 | ` </div> ` | Cierra el elemento ` div `. |
| 1492 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1493 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1494 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1495 | ` abrirEdicion(gasto) ` | Invoca ` abrirEdicion ` con los argumentos indicados. |
| 1496 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1497 | ` className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100" `. |
| 1498 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1499 | ` <Pencil size={16} /> ` | Renderiza el componente ` Pencil `. |
| 1500 | ` Editar asignaciones ` | Aporta texto o contenido al elemento abierto. |
| 1501 | ` </button> ` | Cierra el elemento ` button `. |
| 1502 | ` </div> ` | Cierra el elemento ` div `. |
| 1504 | ` {gasto.descripcion && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1505 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1506 | ` {gasto.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 1507 | ` </p> ` | Cierra el elemento ` p `. |
| 1508 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1510 | ` {gasto.distribuciones.length === 0 ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1511 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1512 | ` Este gasto aún no tiene ` | Aporta texto o contenido al elemento abierto. |
| 1513 | ` asignaciones. ` | Aporta texto o contenido al elemento abierto. |
| 1514 | ` </p> ` | Cierra el elemento ` p `. |
| 1515 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1516 | ` <div className="space-y-2"> ` | Agrupa elementos en un contenedor. |
| 1517 | ` {gasto.distribuciones.map( ` | Transforma cada elemento mediante la función indicada. |
| 1518 | ` (fila) => ( ` | Aporta texto o contenido al elemento abierto. |
| 1519 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1520 | ` key={fila.id} ` | Identifica el elemento dentro de la lista de React mediante ` {fila.id} `. |
| 1521 | ` className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3 text-sm" ` | Aplica clases de estilo mediante ` "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3 text-sm" `. |
| 1522 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1523 | ` <span className="flex items-center gap-2 text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 1524 | ` {fila.ganadoId !== null ? ( ` | Aporta texto o contenido al elemento abierto. |
| 1525 | ` <Beef size={17} /> ` | Renderiza el componente ` Beef `. |
| 1526 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1527 | ` <Layers size={17} /> ` | Renderiza el componente ` Layers `. |
| 1528 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1530 | ` {fila.ganadoId !== null ` | Aporta texto o contenido al elemento abierto. |
| 1531 | ` ? etiquetaAnimal( ` | Invoca ` etiquetaAnimal ` con los argumentos indicados. |
| 1532 | ` fila.ganadoId ` | Aporta texto o contenido al elemento abierto. |
| 1533 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1534 | ` : etiquetaLote( ` | Invoca ` etiquetaLote ` con los argumentos indicados. |
| 1535 | ` fila.loteId ` | Aporta texto o contenido al elemento abierto. |
| 1536 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1537 | ` </span> ` | Cierra el elemento ` span `. |
| 1539 | ` <strong> ` | Abre el elemento ` strong `. |
| 1540 | ` {formatoDinero( ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1541 | ` centavos( ` | Invoca ` centavos ` con los argumentos indicados. |
| 1542 | ` fila.montoAsignado ` | Aporta texto o contenido al elemento abierto. |
| 1543 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1544 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1545 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1546 | ` </div> ` | Cierra el elemento ` div `. |
| 1547 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1548 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1549 | ` </div> ` | Cierra el elemento ` div `. |
| 1550 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1551 | ` </div> ` | Cierra el elemento ` div `. |
| 1552 | ` </td> ` | Cierra el elemento ` td `. |
| 1553 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1554 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1555 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1556 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1557 | ` </table> ` | Cierra el elemento ` table `. |
| 1558 | ` </div> ` | Cierra el elemento ` div `. |
| 1559 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1561 | ` <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 1562 | ` Mostrando {gastosFiltrados.length} de{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1563 | ` {gastos.length} gastos ` | Aporta texto o contenido al elemento abierto. |
| 1564 | ` </div> ` | Cierra el elemento ` div `. |
| 1565 | ` </section> ` | Cierra el elemento ` section `. |
| 1567 | ` <p className="rounded-xl bg-slate-50 px-5 py-4 text-xs leading-6 text-slate-500"> ` | Añade un párrafo. |
| 1568 | ` Estos importes son costos operativos registrados. ` | Aporta texto o contenido al elemento abierto. |
| 1569 | ` Evita duplicar aquí los costos ya contabilizados ` | Aporta texto o contenido al elemento abierto. |
| 1570 | ` en Logística. ` | Aporta texto o contenido al elemento abierto. |
| 1571 | ` </p> ` | Cierra el elemento ` p `. |
| 1572 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1573 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1575 | ` {/* VENTANA DE EDICIÓN */} ` | Comentario que describe ` VENTANA DE EDICIÓN `. |
| 1577 | ` {gastoEditar && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1578 | ` <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-3 sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 1579 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1580 | ` role="dialog" ` | Configura el atributo ` role ` mediante ` "dialog" `. |
| 1581 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1582 | ` aria-labelledby="titulo-editar-distribucion" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-editar-distribucion" `. |
| 1583 | ` className="mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl" ` | Aplica clases de estilo mediante ` "mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl" `. |
| 1584 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1585 | ` <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 1586 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1587 | ` <p className="text-xs font-bold uppercase tracking-wide text-indigo-600"> ` | Añade un párrafo. |
| 1588 | ` Editar distribución ` | Aporta texto o contenido al elemento abierto. |
| 1589 | ` </p> ` | Cierra el elemento ` p `. |
| 1591 | ` <h2 ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1592 | ` id="titulo-editar-distribucion" ` | Asigna o pasa ` "titulo-editar-distribucion" ` al nombre ` id `. |
| 1593 | ` className="mt-2 text-xl font-bold" ` | Aplica clases de estilo mediante ` "mt-2 text-xl font-bold" `. |
| 1594 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1595 | ` {gastoEditar.concepto} ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1596 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1598 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1599 | ` Monto original:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 1600 | ` {formatoDinero( ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1601 | ` centavos(gastoEditar.monto) ` | Invoca ` centavos ` con los argumentos indicados. |
| 1602 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1603 | ` </p> ` | Cierra el elemento ` p `. |
| 1604 | ` </div> ` | Cierra el elemento ` div `. |
| 1606 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1607 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1608 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1609 | ` onClick={() => setGastoEditar(null)} ` | Define la acción al pulsar mediante ` {() => setGastoEditar(null)} `. |
| 1610 | ` disabled={guardandoEdicion} ` | Determina si el control está deshabilitado mediante ` {guardandoEdicion} `. |
| 1611 | ` className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" `. |
| 1612 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1613 | ` <X size={21} /> ` | Renderiza el componente ` X `. |
| 1614 | ` </button> ` | Cierra el elemento ` button `. |
| 1615 | ` </div> ` | Cierra el elemento ` div `. |
| 1617 | ` <div className="space-y-6 p-6"> ` | Agrupa elementos en un contenedor. |
| 1618 | ` <EditorDestinos ` | Aporta texto o contenido al elemento abierto. |
| 1619 | ` filas={filasEdicion} ` | Configura el atributo ` filas ` mediante ` {filasEdicion} `. |
| 1620 | ` setFilas={setFilasEdicion} ` | Configura el atributo ` setFilas ` mediante ` {setFilasEdicion} `. |
| 1621 | ` animales={animales} ` | Configura el atributo ` animales ` mediante ` {animales} `. |
| 1622 | ` lotes={lotes} ` | Configura el atributo ` lotes ` mediante ` {lotes} `. |
| 1623 | ` bloqueado={guardandoEdicion} ` | Configura el atributo ` bloqueado ` mediante ` {guardandoEdicion} `. |
| 1624 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1626 | ` <div className="grid gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 1627 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 1628 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1629 | ` titulo: "Total", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total" `. |
| 1630 | ` valor: resumenEdicion.total, ` | Especifica el valor o tipo de ` valor ` mediante ` resumenEdicion.total `. |
| 1631 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1632 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1633 | ` titulo: "Asignado", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Asignado" `. |
| 1634 | ` valor: resumenEdicion.correcto ` | Especifica el valor o tipo de ` valor ` mediante ` resumenEdicion.correcto `. |
| 1635 | ` ? resumenEdicion.asignado ` | Continúa la expresión con ` ? resumenEdicion.asignado `. |
| 1636 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 1637 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1638 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1639 | ` titulo: "Sin asignar", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Sin asignar" `. |
| 1640 | ` valor: resumenEdicion.correcto ` | Especifica el valor o tipo de ` valor ` mediante ` resumenEdicion.correcto `. |
| 1641 | ` ? resumenEdicion.pendiente ` | Continúa la expresión con ` ? resumenEdicion.pendiente `. |
| 1642 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 1643 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 1644 | ` ].map((item) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1645 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1646 | ` key={item.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {item.titulo} `. |
| 1647 | ` className="rounded-xl bg-slate-50 p-4" ` | Aplica clases de estilo mediante ` "rounded-xl bg-slate-50 p-4" `. |
| 1648 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1649 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 1650 | ` {item.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 1651 | ` </p> ` | Cierra el elemento ` p `. |
| 1653 | ` <p className="mt-2 font-bold"> ` | Añade un párrafo. |
| 1654 | ` {formatoDinero(item.valor)} ` | Invoca ` formatoDinero ` con los argumentos indicados. |
| 1655 | ` </p> ` | Cierra el elemento ` p `. |
| 1656 | ` </div> ` | Cierra el elemento ` div `. |
| 1657 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1658 | ` </div> ` | Cierra el elemento ` div `. |
| 1660 | ` {errorEdicion && ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1661 | ` <p ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1662 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1663 | ` className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-rose-50 p-4 text-sm text-rose-700" `. |
| 1664 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1665 | ` {errorEdicion} ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1666 | ` </p> ` | Cierra el elemento ` p `. |
| 1667 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1669 | ` <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5"> ` | Agrupa elementos en un contenedor. |
| 1670 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1671 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1672 | ` disabled={guardandoEdicion} ` | Determina si el control está deshabilitado mediante ` {guardandoEdicion} `. |
| 1673 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1674 | ` setGastoEditar(null) ` | Invoca ` setGastoEditar ` con los argumentos indicados. |
| 1675 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1676 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold disabled:opacity-50" `. |
| 1677 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1678 | ` Cancelar ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1679 | ` </button> ` | Cierra el elemento ` button `. |
| 1681 | ` <button ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1682 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1683 | ` onClick={() => void guardarEdicion()} ` | Define la acción al pulsar mediante ` {() => void guardarEdicion()} `. |
| 1684 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1685 | ` guardandoEdicion \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1686 | ` !resumenEdicion.correcto \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1687 | ` resumenEdicion.total === null \|\| ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1688 | ` (resumenEdicion.pendiente !== null && ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1689 | ` resumenEdicion.pendiente < 0) ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1690 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1691 | ` className={primario} ` | Aplica clases de estilo mediante ` {primario} `. |
| 1692 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1693 | ` {guardandoEdicion ? ( ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1694 | ` <LoaderCircle ` | Completa la declaración o expresión en ` etiquetaLote ` con el fragmento indicado. |
| 1695 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 1696 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1697 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1698 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1699 | ` <CheckCircle2 size={17} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 1700 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1702 | ` {guardandoEdicion ` | Aporta texto o contenido al elemento abierto. |
| 1703 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1704 | ` : "Guardar distribuciones"} ` | Continúa la expresión con ` : "Guardar distribuciones"} `. |
| 1705 | ` </button> ` | Cierra el elemento ` button `. |
| 1706 | ` </div> ` | Cierra el elemento ` div `. |
| 1707 | ` </div> ` | Cierra el elemento ` div `. |
| 1708 | ` </div> ` | Cierra el elemento ` div `. |
| 1709 | ` </div> ` | Cierra el elemento ` div `. |
| 1710 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1711 | ` </div> ` | Cierra el elemento ` div `. |
| 1712 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1713 | ` } ` | Abre o cierra los delimitadores de la estructura. |
