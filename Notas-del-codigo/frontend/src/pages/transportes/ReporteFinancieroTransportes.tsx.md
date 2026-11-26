# frontend/src/pages/transportes/ReporteFinancieroTransportes.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/ReporteFinancieroTransportes.tsx)

495 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` Download, ` | Incluye ` Download ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Receipt, ` | Incluye ` Receipt ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` BarChart3, ` | Incluye ` BarChart3 ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 12 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 13 | ` listarCostosTransporte, ` | Incluye ` listarCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 15 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` Transporte ` con el fragmento indicado. |
| 17 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 18 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` interface FilaFinanciera { ` | Declara una interfaz con el nombre ` FilaFinanciera `. |
| 22 | ` transporte: Transporte; ` | Especifica el valor o tipo de ` transporte ` mediante ` Transporte `. |
| 23 | ` cantidadGastos: number; ` | Especifica el valor o tipo de ` cantidadGastos ` mediante ` number `. |
| 24 | ` totalCentavos: number; ` | Especifica el valor o tipo de ` totalCentavos ` mediante ` number `. |
| 25 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 27 | ` function formatoBs(centavos: number): string { ` | Declara una función con el nombre ` formatoBs `. |
| 28 | `` return `Bs ${(centavos / 100).toLocaleString("es-BO", { `` | Devuelve `` `Bs ${(centavos / 100).toLocaleString("es-BO", { `` al llamador. |
| 29 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 30 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 31 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 32 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` function fechaBolivia(fecha: string): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 35 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 37 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 38 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 39 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 42 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 43 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 46 | ` function celdaCSV(valor: unknown): string { ` | Declara una función con el nombre ` celdaCSV `. |
| 47 | ` let texto = String(valor ?? ""); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 49 | ` // Protección contra fórmulas en hojas de cálculo. ` | Comentario que describe ` Protección contra fórmulas en hojas de cálculo. `. |
| 50 | ` if (/^\s*[=+\-@\t\r]/.test(texto)) { ` | Decide si ejecuta la rama según ` (/^\s*[=+\-@\t\r]/.test(texto)) `. |
| 51 | ` texto = "'" + texto; ` | Asigna o pasa ` "'" + texto; ` al nombre ` texto `. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 54 | `` return `"${texto.replace(/"/g, '""')}"`; `` | Devuelve `` `"${texto.replace(/"/g, '""')}"` `` al llamador. |
| 55 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` export default function ReporteFinancieroTransportes({ ` | Declara una función con el nombre ` ReporteFinancieroTransportes `. |
| 58 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 59 | ` }: Props) { ` | Completa la declaración o expresión en ` ReporteFinancieroTransportes ` con el fragmento indicado. |
| 60 | ` // ========================================== ` | Comentario o separador visual del código. |
| 61 | ` // ESTADOS ` | Comentario que describe ` ESTADOS `. |
| 62 | ` // ========================================== ` | Comentario o separador visual del código. |
| 64 | ` const [filas, setFilas] = useState<FilaFinanciera[]>([]); ` | Declara ` [filas, setFilas] ` y le asigna ` useState<FilaFinanciera[]>([]) `. |
| 65 | ` const [iniciado, setIniciado] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [iniciado, setIniciado] `. |
| 66 | ` const [cargando, setCargando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 67 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 68 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 69 | ` const [consultados, setConsultados] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [consultados, setConsultados] `. |
| 71 | ` // ========================================== ` | Comentario o separador visual del código. |
| 72 | ` // ACTUALIZAR CUANDO CAMBIAN LOS GASTOS ` | Comentario que describe ` ACTUALIZAR CUANDO CAMBIAN LOS GASTOS `. |
| 73 | ` // ========================================== ` | Comentario o separador visual del código. |
| 75 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 76 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 77 | ` // No consultar si el usuario todavía no abrió ` | Comentario que describe ` No consultar si el usuario todavía no abrió `. |
| 78 | ` // el reporte financiero. ` | Comentario que describe ` el reporte financiero. `. |
| 79 | ` if (!iniciado) return; ` | Decide si ejecuta la rama según ` (!iniciado) return; `. |
| 81 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 82 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 84 | ` window.addEventListener( ` | Asocia la función indicada a un evento. |
| 85 | ` "bovimec:resumen-transporte-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` resumen-transporte-actualizado" `. |
| 86 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 87 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 90 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 91 | ` "bovimec:resumen-transporte-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` resumen-transporte-actualizado" `. |
| 92 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 93 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` }, [iniciado]); ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 97 | ` // ========================================== ` | Comentario o separador visual del código. |
| 98 | ` // CONSULTAR GASTOS BAJO DEMANDA ` | Comentario que describe ` CONSULTAR GASTOS BAJO DEMANDA `. |
| 99 | ` // ========================================== ` | Comentario o separador visual del código. |
| 101 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 102 | ` if (!iniciado) return; ` | Decide si ejecuta la rama según ` (!iniciado) return; `. |
| 104 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 106 | ` async function cargarReporte() { ` | Declara una función con el nombre ` cargarReporte `. |
| 107 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 108 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 109 | ` setConsultados(0); ` | Invoca ` setConsultados ` con los argumentos indicados. |
| 111 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 112 | ` const resultado: FilaFinanciera[] = []; ` | Declara ` resultado ` y le asigna ` [] `. |
| 114 | ` // Procesar como máximo cinco viajes ` | Comentario que describe ` Procesar como máximo cinco viajes `. |
| 115 | ` // simultáneamente. ` | Comentario que describe ` simultáneamente. `. |
| 116 | ` const tamanoGrupo = 5; ` | Declara ` tamanoGrupo ` y le asigna ` 5 `. |
| 118 | ` for ( ` | Recorre los elementos según ` ( `. |
| 119 | ` let inicio = 0; ` | Declara ` inicio ` y le asigna ` 0 `. |
| 120 | ` inicio < transportes.length; ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 121 | ` inicio += tamanoGrupo ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 122 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` const grupo = transportes.slice( ` | Invoca ` transportes.slice ` con los argumentos indicados y guarda el resultado en ` grupo `. |
| 124 | ` inicio, ` | Incluye ` inicio ` en la lista de elementos, argumentos o campos actual. |
| 125 | ` inicio + tamanoGrupo ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 126 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` const datosGrupo = await Promise.all( ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` datosGrupo `. |
| 129 | ` grupo.map(async (transporte) => { ` | Transforma cada elemento mediante la función indicada. |
| 130 | ` const gastos = await listarCostosTransporte( ` | Invoca ` listarCostosTransporte ` con los argumentos indicados y guarda el resultado en ` gastos `. |
| 131 | ` String(transporte.id) ` | Invoca ` String ` con los argumentos indicados. |
| 132 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` const totalCentavos = gastos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalCentavos `. |
| 135 | ` (suma, gasto) => { ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 136 | ` const monto = Number(gasto.monto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` monto `. |
| 138 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 139 | ` !Number.isFinite(monto) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 140 | ` monto < 0 ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 141 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 143 | `` `Monto inválido en transporte #${transporte.id}` `` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 144 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` return suma + Math.round(monto * 100); ` | Devuelve ` suma + Math.round(monto * 100) ` al llamador. |
| 148 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` 0 ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 150 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` return { ` | Devuelve ` { ` al llamador. |
| 153 | ` transporte, ` | Incluye ` transporte ` en la lista de elementos, argumentos o campos actual. |
| 154 | ` cantidadGastos: gastos.length, ` | Especifica el valor o tipo de ` cantidadGastos ` mediante ` gastos.length `. |
| 155 | ` totalCentavos, ` | Incluye ` totalCentavos ` en la lista de elementos, argumentos o campos actual. |
| 156 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 162 | ` resultado.push(...datosGrupo); ` | Invoca ` resultado.push ` con los argumentos indicados. |
| 164 | ` setConsultados(resultado.length); ` | Invoca ` setConsultados ` con los argumentos indicados. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 169 | ` resultado.sort((a, b) => { ` | Ordena la colección de acuerdo con el criterio indicado. |
| 170 | ` const fechaA = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaA `. |
| 171 | ` a.transporte.fecha ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 172 | ` ).getTime(); ` | Invoca ` .getTime ` con los argumentos indicados. |
| 174 | ` const fechaB = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaB `. |
| 175 | ` b.transporte.fecha ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 176 | ` ).getTime(); ` | Invoca ` .getTime ` con los argumentos indicados. |
| 178 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 179 | ` (Number.isFinite(fechaB) ? fechaB : 0) - ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 180 | ` (Number.isFinite(fechaA) ? fechaA : 0) ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 181 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` setFilas(resultado); ` | Invoca ` setFilas ` con los argumentos indicados. |
| 185 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 186 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 188 | ` // Evitar presentar un total parcial ` | Comentario que describe ` Evitar presentar un total parcial `. |
| 189 | ` // como si fuera un reporte completo. ` | Comentario que describe ` como si fuera un reporte completo. `. |
| 190 | ` setFilas([]); ` | Invoca ` setFilas ` con los argumentos indicados. |
| 192 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 193 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 194 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 195 | ` : "No se pudieron consultar los gastos." ` | Continúa la expresión con ` : "No se pudieron consultar los gastos." `. |
| 196 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 198 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 199 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 200 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` void cargarReporte(); ` | Invoca ` cargarReporte ` con los argumentos indicados. |
| 206 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 207 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 208 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 209 | ` }, [iniciado, recarga, transportes]); ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 211 | ` // ========================================== ` | Comentario o separador visual del código. |
| 212 | ` // RESUMEN FINANCIERO ` | Comentario que describe ` RESUMEN FINANCIERO `. |
| 213 | ` // ========================================== ` | Comentario o separador visual del código. |
| 215 | ` const resumen = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 216 | ` const totalCentavos = filas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalCentavos `. |
| 217 | ` (suma, fila) => suma + fila.totalCentavos, ` | Incluye ` (suma, fila) => suma + fila.totalCentavos ` en la lista de elementos, argumentos o campos actual. |
| 218 | ` 0 ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 219 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` const gastosRegistrados = filas.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` gastosRegistrados `. |
| 222 | ` (suma, fila) => suma + fila.cantidadGastos, ` | Incluye ` (suma, fila) => suma + fila.cantidadGastos ` en la lista de elementos, argumentos o campos actual. |
| 223 | ` 0 ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` const viajesConGastos = filas.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` viajesConGastos `. |
| 227 | ` (fila) => fila.cantidadGastos > 0 ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 228 | ` ).length; ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 230 | ` return { ` | Devuelve ` { ` al llamador. |
| 231 | ` totalCentavos, ` | Incluye ` totalCentavos ` en la lista de elementos, argumentos o campos actual. |
| 232 | ` gastosRegistrados, ` | Incluye ` gastosRegistrados ` en la lista de elementos, argumentos o campos actual. |
| 233 | ` viajesConGastos, ` | Incluye ` viajesConGastos ` en la lista de elementos, argumentos o campos actual. |
| 234 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 235 | ` }, [filas]); ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 237 | ` const reporteDisponible = ` | Declara ` reporteDisponible ` con el tipo o valor que sigue. |
| 238 | ` iniciado && !cargando && !error; ` | Completa la declaración o expresión en ` cargarReporte ` con el fragmento indicado. |
| 240 | ` // ========================================== ` | Comentario o separador visual del código. |
| 241 | ` // EXPORTACIÓN CSV ` | Comentario que describe ` EXPORTACIÓN CSV `. |
| 242 | ` // ========================================== ` | Comentario o separador visual del código. |
| 244 | ` function exportarReporte() { ` | Declara una función con el nombre ` exportarReporte `. |
| 245 | ` if (!reporteDisponible \|\| filas.length === 0) { ` | Decide si ejecuta la rama según ` (!reporteDisponible \|\| filas.length === 0) `. |
| 246 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 250 | ` "ID transporte", ` | Incluye ` "ID transporte" ` en la lista de elementos, argumentos o campos actual. |
| 251 | ` "Origen", ` | Incluye ` "Origen" ` en la lista de elementos, argumentos o campos actual. |
| 252 | ` "Destino", ` | Incluye ` "Destino" ` en la lista de elementos, argumentos o campos actual. |
| 253 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 254 | ` "Conductor", ` | Incluye ` "Conductor" ` en la lista de elementos, argumentos o campos actual. |
| 255 | ` "Transportista", ` | Incluye ` "Transportista" ` en la lista de elementos, argumentos o campos actual. |
| 256 | ` "Estado", ` | Incluye ` "Estado" ` en la lista de elementos, argumentos o campos actual. |
| 257 | ` "Cantidad de gastos", ` | Incluye ` "Cantidad de gastos" ` en la lista de elementos, argumentos o campos actual. |
| 258 | ` "Costo total (Bs)", ` | Incluye ` "Costo total (Bs)" ` en la lista de elementos, argumentos o campos actual. |
| 259 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` const registros = filas.map((fila) => [ ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` registros `. |
| 262 | ` fila.transporte.id, ` | Incluye ` fila.transporte.id ` en la lista de elementos, argumentos o campos actual. |
| 263 | ` fila.transporte.ruta.origen, ` | Incluye ` fila.transporte.ruta.origen ` en la lista de elementos, argumentos o campos actual. |
| 264 | ` fila.transporte.ruta.destino, ` | Incluye ` fila.transporte.ruta.destino ` en la lista de elementos, argumentos o campos actual. |
| 265 | ` fechaBolivia(fila.transporte.fecha), ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 266 | ` fila.transporte.conductor, ` | Incluye ` fila.transporte.conductor ` en la lista de elementos, argumentos o campos actual. |
| 267 | ` fila.transporte.transportista, ` | Incluye ` fila.transporte.transportista ` en la lista de elementos, argumentos o campos actual. |
| 268 | ` fila.transporte.estado, ` | Incluye ` fila.transporte.estado ` en la lista de elementos, argumentos o campos actual. |
| 269 | ` fila.cantidadGastos, ` | Incluye ` fila.cantidadGastos ` en la lista de elementos, argumentos o campos actual. |
| 270 | ` (fila.totalCentavos / 100) ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 271 | ` .toFixed(2) ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 272 | ` .replace(".", ","), ` | Invoca ` .replace ` con los argumentos indicados. |
| 273 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` const total = [ ` | Declara ` total ` y le asigna ` [ `. |
| 276 | ` "TOTAL GENERAL", ` | Incluye ` "TOTAL GENERAL" ` en la lista de elementos, argumentos o campos actual. |
| 277 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 278 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 279 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 280 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 281 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 282 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 283 | ` resumen.gastosRegistrados, ` | Incluye ` resumen.gastosRegistrados ` en la lista de elementos, argumentos o campos actual. |
| 284 | ` (resumen.totalCentavos / 100) ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 285 | ` .toFixed(2) ` | Invoca ` .toFixed ` con los argumentos indicados. |
| 286 | ` .replace(".", ","), ` | Invoca ` .replace ` con los argumentos indicados. |
| 287 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` const contenido = [ ` | Declara ` contenido ` y le asigna ` [ `. |
| 290 | ` "sep=;", ` | Incluye ` "sep=;" ` en la lista de elementos, argumentos o campos actual. |
| 291 | ` encabezados.map(celdaCSV).join(";"), ` | Transforma cada elemento mediante la función indicada. |
| 292 | ` ...registros.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 293 | ` fila.map(celdaCSV).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 294 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 295 | ` total.map(celdaCSV).join(";"), ` | Transforma cada elemento mediante la función indicada. |
| 296 | ` ].join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 298 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 299 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 300 | ` { type: "text/csv;charset=utf-8;" } ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 301 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 303 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 305 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 306 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 308 | ` const fechaArchivo = new Date().toLocaleDateString( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaArchivo `. |
| 309 | ` "sv-SE", ` | Incluye ` "sv-SE" ` en la lista de elementos, argumentos o campos actual. |
| 310 | ` { timeZone: "America/La_Paz" } ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 311 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 314 | `` `BoviMec_Reporte_Financiero_${fechaArchivo}.csv`; `` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 316 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 317 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 318 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 320 | ` window.setTimeout(() => { ` | Invoca ` window.setTimeout ` con los argumentos indicados. |
| 321 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 322 | ` }, 1000); ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 323 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` // ========================================== ` | Comentario o separador visual del código. |
| 326 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 327 | ` // ========================================== ` | Comentario o separador visual del código. |
| 329 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 330 | ` <section className="overflow-hidden rounded-2xl border bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 332 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 334 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 335 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 336 | ` <Wallet ` | Aporta texto o contenido al elemento abierto. |
| 337 | ` size={25} ` | Configura el atributo ` size ` mediante ` {25} `. |
| 338 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 339 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` <div> ` | Agrupa elementos en un contenedor. |
| 342 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 343 | ` Reporte financiero de transportes ` | Aporta texto o contenido al elemento abierto. |
| 344 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 346 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 347 | ` Gastos y costos registrados por viaje ` | Aporta texto o contenido al elemento abierto. |
| 348 | ` </p> ` | Cierra el elemento ` p `. |
| 349 | ` </div> ` | Cierra el elemento ` div `. |
| 350 | ` </div> ` | Cierra el elemento ` div `. |
| 352 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 354 | ` {/* CONSULTAR O ACTUALIZAR */} ` | Comentario que describe ` CONSULTAR O ACTUALIZAR `. |
| 356 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 357 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 358 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 359 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 360 | ` if (!iniciado) { ` | Decide si ejecuta la rama según ` (!iniciado) `. |
| 361 | ` setIniciado(true); ` | Invoca ` setIniciado ` con los argumentos indicados. |
| 362 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 363 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 364 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 365 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 366 | ` className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50" `. |
| 367 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 368 | ` <RefreshCw ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 369 | ` size={17} ` | Asigna o pasa ` {17} ` al nombre ` size `. |
| 370 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 371 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` {cargando ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 374 | ` ? "Consultando..." ` | Continúa la expresión con ` ? "Consultando..." `. |
| 375 | ` : iniciado ` | Continúa la expresión con ` : iniciado `. |
| 376 | ` ? "Actualizar reporte" ` | Continúa la expresión con ` ? "Actualizar reporte" `. |
| 377 | ` : "Consultar reporte"} ` | Continúa la expresión con ` : "Consultar reporte"} `. |
| 378 | ` </button> ` | Cierra el elemento ` button `. |
| 380 | ` {/* EXPORTAR */} ` | Comentario que describe ` EXPORTAR `. |
| 382 | ` <button ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 383 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 384 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 385 | ` !reporteDisponible \|\| ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 386 | ` filas.length === 0 ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 387 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 388 | ` onClick={exportarReporte} ` | Define la acción al pulsar mediante ` {exportarReporte} `. |
| 389 | ` className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opa… `. |
| 390 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` <Download size={17} /> ` | Renderiza el componente ` Download `. |
| 392 | ` Exportar CSV ` | Aporta texto o contenido al elemento abierto. |
| 393 | ` </button> ` | Cierra el elemento ` button `. |
| 394 | ` </div> ` | Cierra el elemento ` div `. |
| 395 | ` </div> ` | Cierra el elemento ` div `. |
| 397 | ` {/* MENSAJE INICIAL */} ` | Comentario que describe ` MENSAJE INICIAL `. |
| 399 | ` {!iniciado && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 400 | ` <div className="flex flex-col items-center gap-3 px-6 py-10 text-center"> ` | Agrupa elementos en un contenedor. |
| 401 | ` <div className="rounded-full bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 402 | ` <BarChart3 ` | Aporta texto o contenido al elemento abierto. |
| 403 | ` size={30} ` | Configura el atributo ` size ` mediante ` {30} `. |
| 404 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 405 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 406 | ` </div> ` | Cierra el elemento ` div `. |
| 408 | ` <h3 className="text-lg font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 409 | ` Consultar costos de transporte ` | Aporta texto o contenido al elemento abierto. |
| 410 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 412 | ` <p className="max-w-lg text-sm text-slate-500"> ` | Añade un párrafo. |
| 413 | ` El reporte consultará los gastos registrados ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` de {transportes.length} transportes. ` | Aporta texto o contenido al elemento abierto. |
| 415 | ` Las consultas comenzarán cuando presiones ` | Aporta texto o contenido al elemento abierto. |
| 416 | ` el botón Consultar reporte. ` | Aporta texto o contenido al elemento abierto. |
| 417 | ` </p> ` | Cierra el elemento ` p `. |
| 418 | ` </div> ` | Cierra el elemento ` div `. |
| 419 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` {/* PROGRESO */} ` | Comentario que describe ` PROGRESO `. |
| 423 | ` {iniciado && cargando && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 424 | ` <div className="border-b px-5 py-5"> ` | Agrupa elementos en un contenedor. |
| 425 | ` <p className="mb-3 text-sm text-slate-600"> ` | Añade un párrafo. |
| 426 | ` Consultando transportes:{" "} ` | Aporta texto o contenido al elemento abierto. |
| 427 | ` <strong>{consultados}</strong> ` | Abre el elemento ` strong `. |
| 428 | ` {" de "} ` | Aporta texto o contenido al elemento abierto. |
| 429 | ` <strong>{transportes.length}</strong> ` | Abre el elemento ` strong `. |
| 430 | ` </p> ` | Cierra el elemento ` p `. |
| 432 | ` <div className="h-2 overflow-hidden rounded-full bg-slate-100"> ` | Agrupa elementos en un contenedor. |
| 433 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 434 | ` className="h-full rounded-full bg-emerald-600 transition-all" ` | Aplica clases de estilo mediante ` "h-full rounded-full bg-emerald-600 transition-all" `. |
| 435 | ` style={{ ` | Configura el atributo ` style ` mediante ` {{ `. |
| 436 | `` width: `${ `` | Especifica el valor o tipo de ` width ` mediante `` `${ ``. |
| 437 | ` transportes.length === 0 ` | Aporta texto o contenido al elemento abierto. |
| 438 | ` ? 100 ` | Continúa la expresión con ` ? 100 `. |
| 439 | ` : Math.min( ` | Invoca ` Math.min ` con los argumentos indicados. |
| 440 | ` 100, ` | Aporta texto o contenido al elemento abierto. |
| 441 | ` (consultados / transportes.length) * 100 ` | Aporta texto o contenido al elemento abierto. |
| 442 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 443 | `` }%`, `` | Aporta texto o contenido al elemento abierto. |
| 444 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` </div> ` | Cierra el elemento ` div `. |
| 447 | ` </div> ` | Cierra el elemento ` div `. |
| 448 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` {/* ERROR */} ` | Comentario que describe ` ERROR `. |
| 452 | ` {error && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 453 | ` <p ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 454 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 455 | ` className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 456 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` {error} ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 458 | ` </p> ` | Cierra el elemento ` p `. |
| 459 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` {/* RESULTADOS */} ` | Comentario que describe ` RESULTADOS `. |
| 463 | ` {reporteDisponible && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 464 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 465 | ` {/* TARJETAS DE RESUMEN */} ` | Comentario que describe ` TARJETAS DE RESUMEN `. |
| 467 | ` <div className="grid gap-4 p-5 md:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 468 | ` <div className="rounded-xl bg-emerald-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 469 | ` <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 470 | ` <Wallet size={18} /> ` | Renderiza el componente ` Wallet `. |
| 471 | ` Total de gastos ` | Aporta texto o contenido al elemento abierto. |
| 472 | ` </div> ` | Cierra el elemento ` div `. |
| 474 | ` <p className="text-2xl font-bold text-emerald-800"> ` | Añade un párrafo. |
| 475 | ` {formatoBs(resumen.totalCentavos)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 476 | ` </p> ` | Cierra el elemento ` p `. |
| 477 | ` </div> ` | Cierra el elemento ` div `. |
| 479 | ` <div className="rounded-xl bg-blue-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 480 | ` <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700"> ` | Agrupa elementos en un contenedor. |
| 481 | ` <Receipt size={18} /> ` | Renderiza el componente ` Receipt `. |
| 482 | ` Gastos registrados ` | Aporta texto o contenido al elemento abierto. |
| 483 | ` </div> ` | Cierra el elemento ` div `. |
| 485 | ` <p className="text-2xl font-bold text-blue-800"> ` | Añade un párrafo. |
| 486 | ` {resumen.gastosRegistrados} ` | Aporta texto o contenido al elemento abierto. |
| 487 | ` </p> ` | Cierra el elemento ` p `. |
| 488 | ` </div> ` | Cierra el elemento ` div `. |
| 490 | ` <div className="rounded-xl bg-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 491 | ` <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"> ` | Agrupa elementos en un contenedor. |
| 492 | ` <Truck size={18} /> ` | Renderiza el componente ` Truck `. |
| 493 | ` Viajes con gastos ` | Aporta texto o contenido al elemento abierto. |
| 494 | ` </div> ` | Cierra el elemento ` div `. |
| 496 | ` <p className="text-2xl font-bold text-slate-800"> ` | Añade un párrafo. |
| 497 | ` {resumen.viajesConGastos} ` | Aporta texto o contenido al elemento abierto. |
| 498 | ` </p> ` | Cierra el elemento ` p `. |
| 499 | ` </div> ` | Cierra el elemento ` div `. |
| 500 | ` </div> ` | Cierra el elemento ` div `. |
| 502 | ` {/* TABLA */} ` | Comentario que describe ` TABLA `. |
| 504 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 505 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 506 | ` <thead className="bg-slate-50 text-slate-700"> ` | Agrupa las filas de encabezado. |
| 507 | ` <tr> ` | Define una fila de la tabla. |
| 508 | ` <th className="p-4">Transporte</th> ` | Define una celda de encabezado. |
| 509 | ` <th className="p-4">Ruta</th> ` | Define una celda de encabezado. |
| 510 | ` <th className="p-4">Conductor</th> ` | Define una celda de encabezado. |
| 511 | ` <th className="p-4">Gastos</th> ` | Define una celda de encabezado. |
| 512 | ` <th className="p-4">Costo total</th> ` | Define una celda de encabezado. |
| 513 | ` </tr> ` | Cierra el elemento ` tr `. |
| 514 | ` </thead> ` | Cierra el elemento ` thead `. |
| 516 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 517 | ` {filas.map((fila) => ( ` | Transforma cada elemento mediante la función indicada. |
| 518 | ` <tr ` | Aporta texto o contenido al elemento abierto. |
| 519 | ` key={fila.transporte.id} ` | Identifica el elemento dentro de la lista de React mediante ` {fila.transporte.id} `. |
| 520 | ` className="hover:bg-slate-50" ` | Aplica clases de estilo mediante ` "hover:bg-slate-50" `. |
| 521 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 522 | ` <td className="p-4"> ` | Define una celda de datos. |
| 523 | ` <span className="font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 524 | ` #{fila.transporte.id} ` | Comentario que describe ` fila.transporte.id `. |
| 525 | ` </span> ` | Cierra el elemento ` span `. |
| 527 | ` <p className="mt-1 text-xs text-slate-500"> ` | Añade un párrafo. |
| 528 | ` {fechaBolivia( ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 529 | ` fila.transporte.fecha ` | Aporta texto o contenido al elemento abierto. |
| 530 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` </p> ` | Cierra el elemento ` p `. |
| 532 | ` </td> ` | Cierra el elemento ` td `. |
| 534 | ` <td className="p-4"> ` | Define una celda de datos. |
| 535 | ` {fila.transporte.ruta.origen} ` | Aporta texto o contenido al elemento abierto. |
| 536 | ` {" → "} ` | Aporta texto o contenido al elemento abierto. |
| 537 | ` {fila.transporte.ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 538 | ` </td> ` | Cierra el elemento ` td `. |
| 540 | ` <td className="p-4"> ` | Define una celda de datos. |
| 541 | ` {fila.transporte.conductor} ` | Aporta texto o contenido al elemento abierto. |
| 542 | ` </td> ` | Cierra el elemento ` td `. |
| 544 | ` <td className="p-4"> ` | Define una celda de datos. |
| 545 | ` {fila.cantidadGastos} ` | Aporta texto o contenido al elemento abierto. |
| 546 | ` </td> ` | Cierra el elemento ` td `. |
| 548 | ` <td className="p-4 font-bold text-emerald-700"> ` | Define una celda de datos. |
| 549 | ` {formatoBs(fila.totalCentavos)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 550 | ` </td> ` | Cierra el elemento ` td `. |
| 551 | ` </tr> ` | Cierra el elemento ` tr `. |
| 552 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` {filas.length === 0 && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 555 | ` <tr> ` | Define una fila de la tabla. |
| 556 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 557 | ` colSpan={5} ` | Configura el atributo ` colSpan ` mediante ` {5} `. |
| 558 | ` className="p-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "p-8 text-center text-slate-500" `. |
| 559 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` No hay transportes registrados. ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 561 | ` </td> ` | Cierra el elemento ` td `. |
| 562 | ` </tr> ` | Cierra el elemento ` tr `. |
| 563 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 564 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 566 | ` {filas.length > 0 && ( ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 567 | ` <tfoot className="bg-emerald-50"> ` | Abre el elemento ` tfoot `. |
| 568 | ` <tr> ` | Define una fila de la tabla. |
| 569 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 570 | ` colSpan={3} ` | Configura el atributo ` colSpan ` mediante ` {3} `. |
| 571 | ` className="p-4 font-bold text-emerald-900" ` | Aplica clases de estilo mediante ` "p-4 font-bold text-emerald-900" `. |
| 572 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 573 | ` TOTAL GENERAL ` | Completa la declaración o expresión en ` exportarReporte ` con el fragmento indicado. |
| 574 | ` </td> ` | Cierra el elemento ` td `. |
| 576 | ` <td className="p-4 font-bold"> ` | Define una celda de datos. |
| 577 | ` {resumen.gastosRegistrados} ` | Aporta texto o contenido al elemento abierto. |
| 578 | ` </td> ` | Cierra el elemento ` td `. |
| 580 | ` <td className="p-4 font-bold text-emerald-800"> ` | Define una celda de datos. |
| 581 | ` {formatoBs(resumen.totalCentavos)} ` | Invoca ` formatoBs ` con los argumentos indicados. |
| 582 | ` </td> ` | Cierra el elemento ` td `. |
| 583 | ` </tr> ` | Cierra el elemento ` tr `. |
| 584 | ` </tfoot> ` | Cierra el elemento ` tfoot `. |
| 585 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 586 | ` </table> ` | Cierra el elemento ` table `. |
| 587 | ` </div> ` | Cierra el elemento ` div `. |
| 589 | ` <p className="border-t p-4 text-xs text-slate-500"> ` | Añade un párrafo. |
| 590 | ` Este reporte muestra los gastos registrados ` | Aporta texto o contenido al elemento abierto. |
| 591 | ` de los transportes consultados. No representa ` | Aporta texto o contenido al elemento abierto. |
| 592 | ` ingresos ni ganancias por venta de ganado. ` | Aporta texto o contenido al elemento abierto. |
| 593 | ` </p> ` | Cierra el elemento ` p `. |
| 594 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 595 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` </section> ` | Cierra el elemento ` section `. |
| 597 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` } ` | Abre o cierra los delimitadores de la estructura. |
