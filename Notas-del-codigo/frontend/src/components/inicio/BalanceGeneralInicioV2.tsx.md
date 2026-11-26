# frontend/src/components/inicio/BalanceGeneralInicioV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/inicio/BalanceGeneralInicioV2.tsx)

143 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import { Beef, ChartNoAxesColumnIncreasing, ChartNoAxesCombined, ReceiptText } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 4 | ` type BalanceGeneral = { ` | Declara un tipo con el nombre ` BalanceGeneral `. |
| 5 | ` ventasConfirmadas: string; ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` string `. |
| 6 | ` cobros: string; ` | Especifica el valor o tipo de ` cobros ` mediante ` string `. |
| 7 | ` ingresosAdicionales: string; ` | Especifica el valor o tipo de ` ingresosAdicionales ` mediante ` string `. |
| 8 | ` gastosOperativos: string; ` | Especifica el valor o tipo de ` gastosOperativos ` mediante ` string `. |
| 9 | ` resultadoParcial: string; ` | Especifica el valor o tipo de ` resultadoParcial ` mediante ` string `. |
| 10 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 12 | ` type Resumen = { ` | Declara un tipo con el nombre ` Resumen `. |
| 13 | ` ventas: number; ` | Especifica el valor o tipo de ` ventas ` mediante ` number `. |
| 14 | ` cobros: number; ` | Especifica el valor o tipo de ` cobros ` mediante ` number `. |
| 15 | ` adicionales: number; ` | Especifica el valor o tipo de ` adicionales ` mediante ` number `. |
| 16 | ` gastos: number; ` | Especifica el valor o tipo de ` gastos ` mediante ` number `. |
| 17 | ` resultadoParcial: number; ` | Especifica el valor o tipo de ` resultadoParcial ` mediante ` number `. |
| 18 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 20 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 21 | ` query BalanceInicioBoviMec { ` | Declara una operación GraphQL de tipo ` query ` llamada ` BalanceInicioBoviMec `. |
| 22 | ` balanceGeneralInicioV2 { ` | Solicita el campo GraphQL ` balanceGeneralInicioV2 ` y abre su selección de campos internos. |
| 23 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 24 | ` cobros ` | Solicita los campos GraphQL ` cobros ` para esta respuesta. |
| 25 | ` ingresosAdicionales ` | Solicita los campos GraphQL ` ingresosAdicionales ` para esta respuesta. |
| 26 | ` gastosOperativos ` | Solicita los campos GraphQL ` gastosOperativos ` para esta respuesta. |
| 27 | ` resultadoParcial ` | Solicita los campos GraphQL ` resultadoParcial ` para esta respuesta. |
| 28 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 32 | ` function aCentavos(valor: string): number { ` | Declara una función con el nombre ` aCentavos `. |
| 33 | ` const centavos = Math.round(Number(valor) * 100); ` | Invoca ` Math.round ` con los argumentos indicados y guarda el resultado en ` centavos `. |
| 34 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 35 | ` typeof valor !== "string" \|\| ` | Completa la declaración o expresión en ` aCentavos ` con el fragmento indicado. |
| 36 | ` !valor.trim() \|\| ` | Quita los espacios al inicio y al final del texto. |
| 37 | ` !Number.isSafeInteger(centavos) ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 38 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` throw new Error("El servidor devolvió un importe inválido."); ` | Interrumpe la operación con ` new Error("El servidor devolvió un importe inválido."); `. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | ` return centavos; ` | Devuelve ` centavos ` al llamador. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` function dinero(centavos: number): string { ` | Declara una función con el nombre ` dinero `. |
| 46 | `` return `Bs ${(centavos / 100).toLocaleString("es-BO", { `` | Devuelve `` `Bs ${(centavos / 100).toLocaleString("es-BO", { `` al llamador. |
| 47 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 48 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 49 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` async function obtenerResumen(signal: AbortSignal): Promise<Resumen> { ` | Declara una función con el nombre ` obtenerResumen `. |
| 53 | ` const csrfRespuesta = await fetch("/api/auth/csrf/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 54 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 55 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 56 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 58 | ` throw new Error("No se pudo verificar la sesión."); ` | Interrumpe la operación con ` new Error("No se pudo verificar la sesión."); `. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` const cookie = document.cookie ` | Declara ` cookie ` y le asigna ` document.cookie `. |
| 62 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 63 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 64 | ` .find((parte) => parte.startsWith("csrftoken=")); ` | Invoca ` .find ` con los argumentos indicados. |
| 65 | ` const token = cookie && decodeURIComponent(cookie.slice("csrftoken=".length)); ` | Invoca ` decodeURIComponent ` con los argumentos indicados y guarda el resultado en ` token `. |
| 66 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 67 | ` throw new Error("No se encontró el token de seguridad."); ` | Interrumpe la operación con ` new Error("No se encontró el token de seguridad."); `. |
| 68 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 70 | ` const respuesta = await fetch("/graphql/", { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 71 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 72 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 73 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 74 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 75 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 76 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 77 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` body: JSON.stringify({ query: CONSULTA }), ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ query: CONSULTA }) `. |
| 79 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` if (!respuesta.headers.get("content-type")?.includes("application/json")) { ` | Decide si ejecuta la rama según ` (!respuesta.headers.get("content-type")?.includes("application/json")) `. |
| 81 | `` throw new Error(`Respuesta inválida: HTTP ${respuesta.status}`); `` | Interrumpe la operación con `` new Error(`Respuesta inválida: HTTP ${respuesta.status}`); ``. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 85 | ` data?: { balanceGeneralInicioV2: BalanceGeneral \| null }; ` | Define la propiedad opcional ` data ` mediante ` { balanceGeneralInicioV2: BalanceGeneral \| null } `. |
| 86 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 87 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 88 | ` const balance = resultado.data?.balanceGeneralInicioV2; ` | Declara ` balance ` y le asigna ` resultado.data?.balanceGeneralInicioV2 `. |
| 89 | ` if (!respuesta.ok \|\| resultado.errors?.length \|\| !balance) { ` | Decide si ejecuta la rama según ` (!respuesta.ok \|\| resultado.errors?.length \|\| !balance) `. |
| 90 | ` throw new Error(resultado.errors?.[0]?.message ?? "No se pudo cargar el balance."); ` | Interrumpe la operación con ` new Error(resultado.errors?.[0]?.message ?? "No se pudo cargar el balance."); `. |
| 91 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` return { ` | Devuelve ` { ` al llamador. |
| 94 | ` ventas: aCentavos(balance.ventasConfirmadas), ` | Especifica el valor o tipo de ` ventas ` mediante ` aCentavos(balance.ventasConfirmadas) `. |
| 95 | ` cobros: aCentavos(balance.cobros), ` | Especifica el valor o tipo de ` cobros ` mediante ` aCentavos(balance.cobros) `. |
| 96 | ` adicionales: aCentavos(balance.ingresosAdicionales), ` | Especifica el valor o tipo de ` adicionales ` mediante ` aCentavos(balance.ingresosAdicionales) `. |
| 97 | ` gastos: aCentavos(balance.gastosOperativos), ` | Especifica el valor o tipo de ` gastos ` mediante ` aCentavos(balance.gastosOperativos) `. |
| 98 | ` resultadoParcial: aCentavos(balance.resultadoParcial), ` | Especifica el valor o tipo de ` resultadoParcial ` mediante ` aCentavos(balance.resultadoParcial) `. |
| 99 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` export default function BalanceGeneralInicioV2() { ` | Declara una función con el nombre ` BalanceGeneralInicioV2 `. |
| 103 | ` const [resumen, setResumen] = useState<Resumen \| null>(null); ` | Declara ` [resumen, setResumen] ` y le asigna ` useState<Resumen \| null>(null) `. |
| 104 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 106 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 107 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 109 | ` obtenerResumen(controller.signal) ` | Invoca ` obtenerResumen ` con los argumentos indicados. |
| 110 | ` .then((datos) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 111 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 112 | ` setResumen(datos); ` | Invoca ` setResumen ` con los argumentos indicados. |
| 113 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 116 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 117 | ` setError(fallo instanceof Error ? fallo.message : "No se pudo cargar el balance."); ` | Invoca ` setError ` con los argumentos indicados. |
| 118 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 122 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` const disponible = !error && resumen !== null; ` | Declara ` disponible ` y le asigna ` !error && resumen !== null `. |
| 127 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 128 | ` <section className="bm-finance" aria-label="Balance general del mes" aria-busy={!resumen && !error}> ` | Abre el elemento ` section `. |
| 129 | ` <div className="bm-balance"> ` | Agrupa elementos en un contenedor. |
| 130 | ` <span>Balance general del mes</span> ` | Agrupa contenido dentro de una línea. |
| 131 | ` <strong>{disponible ? dinero(resumen.resultadoParcial) : "—"}</strong> ` | Abre el elemento ` strong `. |
| 132 | ` <small>Resultado parcial del mes</small> ` | Abre el elemento ` small `. |
| 133 | ` </div> ` | Cierra el elemento ` div `. |
| 135 | ` {error && <p role="alert" className="bm-finance-error">{error}</p>} ` | Completa la declaración o expresión en ` BalanceGeneralInicioV2 ` con el fragmento indicado. |
| 137 | ` <dl className="bm-finance-grid"> ` | Abre el elemento ` dl `. |
| 138 | ` <div className="bm-metric bm-metric-green"> ` | Agrupa elementos en un contenedor. |
| 139 | ` <span className="bm-metric-icon" aria-hidden="true"><Beef size={30} /></span> ` | Agrupa contenido dentro de una línea. |
| 140 | ` <div className="bm-metric-copy"> ` | Agrupa elementos en un contenedor. |
| 141 | ` <dt>Gastos operativos</dt> ` | Abre el elemento ` dt `. |
| 142 | ` <dd>{disponible ? dinero(resumen.gastos) : "—"}</dd> ` | Abre el elemento ` dd `. |
| 143 | ` </div> ` | Cierra el elemento ` div `. |
| 144 | ` <ChartNoAxesColumnIncreasing className="bm-metric-art" aria-hidden="true" /> ` | Renderiza el componente ` ChartNoAxesColumnIncreasing `. |
| 145 | ` </div> ` | Cierra el elemento ` div `. |
| 147 | ` <div className="bm-metric bm-metric-gold"> ` | Agrupa elementos en un contenedor. |
| 148 | ` <span className="bm-metric-icon" aria-hidden="true"><ReceiptText size={29} /></span> ` | Agrupa contenido dentro de una línea. |
| 149 | ` <div className="bm-metric-copy"> ` | Agrupa elementos en un contenedor. |
| 150 | ` <dt>Ventas confirmadas</dt> ` | Abre el elemento ` dt `. |
| 151 | ` <dd>{disponible ? dinero(resumen.ventas) : "—"}</dd> ` | Abre el elemento ` dd `. |
| 152 | ` {disponible && ( ` | Aporta texto o contenido al elemento abierto. |
| 153 | ` <dd className="bm-metric-details"> ` | Abre el elemento ` dd `. |
| 154 | ` <span>Cobrado este mes <b>{dinero(resumen.cobros)}</b></span> ` | Agrupa contenido dentro de una línea. |
| 155 | ` <span>Ingresos adicionales <b>{dinero(resumen.adicionales)}</b></span> ` | Agrupa contenido dentro de una línea. |
| 156 | ` </dd> ` | Cierra el elemento ` dd `. |
| 157 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` </div> ` | Cierra el elemento ` div `. |
| 159 | ` <ChartNoAxesCombined className="bm-metric-art" aria-hidden="true" /> ` | Renderiza el componente ` ChartNoAxesCombined `. |
| 160 | ` </div> ` | Cierra el elemento ` div `. |
| 161 | ` </dl> ` | Cierra el elemento ` dl `. |
| 162 | ` </section> ` | Cierra el elemento ` section `. |
| 163 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
