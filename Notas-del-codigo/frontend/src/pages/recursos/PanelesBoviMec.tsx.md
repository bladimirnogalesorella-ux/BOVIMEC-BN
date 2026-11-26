# frontend/src/pages/recursos/PanelesBoviMec.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/recursos/PanelesBoviMec.tsx)

126 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 3 | ` import { ejecutarGraphQL, obtenerLotesAdministrativos } from "../../services/lotesService"; ` | Importa los símbolos indicados desde ` ../../services/lotesService `. |
| 4 | ` import { fechaBolivia } from "../../services/conversionLoteService"; ` | Importa los símbolos indicados desde ` ../../services/conversionLoteService `. |
| 6 | ` type VentaPendiente = { ` | Declara un tipo con el nombre ` VentaPendiente `. |
| 7 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 8 | ` pendienteCobro: string; ` | Especifica el valor o tipo de ` pendienteCobro ` mediante ` string `. |
| 9 | ` cantidadPendienteEntrega: number; ` | Especifica el valor o tipo de ` cantidadPendienteEntrega ` mediante ` number `. |
| 10 | ` entregaProgramada: { fecha: string; cantidad: number } \| null; ` | Especifica el valor o tipo de ` entregaProgramada ` mediante ` { fecha: string; cantidad: number } \| null `. |
| 11 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 12 | ` type Stock = { id: string; nombre: string; stockKg: string }; ` | Declara un tipo con el nombre ` Stock `. |
| 13 | ` type Alerta = { id: string; titulo: string; detalle: string; ruta: string }; ` | Declara un tipo con el nombre ` Alerta `. |
| 14 | ` type VentasIndividuales = { ventas: { numeroVenta: string; pendiente: string }[] }; ` | Declara un tipo con el nombre ` VentasIndividuales `. |
| 16 | ` async function cargarAlertas(signal: AbortSignal): Promise<Alerta[]> { ` | Declara una función con el nombre ` cargarAlertas `. |
| 17 | ` const lotes = (await obtenerLotesAdministrativos(signal)).filter((lote) => lote.estado === "ACTIVO"); ` | Invoca ` obtenerLotesAdministrativos ` con los argumentos indicados y guarda el resultado en ` lotes `. |
| 18 | `` const referencias = lotes.map((lote, index) => ({ lote, clave: `lote${index}` })); `` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` referencias `. |
| 19 | ` const hoy = fechaBolivia(); ` | Invoca ` fechaBolivia ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 20 | ` const parametros = referencias.length ` | Declara ` parametros ` y le asigna ` referencias.length `. |
| 21 | `` ? ["$hoy: Date!", ...referencias.map(({ clave }) => `$${clave}: ID!`)].join(", ") `` | Transforma cada elemento mediante la función indicada. |
| 22 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 23 | `` const campos = referencias.map(({ clave }) => ` `` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` campos `. |
| 24 | ` ${clave}: balancesVentasCabezasLoteV2(loteId: $${clave}) { ` | Invoca ` balancesVentasCabezasLoteV2 ` con los argumentos indicados. |
| 25 | ` ventaId pendienteCobro cantidadPendienteEntrega entregaProgramada { fecha cantidad } ` | Completa la declaración o expresión en ` cargarAlertas ` con el fragmento indicado. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` ${clave}Individual: resumenIngresosLoteV2(loteId: $${clave}, fechaInicio: $hoy, fechaFin: $hoy) { ` | Invoca ` resumenIngresosLoteV2 ` con los argumentos indicados. |
| 28 | ` ventas { numeroVenta pendiente } ` | Completa la declaración o expresión en ` cargarAlertas ` con el fragmento indicado. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | `` `).join("\n"); `` | Invoca ` .join ` con los argumentos indicados. |
| 31 | ` const variables = { ` | Declara ` variables ` y le asigna ` { `. |
| 32 | ` ...(referencias.length ? { hoy } : {}), ` | Invoca ` ... ` con los argumentos indicados. |
| 33 | ` ...Object.fromEntries(referencias.map(({ lote, clave }) => [clave, String(lote.id)])), ` | Invoca ` ...Object.fromEntries ` con los argumentos indicados. |
| 34 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 36 | ` inventarioAlimentosV2: Stock[]; ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` Stock[] `. |
| 37 | ` [clave: string]: Stock[] \| VentaPendiente[] \| VentasIndividuales; ` | Completa la declaración o expresión en ` cargarAlertas ` con el fragmento indicado. |
| 38 | `` }>(` `` | Abre o cierra los delimitadores de la estructura. |
| 39 | `` query AlertasBoviMec${parametros ? `(${parametros})` : ""} { `` | Declara una operación GraphQL de tipo ` query ` llamada ` AlertasBoviMec `. |
| 40 | ` inventarioAlimentosV2 { id nombre stockKg } ` | Solicita el campo GraphQL ` inventarioAlimentosV2 ` y abre su selección de campos internos. |
| 41 | ` ${campos} ` | Completa la declaración o expresión en ` cargarAlertas ` con el fragmento indicado. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | `` `, variables, signal); `` | Completa la declaración o expresión en ` cargarAlertas ` con el fragmento indicado. |
| 44 | `` const rutaBodega = lotes[0] ? `/lotes/${lotes[0].id}?tab=control&control=alimentacion` : "/"; `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` const rutaBodega = lotes[0] ? `/lotes/${lotes[0].id}?tab=control&control=alimentacion` : "/"; ``. |
| 45 | ` const alertas: Alerta[] = datos.inventarioAlimentosV2 ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` const alertas: Alerta[] = datos.inventarioAlimentosV2 `. |
| 46 | ` .filter((alimento) => Number(alimento.stockKg) <= 0) ` | Filtra los resultados con los criterios indicados. |
| 47 | ` .map((alimento) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 48 | `` id: `stock-${alimento.id}`, titulo: "Alimento sin existencias", `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` id: `stock-${alimento.id}`, titulo: "Alimento sin existencias", ``. |
| 49 | ` detalle: alimento.nombre, ruta: rutaBodega, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` detalle: alimento.nombre, ruta: rutaBodega, `. |
| 50 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` const monedaBase = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` const monedaBase = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); `. |
| 52 | ` for (const { lote, clave } of referencias) { ` | Recorre los elementos según ` (const { lote, clave } of referencias) `. |
| 53 | ` const ventas = datos[clave] as VentaPendiente[]; ` | Declara ` ventas ` y le asigna ` datos[clave] as VentaPendiente[] `. |
| 54 | `` const ruta = `/lotes/${lote.id}?tab=ventas`; `` | Declara ` ruta ` y le asigna `` `/lotes/${lote.id}?tab=ventas` ``. |
| 55 | ` for (const venta of ventas) { ` | Solicita el campo GraphQL ` for ` y abre su selección de campos internos. |
| 56 | ` const entregas = venta.entregaProgramada; ` | Declara ` entregas ` y le asigna ` venta.entregaProgramada `. |
| 57 | ` if (venta.cantidadPendienteEntrega > 0) { ` | Solicita el campo GraphQL ` if ` y abre su selección de campos internos. |
| 58 | ` const fecha = entregas?.fecha.split("-").reverse().join("/"); ` | Divide el texto según el separador indicado y guarda el resultado en ` fecha `. |
| 59 | ` alertas.push({ ` | Invoca ` alertas.push ` con los argumentos indicados. |
| 60 | `` id: `entrega-${venta.ventaId}`, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` id: `entrega-${venta.ventaId}`, ``. |
| 61 | ` titulo: entregas && entregas.fecha < hoy ? "Entrega programada vencida" : "Entrega pendiente", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` titulo: entregas && entregas.fecha < hoy ? "Entrega programada vencida" : "Entrega pendiente", `. |
| 62 | `` detalle: `${lote.nombre} · ${venta.cantidadPendienteEntrega} bovinos${fecha ? ` · ${entregas?.cantidad} programados para el ${fecha}` : ""}`, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` detalle: `${lote.nombre} · ${venta.cantidadPendienteEntrega} bovinos${fecha ? ` · ${entregas?.cantidad} programados para el ${fecha}` … ``. |
| 63 | ` ruta, ` | Incluye ` ruta ` en la lista de elementos, argumentos o campos actual. |
| 64 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` const pendiente = Number(venta.pendienteCobro); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` pendiente `. |
| 67 | ` if (pendiente > 0) alertas.push({ ` | Decide si ejecuta la rama según ` (pendiente > 0) alertas.push( `. |
| 68 | `` id: `cobro-${venta.ventaId}`, titulo: "Cobro pendiente", `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` id: `cobro-${venta.ventaId}`, titulo: "Cobro pendiente", ``. |
| 69 | `` detalle: `${lote.nombre} · Bs ${monedaBase.format(pendiente)}`, ruta, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` detalle: `${lote.nombre} · Bs ${monedaBase.format(pendiente)}`, ruta, ``. |
| 70 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 72 | `` const individuales = datos[`${clave}Individual`] as VentasIndividuales; `` | Declara ` individuales ` y le asigna `` datos[`${clave}Individual`] as VentasIndividuales ``. |
| 73 | ` const pendientes = new Map<string, number>(); ` | Declara ` pendientes ` y le asigna ` new Map<string, number>() `. |
| 74 | ` for (const venta of individuales.ventas) { ` | Solicita el campo GraphQL ` for ` y abre su selección de campos internos. |
| 75 | ` pendientes.set(venta.numeroVenta, (pendientes.get(venta.numeroVenta) ?? 0) + Number(venta.pendiente)); ` | Invoca ` pendientes.set ` con los argumentos indicados. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` for (const [numeroVenta, pendiente] of pendientes) { ` | Solicita el campo GraphQL ` for ` y abre su selección de campos internos. |
| 78 | ` if (pendiente > 0) alertas.push({ ` | Decide si ejecuta la rama según ` (pendiente > 0) alertas.push( `. |
| 79 | `` id: `cobro-individual-${lote.id}-${numeroVenta}`, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` id: `cobro-individual-${lote.id}-${numeroVenta}`, ``. |
| 80 | ` titulo: "Cobro pendiente", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` titulo: "Cobro pendiente", `. |
| 81 | `` detalle: `${lote.nombre} · Venta ${numeroVenta} · Bs ${monedaBase.format(pendiente)}`, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` detalle: `${lote.nombre} · Venta ${numeroVenta} · Bs ${monedaBase.format(pendiente)}`, ``. |
| 82 | `` ruta: `/lotes/${lote.id}?tab=ingresos`, `` | Especifica valores o tipos para los argumentos GraphQL indicados en `` ruta: `/lotes/${lote.id}?tab=ingresos`, ``. |
| 83 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` return alertas; ` | Devuelve ` alertas ` al llamador. |
| 87 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` export function NotificacionesBoviMec() { ` | Declara una función con el nombre ` NotificacionesBoviMec `. |
| 90 | ` const [alertas, setAlertas] = useState<Alerta[]>([]); ` | Declara ` [alertas, setAlertas] ` y le asigna ` useState<Alerta[]>([]) `. |
| 91 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 92 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 93 | ` const [revision, setRevision] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [revision, setRevision] `. |
| 95 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 96 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 97 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 98 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 99 | ` cargarAlertas(controller.signal).then((datos) => { ` | Invoca ` cargarAlertas ` con los argumentos indicados. |
| 100 | ` if (!controller.signal.aborted) setAlertas(datos); ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) setAlertas(datos); `. |
| 101 | ` }).catch((fallo: unknown) => { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` }).catch((fallo: unknown) => { `. |
| 102 | ` if (!controller.signal.aborted) setError(fallo instanceof Error ? fallo.message : "No se pudieron consultar las alertas."); ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` if (!controller.signal.aborted) setError(fallo instanceof Error ? fallo.message : "No se pudieron consultar las alertas."); `. |
| 103 | ` }).finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 104 | ` if (!controller.signal.aborted) setCargando(false); ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) setCargando(false); `. |
| 105 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 107 | ` }, [revision]); ` | Completa la declaración o expresión en ` NotificacionesBoviMec ` con el fragmento indicado. |
| 109 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 110 | ` <section className="space-y-3"> ` | Abre el elemento ` section `. |
| 111 | ` <button type="button" disabled={cargando} onClick={() => setRevision((valor) => valor + 1)} ` | Presenta un botón de acción. |
| 112 | ` className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50"> ` | Aplica clases de estilo mediante ` "rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50"> `. |
| 113 | ` Actualizar alertas ` | Aporta texto o contenido al elemento abierto. |
| 114 | ` </button> ` | Cierra el elemento ` button `. |
| 115 | ` {cargando && <p role="status" className="text-sm text-slate-600">Consultando bodega y ventas…</p>} ` | Completa la declaración o expresión en ` NotificacionesBoviMec ` con el fragmento indicado. |
| 116 | ` {error && <p role="alert" className="text-sm text-red-700">{error}</p>} ` | Completa la declaración o expresión en ` NotificacionesBoviMec ` con el fragmento indicado. |
| 117 | ` {!cargando && !error && (alertas.length ? ( ` | Completa la declaración o expresión en ` NotificacionesBoviMec ` con el fragmento indicado. |
| 118 | ` <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white"> ` | Abre el elemento ` ul `. |
| 119 | ` {alertas.map((alerta) => ( ` | Transforma cada elemento mediante la función indicada. |
| 120 | ` <li key={alerta.id}> ` | Abre el elemento ` li `. |
| 121 | ` <Link to={alerta.ruta} className="block p-4 hover:bg-yellow-50"> ` | Crea un enlace entre pantallas de React Router. |
| 122 | ` <p className="font-semibold">{alerta.titulo}</p> ` | Añade un párrafo. |
| 123 | ` <p className="text-sm text-slate-600">{alerta.detalle}</p> ` | Añade un párrafo. |
| 124 | ` </Link> ` | Cierra el elemento ` Link `. |
| 125 | ` </li> ` | Cierra el elemento ` li `. |
| 126 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` </ul> ` | Cierra el elemento ` ul `. |
| 128 | ` ) : <p className="text-sm text-slate-600">No hay alertas pendientes.</p>)} ` | Completa la declaración o expresión en ` NotificacionesBoviMec ` con el fragmento indicado. |
| 129 | ` </section> ` | Cierra el elemento ` section `. |
| 130 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` } ` | Abre o cierra los delimitadores de la estructura. |
