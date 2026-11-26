# frontend/src/components/lotes/SexoInicialLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/SexoInicialLote.tsx)

75 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` export type SexoInicialLote = { ` | Declara un tipo con el nombre ` SexoInicialLote `. |
| 2 | ` machosIniciales: number; ` | Especifica el valor o tipo de ` machosIniciales ` mediante ` number `. |
| 3 | ` hembrasIniciales: number; ` | Especifica el valor o tipo de ` hembrasIniciales ` mediante ` number `. |
| 4 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 6 | ` type Campos = { machos: string; hembras: string }; ` | Declara un tipo con el nombre ` Campos `. |
| 8 | ` export function leerSexoInicial(campos: Campos, cantidadInicial: number): SexoInicialLote \| null { ` | Declara una función con el nombre ` leerSexoInicial `. |
| 9 | ` const valores = [campos.machos.trim(), campos.hembras.trim()]; ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` valores `. |
| 10 | ` if (!valores.every((valor) => valor === "" \|\| /^\d+$/.test(valor))) return null; ` | Decide si ejecuta la rama según ` (!valores.every((valor) => valor === "" \|\| /^\d+$/.test(valor))) return null; `. |
| 12 | ` const [machosIniciales, hembrasIniciales] = valores.map(Number); ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` [machosIniciales, hembrasIniciales] `. |
| 13 | ` if (!Number.isSafeInteger(machosIniciales) \|\| !Number.isSafeInteger(hembrasIniciales)) return null; ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(machosIniciales) \|\| !Number.isSafeInteger(hembrasIniciales)) return null; `. |
| 14 | ` if (machosIniciales + hembrasIniciales > cantidadInicial) return null; ` | Decide si ejecuta la rama según ` (machosIniciales + hembrasIniciales > cantidadInicial) return null; `. |
| 16 | ` return { machosIniciales, hembrasIniciales }; ` | Devuelve ` { machosIniciales, hembrasIniciales } ` al llamador. |
| 17 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 19 | ` export function CamposSexoInicialLote({ ` | Declara una función con el nombre ` CamposSexoInicialLote `. |
| 20 | ` campos, ` | Incluye ` campos ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` onChange, ` | Incluye ` onChange ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` cantidadInicial, ` | Incluye ` cantidadInicial ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` disabled, ` | Incluye ` disabled ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` campos: Campos; ` | Especifica el valor o tipo de ` campos ` mediante ` Campos `. |
| 26 | ` onChange: (campos: Campos) => void; ` | Especifica el valor o tipo de ` onChange ` mediante ` (campos: Campos) => void `. |
| 27 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 28 | ` disabled: boolean; ` | Especifica el valor o tipo de ` disabled ` mediante ` boolean `. |
| 29 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` const sexo = leerSexoInicial(campos, cantidadInicial); ` | Invoca ` leerSexoInicial ` con los argumentos indicados y guarda el resultado en ` sexo `. |
| 31 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 32 | ` <fieldset className="space-y-2 border-b border-slate-200 py-4" disabled={disabled}> ` | Abre el elemento ` fieldset `. |
| 33 | ` <legend className="pt-4 text-sm font-semibold text-slate-900"> ` | Abre el elemento ` legend `. |
| 34 | ` Sexo al ingreso <span className="font-normal text-slate-500">(opcional)</span> ` | Aporta texto o contenido al elemento abierto. |
| 35 | ` </legend> ` | Cierra el elemento ` legend `. |
| 36 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 37 | ` {([["machos", "Machos"], ["hembras", "Hembras"]] as const).map(([campo, nombre]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 38 | ` <label key={campo} className="block min-w-0 text-sm text-slate-700"> ` | Etiqueta un campo. |
| 39 | ` {nombre} ` | Aporta texto o contenido al elemento abierto. |
| 40 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 41 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 42 | ` inputMode="numeric" ` | Configura el atributo ` inputMode ` mediante ` "numeric" `. |
| 43 | ` min={0} ` | Configura el atributo ` min ` mediante ` {0} `. |
| 44 | ` step={1} ` | Configura el atributo ` step ` mediante ` {1} `. |
| 45 | ` value={campos[campo]} ` | Establece el valor mostrado o seleccionado mediante ` {campos[campo]} `. |
| 46 | ` onChange={(evento) => onChange({ ...campos, [campo]: evento.target.value })} ` | Define la acción al cambiar el valor mediante ` {(evento) => onChange({ ...campos, [campo]: evento.target.value })} `. |
| 47 | ` className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 tabular-nums" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 tabular-nums" `. |
| 48 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` </label> ` | Cierra el elemento ` label `. |
| 50 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` </div> ` | Cierra el elemento ` div `. |
| 52 | ` {sexo && cantidadInicial > 0 && ( ` | Completa la declaración o expresión en ` CamposSexoInicialLote ` con el fragmento indicado. |
| 53 | ` <p className="text-xs text-slate-600"> ` | Añade un párrafo. |
| 54 | ` Sin clasificar · {cantidadInicial - sexo.machosIniciales - sexo.hembrasIniciales} ` | Aporta texto o contenido al elemento abierto. |
| 55 | ` </p> ` | Cierra el elemento ` p `. |
| 56 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` </fieldset> ` | Cierra el elemento ` fieldset `. |
| 58 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` export function ResumenSexoInicialLote({ ` | Declara una función con el nombre ` ResumenSexoInicialLote `. |
| 62 | ` cantidadInicial, ` | Incluye ` cantidadInicial ` en la lista de elementos, argumentos o campos actual. |
| 63 | ` machosIniciales, ` | Incluye ` machosIniciales ` en la lista de elementos, argumentos o campos actual. |
| 64 | ` hembrasIniciales, ` | Incluye ` hembrasIniciales ` en la lista de elementos, argumentos o campos actual. |
| 65 | ` }: SexoInicialLote & { cantidadInicial: number }) { ` | Completa la declaración o expresión en ` ResumenSexoInicialLote ` con el fragmento indicado. |
| 66 | ` const sinClasificar = Math.max(cantidadInicial - machosIniciales - hembrasIniciales, 0); ` | Invoca ` Math.max ` con los argumentos indicados y guarda el resultado en ` sinClasificar `. |
| 67 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 68 | ` <section className="rounded-xl border border-slate-200 bg-white p-4 print:break-inside-avoid"> ` | Abre el elemento ` section `. |
| 69 | ` <h3 className="mb-3 text-sm font-bold text-slate-900">Sexo al ingreso</h3> ` | Abre el elemento ` h3 `. |
| 70 | ` <dl className="grid grid-cols-3 gap-2 text-sm"> ` | Abre el elemento ` dl `. |
| 71 | ` {[["Machos", machosIniciales], ["Hembras", hembrasIniciales], ["Sin clasificar", sinClasificar]] ` | Aporta texto o contenido al elemento abierto. |
| 72 | ` .map(([etiqueta, cantidad]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 73 | ` <div key={etiqueta}> ` | Agrupa elementos en un contenedor. |
| 74 | ` <dt className="text-xs text-slate-600">{etiqueta}</dt> ` | Abre el elemento ` dt `. |
| 75 | ` <dd className="mt-1 font-bold tabular-nums">{Number(cantidad).toLocaleString("es-BO")}</dd> ` | Abre el elemento ` dd `. |
| 76 | ` </div> ` | Cierra el elemento ` div `. |
| 77 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` </dl> ` | Cierra el elemento ` dl `. |
| 79 | ` </section> ` | Cierra el elemento ` section `. |
| 80 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
