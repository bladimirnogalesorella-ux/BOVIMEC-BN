# frontend/src/components/lotes/navegacionImpresion.ts

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/navegacionImpresion.ts)

39 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` export function agregarNavegacionImpresion(ventana: Window, origen: string, textoVolver: string) { ` | Declara una función con el nombre ` agregarNavegacionImpresion `. |
| 2 | ` const documento = ventana.document; ` | Declara ` documento ` y le asigna ` ventana.document `. |
| 3 | ` const estilo = documento.createElement("style"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` estilo `. |
| 4 | `` estilo.textContent = ` `` | Establece el texto de ` estilo.textContent ` con `` ` ``. |
| 5 | ` .navegacion-impresion { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; } ` | Continúa la expresión con ` .navegacion-impresion { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; } `. |
| 6 | ` .navegacion-impresion > * { ` | Continúa la expresión con ` .navegacion-impresion > * { `. |
| 7 | ` display: inline-flex; align-items: center; min-height: 40px; ` | Especifica el valor o tipo de ` display ` mediante ` inline-flex; align-items: center; min-height: 40px `. |
| 8 | ` border: 1px solid #cbd5e1; border-radius: 8px; padding: 0 12px; ` | Especifica el valor o tipo de ` border ` mediante ` 1px solid #cbd5e1; border-radius: 8px; padding: 0 12px `. |
| 9 | ` background: #f8fafc; color: #1c2c50; cursor: pointer; ` | Especifica el valor o tipo de ` background ` mediante ` #f8fafc; color: #1c2c50; cursor: pointer `. |
| 10 | ` font: 600 14px Arial, sans-serif; text-decoration: none; ` | Especifica el valor o tipo de ` font ` mediante ` 600 14px Arial, sans-serif; text-decoration: none `. |
| 11 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 12 | ` .navegacion-impresion > :hover { background: #e7edf5; } ` | Continúa la expresión con ` .navegacion-impresion > :hover { background: #e7edf5; } `. |
| 13 | ` @media print { .navegacion-impresion { display: none; } } ` | Completa la declaración o expresión en ` agregarNavegacionImpresion ` con el fragmento indicado. |
| 14 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 15 | ` documento.head.append(estilo); ` | Añade el elemento indicado al final de la colección. |
| 17 | ` const navegacion = documento.createElement("nav"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` navegacion `. |
| 18 | ` navegacion.className = "navegacion-impresion"; ` | Aplica las clases de estilo de ` navegacion.className ` con ` "navegacion-impresion" `. |
| 19 | ` navegacion.setAttribute("aria-label", "Opciones del informe"); ` | Asigna al elemento el atributo y el valor indicados. |
| 21 | ` const volver = documento.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` volver `. |
| 22 | ` volver.href = origen; ` | Configura la dirección de destino de ` volver.href ` con ` origen `. |
| 23 | ` volver.textContent = "← " + textoVolver; ` | Establece el texto de ` volver.textContent ` con ` "← " + textoVolver `. |
| 24 | ` volver.addEventListener("click", (evento) => { ` | Registra la función indicada para responder al evento ` click `. |
| 25 | ` if (evento.ctrlKey \|\| evento.metaKey \|\| evento.shiftKey \|\| evento.altKey) return; ` | Decide si ejecuta la rama según ` (evento.ctrlKey \|\| evento.metaKey \|\| evento.shiftKey \|\| evento.altKey) return; `. |
| 26 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 27 | ` if (ventana.opener?.location.href === origen) { ` | Decide si ejecuta la rama según ` (ventana.opener?.location.href === origen) `. |
| 28 | ` ventana.close(); ` | Cierra la pestaña de la vista previa. |
| 29 | ` if (ventana.closed) evento.preventDefault(); ` | Decide si ejecuta la rama según ` (ventana.closed) evento.preventDefault(); `. |
| 30 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 32 | ` // Let the link navigate if the original tab is no longer accessible. ` | Comentario que describe ` Let the link navigate if the original tab is no longer accessible. `. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 34 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` const imprimir = documento.createElement("button"); ` | Crea un elemento DOM de la etiqueta indicada y guarda el resultado en ` imprimir `. |
| 37 | ` imprimir.type = "button"; ` | Configura el tipo de ` imprimir.type ` con ` "button" `. |
| 38 | ` imprimir.textContent = "Imprimir / Guardar como PDF"; ` | Establece el texto de ` imprimir.textContent ` con ` "Imprimir / Guardar como PDF" `. |
| 39 | ` imprimir.addEventListener("click", () => ventana.print()); ` | Al ocurrir el evento ` click `, ejecuta ` ventana.print `. |
| 41 | ` navegacion.append(volver, imprimir); ` | Añade el elemento indicado al final de la colección. |
| 42 | ` documento.body.prepend(navegacion); ` | Inserta los elementos al principio del contenedor. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
