# Nota sobre los informes y la impresión en BoviMec

Al pulsar **Ver informe**, BoviMec abre el reporte en una pestaña nueva para que puedas revisarlo. El diálogo de impresión se abre al pulsar **Imprimir / Guardar como PDF**. El enlace **Volver a reportes** te lleva a la pantalla desde la que abriste el informe.

## Abrir y mostrar el informe

Código de referencia en [GestionReportesV2.tsx](frontend/src/components/lotes/GestionReportesV2.tsx).

| Línea de código | Qué hace |
| --- | --- |
| `const origen = window.location.href;` | Guarda la dirección exacta de la pantalla de Reportes, incluidos el lote y la sección abierta. |
| `window.open("", "_blank")` | Abre una pestaña vacía para mostrar el informe. |
| `ventana.document.open();` | Prepara el documento de la nueva pestaña para recibir contenido. |
| `ventana.document.write(pagina);` | Escribe el HTML del informe, incluido su título, tabla y notas. |
| `agregarNavegacionImpresion(ventana, origen, "Volver a reportes");` | Añade los controles de regreso e impresión encima del informe. |
| `ventana.document.close();` | Finaliza la escritura del documento. La pestaña sigue abierta. |
| `ventana.focus();` | Solicita al navegador que muestre la pestaña del informe en primer plano. |

## Volver a reportes

Código de referencia en [navegacionImpresion.ts](frontend/src/components/lotes/navegacionImpresion.ts).

| Línea de código | Qué hace |
| --- | --- |
| `const volver = documento.createElement("a");` | Crea el enlace de regreso. |
| `volver.href = origen;` | Asigna al enlace la dirección original del informe. |
| `volver.textContent = "← " + textoVolver;` | Muestra la flecha y la etiqueta **Volver a reportes**. |
| `volver.addEventListener("click", (evento) => {` | Define qué ocurre al pulsar el enlace. |
| `if (ventana.opener?.location.href === origen) {` | Comprueba si la pestaña original sigue abierta en la misma dirección. |
| `ventana.close();` | Cierra la pestaña del informe para volver a la original. |
| `if (ventana.closed) evento.preventDefault();` | Si la pestaña se cerró, cancela la navegación del enlace. Si sigue abierta, el enlace carga la dirección guardada. |

## Imprimir o guardar como PDF

| Línea de código | Qué hace |
| --- | --- |
| `const imprimir = documento.createElement("button");` | Crea el botón de impresión. |
| `imprimir.type = "button";` | Define un botón de acción que no envía formularios. |
| `imprimir.textContent = "Imprimir / Guardar como PDF";` | Asigna el texto visible del botón. |
| `imprimir.addEventListener("click", () => ventana.print());` | Abre el diálogo de impresión cuando pulsas el botón. Desde ese diálogo puedes elegir una impresora o guardar el documento como PDF. |
| `navegacion.append(volver, imprimir);` | Agrupa los dos controles en la barra. |
| `documento.body.prepend(navegacion);` | Coloca la barra al principio del documento. |
| `@media print { .navegacion-impresion { display: none; } }` | Oculta los controles al imprimir o guardar el PDF. |
