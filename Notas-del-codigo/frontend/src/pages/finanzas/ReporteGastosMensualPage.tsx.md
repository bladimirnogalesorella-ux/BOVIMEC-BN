# frontend/src/pages/finanzas/ReporteGastosMensualPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/finanzas/ReporteGastosMensualPage.tsx)

730 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 5 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` ArrowRight, ` | Incluye ` ArrowRight ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` ChevronLeft, ` | Incluye ` ChevronLeft ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Download, ` | Incluye ` Download ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` FileText, ` | Incluye ` FileText ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Layers, ` | Incluye ` Layers ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` type LucideIcon, ` | Declara un tipo con el nombre ` LucideIcon `. |
| 19 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` LucideIcon ` con el fragmento indicado. |
| 21 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 22 | ` obtenerReporteGastosMensual, ` | Incluye ` obtenerReporteGastosMensual ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` type ResumenGastosMensual, ` | Declara un tipo con el nombre ` ResumenGastosMensual `. |
| 24 | ` } from "../../services/reportesGastosService"; ` | Completa la declaración o expresión en ` ResumenGastosMensual ` con el fragmento indicado. |
| 26 | ` // ========================================== ` | Comentario o separador visual del código. |
| 27 | ` // CONSTANTES ` | Comentario que describe ` CONSTANTES `. |
| 28 | ` // ========================================== ` | Comentario o separador visual del código. |
| 30 | ` const MESES = [ ` | Declara ` MESES ` y le asigna ` [ `. |
| 31 | ` "Enero", ` | Incluye ` "Enero" ` en la lista de elementos, argumentos o campos actual. |
| 32 | ` "Febrero", ` | Incluye ` "Febrero" ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` "Marzo", ` | Incluye ` "Marzo" ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` "Abril", ` | Incluye ` "Abril" ` en la lista de elementos, argumentos o campos actual. |
| 35 | ` "Mayo", ` | Incluye ` "Mayo" ` en la lista de elementos, argumentos o campos actual. |
| 36 | ` "Junio", ` | Incluye ` "Junio" ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` "Julio", ` | Incluye ` "Julio" ` en la lista de elementos, argumentos o campos actual. |
| 38 | ` "Agosto", ` | Incluye ` "Agosto" ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` "Septiembre", ` | Incluye ` "Septiembre" ` en la lista de elementos, argumentos o campos actual. |
| 40 | ` "Octubre", ` | Incluye ` "Octubre" ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` "Noviembre", ` | Incluye ` "Noviembre" ` en la lista de elementos, argumentos o campos actual. |
| 42 | ` "Diciembre", ` | Incluye ` "Diciembre" ` en la lista de elementos, argumentos o campos actual. |
| 43 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` type Periodo = { ` | Declara un tipo con el nombre ` Periodo `. |
| 46 | ` anio: number; ` | Especifica el valor o tipo de ` anio ` mediante ` number `. |
| 47 | ` mes: number; ` | Especifica el valor o tipo de ` mes ` mediante ` number `. |
| 48 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` type IndicadorProps = { ` | Declara un tipo con el nombre ` IndicadorProps `. |
| 51 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 52 | ` valor: string; ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 53 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 54 | ` icono: LucideIcon; ` | Especifica el valor o tipo de ` icono ` mediante ` LucideIcon `. |
| 55 | ` tono: "indigo" \| "sky" \| "violet" \| "slate"; ` | Especifica el valor o tipo de ` tono ` mediante ` "indigo" \| "sky" \| "violet" \| "slate" `. |
| 56 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` // ========================================== ` | Comentario o separador visual del código. |
| 59 | ` // FECHAS ` | Comentario que describe ` FECHAS `. |
| 60 | ` // ========================================== ` | Comentario o separador visual del código. |
| 62 | ` function obtenerPeriodoBolivia(): Periodo { ` | Declara una función con el nombre ` obtenerPeriodoBolivia `. |
| 63 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 64 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 65 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 66 | ` month: "numeric", ` | Especifica el valor o tipo de ` month ` mediante ` "numeric" `. |
| 67 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 69 | ` const buscar = (tipo: string) => ` | Declara ` buscar ` y le asigna ` (tipo: string) => `. |
| 70 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 71 | ` (parte) => parte.type === tipo ` | Completa la declaración o expresión en ` obtenerPeriodoBolivia ` con el fragmento indicado. |
| 72 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` obtenerPeriodoBolivia ` con el fragmento indicado. |
| 74 | ` return { ` | Devuelve ` { ` al llamador. |
| 75 | ` anio: Number(buscar("year")), ` | Especifica el valor o tipo de ` anio ` mediante ` Number(buscar("year")) `. |
| 76 | ` mes: Number(buscar("month")), ` | Especifica el valor o tipo de ` mes ` mediante ` Number(buscar("month")) `. |
| 77 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` function desplazarMes( ` | Declara una función con el nombre ` desplazarMes `. |
| 81 | ` periodo: Periodo, ` | Especifica el valor o tipo de ` periodo ` mediante ` Periodo `. |
| 82 | ` diferencia: number ` | Especifica el valor o tipo de ` diferencia ` mediante ` number `. |
| 83 | ` ): Periodo { ` | Completa la declaración o expresión en ` desplazarMes ` con el fragmento indicado. |
| 84 | ` const indice = ` | Declara ` indice ` con el tipo o valor que sigue. |
| 85 | ` periodo.anio * 12 + ` | Completa la declaración o expresión en ` desplazarMes ` con el fragmento indicado. |
| 86 | ` periodo.mes - 1 + ` | Completa la declaración o expresión en ` desplazarMes ` con el fragmento indicado. |
| 87 | ` diferencia; ` | Completa la declaración o expresión en ` desplazarMes ` con el fragmento indicado. |
| 89 | ` const anio = Math.floor(indice / 12); ` | Invoca ` Math.floor ` con los argumentos indicados y guarda el resultado en ` anio `. |
| 91 | ` if (anio < 1 \|\| anio > 9999) { ` | Decide si ejecuta la rama según ` (anio < 1 \|\| anio > 9999) `. |
| 92 | ` return periodo; ` | Devuelve ` periodo ` al llamador. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` return { ` | Devuelve ` { ` al llamador. |
| 96 | ` anio, ` | Incluye ` anio ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` mes: (indice % 12) + 1, ` | Especifica el valor o tipo de ` mes ` mediante ` (indice % 12) + 1 `. |
| 98 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` function valorMes(periodo: Periodo): string { ` | Declara una función con el nombre ` valorMes `. |
| 102 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 103 | `` `${periodo.anio}-` + `` | Completa la declaración o expresión en ` valorMes ` con el fragmento indicado. |
| 104 | ` String(periodo.mes).padStart(2, "0") ` | Invoca ` String ` con los argumentos indicados. |
| 105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` // ========================================== ` | Comentario o separador visual del código. |
| 109 | ` // DINERO Y PORCENTAJES ` | Comentario que describe ` DINERO Y PORCENTAJES `. |
| 110 | ` // ========================================== ` | Comentario o separador visual del código. |
| 112 | ` // Los importes se muestran directamente ` | Comentario que describe ` Los importes se muestran directamente `. |
| 113 | ` // desde sus cadenas decimales para evitar ` | Comentario que describe ` desde sus cadenas decimales para evitar `. |
| 114 | ` // redondeos de dinero en JavaScript. ` | Comentario que describe ` redondeos de dinero en JavaScript. `. |
| 116 | ` function dinero(valor: string): string { ` | Declara una función con el nombre ` dinero `. |
| 117 | ` const coincidencia = ` | Declara ` coincidencia ` con el tipo o valor que sigue. |
| 118 | ` /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec( ` | Invoca ` . ` con los argumentos indicados. |
| 119 | ` valor.trim() ` | Quita los espacios al inicio y al final del texto. |
| 120 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` if (!coincidencia) { ` | Decide si ejecuta la rama según ` (!coincidencia) `. |
| 123 | ` return "Bs —"; ` | Devuelve ` "Bs —" ` al llamador. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` const entero = coincidencia[2].replace( ` | Invoca ` .replace ` con los argumentos indicados y guarda el resultado en ` entero `. |
| 127 | ` /\B(?=(\d{3})+(?!\d))/g, ` | Invoca ` B ` con los argumentos indicados. |
| 128 | ` "." ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 129 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` const decimales = ( ` | Declara ` decimales ` y le asigna ` ( `. |
| 132 | ` coincidencia[3] ?? "" ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 133 | ` ).padEnd(2, "0"); ` | Invoca ` .padEnd ` con los argumentos indicados. |
| 135 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 136 | `` `Bs ${coincidencia[1]}` + `` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 137 | `` `${entero},${decimales}` `` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 138 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` // Number solamente se usa para dibujar ` | Comentario que describe ` Number solamente se usa para dibujar `. |
| 142 | ` // proporciones y ordenar barras. ` | Comentario que describe ` proporciones y ordenar barras. `. |
| 143 | ` // Los cálculos monetarios permanecen ` | Comentario que describe ` Los cálculos monetarios permanecen `. |
| 144 | ` // en PostgreSQL. ` | Comentario que describe ` en PostgreSQL. `. |
| 146 | ` function porcentaje( ` | Declara una función con el nombre ` porcentaje `. |
| 147 | ` valor: string, ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 148 | ` total: string ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 149 | ` ): number { ` | Completa la declaración o expresión en ` porcentaje ` con el fragmento indicado. |
| 150 | ` const numerador = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numerador `. |
| 151 | ` const denominador = Number(total); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` denominador `. |
| 153 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 154 | ` !Number.isFinite(numerador) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 155 | ` !Number.isFinite(denominador) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 156 | ` denominador <= 0 ` | Completa la declaración o expresión en ` porcentaje ` con el fragmento indicado. |
| 157 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` return 0; ` | Devuelve ` 0 ` al llamador. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` return Math.max( ` | Devuelve ` Math.max( ` al llamador. |
| 162 | ` 0, ` | Incluye ` 0 ` en la lista de elementos, argumentos o campos actual. |
| 163 | ` Math.min( ` | Invoca ` Math.min ` con los argumentos indicados. |
| 164 | ` 100, ` | Incluye ` 100 ` en la lista de elementos, argumentos o campos actual. |
| 165 | ` (numerador / denominador) * 100 ` | Completa la declaración o expresión en ` porcentaje ` con el fragmento indicado. |
| 166 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 168 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 170 | ` // ========================================== ` | Comentario o separador visual del código. |
| 171 | ` // EXPORTACIÓN CSV ` | Comentario que describe ` EXPORTACIÓN CSV `. |
| 172 | ` // ========================================== ` | Comentario o separador visual del código. |
| 174 | ` function exportarCSV( ` | Declara una función con el nombre ` exportarCSV `. |
| 175 | ` reporte: ResumenGastosMensual ` | Especifica el valor o tipo de ` reporte ` mediante ` ResumenGastosMensual `. |
| 176 | ` ): void { ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 177 | ` const filas: string[][] = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 178 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` "Categoría", ` | Incluye ` "Categoría" ` en la lista de elementos, argumentos o campos actual. |
| 180 | ` "Cantidad de gastos", ` | Incluye ` "Cantidad de gastos" ` en la lista de elementos, argumentos o campos actual. |
| 181 | ` "Monto total (Bs)", ` | Incluye ` "Monto total (Bs)" ` en la lista de elementos, argumentos o campos actual. |
| 182 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` ...reporte.categorias.map( ` | Transforma cada elemento mediante la función indicada. |
| 184 | ` (categoria) => [ ` | Completa la declaración o expresión en ` exportarCSV ` con el fragmento indicado. |
| 185 | ` categoria.categoriaNombre, ` | Incluye ` categoria.categoriaNombre ` en la lista de elementos, argumentos o campos actual. |
| 186 | ` String(categoria.cantidadGastos), ` | Invoca ` String ` con los argumentos indicados. |
| 187 | ` categoria.montoTotal.replace(".", ","), ` | Invoca ` categoria.montoTotal.replace ` con los argumentos indicados. |
| 188 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 189 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` "TOTAL", ` | Incluye ` "TOTAL" ` en la lista de elementos, argumentos o campos actual. |
| 192 | ` String(reporte.cantidadGastos), ` | Invoca ` String ` con los argumentos indicados. |
| 193 | ` reporte.montoTotal.replace(".", ","), ` | Invoca ` reporte.montoTotal.replace ` con los argumentos indicados. |
| 194 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` [], ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` "Monto asignado", ` | Incluye ` "Monto asignado" ` en la lista de elementos, argumentos o campos actual. |
| 198 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 199 | ` reporte.montoAsignado.replace(".", ","), ` | Invoca ` reporte.montoAsignado.replace ` con los argumentos indicados. |
| 200 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` "Monto sin asignar", ` | Incluye ` "Monto sin asignar" ` en la lista de elementos, argumentos o campos actual. |
| 203 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 204 | ` reporte.montoSinAsignar.replace(".", ","), ` | Invoca ` reporte.montoSinAsignar.replace ` con los argumentos indicados. |
| 205 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` function escaparCSV(valor: string): string { ` | Declara una función con el nombre ` escaparCSV `. |
| 209 | ` // Evita que un nombre ingresado por un usuario ` | Comentario que describe ` Evita que un nombre ingresado por un usuario `. |
| 210 | ` // sea ejecutado como fórmula en Excel. ` | Comentario que describe ` sea ejecutado como fórmula en Excel. `. |
| 211 | ` const seguro = /^[\s]*[=+@-]/.test(valor) ` | Invoca ` .test ` con los argumentos indicados y guarda el resultado en ` seguro `. |
| 212 | `` ? `'${valor}` `` | Continúa la expresión con `` ? `'${valor}` ``. |
| 213 | ` : valor; ` | Continúa la expresión con ` : valor; `. |
| 215 | `` return `"${seguro.replace(/"/g, '""')}"`; `` | Devuelve `` `"${seguro.replace(/"/g, '""')}"` `` al llamador. |
| 216 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 218 | ` const contenido = filas ` | Declara ` contenido ` y le asigna ` filas `. |
| 219 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 220 | ` fila.map(escaparCSV).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 221 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` .join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 224 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 225 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 226 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` type: "text/csv;charset=utf-8", ` | Especifica el valor o tipo de ` type ` mediante ` "text/csv;charset=utf-8" `. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 231 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 233 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 235 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 236 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 237 | `` `BoviMec_Gastos_${reporte.anio}_` + `` | Completa la declaración o expresión en ` escaparCSV ` con el fragmento indicado. |
| 238 | `` `${String(reporte.mes).padStart(2, "0")}.csv`; `` | Invoca ` String ` con los argumentos indicados. |
| 240 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 241 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 242 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 244 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` // ========================================== ` | Comentario o separador visual del código. |
| 248 | ` // TARJETA DE INDICADOR ` | Comentario que describe ` TARJETA DE INDICADOR `. |
| 249 | ` // ========================================== ` | Comentario o separador visual del código. |
| 251 | ` function Indicador({ ` | Declara una función con el nombre ` Indicador `. |
| 252 | ` titulo, ` | Incluye ` titulo ` en la lista de elementos, argumentos o campos actual. |
| 253 | ` valor, ` | Incluye ` valor ` en la lista de elementos, argumentos o campos actual. |
| 254 | ` descripcion, ` | Incluye ` descripcion ` en la lista de elementos, argumentos o campos actual. |
| 255 | ` icono: Icono, ` | Especifica el valor o tipo de ` icono ` mediante ` Icono `. |
| 256 | ` tono, ` | Incluye ` tono ` en la lista de elementos, argumentos o campos actual. |
| 257 | ` }: IndicadorProps) { ` | Completa la declaración o expresión en ` Indicador ` con el fragmento indicado. |
| 258 | ` const colores = { ` | Declara ` colores ` y le asigna ` { `. |
| 259 | ` indigo: "bg-indigo-50 text-indigo-600", ` | Especifica el valor o tipo de ` indigo ` mediante ` "bg-indigo-50 text-indigo-600" `. |
| 260 | ` sky: "bg-sky-50 text-sky-600", ` | Especifica el valor o tipo de ` sky ` mediante ` "bg-sky-50 text-sky-600" `. |
| 261 | ` violet: "bg-violet-50 text-violet-600", ` | Especifica el valor o tipo de ` violet ` mediante ` "bg-violet-50 text-violet-600" `. |
| 262 | ` slate: "bg-slate-100 text-slate-600", ` | Especifica el valor o tipo de ` slate ` mediante ` "bg-slate-100 text-slate-600" `. |
| 263 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 266 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 267 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 268 | ` <span className="text-sm font-medium text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 269 | ` {titulo} ` | Aporta texto o contenido al elemento abierto. |
| 270 | ` </span> ` | Cierra el elemento ` span `. |
| 272 | ` <span ` | Completa la declaración o expresión en ` Indicador ` con el fragmento indicado. |
| 273 | `` className={`rounded-xl p-2.5 ${colores[tono]}`} `` | Aplica clases de estilo mediante `` {`rounded-xl p-2.5 ${colores[tono]}`} ``. |
| 274 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` <Icono size={19} /> ` | Renderiza el componente ` Icono `. |
| 276 | ` </span> ` | Cierra el elemento ` span `. |
| 277 | ` </div> ` | Cierra el elemento ` div `. |
| 279 | ` <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950"> ` | Añade un párrafo. |
| 280 | ` {valor} ` | Aporta texto o contenido al elemento abierto. |
| 281 | ` </p> ` | Cierra el elemento ` p `. |
| 283 | ` <p className="mt-2 text-xs leading-5 text-slate-400"> ` | Añade un párrafo. |
| 284 | ` {descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 285 | ` </p> ` | Cierra el elemento ` p `. |
| 286 | ` </div> ` | Cierra el elemento ` div `. |
| 287 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` // ========================================== ` | Comentario o separador visual del código. |
| 291 | ` // PÁGINA DEL REPORTE ` | Comentario que describe ` PÁGINA DEL REPORTE `. |
| 292 | ` // ========================================== ` | Comentario o separador visual del código. |
| 294 | ` export default function ReporteGastosMensualPage() { ` | Declara una función con el nombre ` ReporteGastosMensualPage `. |
| 295 | ` const [periodo, setPeriodo] = ` | Declara ` [periodo, setPeriodo] ` con el tipo o valor que sigue. |
| 296 | ` useState<Periodo>(obtenerPeriodoBolivia); ` | Completa la declaración o expresión en ` ReporteGastosMensualPage ` con el fragmento indicado. |
| 298 | ` const [reporte, setReporte] = ` | Declara ` [reporte, setReporte] ` con el tipo o valor que sigue. |
| 299 | ` useState<ResumenGastosMensual \| null>(null); ` | Completa la declaración o expresión en ` ReporteGastosMensualPage ` con el fragmento indicado. |
| 301 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 302 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 303 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 305 | ` // ======================================== ` | Comentario o separador visual del código. |
| 306 | ` // CONSULTAR GRAPHQL ` | Comentario que describe ` CONSULTAR GRAPHQL `. |
| 307 | ` // ======================================== ` | Comentario o separador visual del código. |
| 309 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 310 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 312 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 313 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 314 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 315 | ` setReporte(null); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 317 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 318 | ` const datos = ` | Declara ` datos ` con el tipo o valor que sigue. |
| 319 | ` await obtenerReporteGastosMensual( ` | Invoca ` obtenerReporteGastosMensual ` con los argumentos indicados. |
| 320 | ` periodo.anio, ` | Incluye ` periodo.anio ` en la lista de elementos, argumentos o campos actual. |
| 321 | ` periodo.mes, ` | Incluye ` periodo.mes ` en la lista de elementos, argumentos o campos actual. |
| 322 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 323 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 326 | ` setReporte(datos); ` | Invoca ` setReporte ` con los argumentos indicados. |
| 327 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 329 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 330 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 331 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 332 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 333 | ` : "No se pudo consultar el reporte." ` | Continúa la expresión con ` : "No se pudo consultar el reporte." `. |
| 334 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 335 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 337 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 338 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 339 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 340 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 343 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 345 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 346 | ` }, [periodo.anio, periodo.mes, recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 348 | ` // ======================================== ` | Comentario o separador visual del código. |
| 349 | ` // ORDENAR CATEGORÍAS POR IMPORTE ` | Comentario que describe ` ORDENAR CATEGORÍAS POR IMPORTE `. |
| 350 | ` // ======================================== ` | Comentario o separador visual del código. |
| 352 | ` const categorias = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` categorias `. |
| 353 | ` if (!reporte) return []; ` | Decide si ejecuta la rama según ` (!reporte) return []; `. |
| 355 | ` return [...reporte.categorias].sort( ` | Devuelve ` [...reporte.categorias].sort( ` al llamador. |
| 356 | ` (a, b) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 357 | ` Number(b.montoTotal) - ` | Invoca ` Number ` con los argumentos indicados. |
| 358 | ` Number(a.montoTotal) ` | Invoca ` Number ` con los argumentos indicados. |
| 359 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` }, [reporte]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 362 | ` const categoriaPrincipal = ` | Declara ` categoriaPrincipal ` con el tipo o valor que sigue. |
| 363 | ` categorias.length > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 364 | ` ? categorias[0] ` | Continúa la expresión con ` ? categorias[0] `. |
| 365 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 367 | ` const nombrePeriodo = ` | Declara ` nombrePeriodo ` con el tipo o valor que sigue. |
| 368 | `` `${MESES[periodo.mes - 1]} ` + `` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 369 | `` `${periodo.anio}`; `` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 371 | ` const porcentajeAsignado = reporte ` | Declara ` porcentajeAsignado ` y le asigna ` reporte `. |
| 372 | ` ? porcentaje( ` | Invoca ` porcentaje ` con los argumentos indicados. |
| 373 | ` reporte.montoAsignado, ` | Incluye ` reporte.montoAsignado ` en la lista de elementos, argumentos o campos actual. |
| 374 | ` reporte.montoTotal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 375 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` : 0; ` | Continúa la expresión con ` : 0; `. |
| 378 | ` const distribucionInvalida = ` | Declara ` distribucionInvalida ` con el tipo o valor que sigue. |
| 379 | ` reporte !== null && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 380 | ` Number(reporte.montoSinAsignar) < 0; ` | Invoca ` Number ` con los argumentos indicados. |
| 382 | ` // ======================================== ` | Comentario o separador visual del código. |
| 383 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 384 | ` // ======================================== ` | Comentario o separador visual del código. |
| 386 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 387 | ` <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900"> ` | Agrupa elementos en un contenedor. |
| 389 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 391 | ` <header className="flex flex-wrap items-start justify-between gap-5"> ` | Identifica el encabezado de la página o sección. |
| 392 | ` <div> ` | Agrupa elementos en un contenedor. |
| 393 | ` <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 394 | ` <span>Finanzas</span> ` | Agrupa contenido dentro de una línea. |
| 395 | ` <span className="text-slate-300">/</span> ` | Agrupa contenido dentro de una línea. |
| 396 | ` <span className="text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 397 | ` Reportes ` | Aporta texto o contenido al elemento abierto. |
| 398 | ` </span> ` | Cierra el elemento ` span `. |
| 399 | ` </div> ` | Cierra el elemento ` div `. |
| 401 | ` <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]"> ` | Muestra el encabezado principal. |
| 402 | ` Reporte mensual de gastos ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 405 | ` <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500"> ` | Añade un párrafo. |
| 406 | ` Analiza los gastos operativos de tu finca, ` | Aporta texto o contenido al elemento abierto. |
| 407 | ` identifica las categorías con mayor costo ` | Aporta texto o contenido al elemento abierto. |
| 408 | ` y revisa las asignaciones a animales y lotes. ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` </p> ` | Cierra el elemento ` p `. |
| 410 | ` </div> ` | Cierra el elemento ` div `. |
| 412 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 413 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` to="/finanzas/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/gastos" `. |
| 415 | ` className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transitio… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm… `. |
| 416 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` <Wallet size={17} /> ` | Renderiza el componente ` Wallet `. |
| 418 | ` Registrar gasto ` | Aporta texto o contenido al elemento abierto. |
| 419 | ` </Link> ` | Cierra el elemento ` Link `. |
| 421 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 422 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 423 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 424 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 426 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 427 | ` className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disab… ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo… `. |
| 428 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` <RefreshCw ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 430 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 431 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 432 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 433 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 435 | ` Actualizar ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 436 | ` </button> ` | Cierra el elemento ` button `. |
| 437 | ` </div> ` | Cierra el elemento ` div `. |
| 438 | ` </header> ` | Cierra el elemento ` header `. |
| 440 | ` {/* SELECTOR DE MES */} ` | Comentario que describe ` SELECTOR DE MES `. |
| 442 | ` <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"> ` | Abre el elemento ` section `. |
| 443 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 444 | ` <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"> ` | Agrupa elementos en un contenedor. |
| 445 | ` <CalendarDays size={21} /> ` | Renderiza el componente ` CalendarDays `. |
| 446 | ` </div> ` | Cierra el elemento ` div `. |
| 448 | ` <div> ` | Agrupa elementos en un contenedor. |
| 449 | ` <h2 className="text-sm font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 450 | ` Período del reporte ` | Aporta texto o contenido al elemento abierto. |
| 451 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 453 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 454 | ` {nombrePeriodo} ` | Aporta texto o contenido al elemento abierto. |
| 455 | ` </p> ` | Cierra el elemento ` p `. |
| 456 | ` </div> ` | Cierra el elemento ` div `. |
| 457 | ` </div> ` | Cierra el elemento ` div `. |
| 459 | ` <div className="flex flex-wrap items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 460 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 461 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 462 | ` aria-label="Mes anterior" ` | Proporciona un nombre accesible mediante ` "Mes anterior" `. |
| 463 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 464 | ` setPeriodo((actual) => ` | Invoca ` setPeriodo ` con los argumentos indicados. |
| 465 | ` desplazarMes(actual, -1) ` | Invoca ` desplazarMes ` con los argumentos indicados. |
| 466 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 469 | ` periodo.anio === 1 && ` | Aporta texto o contenido al elemento abierto. |
| 470 | ` periodo.mes === 1 ` | Aporta texto o contenido al elemento abierto. |
| 471 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40" `. |
| 473 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 474 | ` <ChevronLeft size={19} /> ` | Renderiza el componente ` ChevronLeft `. |
| 475 | ` </button> ` | Cierra el elemento ` button `. |
| 477 | ` <input ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 478 | ` type="month" ` | Asigna o pasa ` "month" ` al nombre ` type `. |
| 479 | ` aria-label="Seleccionar mes y año" ` | Proporciona un nombre accesible mediante ` "Seleccionar mes y año" `. |
| 480 | ` min="0001-01" ` | Asigna o pasa ` "0001-01" ` al nombre ` min `. |
| 481 | ` max="9999-12" ` | Asigna o pasa ` "9999-12" ` al nombre ` max `. |
| 482 | ` value={valorMes(periodo)} ` | Establece el valor mostrado o seleccionado mediante ` {valorMes(periodo)} `. |
| 483 | ` onChange={(evento) => { ` | Define la acción al cambiar el valor mediante ` {(evento) => { `. |
| 484 | ` const texto = evento.target.value; ` | Declara ` texto ` y le asigna ` evento.target.value `. |
| 486 | ` if (!/^\d{4}-\d{2}$/.test(texto)) { ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d{2}$/.test(texto)) `. |
| 487 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 488 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 490 | ` const [anio, mes] = texto ` | Declara ` [anio, mes] ` y le asigna ` texto `. |
| 491 | ` .split("-") ` | Divide el texto según el separador indicado. |
| 492 | ` .map(Number); ` | Transforma cada elemento mediante la función indicada. |
| 494 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 495 | ` anio >= 1 && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 496 | ` anio <= 9999 && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 497 | ` mes >= 1 && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 498 | ` mes <= 12 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 499 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 500 | ` setPeriodo({ anio, mes }); ` | Invoca ` setPeriodo ` con los argumentos indicados. |
| 501 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 503 | ` className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus… ` | Aplica clases de estilo mediante ` "min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-indigo… `. |
| 504 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 506 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 507 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 508 | ` aria-label="Mes siguiente" ` | Proporciona un nombre accesible mediante ` "Mes siguiente" `. |
| 509 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 510 | ` setPeriodo((actual) => ` | Invoca ` setPeriodo ` con los argumentos indicados. |
| 511 | ` desplazarMes(actual, 1) ` | Invoca ` desplazarMes ` con los argumentos indicados. |
| 512 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 514 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 515 | ` periodo.anio === 9999 && ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 516 | ` periodo.mes === 12 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 517 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 518 | ` className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40" `. |
| 519 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 520 | ` <ChevronRight size={19} /> ` | Renderiza el componente ` ChevronRight `. |
| 521 | ` </button> ` | Cierra el elemento ` button `. |
| 522 | ` </div> ` | Cierra el elemento ` div `. |
| 523 | ` </section> ` | Cierra el elemento ` section `. |
| 525 | ` {/* ERROR */} ` | Comentario que describe ` ERROR `. |
| 527 | ` {error && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 528 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 529 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 530 | ` className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700" `. |
| 531 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` <AlertCircle ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 533 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 534 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 535 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` <div> ` | Agrupa elementos en un contenedor. |
| 538 | ` <p className="font-bold"> ` | Añade un párrafo. |
| 539 | ` No se pudo cargar el reporte ` | Aporta texto o contenido al elemento abierto. |
| 540 | ` </p> ` | Cierra el elemento ` p `. |
| 542 | ` <p className="mt-1">{error}</p> ` | Añade un párrafo. |
| 543 | ` </div> ` | Cierra el elemento ` div `. |
| 544 | ` </div> ` | Cierra el elemento ` div `. |
| 545 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 547 | ` {/* CARGANDO */} ` | Comentario que describe ` CARGANDO `. |
| 549 | ` {cargando ? ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 550 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 551 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 552 | ` className="flex min-h-60 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "flex min-h-60 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500" `. |
| 553 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` <LoaderCircle ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 555 | ` size={24} ` | Asigna o pasa ` {24} ` al nombre ` size `. |
| 556 | ` className="animate-spin text-indigo-600" ` | Aplica clases de estilo mediante ` "animate-spin text-indigo-600" `. |
| 557 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 558 | ` Consultando gastos de {nombrePeriodo}... ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 559 | ` </div> ` | Cierra el elemento ` div `. |
| 560 | ` ) : reporte ? ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 561 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 562 | ` {/* INDICADORES */} ` | Comentario que describe ` INDICADORES `. |
| 564 | ` <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"> ` | Abre el elemento ` section `. |
| 565 | ` <Indicador ` | Aporta texto o contenido al elemento abierto. |
| 566 | ` titulo="Total de gastos" ` | Configura el atributo ` titulo ` mediante ` "Total de gastos" `. |
| 567 | ` valor={dinero(reporte.montoTotal)} ` | Configura el atributo ` valor ` mediante ` {dinero(reporte.montoTotal)} `. |
| 568 | ` descripcion="Gastos operativos del período" ` | Configura el atributo ` descripcion ` mediante ` "Gastos operativos del período" `. |
| 569 | ` icono={Wallet} ` | Configura el atributo ` icono ` mediante ` {Wallet} `. |
| 570 | ` tono="indigo" ` | Configura el atributo ` tono ` mediante ` "indigo" `. |
| 571 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 573 | ` <Indicador ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 574 | ` titulo="Costos asignados" ` | Asigna o pasa ` "Costos asignados" ` al nombre ` titulo `. |
| 575 | ` valor={dinero(reporte.montoAsignado)} ` | Asigna o pasa ` {dinero(reporte.montoAsignado)} ` al nombre ` valor `. |
| 576 | ` descripcion="Atribuidos a animales o lotes" ` | Asigna o pasa ` "Atribuidos a animales o lotes" ` al nombre ` descripcion `. |
| 577 | ` icono={Layers} ` | Asigna o pasa ` {Layers} ` al nombre ` icono `. |
| 578 | ` tono="sky" ` | Asigna o pasa ` "sky" ` al nombre ` tono `. |
| 579 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 581 | ` <Indicador ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 582 | ` titulo="Sin asignar" ` | Asigna o pasa ` "Sin asignar" ` al nombre ` titulo `. |
| 583 | ` valor={dinero(reporte.montoSinAsignar)} ` | Asigna o pasa ` {dinero(reporte.montoSinAsignar)} ` al nombre ` valor `. |
| 584 | ` descripcion="Costo pendiente de distribuir" ` | Asigna o pasa ` "Costo pendiente de distribuir" ` al nombre ` descripcion `. |
| 585 | ` icono={BarChart3} ` | Asigna o pasa ` {BarChart3} ` al nombre ` icono `. |
| 586 | ` tono="violet" ` | Asigna o pasa ` "violet" ` al nombre ` tono `. |
| 587 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` <Indicador ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 590 | ` titulo="Gastos registrados" ` | Asigna o pasa ` "Gastos registrados" ` al nombre ` titulo `. |
| 591 | ` valor={String(reporte.cantidadGastos)} ` | Asigna o pasa ` {String(reporte.cantidadGastos)} ` al nombre ` valor `. |
| 592 | ` descripcion="Operaciones durante el mes" ` | Asigna o pasa ` "Operaciones durante el mes" ` al nombre ` descripcion `. |
| 593 | ` icono={FileText} ` | Asigna o pasa ` {FileText} ` al nombre ` icono `. |
| 594 | ` tono="slate" ` | Asigna o pasa ` "slate" ` al nombre ` tono `. |
| 595 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` </section> ` | Cierra el elemento ` section `. |
| 598 | ` {distribucionInvalida && ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 599 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 600 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 601 | ` className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" ` | Aplica clases de estilo mediante ` "rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700" `. |
| 602 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 603 | ` Las asignaciones superan el monto ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 604 | ` registrado. Revisa la integridad de ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 605 | ` las distribuciones de gastos. ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 606 | ` </div> ` | Cierra el elemento ` div `. |
| 607 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 609 | ` {/* ANÁLISIS PRINCIPAL */} ` | Comentario que describe ` ANÁLISIS PRINCIPAL `. |
| 611 | ` <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"> ` | Agrupa elementos en un contenedor. |
| 613 | ` {/* GASTOS POR CATEGORÍA */} ` | Comentario que describe ` GASTOS POR CATEGORÍA `. |
| 615 | ` <section className="rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 616 | ` <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5"> ` | Agrupa elementos en un contenedor. |
| 617 | ` <div> ` | Agrupa elementos en un contenedor. |
| 618 | ` <h2 className="text-lg font-bold text-slate-950"> ` | Muestra el encabezado de una sección. |
| 619 | ` Gastos por categoría ` | Aporta texto o contenido al elemento abierto. |
| 620 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 622 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 623 | ` Distribución del gasto total del mes ` | Aporta texto o contenido al elemento abierto. |
| 624 | ` </p> ` | Cierra el elemento ` p `. |
| 625 | ` </div> ` | Cierra el elemento ` div `. |
| 627 | ` <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"> ` | Agrupa contenido dentro de una línea. |
| 628 | ` {categorias.length} categorías ` | Aporta texto o contenido al elemento abierto. |
| 629 | ` </span> ` | Cierra el elemento ` span `. |
| 630 | ` </div> ` | Cierra el elemento ` div `. |
| 632 | ` {categorias.length === 0 ? ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 633 | ` <div className="px-6 py-16 text-center"> ` | Agrupa elementos en un contenedor. |
| 634 | ` <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"> ` | Agrupa contenido dentro de una línea. |
| 635 | ` <BarChart3 size={28} /> ` | Renderiza el componente ` BarChart3 `. |
| 636 | ` </span> ` | Cierra el elemento ` span `. |
| 638 | ` <h3 className="mt-4 font-bold text-slate-800"> ` | Abre el elemento ` h3 `. |
| 639 | ` No hay gastos en este período ` | Aporta texto o contenido al elemento abierto. |
| 640 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 642 | ` <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500"> ` | Añade un párrafo. |
| 643 | ` Selecciona otro mes o registra un ` | Aporta texto o contenido al elemento abierto. |
| 644 | ` nuevo gasto operativo para comenzar ` | Aporta texto o contenido al elemento abierto. |
| 645 | ` a visualizar los resultados. ` | Aporta texto o contenido al elemento abierto. |
| 646 | ` </p> ` | Cierra el elemento ` p `. |
| 648 | ` <Link ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 649 | ` to="/finanzas/gastos" ` | Indica la ruta de destino mediante ` "/finanzas/gastos" `. |
| 650 | ` className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600" ` | Aplica clases de estilo mediante ` "mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600" `. |
| 651 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` Ir a gastos ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 653 | ` <ArrowRight size={16} /> ` | Renderiza el componente ` ArrowRight `. |
| 654 | ` </Link> ` | Cierra el elemento ` Link `. |
| 655 | ` </div> ` | Cierra el elemento ` div `. |
| 656 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 657 | ` <div className="space-y-7 p-6"> ` | Agrupa elementos en un contenedor. |
| 658 | ` {categorias.map( ` | Transforma cada elemento mediante la función indicada. |
| 659 | ` (categoria, indice) => { ` | Aporta texto o contenido al elemento abierto. |
| 660 | ` const proporcion = ` | Declara ` proporcion ` con el tipo o valor que sigue. |
| 661 | ` porcentaje( ` | Invoca ` porcentaje ` con los argumentos indicados. |
| 662 | ` categoria.montoTotal, ` | Aporta texto o contenido al elemento abierto. |
| 663 | ` reporte.montoTotal ` | Aporta texto o contenido al elemento abierto. |
| 664 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 666 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 667 | ` <div key={categoria.categoriaId}> ` | Agrupa elementos en un contenedor. |
| 668 | ` <div className="mb-3 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 669 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 670 | ` <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600"> ` | Agrupa contenido dentro de una línea. |
| 671 | ` {String(indice + 1).padStart(2, "0")} ` | Invoca ` String ` con los argumentos indicados. |
| 672 | ` </span> ` | Cierra el elemento ` span `. |
| 674 | ` <div> ` | Agrupa elementos en un contenedor. |
| 675 | ` <p className="text-sm font-bold text-slate-900"> ` | Añade un párrafo. |
| 676 | ` {categoria.categoriaNombre} ` | Aporta texto o contenido al elemento abierto. |
| 677 | ` </p> ` | Cierra el elemento ` p `. |
| 679 | ` <p className="mt-1 text-xs text-slate-400"> ` | Añade un párrafo. |
| 680 | ` {categoria.cantidadGastos}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 681 | ` {categoria.cantidadGastos === 1 ` | Aporta texto o contenido al elemento abierto. |
| 682 | ` ? "registro" ` | Continúa la expresión con ` ? "registro" `. |
| 683 | ` : "registros"} ` | Continúa la expresión con ` : "registros"} `. |
| 684 | ` </p> ` | Cierra el elemento ` p `. |
| 685 | ` </div> ` | Cierra el elemento ` div `. |
| 686 | ` </div> ` | Cierra el elemento ` div `. |
| 688 | ` <div className="text-right"> ` | Agrupa elementos en un contenedor. |
| 689 | ` <p className="text-sm font-bold text-slate-900"> ` | Añade un párrafo. |
| 690 | ` {dinero(categoria.montoTotal)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 691 | ` </p> ` | Cierra el elemento ` p `. |
| 693 | ` <p className="mt-1 text-xs font-semibold text-slate-400"> ` | Añade un párrafo. |
| 694 | ` {proporcion.toFixed(1)}% ` | Invoca ` proporcion.toFixed ` con los argumentos indicados. |
| 695 | ` </p> ` | Cierra el elemento ` p `. |
| 696 | ` </div> ` | Cierra el elemento ` div `. |
| 697 | ` </div> ` | Cierra el elemento ` div `. |
| 699 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 700 | ` role="progressbar" ` | Asigna o pasa ` "progressbar" ` al nombre ` role `. |
| 701 | ` aria-label={ ` | Proporciona un nombre accesible mediante ` { `. |
| 702 | `` `Participación de ` + `` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 703 | ` categoria.categoriaNombre ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 704 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 705 | ` aria-valuemin={0} ` | Configura el atributo ` aria-valuemin ` mediante ` {0} `. |
| 706 | ` aria-valuemax={100} ` | Configura el atributo ` aria-valuemax ` mediante ` {100} `. |
| 707 | ` aria-valuenow={proporcion} ` | Configura el atributo ` aria-valuenow ` mediante ` {proporcion} `. |
| 708 | ` className="h-2.5 overflow-hidden rounded-full bg-slate-100" ` | Aplica clases de estilo mediante ` "h-2.5 overflow-hidden rounded-full bg-slate-100" `. |
| 709 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 710 | ` <div ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 711 | ` className="h-full rounded-full bg-indigo-500 transition-all duration-300" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-indigo-500 transition-all duration-300" `. |
| 712 | ` style={{ ` | Asigna o pasa ` {{ ` al nombre ` style `. |
| 713 | `` width: `${proporcion}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${proporcion}%` ``. |
| 714 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 715 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 716 | ` </div> ` | Cierra el elemento ` div `. |
| 717 | ` </div> ` | Cierra el elemento ` div `. |
| 718 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 719 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 720 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 721 | ` </div> ` | Cierra el elemento ` div `. |
| 722 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 723 | ` </section> ` | Cierra el elemento ` section `. |
| 725 | ` {/* PANEL LATERAL */} ` | Comentario que describe ` PANEL LATERAL `. |
| 727 | ` <aside className="space-y-5"> ` | Abre el elemento ` aside `. |
| 729 | ` {/* CATEGORÍA PRINCIPAL */} ` | Comentario que describe ` CATEGORÍA PRINCIPAL `. |
| 731 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 732 | ` <p className="text-xs font-bold uppercase tracking-wide text-slate-400"> ` | Añade un párrafo. |
| 733 | ` Mayor gasto del mes ` | Aporta texto o contenido al elemento abierto. |
| 734 | ` </p> ` | Cierra el elemento ` p `. |
| 736 | ` {categoriaPrincipal ? ( ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 737 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 738 | ` <h3 className="mt-3 break-words text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 739 | ` {categoriaPrincipal.categoriaNombre} ` | Aporta texto o contenido al elemento abierto. |
| 740 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 742 | ` <p className="mt-3 break-words text-2xl font-bold text-indigo-600"> ` | Añade un párrafo. |
| 743 | ` {dinero( ` | Invoca ` dinero ` con los argumentos indicados. |
| 744 | ` categoriaPrincipal.montoTotal ` | Aporta texto o contenido al elemento abierto. |
| 745 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 746 | ` </p> ` | Cierra el elemento ` p `. |
| 748 | ` <p className="mt-2 text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 749 | ` Representa el{" "} ` | Aporta texto o contenido al elemento abierto. |
| 750 | ` {porcentaje( ` | Invoca ` porcentaje ` con los argumentos indicados. |
| 751 | ` categoriaPrincipal.montoTotal, ` | Aporta texto o contenido al elemento abierto. |
| 752 | ` reporte.montoTotal ` | Aporta texto o contenido al elemento abierto. |
| 753 | ` ).toFixed(1)} ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 754 | ` % de los gastos de este período. ` | Aporta texto o contenido al elemento abierto. |
| 755 | ` </p> ` | Cierra el elemento ` p `. |
| 756 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 757 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 758 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 759 | ` Sin información para este mes. ` | Aporta texto o contenido al elemento abierto. |
| 760 | ` </p> ` | Cierra el elemento ` p `. |
| 761 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` </div> ` | Cierra el elemento ` div `. |
| 764 | ` {/* DISTRIBUCIÓN */} ` | Comentario que describe ` DISTRIBUCIÓN `. |
| 766 | ` <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 767 | ` <p className="text-xs font-bold uppercase tracking-wide text-slate-400"> ` | Añade un párrafo. |
| 768 | ` Distribución de costos ` | Aporta texto o contenido al elemento abierto. |
| 769 | ` </p> ` | Cierra el elemento ` p `. |
| 771 | ` <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900"> ` | Añade un párrafo. |
| 772 | ` {porcentajeAsignado.toFixed(1)}% ` | Invoca ` porcentajeAsignado.toFixed ` con los argumentos indicados. |
| 773 | ` </p> ` | Cierra el elemento ` p `. |
| 775 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 776 | ` Del gasto total ya tiene un destino asignado. ` | Aporta texto o contenido al elemento abierto. |
| 777 | ` </p> ` | Cierra el elemento ` p `. |
| 779 | ` <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100"> ` | Agrupa elementos en un contenedor. |
| 780 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 781 | ` className="h-full rounded-full bg-sky-500" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-sky-500" `. |
| 782 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 783 | `` width: `${porcentajeAsignado}%`, `` | Especifica el valor o tipo de ` width ` mediante `` `${porcentajeAsignado}%` ``. |
| 784 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 785 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 786 | ` </div> ` | Cierra el elemento ` div `. |
| 788 | ` <div className="mt-4 flex items-center justify-between gap-3 text-xs"> ` | Agrupa elementos en un contenedor. |
| 789 | ` <span className="text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 790 | ` Costo asignado ` | Aporta texto o contenido al elemento abierto. |
| 791 | ` </span> ` | Cierra el elemento ` span `. |
| 793 | ` <strong className="text-slate-800"> ` | Abre el elemento ` strong `. |
| 794 | ` {dinero(reporte.montoAsignado)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 795 | ` </strong> ` | Cierra el elemento ` strong `. |
| 796 | ` </div> ` | Cierra el elemento ` div `. |
| 797 | ` </div> ` | Cierra el elemento ` div `. |
| 799 | ` {/* EXPORTACIÓN */} ` | Comentario que describe ` EXPORTACIÓN `. |
| 801 | ` <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5"> ` | Agrupa elementos en un contenedor. |
| 802 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 803 | ` <Download ` | Aporta texto o contenido al elemento abierto. |
| 804 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 805 | ` className="text-indigo-600" ` | Aplica clases de estilo mediante ` "text-indigo-600" `. |
| 806 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 808 | ` <h3 className="text-sm font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 809 | ` Exportar información ` | Aporta texto o contenido al elemento abierto. |
| 810 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 811 | ` </div> ` | Cierra el elemento ` div `. |
| 813 | ` <p className="mt-3 text-xs leading-6 text-slate-600"> ` | Añade un párrafo. |
| 814 | ` Descarga las categorías, importes ` | Aporta texto o contenido al elemento abierto. |
| 815 | ` y totales del mes en un archivo CSV ` | Aporta texto o contenido al elemento abierto. |
| 816 | ` compatible con Excel. ` | Aporta texto o contenido al elemento abierto. |
| 817 | ` </p> ` | Cierra el elemento ` p `. |
| 819 | ` <button ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 820 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 821 | ` onClick={() => exportarCSV(reporte)} ` | Define la acción al pulsar mediante ` {() => exportarCSV(reporte)} `. |
| 822 | ` className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-i… ` | Aplica clases de estilo mediante ` "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition … `. |
| 823 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 824 | ` <Download size={17} /> ` | Renderiza el componente ` Download `. |
| 825 | ` Exportar CSV ` | Aporta texto o contenido al elemento abierto. |
| 826 | ` </button> ` | Cierra el elemento ` button `. |
| 827 | ` </div> ` | Cierra el elemento ` div `. |
| 828 | ` </aside> ` | Cierra el elemento ` aside `. |
| 829 | ` </div> ` | Cierra el elemento ` div `. |
| 831 | ` {/* ACLARACIÓN */} ` | Comentario que describe ` ACLARACIÓN `. |
| 833 | ` <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs leading-6 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 834 | ` Este reporte corresponde únicamente a gastos ` | Aporta texto o contenido al elemento abierto. |
| 835 | ` operativos. No representa la ganancia de la ` | Aporta texto o contenido al elemento abierto. |
| 836 | ` finca, los pagos realizados ni el flujo de caja. ` | Aporta texto o contenido al elemento abierto. |
| 837 | ` Las compras de ganado, las ventas y los costos ` | Aporta texto o contenido al elemento abierto. |
| 838 | ` registrados exclusivamente en Logística se ` | Aporta texto o contenido al elemento abierto. |
| 839 | ` analizarán en el balance general. ` | Aporta texto o contenido al elemento abierto. |
| 840 | ` </div> ` | Cierra el elemento ` div `. |
| 841 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 842 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 843 | ` <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 844 | ` No hay información disponible. ` | Aporta texto o contenido al elemento abierto. |
| 845 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 846 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 847 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 848 | ` setRecarga((actual) => actual + 1) ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 849 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 850 | ` className="ml-2 font-bold text-indigo-600" ` | Aplica clases de estilo mediante ` "ml-2 font-bold text-indigo-600" `. |
| 851 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 852 | ` Reintentar ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 853 | ` </button> ` | Cierra el elemento ` button `. |
| 854 | ` </div> ` | Cierra el elemento ` div `. |
| 855 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 856 | ` </div> ` | Cierra el elemento ` div `. |
| 857 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 858 | ` } ` | Abre o cierra los delimitadores de la estructura. |
