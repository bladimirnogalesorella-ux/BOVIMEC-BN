# frontend/src/pages/transportes/DetalleTransporte.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/DetalleTransporte.tsx)

458 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { useEffect, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` Truck, ` | Incluye ` Truck ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` MapPin, ` | Incluye ` MapPin ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Wallet, ` | Incluye ` Wallet ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 13 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 14 | ` consultarGanadoAsignado, ` | Incluye ` consultarGanadoAsignado ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` listarGanadoParaTransporte, ` | Incluye ` listarGanadoParaTransporte ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` listarCostosTransporte, ` | Incluye ` listarCostosTransporte ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` type Transporte, ` | Declara un tipo con el nombre ` Transporte `. |
| 18 | ` type GanadoAsignado, ` | Declara un tipo con el nombre ` GanadoAsignado `. |
| 19 | ` type GanadoParaTransporte, ` | Declara un tipo con el nombre ` GanadoParaTransporte `. |
| 20 | ` type CostoTransporte, ` | Declara un tipo con el nombre ` CostoTransporte `. |
| 21 | ` } from "../../services/transportesService"; ` | Completa la declaración o expresión en ` CostoTransporte ` con el fragmento indicado. |
| 23 | ` // ========================================== ` | Comentario o separador visual del código. |
| 24 | ` // PROPIEDADES ` | Comentario que describe ` PROPIEDADES `. |
| 25 | ` // ========================================== ` | Comentario o separador visual del código. |
| 27 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 28 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 29 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` // ========================================== ` | Comentario o separador visual del código. |
| 32 | ` // FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 33 | ` // ========================================== ` | Comentario o separador visual del código. |
| 35 | ` function mostrarDinero(valor: string): string { ` | Declara una función con el nombre ` mostrarDinero `. |
| 36 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 38 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 39 | ` return "—"; ` | Devuelve ` "—" ` al llamador. |
| 40 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 42 | `` return `Bs ${numero.toFixed(2)}`; `` | Devuelve `` `Bs ${numero.toFixed(2)}` `` al llamador. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` function mostrarFecha(fecha: string): string { ` | Declara una función con el nombre ` mostrarFecha `. |
| 46 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 48 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 49 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` return new Intl.DateTimeFormat("es-BO", { ` | Devuelve ` new Intl.DateTimeFormat("es-BO", { ` al llamador. |
| 53 | ` dateStyle: "long", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "long" `. |
| 54 | ` timeStyle: "short", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "short" `. |
| 55 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 56 | ` }).format(valor); ` | Invoca ` .format ` con los argumentos indicados. |
| 57 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` // ========================================== ` | Comentario o separador visual del código. |
| 60 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 61 | ` // ========================================== ` | Comentario o separador visual del código. |
| 63 | ` export default function DetalleTransporte({ ` | Declara una función con el nombre ` DetalleTransporte `. |
| 64 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 65 | ` }: Props) { ` | Completa la declaración o expresión en ` DetalleTransporte ` con el fragmento indicado. |
| 66 | ` // ========================================== ` | Comentario o separador visual del código. |
| 67 | ` // ESTADOS ` | Comentario que describe ` ESTADOS `. |
| 68 | ` // ========================================== ` | Comentario o separador visual del código. |
| 70 | ` const [transporteId, setTransporteId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [transporteId, setTransporteId] `. |
| 72 | ` const [ganado, setGanado] = ` | Declara ` [ganado, setGanado] ` con el tipo o valor que sigue. |
| 73 | ` useState<GanadoAsignado[]>([]); ` | Completa la declaración o expresión en ` DetalleTransporte ` con el fragmento indicado. |
| 75 | ` const [catalogo, setCatalogo] = ` | Declara ` [catalogo, setCatalogo] ` con el tipo o valor que sigue. |
| 76 | ` useState<GanadoParaTransporte[]>([]); ` | Completa la declaración o expresión en ` DetalleTransporte ` con el fragmento indicado. |
| 78 | ` const [costos, setCostos] = ` | Declara ` [costos, setCostos] ` con el tipo o valor que sigue. |
| 79 | ` useState<CostoTransporte[]>([]); ` | Completa la declaración o expresión en ` DetalleTransporte ` con el fragmento indicado. |
| 81 | ` const [total, setTotal] = useState("0.00"); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [total, setTotal] `. |
| 83 | ` const [cargando, setCargando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 84 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 86 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 87 | ` const [recargaCatalogo, setRecargaCatalogo] = ` | Declara ` [recargaCatalogo, setRecargaCatalogo] ` con el tipo o valor que sigue. |
| 88 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 90 | ` // ========================================== ` | Comentario o separador visual del código. |
| 91 | ` // SELECCIONAR AUTOMÁTICAMENTE UN VIAJE ` | Comentario que describe ` SELECCIONAR AUTOMÁTICAMENTE UN VIAJE `. |
| 92 | ` // ========================================== ` | Comentario o separador visual del código. |
| 94 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 95 | ` if (transportes.length === 0) { ` | Decide si ejecuta la rama según ` (transportes.length === 0) `. |
| 96 | ` setTransporteId(""); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 97 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 98 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` const existe = transportes.some( ` | Invoca ` transportes.some ` con los argumentos indicados y guarda el resultado en ` existe `. |
| 101 | ` (viaje) => String(viaje.id) === transporteId ` | Invoca ` String ` con los argumentos indicados. |
| 102 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` if (!existe) { ` | Decide si ejecuta la rama según ` (!existe) `. |
| 105 | ` setTransporteId(String(transportes[0].id)); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` }, [transportes, transporteId]); ` | Completa la declaración o expresión en ` DetalleTransporte ` con el fragmento indicado. |
| 109 | ` // ========================================== ` | Comentario o separador visual del código. |
| 110 | ` // ESCUCHAR CAMBIOS EN GANADO Y GASTOS ` | Comentario que describe ` ESCUCHAR CAMBIOS EN GANADO Y GASTOS `. |
| 111 | ` // ========================================== ` | Comentario o separador visual del código. |
| 113 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 114 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 115 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 116 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 118 | ` window.addEventListener( ` | Asocia la función indicada a un evento. |
| 119 | ` "bovimec:resumen-transporte-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` resumen-transporte-actualizado" `. |
| 120 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 121 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 124 | ` window.removeEventListener( ` | Invoca ` window.removeEventListener ` con los argumentos indicados. |
| 125 | ` "bovimec:resumen-transporte-actualizado", ` | Especifica el valor o tipo de ` bovimec ` mediante ` resumen-transporte-actualizado" `. |
| 126 | ` actualizar ` | Completa la declaración o expresión en ` actualizar ` con el fragmento indicado. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` }, []); ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` // ========================================== ` | Comentario o separador visual del código. |
| 132 | ` // CARGAR CATÁLOGO DE GANADO POR SEPARADO ` | Comentario que describe ` CARGAR CATÁLOGO DE GANADO POR SEPARADO `. |
| 133 | ` // ========================================== ` | Comentario o separador visual del código. |
| 135 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 136 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 138 | ` async function cargarCatalogo() { ` | Declara una función con el nombre ` cargarCatalogo `. |
| 139 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 140 | ` const animales = ` | Declara ` animales ` con el tipo o valor que sigue. |
| 141 | ` await listarGanadoParaTransporte(); ` | Invoca ` listarGanadoParaTransporte ` con los argumentos indicados. |
| 143 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 144 | ` setCatalogo(animales); ` | Invoca ` setCatalogo ` con los argumentos indicados. |
| 145 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 147 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 148 | ` setCatalogo([]); ` | Invoca ` setCatalogo ` con los argumentos indicados. |
| 149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` void cargarCatalogo(); ` | Invoca ` cargarCatalogo ` con los argumentos indicados. |
| 155 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 156 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 157 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` }, [recargaCatalogo]); ` | Completa la declaración o expresión en ` cargarCatalogo ` con el fragmento indicado. |
| 160 | ` // ========================================== ` | Comentario o separador visual del código. |
| 161 | ` // CONSULTAR GANADO Y COSTOS DEL VIAJE ` | Comentario que describe ` CONSULTAR GANADO Y COSTOS DEL VIAJE `. |
| 162 | ` // ========================================== ` | Comentario o separador visual del código. |
| 164 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 165 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 167 | ` async function cargarDetalle() { ` | Declara una función con el nombre ` cargarDetalle `. |
| 168 | ` setGanado([]); ` | Invoca ` setGanado ` con los argumentos indicados. |
| 169 | ` setCostos([]); ` | Invoca ` setCostos ` con los argumentos indicados. |
| 170 | ` setTotal("0.00"); ` | Invoca ` setTotal ` con los argumentos indicados. |
| 171 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 173 | ` if (!transporteId) { ` | Decide si ejecuta la rama según ` (!transporteId) `. |
| 174 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 175 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 180 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 181 | ` // Dos consultas GraphQL ` | Comentario que describe ` Dos consultas GraphQL `. |
| 182 | ` const [animales, gastos] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` [animales, gastos] `. |
| 183 | ` consultarGanadoAsignado(transporteId), ` | Invoca ` consultarGanadoAsignado ` con los argumentos indicados. |
| 184 | ` listarCostosTransporte(transporteId), ` | Invoca ` listarCostosTransporte ` con los argumentos indicados. |
| 185 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 187 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 189 | ` // Calcular los gastos en centavos ` | Comentario que describe ` Calcular los gastos en centavos `. |
| 190 | ` const totalCentavos = gastos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalCentavos `. |
| 191 | ` (acumulado, gasto) => { ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 192 | ` const monto = Number(gasto.monto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` monto `. |
| 194 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 195 | ` !Number.isFinite(monto) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 196 | ` monto < 0 ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 197 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 199 | `` `Monto inválido en gasto #${gasto.id}` `` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 200 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` return acumulado + Math.round(monto * 100); ` | Devuelve ` acumulado + Math.round(monto * 100) ` al llamador. |
| 204 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` 0 ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 206 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` setGanado(animales); ` | Invoca ` setGanado ` con los argumentos indicados. |
| 209 | ` setCostos(gastos); ` | Invoca ` setCostos ` con los argumentos indicados. |
| 210 | ` setTotal((totalCentavos / 100).toFixed(2)); ` | Invoca ` setTotal ` con los argumentos indicados. |
| 212 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 213 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 214 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 215 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 216 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 217 | ` : "No se pudo cargar el detalle del transporte." ` | Continúa la expresión con ` : "No se pudo cargar el detalle del transporte." `. |
| 218 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 221 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 222 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 223 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` void cargarDetalle(); ` | Invoca ` cargarDetalle ` con los argumentos indicados. |
| 229 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 230 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 231 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` }, [transporteId, recarga]); ` | Completa la declaración o expresión en ` cargarDetalle ` con el fragmento indicado. |
| 234 | ` // ========================================== ` | Comentario o separador visual del código. |
| 235 | ` // OBTENER EL VIAJE SELECCIONADO ` | Comentario que describe ` OBTENER EL VIAJE SELECCIONADO `. |
| 236 | ` // ========================================== ` | Comentario o separador visual del código. |
| 238 | ` const transporte = transportes.find( ` | Invoca ` transportes.find ` con los argumentos indicados y guarda el resultado en ` transporte `. |
| 239 | ` (viaje) => String(viaje.id) === transporteId ` | Invoca ` String ` con los argumentos indicados. |
| 240 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` // ========================================== ` | Comentario o separador visual del código. |
| 243 | ` // ACTUALIZAR MANUALMENTE ` | Comentario que describe ` ACTUALIZAR MANUALMENTE `. |
| 244 | ` // ========================================== ` | Comentario o separador visual del código. |
| 246 | ` function actualizarManual() { ` | Declara una función con el nombre ` actualizarManual `. |
| 247 | ` // Ganado y gastos ` | Comentario que describe ` Ganado y gastos `. |
| 248 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 250 | ` // Catálogo ` | Comentario que describe ` Catálogo `. |
| 251 | ` setRecargaCatalogo((actual) => actual + 1); ` | Invoca ` setRecargaCatalogo ` con los argumentos indicados. |
| 253 | ` // Listado principal ` | Comentario que describe ` Listado principal `. |
| 254 | ` window.dispatchEvent( ` | Invoca ` window.dispatchEvent ` con los argumentos indicados. |
| 255 | ` new Event("bovimec:transportes-actualizados") ` | Invoca ` Event ` con los argumentos indicados. |
| 256 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` // ========================================== ` | Comentario o separador visual del código. |
| 260 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 261 | ` // ========================================== ` | Comentario o separador visual del código. |
| 263 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 264 | ` <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"> ` | Abre el elemento ` section `. |
| 266 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 268 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 269 | ` <div> ` | Agrupa elementos en un contenedor. |
| 270 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 271 | ` Detalle del transporte ` | Aporta texto o contenido al elemento abierto. |
| 272 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 274 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 275 | ` Consulta los animales y gastos de cada viaje. ` | Aporta texto o contenido al elemento abierto. |
| 276 | ` </p> ` | Cierra el elemento ` p `. |
| 277 | ` </div> ` | Cierra el elemento ` div `. |
| 279 | ` <button ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 280 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 281 | ` onClick={actualizarManual} ` | Define la acción al pulsar mediante ` {actualizarManual} `. |
| 282 | ` disabled={cargando \|\| !transporteId} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| !transporteId} `. |
| 283 | ` className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50" `. |
| 284 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` <RefreshCw ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 286 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 287 | ` className={cargando ? "animate-spin" : ""} ` | Aplica clases de estilo mediante ` {cargando ? "animate-spin" : ""} `. |
| 288 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` {cargando ? "Actualizando..." : "Actualizar"} ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 291 | ` </button> ` | Cierra el elemento ` button `. |
| 292 | ` </div> ` | Cierra el elemento ` div `. |
| 294 | ` {/* SELECCIONAR TRANSPORTE */} ` | Comentario que describe ` SELECCIONAR TRANSPORTE `. |
| 296 | ` <label className="block"> ` | Etiqueta un campo. |
| 297 | ` <span className="mb-2 block text-sm font-medium text-slate-700"> ` | Agrupa contenido dentro de una línea. |
| 298 | ` Seleccionar transporte ` | Aporta texto o contenido al elemento abierto. |
| 299 | ` </span> ` | Cierra el elemento ` span `. |
| 301 | ` <select ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 302 | ` value={transporteId} ` | Establece el valor mostrado o seleccionado mediante ` {transporteId} `. |
| 303 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 304 | ` setTransporteId(e.target.value); ` | Invoca ` setTransporteId ` con los argumentos indicados. |
| 305 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 306 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` className="w-full rounded-xl border border-slate-300 p-3" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-300 p-3" `. |
| 308 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 309 | ` {transportes.length === 0 && ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 310 | ` <option value=""> ` | Define una opción seleccionable. |
| 311 | ` No hay transportes ` | Aporta texto o contenido al elemento abierto. |
| 312 | ` </option> ` | Cierra el elemento ` option `. |
| 313 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` {transportes.map((viaje) => ( ` | Transforma cada elemento mediante la función indicada. |
| 316 | ` <option ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 317 | ` key={viaje.id} ` | Identifica el elemento dentro de la lista de React mediante ` {viaje.id} `. |
| 318 | ` value={String(viaje.id)} ` | Establece el valor mostrado o seleccionado mediante ` {String(viaje.id)} `. |
| 319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` Transporte #{viaje.id} - {viaje.conductor} ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 321 | ` </option> ` | Cierra el elemento ` option `. |
| 322 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` </select> ` | Cierra el elemento ` select `. |
| 324 | ` </label> ` | Cierra el elemento ` label `. |
| 326 | ` {/* ERROR */} ` | Comentario que describe ` ERROR `. |
| 328 | ` {error && ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 329 | ` <p ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 330 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 331 | ` className="rounded-xl bg-red-50 p-3 text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-red-700" `. |
| 332 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` {error} ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 334 | ` </p> ` | Cierra el elemento ` p `. |
| 335 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` {/* INFORMACIÓN PRINCIPAL */} ` | Comentario que describe ` INFORMACIÓN PRINCIPAL `. |
| 339 | ` {!transporte ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 340 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 341 | ` No hay un transporte seleccionado. ` | Aporta texto o contenido al elemento abierto. |
| 342 | ` </p> ` | Cierra el elemento ` p `. |
| 343 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 345 | ` {/* DATOS DEL VIAJE */} ` | Comentario que describe ` DATOS DEL VIAJE `. |
| 347 | ` <div className="grid gap-4 md:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 349 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 350 | ` <div className="flex items-center gap-2 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 351 | ` <Truck size={18} /> ` | Renderiza el componente ` Truck `. |
| 352 | ` Estado del viaje ` | Aporta texto o contenido al elemento abierto. |
| 353 | ` </div> ` | Cierra el elemento ` div `. |
| 355 | ` <p className="mt-2 text-xl font-bold"> ` | Añade un párrafo. |
| 356 | ` {transporte.estado.replace("_", " ")} ` | Invoca ` transporte.estado.replace ` con los argumentos indicados. |
| 357 | ` </p> ` | Cierra el elemento ` p `. |
| 359 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 360 | ` Transporte #{transporte.id} ` | Aporta texto o contenido al elemento abierto. |
| 361 | ` </p> ` | Cierra el elemento ` p `. |
| 362 | ` </div> ` | Cierra el elemento ` div `. |
| 364 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 365 | ` <div className="flex items-center gap-2 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 366 | ` <MapPin size={18} /> ` | Renderiza el componente ` MapPin `. |
| 367 | ` Ruta ` | Aporta texto o contenido al elemento abierto. |
| 368 | ` </div> ` | Cierra el elemento ` div `. |
| 370 | ` <p className="mt-2 font-semibold"> ` | Añade un párrafo. |
| 371 | ` {transporte.ruta.origen} ` | Aporta texto o contenido al elemento abierto. |
| 372 | ` {" → "} ` | Aporta texto o contenido al elemento abierto. |
| 373 | ` {transporte.ruta.destino} ` | Aporta texto o contenido al elemento abierto. |
| 374 | ` </p> ` | Cierra el elemento ` p `. |
| 376 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 377 | ` {transporte.ruta.distanciaKm} km ` | Aporta texto o contenido al elemento abierto. |
| 378 | ` </p> ` | Cierra el elemento ` p `. |
| 379 | ` </div> ` | Cierra el elemento ` div `. |
| 381 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 382 | ` <div className="flex items-center gap-2 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 383 | ` <CalendarDays size={18} /> ` | Renderiza el componente ` CalendarDays `. |
| 384 | ` Fecha del transporte ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` </div> ` | Cierra el elemento ` div `. |
| 387 | ` <p className="mt-2 font-semibold"> ` | Añade un párrafo. |
| 388 | ` {mostrarFecha(transporte.fecha)} ` | Invoca ` mostrarFecha ` con los argumentos indicados. |
| 389 | ` </p> ` | Cierra el elemento ` p `. |
| 390 | ` </div> ` | Cierra el elemento ` div `. |
| 392 | ` <div className="rounded-xl bg-slate-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 393 | ` <div className="flex items-center gap-2 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 394 | ` <UserRound size={18} /> ` | Renderiza el componente ` UserRound `. |
| 395 | ` Responsable ` | Aporta texto o contenido al elemento abierto. |
| 396 | ` </div> ` | Cierra el elemento ` div `. |
| 398 | ` <p className="mt-2 font-semibold"> ` | Añade un párrafo. |
| 399 | ` {transporte.conductor} ` | Aporta texto o contenido al elemento abierto. |
| 400 | ` </p> ` | Cierra el elemento ` p `. |
| 402 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 403 | ` {transporte.transportista} ` | Aporta texto o contenido al elemento abierto. |
| 404 | ` </p> ` | Cierra el elemento ` p `. |
| 405 | ` </div> ` | Cierra el elemento ` div `. |
| 406 | ` </div> ` | Cierra el elemento ` div `. |
| 408 | ` {/* RESUMEN */} ` | Comentario que describe ` RESUMEN `. |
| 410 | ` <div className="grid gap-4 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 412 | ` <div className="rounded-xl bg-blue-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 413 | ` <div className="flex items-center gap-2 text-blue-700"> ` | Agrupa elementos en un contenedor. |
| 414 | ` <Beef size={20} /> ` | Renderiza el componente ` Beef `. |
| 415 | ` Ganado asignado ` | Aporta texto o contenido al elemento abierto. |
| 416 | ` </div> ` | Cierra el elemento ` div `. |
| 418 | ` <p className="mt-2 text-3xl font-bold text-blue-900"> ` | Añade un párrafo. |
| 419 | ` {cargando ? "..." : error ? "—" : ganado.length} ` | Aporta texto o contenido al elemento abierto. |
| 420 | ` </p> ` | Cierra el elemento ` p `. |
| 421 | ` </div> ` | Cierra el elemento ` div `. |
| 423 | ` <div className="rounded-xl bg-emerald-50 p-5"> ` | Agrupa elementos en un contenedor. |
| 424 | ` <div className="flex items-center gap-2 text-emerald-700"> ` | Agrupa elementos en un contenedor. |
| 425 | ` <Wallet size={20} /> ` | Renderiza el componente ` Wallet `. |
| 426 | ` Costo total ` | Aporta texto o contenido al elemento abierto. |
| 427 | ` </div> ` | Cierra el elemento ` div `. |
| 429 | ` <p className="mt-2 text-3xl font-bold text-emerald-900"> ` | Añade un párrafo. |
| 430 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 431 | ` ? "..." ` | Continúa la expresión con ` ? "..." `. |
| 432 | ` : error ` | Continúa la expresión con ` : error `. |
| 433 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 434 | ` : mostrarDinero(total)} ` | Invoca ` mostrarDinero ` con los argumentos indicados. |
| 435 | ` </p> ` | Cierra el elemento ` p `. |
| 436 | ` </div> ` | Cierra el elemento ` div `. |
| 437 | ` </div> ` | Cierra el elemento ` div `. |
| 439 | ` {/* ANIMALES ASIGNADOS */} ` | Comentario que describe ` ANIMALES ASIGNADOS `. |
| 441 | ` <div className="rounded-xl border p-4"> ` | Agrupa elementos en un contenedor. |
| 442 | ` <h3 className="mb-4 font-bold"> ` | Abre el elemento ` h3 `. |
| 443 | ` Animales asignados ({ganado.length}) ` | Aporta texto o contenido al elemento abierto. |
| 444 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 446 | ` {cargando ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 447 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 448 | ` Cargando animales... ` | Aporta texto o contenido al elemento abierto. |
| 449 | ` </p> ` | Cierra el elemento ` p `. |
| 450 | ` ) : error ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 451 | ` <p className="text-sm text-red-600"> ` | Añade un párrafo. |
| 452 | ` No se pudo consultar el ganado. ` | Aporta texto o contenido al elemento abierto. |
| 453 | ` </p> ` | Cierra el elemento ` p `. |
| 454 | ` ) : ganado.length === 0 ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 455 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 456 | ` No hay animales asignados. ` | Aporta texto o contenido al elemento abierto. |
| 457 | ` </p> ` | Cierra el elemento ` p `. |
| 458 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 459 | ` <div className="space-y-2"> ` | Agrupa elementos en un contenedor. |
| 460 | ` {ganado.map((asignacion) => { ` | Transforma cada elemento mediante la función indicada. |
| 461 | ` const animal = catalogo.find( ` | Invoca ` catalogo.find ` con los argumentos indicados y guarda el resultado en ` animal `. |
| 462 | ` (item) => ` | Aporta texto o contenido al elemento abierto. |
| 463 | ` String(item.id) === ` | Invoca ` String ` con los argumentos indicados. |
| 464 | ` String(asignacion.ganadoId) ` | Invoca ` String ` con los argumentos indicados. |
| 465 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 467 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 468 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 469 | ` key={asignacion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {asignacion.id} `. |
| 470 | ` className="rounded-lg bg-slate-50 p-3" ` | Aplica clases de estilo mediante ` "rounded-lg bg-slate-50 p-3" `. |
| 471 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` <p className="font-semibold"> ` | Añade un párrafo. |
| 473 | ` {animal?.nombreIdentificador \|\| ` | Aporta texto o contenido al elemento abierto. |
| 474 | `` `Animal #${asignacion.ganadoId}`} `` | Aporta texto o contenido al elemento abierto. |
| 475 | ` </p> ` | Cierra el elemento ` p `. |
| 477 | ` {animal?.codigo && ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 478 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 479 | ` Código: {animal.codigo} ` | Especifica el valor o tipo de ` Código ` mediante ` {animal.codigo} `. |
| 480 | ` </p> ` | Cierra el elemento ` p `. |
| 481 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 482 | ` </div> ` | Cierra el elemento ` div `. |
| 483 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 484 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 485 | ` </div> ` | Cierra el elemento ` div `. |
| 486 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 487 | ` </div> ` | Cierra el elemento ` div `. |
| 489 | ` {/* GASTOS */} ` | Comentario que describe ` GASTOS `. |
| 491 | ` <div className="rounded-xl border p-4"> ` | Agrupa elementos en un contenedor. |
| 492 | ` <h3 className="mb-4 font-bold"> ` | Abre el elemento ` h3 `. |
| 493 | ` Gastos del viaje ({costos.length}) ` | Aporta texto o contenido al elemento abierto. |
| 494 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 496 | ` {cargando ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 497 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 498 | ` Cargando gastos... ` | Aporta texto o contenido al elemento abierto. |
| 499 | ` </p> ` | Cierra el elemento ` p `. |
| 500 | ` ) : error ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 501 | ` <p className="text-sm text-red-600"> ` | Añade un párrafo. |
| 502 | ` No se pudieron consultar los gastos. ` | Aporta texto o contenido al elemento abierto. |
| 503 | ` </p> ` | Cierra el elemento ` p `. |
| 504 | ` ) : costos.length === 0 ? ( ` | Completa la declaración o expresión en ` actualizarManual ` con el fragmento indicado. |
| 505 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 506 | ` No hay gastos registrados. ` | Aporta texto o contenido al elemento abierto. |
| 507 | ` </p> ` | Cierra el elemento ` p `. |
| 508 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 509 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 510 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 511 | ` <thead className="bg-slate-100"> ` | Agrupa las filas de encabezado. |
| 512 | ` <tr> ` | Define una fila de la tabla. |
| 513 | ` <th className="p-3">Tipo</th> ` | Define una celda de encabezado. |
| 514 | ` <th className="p-3">Descripción</th> ` | Define una celda de encabezado. |
| 515 | ` <th className="p-3 text-right"> ` | Define una celda de encabezado. |
| 516 | ` Monto ` | Aporta texto o contenido al elemento abierto. |
| 517 | ` </th> ` | Cierra el elemento ` th `. |
| 518 | ` </tr> ` | Cierra el elemento ` tr `. |
| 519 | ` </thead> ` | Cierra el elemento ` thead `. |
| 521 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 522 | ` {costos.map((costo) => ( ` | Transforma cada elemento mediante la función indicada. |
| 523 | ` <tr key={costo.id}> ` | Define una fila de la tabla. |
| 524 | ` <td className="p-3"> ` | Define una celda de datos. |
| 525 | ` {costo.tipoCosto} ` | Aporta texto o contenido al elemento abierto. |
| 526 | ` </td> ` | Cierra el elemento ` td `. |
| 528 | ` <td className="p-3"> ` | Define una celda de datos. |
| 529 | ` {costo.descripcion \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 530 | ` </td> ` | Cierra el elemento ` td `. |
| 532 | ` <td className="p-3 text-right"> ` | Define una celda de datos. |
| 533 | ` {mostrarDinero(costo.monto)} ` | Invoca ` mostrarDinero ` con los argumentos indicados. |
| 534 | ` </td> ` | Cierra el elemento ` td `. |
| 535 | ` </tr> ` | Cierra el elemento ` tr `. |
| 536 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 538 | ` </table> ` | Cierra el elemento ` table `. |
| 539 | ` </div> ` | Cierra el elemento ` div `. |
| 540 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 542 | ` <div className="mt-4 border-t pt-4 text-right"> ` | Agrupa elementos en un contenedor. |
| 543 | ` <span className="font-bold text-emerald-700"> ` | Agrupa contenido dentro de una línea. |
| 544 | ` TOTAL:{" "} ` | Especifica el valor o tipo de ` TOTAL ` mediante ` {" "} `. |
| 545 | ` {cargando ` | Aporta texto o contenido al elemento abierto. |
| 546 | ` ? "Calculando..." ` | Continúa la expresión con ` ? "Calculando..." `. |
| 547 | ` : error ` | Continúa la expresión con ` : error `. |
| 548 | ` ? "No disponible" ` | Continúa la expresión con ` ? "No disponible" `. |
| 549 | ` : mostrarDinero(total)} ` | Invoca ` mostrarDinero ` con los argumentos indicados. |
| 550 | ` </span> ` | Cierra el elemento ` span `. |
| 551 | ` </div> ` | Cierra el elemento ` div `. |
| 552 | ` </div> ` | Cierra el elemento ` div `. |
| 553 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 554 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 555 | ` </section> ` | Cierra el elemento ` section `. |
| 556 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` } ` | Abre o cierra los delimitadores de la estructura. |
