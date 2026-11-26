# frontend/src/components/lotes/InformeControlConversionV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/InformeControlConversionV2.tsx)

368 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 2 | ` import { Link, useParams, useSearchParams } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 3 | ` import { BarChart3, ChevronLeft, ChevronRight, FileText, Printer } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 4 | ` import { ejecutarGraphQLConversion, fechaBolivia } from "../../services/conversionLoteService"; ` | Importa los símbolos indicados desde ` ../../services/conversionLoteService `. |
| 5 | ` import { ResumenSexoInicialLote } from "./SexoInicialLote"; ` | Importa los símbolos indicados desde ` ./SexoInicialLote `. |
| 7 | ` const METRICAS = { ` | Declara ` METRICAS ` y le asigna ` { `. |
| 8 | ` PESAJE_GRUPAL: { nombre: "Peso grupal promedio", unidad: "kg", color: "#0369a1", promedio: true }, ` | Especifica el valor o tipo de ` PESAJE_GRUPAL ` mediante ` { nombre: "Peso grupal promedio", unidad: "kg", color: "#0369a1", promedio: true } `. |
| 9 | ` PESAJE_INDIVIDUAL: { nombre: "Peso individual promedio", unidad: "kg", color: "#2563eb", promedio: true }, ` | Especifica el valor o tipo de ` PESAJE_INDIVIDUAL ` mediante ` { nombre: "Peso individual promedio", unidad: "kg", color: "#2563eb", promedio: true } `. |
| 10 | ` ALIMENTACION: { nombre: "Alimento consumido", unidad: "kg", color: "#047857", promedio: false }, ` | Especifica el valor o tipo de ` ALIMENTACION ` mediante ` { nombre: "Alimento consumido", unidad: "kg", color: "#047857", promedio: false } `. |
| 11 | ` MORTALIDAD: { nombre: "Bajas", unidad: "bovinos", color: "#b91c1c", promedio: false }, ` | Especifica el valor o tipo de ` MORTALIDAD ` mediante ` { nombre: "Bajas", unidad: "bovinos", color: "#b91c1c", promedio: false } `. |
| 12 | ` TRATAMIENTO: { nombre: "Tratamientos", unidad: "registros", color: "#6d28d9", promedio: false }, ` | Especifica el valor o tipo de ` TRATAMIENTO ` mediante ` { nombre: "Tratamientos", unidad: "registros", color: "#6d28d9", promedio: false } `. |
| 13 | ` CONVERSION: { nombre: "Conversión alimenticia promedio", unidad: "kg/kg", color: "#b45309", promedio: true }, ` | Especifica el valor o tipo de ` CONVERSION ` mediante ` { nombre: "Conversión alimenticia promedio", unidad: "kg/kg", color: "#b45309", promedio: true } `. |
| 14 | ` VENTA: { nombre: "Ventas confirmadas", unidad: "Bs", color: "#0f766e", promedio: false }, ` | Especifica el valor o tipo de ` VENTA ` mediante ` { nombre: "Ventas confirmadas", unidad: "Bs", color: "#0f766e", promedio: false } `. |
| 15 | ` COMPRA: { nombre: "Compras de ganado", unidad: "Bs", color: "#9a3412", promedio: false }, ` | Especifica el valor o tipo de ` COMPRA ` mediante ` { nombre: "Compras de ganado", unidad: "Bs", color: "#9a3412", promedio: false } `. |
| 16 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 18 | ` type TipoRegistro = keyof typeof METRICAS; ` | Declara un tipo con el nombre ` TipoRegistro `. |
| 19 | ` type Registro = { ` | Declara un tipo con el nombre ` Registro `. |
| 20 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 21 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 22 | ` tipo: TipoRegistro; ` | Especifica el valor o tipo de ` tipo ` mediante ` TipoRegistro `. |
| 23 | ` detalle: string; ` | Especifica el valor o tipo de ` detalle ` mediante ` string `. |
| 24 | ` valor: string; ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 25 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 26 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 27 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` type Informe = { ` | Declara un tipo con el nombre ` Informe `. |
| 29 | ` loteNombre: string; ` | Especifica el valor o tipo de ` loteNombre ` mediante ` string `. |
| 30 | ` loteCodigo: string; ` | Especifica el valor o tipo de ` loteCodigo ` mediante ` string `. |
| 31 | ` archivadoEn: string \| null; ` | Especifica el valor o tipo de ` archivadoEn ` mediante ` string \| null `. |
| 32 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 33 | ` machosIniciales: number; ` | Especifica el valor o tipo de ` machosIniciales ` mediante ` number `. |
| 34 | ` hembrasIniciales: number; ` | Especifica el valor o tipo de ` hembrasIniciales ` mediante ` number `. |
| 35 | ` hasta: string; ` | Especifica el valor o tipo de ` hasta ` mediante ` string `. |
| 36 | ` registros: Registro[]; ` | Especifica el valor o tipo de ` registros ` mediante ` Registro[] `. |
| 37 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` type Respuesta = { clave: string; informe: Informe } \| { clave: string; error: string }; ` | Declara un tipo con el nombre ` Respuesta `. |
| 39 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 40 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 41 | ` hoy: string; ` | Especifica el valor o tipo de ` hoy ` mediante ` string `. |
| 42 | ` revision: number; ` | Especifica el valor o tipo de ` revision ` mediante ` number `. |
| 43 | ` historialInicial?: boolean; ` | Define la propiedad opcional ` historialInicial ` mediante ` boolean `. |
| 44 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 46 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 47 | ` query InformeControlConversion($loteId: ID!, $desde: Date, $hasta: Date) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` InformeControlConversion `. |
| 48 | ` informeControlLoteV2(loteId: $loteId, fechaInicio: $desde, fechaFin: $hasta) { ` | Solicita el campo GraphQL ` informeControlLoteV2 ` y abre su selección de campos internos. |
| 49 | ` loteNombre loteCodigo archivadoEn hasta ` | Solicita los campos GraphQL ` loteNombre loteCodigo archivadoEn hasta ` para esta respuesta. |
| 50 | ` cantidadInicial machosIniciales hembrasIniciales ` | Solicita los campos GraphQL ` cantidadInicial machosIniciales hembrasIniciales ` para esta respuesta. |
| 51 | ` registros { id fecha tipo detalle valor cantidad observacion } ` | Solicita el campo GraphQL ` registros ` y abre su selección de campos internos. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 53 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 54 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` const formatoNumero = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 }); ` | Invoca ` Intl.NumberFormat ` con los argumentos indicados y guarda el resultado en ` formatoNumero `. |
| 58 | ` function moverDias(fecha: string, dias: number) { ` | Declara una función con el nombre ` moverDias `. |
| 59 | `` const dia = new Date(`${fecha}T00:00:00Z`); `` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 60 | ` dia.setUTCDate(dia.getUTCDate() + dias); ` | Invoca ` dia.setUTCDate ` con los argumentos indicados. |
| 61 | ` return dia.toISOString().slice(0, 10); ` | Devuelve ` dia.toISOString().slice(0, 10) ` al llamador. |
| 62 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` function inicioSemana(fecha: string) { ` | Declara una función con el nombre ` inicioSemana `. |
| 65 | `` const dia = new Date(`${fecha}T00:00:00Z`).getUTCDay(); `` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 66 | ` return moverDias(fecha, -((dia + 6) % 7)); ` | Devuelve ` moverDias(fecha, -((dia + 6) % 7)) ` al llamador. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` function semanaDeParametro(fecha: string \| null, hoy: string) { ` | Declara una función con el nombre ` semanaDeParametro `. |
| 70 | ` if (fecha && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && fecha <= hoy) { ` | Decide si ejecuta la rama según ` (fecha && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && fecha <= hoy) `. |
| 71 | `` const dia = new Date(`${fecha}T00:00:00Z`); `` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 72 | ` if (Number.isFinite(dia.getTime()) && dia.toISOString().slice(0, 10) === fecha) { ` | Decide si ejecuta la rama según ` (Number.isFinite(dia.getTime()) && dia.toISOString().slice(0, 10) === fecha) `. |
| 73 | ` return inicioSemana(fecha); ` | Devuelve ` inicioSemana(fecha) ` al llamador. |
| 74 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 76 | ` return inicioSemana(hoy); ` | Devuelve ` inicioSemana(hoy) ` al llamador. |
| 77 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 79 | ` function fechaVisible(fecha: string) { ` | Declara una función con el nombre ` fechaVisible `. |
| 80 | ` return fecha.split("-").reverse().join("/"); ` | Devuelve ` fecha.split("-").reverse().join("/") ` al llamador. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` function graficos(registros: Registro[], semana: string \| null) { ` | Declara una función con el nombre ` graficos `. |
| 84 | ` const fechas = semana ` | Declara ` fechas ` y le asigna ` semana `. |
| 85 | ` ? Array.from({ length: 7 }, (_, indice) => moverDias(semana, indice)) ` | Invoca ` Array.from ` con los argumentos indicados. |
| 86 | ` : [...new Set(registros.map((fila) => inicioSemana(fila.fecha)))].sort(); ` | Invoca ` Set ` con los argumentos indicados. |
| 87 | ` const valores = new Map<string, { suma: number; muestra: number }>(); ` | Declara ` valores ` y le asigna ` new Map<string, { suma: number; muestra: number }>() `. |
| 89 | ` for (const fila of registros) { ` | Recorre los elementos según ` (const fila of registros) `. |
| 90 | ` const fecha = semana ? fila.fecha : inicioSemana(fila.fecha); ` | Invoca ` inicioSemana ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 91 | `` const clave = `${fila.tipo}:${fecha}`; `` | Declara ` clave ` y le asigna `` `${fila.tipo}:${fecha}` ``. |
| 92 | ` const agregado = valores.get(clave) ?? { suma: 0, muestra: 0 }; ` | Invoca ` valores.get ` con los argumentos indicados y guarda el resultado en ` agregado `. |
| 93 | ` const muestra = fila.tipo === "PESAJE_GRUPAL" ? fila.cantidad : 1; ` | Declara ` muestra ` y le asigna ` fila.tipo === "PESAJE_GRUPAL" ? fila.cantidad : 1 `. |
| 94 | ` agregado.suma += Number(fila.valor) * muestra; ` | Invoca ` Number ` con los argumentos indicados. |
| 95 | ` agregado.muestra += muestra; ` | Completa la declaración o expresión en ` graficos ` con el fragmento indicado. |
| 96 | ` valores.set(clave, agregado); ` | Invoca ` valores.set ` con los argumentos indicados. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` return (Object.keys(METRICAS) as TipoRegistro[]).flatMap((tipo) => { ` | Devuelve ` (Object.keys(METRICAS) as TipoRegistro[]).flatMap((tipo) => { ` al llamador. |
| 100 | ` const metrica = METRICAS[tipo]; ` | Declara ` metrica ` y le asigna ` METRICAS[tipo] `. |
| 101 | ` const puntos = fechas.map((fecha) => { ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` puntos `. |
| 102 | `` const agregado = valores.get(`${tipo}:${fecha}`); `` | Invoca ` valores.get ` con los argumentos indicados y guarda el resultado en ` agregado `. |
| 103 | ` const valor = agregado ` | Declara ` valor ` y le asigna ` agregado `. |
| 104 | ` ? agregado.suma / (metrica.promedio ? agregado.muestra : 1) ` | Continúa la expresión con ` ? agregado.suma / (metrica.promedio ? agregado.muestra : 1) `. |
| 105 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 106 | ` return { fecha, valor }; ` | Devuelve ` { fecha, valor } ` al llamador. |
| 107 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` return puntos.some(({ valor }) => valor !== null) ? [{ tipo, ...metrica, puntos }] : []; ` | Devuelve ` puntos.some(({ valor }) => valor !== null) ? [{ tipo, ...metrica, puntos }] : [] ` al llamador. |
| 109 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` function ContenidoInforme({ informe, semana }: { informe: Informe; semana: string \| null }) { ` | Declara una función con el nombre ` ContenidoInforme `. |
| 113 | ` const sexoInicial = ( ` | Declara ` sexoInicial ` y le asigna ` ( `. |
| 114 | ` <div className="mb-4"> ` | Agrupa elementos en un contenedor. |
| 115 | ` <ResumenSexoInicialLote ` | Aporta texto o contenido al elemento abierto. |
| 116 | ` cantidadInicial={informe.cantidadInicial} ` | Configura el atributo ` cantidadInicial ` mediante ` {informe.cantidadInicial} `. |
| 117 | ` machosIniciales={informe.machosIniciales} ` | Configura el atributo ` machosIniciales ` mediante ` {informe.machosIniciales} `. |
| 118 | ` hembrasIniciales={informe.hembrasIniciales} ` | Configura el atributo ` hembrasIniciales ` mediante ` {informe.hembrasIniciales} `. |
| 119 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` </div> ` | Cierra el elemento ` div `. |
| 121 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` if (!informe.registros.length) { ` | Decide si ejecuta la rama según ` (!informe.registros.length) `. |
| 123 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 124 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 125 | ` {sexoInicial} ` | Completa la declaración o expresión en ` ContenidoInforme ` con el fragmento indicado. |
| 126 | ` <p className="py-5 text-sm text-slate-600">Sin registros para este período.</p> ` | Añade un párrafo. |
| 127 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` const series = graficos(informe.registros, semana); ` | Invoca ` graficos ` con los argumentos indicados y guarda el resultado en ` series `. |
| 132 | ` const movimientosComerciales = (["VENTA", "COMPRA"] as const).map((tipo) => { ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` movimientosComerciales `. |
| 133 | ` const filas = informe.registros.filter((fila) => fila.tipo === tipo); ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` filas `. |
| 134 | ` return { ` | Devuelve ` { ` al llamador. |
| 135 | ` tipo, ` | Incluye ` tipo ` en la lista de elementos, argumentos o campos actual. |
| 136 | ` monto: filas.reduce((total, fila) => total + Math.round(Number(fila.valor) * 100), 0) / 100, ` | Especifica el valor o tipo de ` monto ` mediante ` filas.reduce((total, fila) => total + Math.round(Number(fila.valor) * 100), 0) / 100 `. |
| 137 | ` bovinos: filas.reduce((total, fila) => total + fila.cantidad, 0), ` | Especifica el valor o tipo de ` bovinos ` mediante ` filas.reduce((total, fila) => total + fila.cantidad, 0) `. |
| 138 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 141 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` {sexoInicial} ` | Completa la declaración o expresión en ` ContenidoInforme ` con el fragmento indicado. |
| 143 | ` <dl className="mb-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3"> ` | Abre el elemento ` dl `. |
| 144 | ` {movimientosComerciales.map(({ tipo, monto, bovinos }) => ( ` | Transforma cada elemento mediante la función indicada. |
| 145 | ` <div key={tipo} className="min-w-0"> ` | Agrupa elementos en un contenedor. |
| 146 | ` <dt className="text-sm font-semibold text-slate-700">{METRICAS[tipo].nombre}</dt> ` | Abre el elemento ` dt `. |
| 147 | ` <dd className="break-words font-bold tabular-nums"> ` | Abre el elemento ` dd `. |
| 148 | ` Bs {monto.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ` | Invoca ` monto.toLocaleString ` con los argumentos indicados. |
| 149 | ` </dd> ` | Cierra el elemento ` dd `. |
| 150 | ` <dd className="text-xs text-slate-600">{formatoNumero.format(bovinos)} bovinos</dd> ` | Abre el elemento ` dd `. |
| 151 | ` </div> ` | Cierra el elemento ` div `. |
| 152 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` </dl> ` | Cierra el elemento ` dl `. |
| 154 | ` <div className="informe-control-graficos grid gap-3 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 155 | ` {series.map((serie) => { ` | Transforma cada elemento mediante la función indicada. |
| 156 | ` const maximo = serie.puntos.reduce((max, punto) => Math.max(max, punto.valor ?? 0), 1); ` | Acumula los elementos en un resultado y guarda el resultado en ` maximo `. |
| 157 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 158 | ` <figure key={serie.tipo} className="informe-control-grafico min-w-0 rounded-lg border border-slate-200 p-3"> ` | Abre el elemento ` figure `. |
| 159 | ` <figcaption className="mb-2 text-sm font-bold text-slate-800"> ` | Abre el elemento ` figcaption `. |
| 160 | ` {serie.nombre} <span className="font-normal text-slate-600">({serie.unidad})</span> ` | Aporta texto o contenido al elemento abierto. |
| 161 | ` </figcaption> ` | Cierra el elemento ` figcaption `. |
| 162 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 163 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 164 | ` className="grid gap-1" ` | Aplica clases de estilo mediante ` "grid gap-1" `. |
| 165 | `` style={{ gridTemplateColumns: `repeat(${serie.puntos.length}, minmax(${semana ? 35 : 56}px, 1fr))` }} `` | Configura el atributo ` style ` mediante `` {{ gridTemplateColumns: `repeat(${serie.puntos.length}, minmax(${semana ? 35 : 56}px, 1fr))` }} ``. |
| 166 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` {serie.puntos.map(({ fecha, valor }) => ( ` | Transforma cada elemento mediante la función indicada. |
| 168 | ` <div key={fecha} className="flex min-w-0 flex-col items-center"> ` | Agrupa elementos en un contenedor. |
| 169 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 170 | ` className="relative flex h-20 w-full items-end justify-center border-b border-slate-200" ` | Aplica clases de estilo mediante ` "relative flex h-20 w-full items-end justify-center border-b border-slate-200" `. |
| 171 | `` title={`${fechaVisible(fecha)} · ${valor === null ? "Sin registros" : `${formatoNumero.format(valor)} ${serie.unidad}`}`} `` | Configura el atributo ` title ` mediante `` {`${fechaVisible(fecha)} · ${valor === null ? "Sin registros" : `${formatoNumero.format(valor)} ${serie.unidad}`}`} ``. |
| 172 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` {valor !== null && ( ` | Completa la declaración o expresión en ` ContenidoInforme ` con el fragmento indicado. |
| 174 | ` <div ` | Completa la declaración o expresión en ` ContenidoInforme ` con el fragmento indicado. |
| 175 | ` className="w-2/3 max-w-8 rounded-t-sm" ` | Aplica clases de estilo mediante ` "w-2/3 max-w-8 rounded-t-sm" `. |
| 176 | `` style={{ height: `${valor / maximo * 100}%`, backgroundColor: serie.color }} `` | Asigna o pasa `` {{ height: `${valor / maximo * 100}%`, backgroundColor: serie.color }} `` al nombre ` style `. |
| 177 | ` aria-hidden="true" ` | Configura el atributo ` aria-hidden ` mediante ` "true" `. |
| 178 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` </div> ` | Cierra el elemento ` div `. |
| 181 | ` <span className="mt-1 text-[10px] font-semibold tabular-nums"> ` | Agrupa contenido dentro de una línea. |
| 182 | ` {valor === null ? "—" : formatoNumero.format(valor)} ` | Invoca ` formatoNumero.format ` con los argumentos indicados. |
| 183 | ` </span> ` | Cierra el elemento ` span `. |
| 184 | ` <span className="text-[10px] text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 185 | ` {fechaVisible(fecha).slice(0, semana ? 5 : 10)} ` | Invoca ` fechaVisible ` con los argumentos indicados. |
| 186 | ` </span> ` | Cierra el elemento ` span `. |
| 187 | ` </div> ` | Cierra el elemento ` div `. |
| 188 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` </div> ` | Cierra el elemento ` div `. |
| 190 | ` </div> ` | Cierra el elemento ` div `. |
| 191 | ` </figure> ` | Cierra el elemento ` figure `. |
| 192 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 194 | ` </div> ` | Cierra el elemento ` div `. |
| 196 | ` <h4 className="mt-5 text-base font-bold">Registro de actividades ({informe.registros.length})</h4> ` | Abre el elemento ` h4 `. |
| 197 | ` <div className="informe-control-tabla mt-2 overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 198 | ` <table className="w-full border-collapse text-left text-sm"> ` | Organiza datos en una tabla. |
| 199 | ` <thead> ` | Agrupa las filas de encabezado. |
| 200 | ` <tr className="border-b border-slate-300 bg-slate-50"> ` | Define una fila de la tabla. |
| 201 | ` <th scope="col" className="px-2 py-2">Fecha</th> ` | Define una celda de encabezado. |
| 202 | ` <th scope="col" className="px-2 py-2">Actividad</th> ` | Define una celda de encabezado. |
| 203 | ` <th scope="col" className="px-2 py-2">Detalle</th> ` | Define una celda de encabezado. |
| 204 | ` <th scope="col" className="px-2 py-2 text-right">Valor</th> ` | Define una celda de encabezado. |
| 205 | ` </tr> ` | Cierra el elemento ` tr `. |
| 206 | ` </thead> ` | Cierra el elemento ` thead `. |
| 207 | ` <tbody> ` | Agrupa las filas de datos. |
| 208 | ` {informe.registros.map((fila) => { ` | Transforma cada elemento mediante la función indicada. |
| 209 | ` const metrica = METRICAS[fila.tipo]; ` | Declara ` metrica ` y le asigna ` METRICAS[fila.tipo] `. |
| 210 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 211 | ` <tr key={fila.id} className="border-b border-slate-200 align-top"> ` | Define una fila de la tabla. |
| 212 | ` <td className="whitespace-nowrap px-2 py-2">{fechaVisible(fila.fecha)}</td> ` | Define una celda de datos. |
| 213 | ` <td className="px-2 py-2 font-medium">{metrica.nombre.replace(" promedio", "")}</td> ` | Define una celda de datos. |
| 214 | ` <td className="break-words px-2 py-2"> ` | Define una celda de datos. |
| 215 | ` {fila.detalle} ` | Aporta texto o contenido al elemento abierto. |
| 216 | ` {fila.observacion && <div className="text-xs text-slate-600">{fila.observacion}</div>} ` | Aporta texto o contenido al elemento abierto. |
| 217 | ` </td> ` | Cierra el elemento ` td `. |
| 218 | ` <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums"> ` | Define una celda de datos. |
| 219 | ` {formatoNumero.format(Number(fila.valor))} {metrica.unidad} ` | Invoca ` formatoNumero.format ` con los argumentos indicados. |
| 220 | ` </td> ` | Cierra el elemento ` td `. |
| 221 | ` </tr> ` | Cierra el elemento ` tr `. |
| 222 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 225 | ` </table> ` | Cierra el elemento ` table `. |
| 226 | ` </div> ` | Cierra el elemento ` div `. |
| 227 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` function useInforme(loteId: number, desde: string \| null, hasta: string \| null, revision: number, hoy: string) { ` | Declara una función con el nombre ` useInforme `. |
| 232 | ` const [respuesta, setRespuesta] = useState<Respuesta \| null>(null); ` | Declara ` [respuesta, setRespuesta] ` y le asigna ` useState<Respuesta \| null>(null) `. |
| 233 | `` const clave = `${loteId}:${desde}:${hasta}:${revision}:${hoy}`; `` | Declara ` clave ` y le asigna `` `${loteId}:${desde}:${hasta}:${revision}:${hoy}` ``. |
| 235 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 236 | ` if (!Number.isSafeInteger(loteId) \|\| loteId <= 0) return; ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(loteId) \|\| loteId <= 0) return; `. |
| 238 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 239 | ` ejecutarGraphQLConversion<{ informeControlLoteV2: Informe }>( ` | Completa la declaración o expresión en ` useInforme ` con el fragmento indicado. |
| 240 | ` CONSULTA, { loteId: String(loteId), desde, hasta }, controller.signal ` | Invoca ` String ` con los argumentos indicados. |
| 241 | ` ).then(({ informeControlLoteV2 }) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 242 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 243 | ` setRespuesta({ clave, informe: informeControlLoteV2 }); ` | Invoca ` setRespuesta ` con los argumentos indicados. |
| 244 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` }).catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 246 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 247 | ` setRespuesta({ ` | Invoca ` setRespuesta ` con los argumentos indicados. |
| 248 | ` clave, error: fallo instanceof Error ? fallo.message : "No se pudo cargar el informe.", ` | Incluye ` clave, error: fallo instanceof Error ? fallo.message : "No se pudo cargar el informe." ` en la lista de elementos, argumentos o campos actual. |
| 249 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 253 | ` }, [clave, desde, hasta, loteId]); ` | Completa la declaración o expresión en ` useInforme ` con el fragmento indicado. |
| 255 | ` return respuesta?.clave === clave ? respuesta : null; ` | Devuelve ` respuesta?.clave === clave ? respuesta : null ` al llamador. |
| 256 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 258 | ` export default function InformeControlConversionV2({ loteId, hoy, revision, historialInicial = false }: Props) { ` | Declara una función con el nombre ` InformeControlConversionV2 `. |
| 259 | ` const [parametros] = useSearchParams(); ` | Accede a los parámetros de la URL y guarda el resultado en ` [parametros] `. |
| 260 | ` const [semana, setSemana] = useState(() => semanaDeParametro(parametros.get("semana"), hoy)); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [semana, setSemana] `. |
| 261 | ` const [historial, setHistorial] = useState(historialInicial); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [historial, setHistorial] `. |
| 262 | ` const desde = historial ? null : semana; ` | Declara ` desde ` y le asigna ` historial ? null : semana `. |
| 263 | ` const hasta = historial ? null : moverDias(semana, 6); ` | Invoca ` moverDias ` con los argumentos indicados y guarda el resultado en ` hasta `. |
| 264 | ` const datos = useInforme(loteId, desde, hasta, revision, hoy); ` | Invoca ` useInforme ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 265 | ` const informe = datos && "informe" in datos ? datos.informe : null; ` | Declara ` informe ` y le asigna ` datos && "informe" in datos ? datos.informe : null `. |
| 266 | `` const periodo = hasta ? `${fechaVisible(semana)} – ${fechaVisible(hasta)}` : "Historial completo"; `` | Invoca ` fechaVisible ` con los argumentos indicados y guarda el resultado en ` periodo `. |
| 268 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 269 | ` <section aria-labelledby="informe-control-titulo" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"> ` | Abre el elemento ` section `. |
| 270 | ` <div className="flex flex-wrap items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 271 | ` <div> ` | Agrupa elementos en un contenedor. |
| 272 | ` <h3 id="informe-control-titulo" className="flex items-center gap-2 text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 273 | ` <BarChart3 size={21} className="text-orange-600" /> ` | Renderiza el componente ` BarChart3 `. |
| 274 | ` Informe de control del lote ` | Aporta texto o contenido al elemento abierto. |
| 275 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 276 | ` <p className="mt-1 text-sm text-slate-600">{periodo}</p> ` | Añade un párrafo. |
| 277 | ` </div> ` | Cierra el elemento ` div `. |
| 278 | ` {!historial && ( ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 279 | ` <Link ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 280 | `` to={`/lotes/${loteId}/informe-semanal?semana=${semana}`} `` | Indica la ruta de destino mediante `` {`/lotes/${loteId}/informe-semanal?semana=${semana}`} ``. |
| 281 | ` className="flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white" `. |
| 282 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` <FileText size={17} /> Ver informe semanal ` | Renderiza el componente ` FileText `. |
| 284 | ` </Link> ` | Cierra el elemento ` Link `. |
| 285 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` </div> ` | Cierra el elemento ` div `. |
| 288 | ` <div className="my-4 flex flex-wrap items-center gap-2 border-y border-slate-200 py-3 text-sm"> ` | Agrupa elementos en un contenedor. |
| 289 | ` <button type="button" aria-pressed={!historial} onClick={() => setHistorial(false)} ` | Presenta un botón de acción. |
| 290 | ` className="rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50"> ` | Aplica clases de estilo mediante ` "rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50"> `. |
| 291 | ` Por semana ` | Aporta texto o contenido al elemento abierto. |
| 292 | ` </button> ` | Cierra el elemento ` button `. |
| 293 | ` <button type="button" aria-pressed={historial} onClick={() => setHistorial(true)} ` | Presenta un botón de acción. |
| 294 | ` className="rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50"> ` | Aplica clases de estilo mediante ` "rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50"> `. |
| 295 | ` Todo el historial ` | Aporta texto o contenido al elemento abierto. |
| 296 | ` </button> ` | Cierra el elemento ` button `. |
| 297 | ` {!historial && ( ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 298 | ` <div className="flex items-center gap-1 sm:ml-auto"> ` | Agrupa elementos en un contenedor. |
| 299 | ` <button type="button" aria-label="Semana anterior" onClick={() => setSemana(moverDias(semana, -7))} ` | Presenta un botón de acción. |
| 300 | ` className="rounded-md border p-2"><ChevronLeft size={18} /></button> ` | Aplica clases de estilo mediante ` "rounded-md border p-2"><ChevronLeft size={18} /></button> `. |
| 301 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 302 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 303 | ` aria-label="Elegir fecha de la semana" ` | Proporciona un nombre accesible mediante ` "Elegir fecha de la semana" `. |
| 304 | ` max={hoy} ` | Configura el atributo ` max ` mediante ` {hoy} `. |
| 305 | ` value={semana} ` | Establece el valor mostrado o seleccionado mediante ` {semana} `. |
| 306 | ` onChange={(evento) => { ` | Define la acción al cambiar el valor mediante ` {(evento) => { `. |
| 307 | ` const fecha = evento.target.value; ` | Declara ` fecha ` y le asigna ` evento.target.value `. |
| 308 | ` if (fecha && fecha <= hoy) setSemana(inicioSemana(fecha)); ` | Decide si ejecuta la rama según ` (fecha && fecha <= hoy) setSemana(inicioSemana(fecha)); `. |
| 309 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` className="rounded-md border px-2 py-2" ` | Aplica clases de estilo mediante ` "rounded-md border px-2 py-2" `. |
| 311 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` <button type="button" aria-label="Semana siguiente" disabled={semana >= inicioSemana(hoy)} ` | Presenta un botón de acción. |
| 313 | ` onClick={() => setSemana(moverDias(semana, 7))} ` | Define la acción al pulsar mediante ` {() => setSemana(moverDias(semana, 7))} `. |
| 314 | ` className="rounded-md border p-2 disabled:opacity-40"><ChevronRight size={18} /></button> ` | Aplica clases de estilo mediante ` "rounded-md border p-2 disabled:opacity-40"><ChevronRight size={18} /></button> `. |
| 315 | ` </div> ` | Cierra el elemento ` div `. |
| 316 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` </div> ` | Cierra el elemento ` div `. |
| 319 | ` {!datos && <p role="status" className="text-sm text-slate-600">Cargando informe…</p>} ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 320 | ` {datos && "error" in datos && <p role="alert" className="text-sm text-red-700">{datos.error}</p>} ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 321 | ` {informe && <ContenidoInforme informe={informe} semana={desde} />} ` | Completa la declaración o expresión en ` InformeControlConversionV2 ` con el fragmento indicado. |
| 322 | ` </section> ` | Cierra el elemento ` section `. |
| 323 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 326 | ` export function InformeSemanalConversionV2() { ` | Declara una función con el nombre ` InformeSemanalConversionV2 `. |
| 327 | ` const { loteId } = useParams(); ` | Invoca ` useParams ` con los argumentos indicados y guarda el resultado en ` { loteId } `. |
| 328 | ` const [parametros] = useSearchParams(); ` | Accede a los parámetros de la URL y guarda el resultado en ` [parametros] `. |
| 329 | ` const id = Number(loteId); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` id `. |
| 330 | ` const hoy = fechaBolivia(); ` | Invoca ` fechaBolivia ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 331 | ` const lunes = semanaDeParametro(parametros.get("semana"), hoy); ` | Invoca ` semanaDeParametro ` con los argumentos indicados y guarda el resultado en ` lunes `. |
| 332 | ` const domingo = moverDias(lunes, 6); ` | Invoca ` moverDias ` con los argumentos indicados y guarda el resultado en ` domingo `. |
| 333 | ` const datos = useInforme(id, lunes, domingo, 0, hoy); ` | Invoca ` useInforme ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 334 | ` const informe = datos && "informe" in datos ? datos.informe : null; ` | Declara ` informe ` y le asigna ` datos && "informe" in datos ? datos.informe : null `. |
| 336 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 337 | ` const tituloAnterior = document.title; ` | Declara ` tituloAnterior ` y le asigna ` document.title `. |
| 338 | ` document.title = "Informe semanal del lote · BoviMec"; ` | Cambia el título de ` document.title ` con ` "Informe semanal del lote · BoviMec" `. |
| 339 | ` return () => { document.title = tituloAnterior; }; ` | Devuelve ` () => { document.title = tituloAnterior; } ` al llamador. |
| 340 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` if (!Number.isSafeInteger(id) \|\| id <= 0) { ` | Decide si ejecuta la rama según ` (!Number.isSafeInteger(id) \|\| id <= 0) `. |
| 343 | ` return <p role="alert" className="p-6 text-red-700">Identificador de lote inválido.</p>; ` | Devuelve ` <p role="alert" className="p-6 text-red-700">Identificador de lote inválido.</p> ` al llamador. |
| 344 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 347 | ` <main id="informe-semanal-lote" className="mx-auto max-w-5xl px-4 py-5 text-slate-900 sm:px-8"> ` | Identifica el contenido principal. |
| 348 | `` <style>{` `` | Abre el elemento ` style `. |
| 349 | ` @media print { ` | Aporta texto o contenido al elemento abierto. |
| 350 | ` @page { size: A4; margin: 13mm; } ` | Aporta texto o contenido al elemento abierto. |
| 351 | ` html, body { min-height: 0; background: white; } ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` #informe-semanal-lote { max-width: none; margin: 0; padding: 0; } ` | Comentario que describe ` informe-semanal-lote { max-width: none; margin: 0; padding: 0; `. |
| 353 | ` #informe-semanal-lote .informe-semanal-acciones { display: none !important; } ` | Comentario que describe ` informe-semanal-lote .informe-semanal-acciones { display: none !important; `. |
| 354 | ` #informe-semanal-lote * { print-color-adjust: exact; } ` | Comentario que describe ` informe-semanal-lote * { print-color-adjust: exact; `. |
| 355 | ` #informe-semanal-lote .informe-control-graficos { grid-template-columns: 1fr 1fr; } ` | Comentario que describe ` informe-semanal-lote .informe-control-graficos { grid-template-columns: 1fr 1fr; `. |
| 356 | ` #informe-semanal-lote .informe-control-grafico, ` | Comentario que describe ` informe-semanal-lote .informe-control-grafico, `. |
| 357 | ` #informe-semanal-lote tr { break-inside: avoid; } ` | Comentario que describe ` informe-semanal-lote tr { break-inside: avoid; `. |
| 358 | ` #informe-semanal-lote .informe-control-tabla { overflow: visible; } ` | Comentario que describe ` informe-semanal-lote .informe-control-tabla { overflow: visible; `. |
| 359 | ` #informe-semanal-lote thead { display: table-header-group; } ` | Comentario que describe ` informe-semanal-lote thead { display: table-header-group; `. |
| 360 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 361 | `` `}</style> `` | Aporta texto o contenido al elemento abierto. |
| 362 | ` <nav className="informe-semanal-acciones mb-5 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa los enlaces de navegación. |
| 363 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 364 | ` to={informe?.archivadoEn ` | Indica la ruta de destino mediante ` {informe?.archivadoEn `. |
| 365 | `` ? `/lotes/${id}?semana=${lunes}` `` | Continúa la expresión con `` ? `/lotes/${id}?semana=${lunes}` ``. |
| 366 | `` : `/lotes/${id}?tab=control&control=conversion&semana=${lunes}`} `` | Continúa la expresión con `` : `/lotes/${id}?tab=control&control=conversion&semana=${lunes}`} ``. |
| 367 | ` className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:underline" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:underline" `. |
| 368 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 369 | ` <ChevronLeft size={18} /> {informe?.archivadoEn ? "Volver al informe de control" : "Volver a Conversión"} ` | Renderiza el componente ` ChevronLeft `. |
| 370 | ` </Link> ` | Cierra el elemento ` Link `. |
| 371 | ` <button ` | Completa la declaración o expresión en ` InformeSemanalConversionV2 ` con el fragmento indicado. |
| 372 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 373 | ` disabled={!informe} ` | Determina si el control está deshabilitado mediante ` {!informe} `. |
| 374 | ` onClick={() => window.print()} ` | Define la acción al pulsar mediante ` {() => window.print()} `. |
| 375 | ` className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" `. |
| 376 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 377 | ` <Printer size={17} /> Imprimir informe ` | Renderiza el componente ` Printer `. |
| 378 | ` </button> ` | Cierra el elemento ` button `. |
| 379 | ` </nav> ` | Cierra el elemento ` nav `. |
| 380 | ` <header className="mb-4 border-b border-slate-300 pb-3"> ` | Identifica el encabezado de la página o sección. |
| 381 | ` <h1 className="text-2xl font-bold">BoviMec · Informe semanal del lote</h1> ` | Muestra el encabezado principal. |
| 382 | ` {informe && <p className="mt-1 font-semibold">{informe.loteNombre} · {informe.loteCodigo}</p>} ` | Aporta texto o contenido al elemento abierto. |
| 383 | ` {informe?.archivadoEn && <p className="font-semibold">Lote no disponible</p>} ` | Aporta texto o contenido al elemento abierto. |
| 384 | ` <p className="text-sm">{fechaVisible(lunes)} – {fechaVisible(domingo)}</p> ` | Añade un párrafo. |
| 385 | ` {informe && informe.hasta < domingo && ( ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` <p className="text-sm">Registros disponibles hasta el {fechaVisible(informe.hasta)}.</p> ` | Añade un párrafo. |
| 387 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 388 | ` </header> ` | Cierra el elemento ` header `. |
| 389 | ` {!datos && <p role="status" className="text-sm text-slate-600">Cargando informe…</p>} ` | Completa la declaración o expresión en ` InformeSemanalConversionV2 ` con el fragmento indicado. |
| 390 | ` {datos && "error" in datos && <p role="alert" className="text-sm text-red-700">{datos.error}</p>} ` | Completa la declaración o expresión en ` InformeSemanalConversionV2 ` con el fragmento indicado. |
| 391 | ` {informe && <ContenidoInforme informe={informe} semana={lunes} />} ` | Completa la declaración o expresión en ` InformeSemanalConversionV2 ` con el fragmento indicado. |
| 392 | ` </main> ` | Cierra el elemento ` main `. |
| 393 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` } ` | Abre o cierra los delimitadores de la estructura. |
