# frontend/src/pages/transportes/ExportarTransportesCSV.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/transportes/ExportarTransportesCSV.tsx)

88 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { Download } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 3 | ` import type { Transporte } from "../../services/transportesService"; ` | Importa los símbolos indicados desde ` ../../services/transportesService `. |
| 5 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 6 | ` transportes: Transporte[]; ` | Especifica el valor o tipo de ` transportes ` mediante ` Transporte[] `. |
| 7 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9 | ` function limpiarValor(valor: unknown): string { ` | Declara una función con el nombre ` limpiarValor `. |
| 10 | ` let texto = String(valor ?? ""); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` texto `. |
| 12 | ` // Evitar que Excel interprete datos como fórmulas ` | Comentario que describe ` Evitar que Excel interprete datos como fórmulas `. |
| 13 | ` if (/^\s*[=+\-@\t\r]/.test(texto)) { ` | Decide si ejecuta la rama según ` (/^\s*[=+\-@\t\r]/.test(texto)) `. |
| 14 | ` texto = "'" + texto; ` | Asigna o pasa ` "'" + texto; ` al nombre ` texto `. |
| 15 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 17 | ` // Escapar comillas, saltos de línea y separadores CSV ` | Comentario que describe ` Escapar comillas, saltos de línea y separadores CSV `. |
| 18 | `` return `"${texto.replace(/"/g, '""')}"`; `` | Devuelve `` `"${texto.replace(/"/g, '""')}"` `` al llamador. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` function formatearFecha(fecha: string): string { ` | Declara una función con el nombre ` formatearFecha `. |
| 22 | ` const valor = new Date(fecha); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 24 | ` if (Number.isNaN(valor.getTime())) { ` | Decide si ejecuta la rama según ` (Number.isNaN(valor.getTime())) `. |
| 25 | ` return "Fecha no disponible"; ` | Devuelve ` "Fecha no disponible" ` al llamador. |
| 26 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` return new Intl.DateTimeFormat("es-BO", { ` | Devuelve ` new Intl.DateTimeFormat("es-BO", { ` al llamador. |
| 29 | ` dateStyle: "short", ` | Especifica el valor o tipo de ` dateStyle ` mediante ` "short" `. |
| 30 | ` timeStyle: "medium", ` | Especifica el valor o tipo de ` timeStyle ` mediante ` "medium" `. |
| 31 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 32 | ` }).format(valor); ` | Invoca ` .format ` con los argumentos indicados. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` export default function ExportarTransportesCSV({ ` | Declara una función con el nombre ` ExportarTransportesCSV `. |
| 36 | ` transportes, ` | Incluye ` transportes ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` }: Props) { ` | Completa la declaración o expresión en ` ExportarTransportesCSV ` con el fragmento indicado. |
| 38 | ` function exportar() { ` | Declara una función con el nombre ` exportar `. |
| 39 | ` if (transportes.length === 0) return; ` | Decide si ejecuta la rama según ` (transportes.length === 0) return; `. |
| 41 | ` const encabezados = [ ` | Declara ` encabezados ` y le asigna ` [ `. |
| 42 | ` "ID", ` | Incluye ` "ID" ` en la lista de elementos, argumentos o campos actual. |
| 43 | ` "Origen", ` | Incluye ` "Origen" ` en la lista de elementos, argumentos o campos actual. |
| 44 | ` "Destino", ` | Incluye ` "Destino" ` en la lista de elementos, argumentos o campos actual. |
| 45 | ` "Fecha y hora (Bolivia)", ` | Incluye ` "Fecha y hora (Bolivia)" ` en la lista de elementos, argumentos o campos actual. |
| 46 | ` "Conductor", ` | Incluye ` "Conductor" ` en la lista de elementos, argumentos o campos actual. |
| 47 | ` "Transportista", ` | Incluye ` "Transportista" ` en la lista de elementos, argumentos o campos actual. |
| 48 | ` "Estado", ` | Incluye ` "Estado" ` en la lista de elementos, argumentos o campos actual. |
| 49 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` const filas = transportes.map((viaje) => [ ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` filas `. |
| 52 | ` viaje.id, ` | Incluye ` viaje.id ` en la lista de elementos, argumentos o campos actual. |
| 53 | ` viaje.ruta.origen, ` | Incluye ` viaje.ruta.origen ` en la lista de elementos, argumentos o campos actual. |
| 54 | ` viaje.ruta.destino, ` | Incluye ` viaje.ruta.destino ` en la lista de elementos, argumentos o campos actual. |
| 55 | ` formatearFecha(viaje.fecha), ` | Invoca ` formatearFecha ` con los argumentos indicados. |
| 56 | ` viaje.conductor, ` | Incluye ` viaje.conductor ` en la lista de elementos, argumentos o campos actual. |
| 57 | ` viaje.transportista, ` | Incluye ` viaje.transportista ` en la lista de elementos, argumentos o campos actual. |
| 58 | ` viaje.estado.replace("_", " "), ` | Invoca ` viaje.estado.replace ` con los argumentos indicados. |
| 59 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` const contenido = [ ` | Declara ` contenido ` y le asigna ` [ `. |
| 62 | ` "sep=;", ` | Incluye ` "sep=;" ` en la lista de elementos, argumentos o campos actual. |
| 63 | ` encabezados.map(limpiarValor).join(";"), ` | Transforma cada elemento mediante la función indicada. |
| 64 | ` ...filas.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 65 | ` fila.map(limpiarValor).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 66 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` ].join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 69 | ` // BOM UTF-8 para conservar tildes y la ñ en Excel ` | Comentario que describe ` BOM UTF-8 para conservar tildes y la ñ en Excel `. |
| 70 | ` const archivo = new Blob( ` | Invoca ` Blob ` con los argumentos indicados y guarda el resultado en ` archivo `. |
| 71 | ` ["\uFEFF", contenido], ` | Incluye ` ["\uFEFF", contenido] ` en la lista de elementos, argumentos o campos actual. |
| 72 | ` { type: "text/csv;charset=utf-8;" } ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 73 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 75 | ` const url = URL.createObjectURL(archivo); ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 77 | ` const enlace = document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` enlace `. |
| 78 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 80 | ` const fechaActual = new Date() ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaActual `. |
| 81 | ` .toLocaleDateString("sv-SE", { ` | Invoca ` .toLocaleDateString ` con los argumentos indicados. |
| 82 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 83 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 86 | `` `BoviMec_Transportes_${fechaActual}.csv`; `` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 88 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 89 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 90 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 92 | ` window.setTimeout(() => { ` | Invoca ` window.setTimeout ` con los argumentos indicados. |
| 93 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 94 | ` }, 1000); ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 95 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 98 | ` <button ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 99 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 100 | ` onClick={exportar} ` | Define la acción al pulsar mediante ` {exportar} `. |
| 101 | ` disabled={transportes.length === 0} ` | Determina si el control está deshabilitado mediante ` {transportes.length === 0} `. |
| 102 | ` className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disable… ` | Aplica clases de estilo mediante ` "inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-7… `. |
| 103 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` <Download size={17} /> ` | Renderiza el componente ` Download `. |
| 105 | ` Exportar CSV ({transportes.length}) ` | Aporta texto o contenido al elemento abierto. |
| 106 | ` </button> ` | Cierra el elemento ` button `. |
| 107 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
