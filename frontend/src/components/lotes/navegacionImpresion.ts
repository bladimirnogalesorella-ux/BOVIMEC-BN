export function agregarNavegacionImpresion(ventana: Window, origen: string, textoVolver: string) {
  const documento = ventana.document;
  const estilo = documento.createElement("style");
  estilo.textContent = `
    .navegacion-impresion { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
    .navegacion-impresion > * {
      display: inline-flex; align-items: center; min-height: 40px;
      border: 1px solid #cbd5e1; border-radius: 8px; padding: 0 12px;
      background: #f8fafc; color: #1c2c50; cursor: pointer;
      font: 600 14px Arial, sans-serif; text-decoration: none;
    }
    .navegacion-impresion > :hover { background: #e7edf5; }
    @media print { .navegacion-impresion { display: none; } }
  `;
  documento.head.append(estilo);

  const navegacion = documento.createElement("nav");
  navegacion.className = "navegacion-impresion";
  navegacion.setAttribute("aria-label", "Opciones del informe");

  const volver = documento.createElement("a");
  volver.href = origen;
  volver.textContent = "← " + textoVolver;
  volver.addEventListener("click", (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    try {
      if (ventana.opener?.location.href === origen) {
        ventana.close();
        if (ventana.closed) evento.preventDefault();
      }
    } catch {
      // Let the link navigate if the original tab is no longer accessible.
    }
  });

  const imprimir = documento.createElement("button");
  imprimir.type = "button";
  imprimir.textContent = "Imprimir / Guardar como PDF";
  imprimir.addEventListener("click", () => ventana.print());

  navegacion.append(volver, imprimir);
  documento.body.prepend(navegacion);
}
